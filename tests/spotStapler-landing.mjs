// Spot Stapler 랜딩 페이지 검사.
//
//   node tests/spotStapler-landing.mjs
//     → 정적 검사: 8개 언어 문구 키가 모두 있는지, 참조하는 이미지·배지가 대소문자까지 맞게 있는지,
//       index.html의 data-i18n 경로가 모두 문구에 있는지.
//
//   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8766/spotStapler/ \
//   SHOTS_DIR=/tmp/shots node tests/spotStapler-landing.mjs
//     → 브라우저 검사도 실행: 8개 언어 × 1440·900·390·320 폭에서 가로 넘침, 깨진 이미지, 콘솔 오류,
//       4xx/5xx 응답, <html lang>·title·배지·링크의 lang을 확인하고 SHOTS_DIR이 있으면 전체 화면을 찍는다.
import { readFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "spotStapler");
const LANGS = ["ko", "en", "ja", "es", "zh", "zh-Hant", "de", "fr"];
const SHOTS = ["01-list", "02-map", "03-notify", "04-checklist", "05-leave"];
const failures = [];
const fail = (msg) => failures.push(msg);

// 대소문자까지 정확히 있는지(GitHub Pages는 대소문자를 구분한다)
function existsExact(rel) {
  let dir = ROOT;
  for (const part of rel.split("/")) {
    if (!existsSync(dir) || !readdirSync(dir).includes(part)) return false;
    dir = join(dir, part);
  }
  return true;
}

function loadScript(file, sandbox) {
  vm.runInNewContext(readFileSync(join(ROOT, file), "utf8"), sandbox);
}

// ── 정적 검사 ──
const sandbox = { window: {}, document: { addEventListener() {} }, navigator: {}, URLSearchParams, localStorage: null };
loadScript("js/landing-content.js", sandbox);
loadScript("js/landing.js", sandbox);
const content = sandbox.window.SPOT_STAPLER_LANDING;
const { matchLang, BADGE } = sandbox.window.SpotStaplerLanding;

function leafPaths(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? leafPaths(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );
}
const get = (obj, path) => path.split(".").reduce((n, k) => (n == null ? undefined : n[k]), obj);

const enPaths = leafPaths(content.en);
for (const lang of LANGS) {
  if (!content[lang]) {
    fail(`문구 없음: ${lang}`);
    continue;
  }
  const paths = new Set(leafPaths(content[lang]));
  for (const p of enPaths) if (!paths.has(p)) fail(`${lang}: 키 없음 ${p}`);
  for (const p of paths) if (!enPaths.includes(p)) fail(`${lang}: 영어에 없는 키 ${p}`);
  for (const p of paths) {
    const v = get(content[lang], p);
    if (typeof v !== "string" || !v.trim()) fail(`${lang}: 빈 문구 ${p}`);
    else if (/<[a-z/]/i.test(v)) fail(`${lang}: HTML 태그 포함 ${p}`);
  }
  if (lang !== "en") {
    for (const p of enPaths) {
      if (p === "meta.ogLocale") continue;
      const v = get(content[lang], p);
      const en = get(content.en, p);
      // 고유명사·숫자만 있는 짧은 문구는 같아도 된다
      if (v === en && v.length > 12 && !/^(Premium|Support|FAQ)$/.test(v)) fail(`${lang}: 영어 그대로 ${p}`);
    }
  }
  for (const shot of SHOTS) {
    const rel = `img/${lang.toLowerCase()}/${shot}.webp`;
    if (!existsExact(rel)) fail(`이미지 없음: ${rel}`);
  }
  if (!existsExact(`img/badges/${BADGE[lang]}.svg`)) fail(`배지 없음: ${BADGE[lang]}`);
  // 가격 고지: 연간·7일·App Store 문구가 들어 있는지
  const notice = content[lang].pricing.notice;
  if (!/App Store/.test(notice)) fail(`${lang}: 가격 고지에 App Store 없음`);
  if (!/7/.test(content[lang].pricing.premium.trial)) fail(`${lang}: 체험 표시에 7일 없음`);
}

const html = readFileSync(join(ROOT, "index.html"), "utf8");
for (const [, path] of html.matchAll(/data-i18n(?:-alt|-aria)?="([^"]+)"/g)) {
  for (const lang of LANGS) if (typeof get(content[lang], path) !== "string") fail(`${lang}: index.html 경로 없음 ${path}`);
}
for (const [, src] of html.matchAll(/(?:src|href)="((?:img|css|js)\/[^"?]+)/g)) {
  if (!existsExact(src)) fail(`index.html 참조 파일 없음: ${src}`);
}
if (!html.includes('name="apple-itunes-app" content="app-id=6784991176"')) fail("apple-itunes-app 메타 없음");
if (/<script[^>]+src="https?:/i.test(html)) fail("외부 스크립트가 있음");
if (/innerHTML/.test(readFileSync(join(ROOT, "js/landing.js"), "utf8"))) fail("landing.js에서 innerHTML 사용");

const langCases = {
  "ko-KR": "ko", "en-GB": "en", ja: "ja", "es-419": "es", "zh-CN": "zh", "zh-Hans-CN": "zh", "zh-TW": "zh-Hant",
  "zh-HK": "zh-Hant", "zh-Hant": "zh-Hant", "zh-hant": "zh-Hant", "de-AT": "de", "fr-CA": "fr", pt: null,
  "<script>": null, "": null,
};
for (const [input, want] of Object.entries(langCases)) {
  if (matchLang(input) !== want) fail(`matchLang(${JSON.stringify(input)}) = ${matchLang(input)}, 기대 ${want}`);
}

console.log(`정적 검사: ${failures.length ? "실패" : "통과"}`);

// ── 브라우저 검사 ──
if (process.env.PLAYWRIGHT_MODULE) {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE);
  const base = process.env.BASE_URL || "http://127.0.0.1:8766/spotStapler/";
  const shotsDir = process.env.SHOTS_DIR;
  if (shotsDir) mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch();
  const viewports = { desktop: { width: 1440, height: 900 }, tablet: { width: 900, height: 1000 }, mobile: { width: 390, height: 844 }, small: { width: 320, height: 640 } };
  for (const lang of LANGS) {
    for (const [vpName, viewport] of Object.entries(viewports)) {
      const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, locale: "en-US" });
      const page = await ctx.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
      const sep = base.includes("?") ? "&" : "?";
      await page.goto(`${base}${sep}lang=${encodeURIComponent(lang)}`, { waitUntil: "networkidle" });
      // lazy 이미지까지 불러오도록 끝까지 스크롤
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager"));
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForFunction(() => [...document.images].every((i) => i.complete || i.offsetParent === null), null, { timeout: 15000 });
      const tag = `${lang}/${vpName}`;
      const r = await page.evaluate((expectedLang) => {
        const out = { problems: [] };
        const de = document.documentElement;
        if (de.scrollWidth > de.clientWidth) out.problems.push(`가로 넘침 ${de.scrollWidth}>${de.clientWidth}`);
        for (const img of document.images) {
          const visible = img.offsetParent !== null;
          if (visible && img.naturalWidth === 0) out.problems.push(`빈 이미지 ${img.currentSrc || img.src}`);
        }
        // 글자가 부모 상자 밖으로 나가는지
        for (const el of document.querySelectorAll("[data-i18n]")) {
          if (el.offsetParent === null || el.closest(".sr-only")) continue;
          if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== "inline")
            out.problems.push(`글자 넘침 ${el.dataset.i18n} ${el.scrollWidth}>${el.clientWidth}`);
          const box = el.getBoundingClientRect();
          if (box.right > de.clientWidth + 1 || box.left < -1) out.problems.push(`화면 밖 ${el.dataset.i18n}`);
        }
        out.htmlLang = de.lang;
        out.title = document.title;
        out.badge = document.getElementById("store-badge").getAttribute("src");
        out.badgeH = document.getElementById("store-badge").getBoundingClientRect().height;
        out.docLinks = [...document.querySelectorAll("a[data-doc]")].map((a) => a.getAttribute("href"));
        out.shot = document.querySelector("img[data-shot]").getAttribute("src");
        out.select = document.getElementById("lang-select").value;
        return out;
      }, lang);
      const htmlLang = { zh: "zh-Hans" }[lang] || lang;
      if (r.htmlLang !== htmlLang) r.problems.push(`html lang=${r.htmlLang}`);
      if (r.title !== content[lang].meta.title) r.problems.push(`title=${r.title}`);
      if (!r.badge.endsWith(`${BADGE[lang]}.svg`)) r.problems.push(`배지=${r.badge}`);
      if (r.badgeH < 40) r.problems.push(`배지 높이 ${r.badgeH}`);
      if (!r.shot.startsWith(`img/${lang.toLowerCase()}/`)) r.problems.push(`캡처=${r.shot}`);
      if (r.select !== lang) r.problems.push(`언어 메뉴=${r.select}`);
      for (const href of r.docLinks) if (!href.endsWith(`lang=${encodeURIComponent(lang)}`)) r.problems.push(`링크 ${href}`);
      for (const e of errors) r.problems.push(`콘솔/응답: ${e}`);
      for (const p of r.problems) fail(`${tag}: ${p}`);
      if (shotsDir) await page.screenshot({ path: join(shotsDir, `${lang}-${vpName}.png`), fullPage: true });
      await ctx.close();
    }
  }

  // 언어 메뉴로 바꾸면 URL·저장값·링크가 따라 바뀌는지, 브라우저 언어 자동 감지가 되는지
  const ctx = await browser.newContext({ locale: "ja-JP" });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  if ((await page.evaluate(() => document.documentElement.lang)) !== "ja") fail("브라우저 언어(ja-JP) 감지 실패");
  await page.selectOption("#lang-select", "de");
  const after = await page.evaluate(() => ({
    url: location.search,
    stored: localStorage.getItem("spotStapler-lang"),
    lang: document.documentElement.lang,
    privacy: document.querySelector('a[data-doc="privacy"]').getAttribute("href"),
  }));
  if (after.url !== "?lang=de" || after.stored !== "de" || after.lang !== "de" || !after.privacy.endsWith("lang=de"))
    fail(`언어 전환 실패 ${JSON.stringify(after)}`);
  await ctx.close();

  const ctx2 = await browser.newContext({ locale: "pt-BR" });
  const page2 = await ctx2.newPage();
  await page2.goto(base, { waitUntil: "networkidle" });
  if ((await page2.evaluate(() => document.documentElement.lang)) !== "en") fail("지원하지 않는 언어에서 영어로 돌아가지 않음");
  await page2.goto(`${base}?lang=%3Cimg%20src%3Dx%3E`, { waitUntil: "networkidle" });
  if ((await page2.evaluate(() => document.documentElement.lang)) !== "en") fail("잘못된 ?lang= 값 처리 실패");
  await ctx2.close();

  await browser.close();
  console.log(`브라우저 검사: ${failures.length ? "실패" : "통과"}${shotsDir ? ` (스크린샷: ${shotsDir})` : ""}`);
}

if (failures.length) {
  console.error(failures.map((f) => `- ${f}`).join("\n"));
  process.exit(1);
}
console.log(`모두 통과 (${basename(ROOT)})`);
