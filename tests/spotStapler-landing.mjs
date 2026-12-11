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
loadScript("js/lang.js", sandbox);
loadScript("js/landing.js", sandbox);
const content = sandbox.window.SPOT_STAPLER_LANDING;
const { matchLang, BADGE } = sandbox.window.SpotStaplerLanding;
const { autoLang } = sandbox.window.SpotStaplerLang;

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

// 자동 언어 결정: 브라우저 언어 목록 첫 항목부터 → 시간대 → 언어 태그의 나라 → 영어
const autoCases = [
  [["ko-KR"], "Asia/Seoul", "ko"], [["en-US"], "America/New_York", "en"], [["en-US"], "Asia/Seoul", "en"],
  [["ja-JP"], "Asia/Tokyo", "ja"], [["zh-TW"], "Asia/Taipei", "zh-Hant"], [["zh-CN"], "Asia/Shanghai", "zh"],
  [["de-DE"], "Europe/Berlin", "de"], [["fr-FR"], "Europe/Paris", "fr"], [["es-MX"], "America/Mexico_City", "es"],
  [["it-IT"], "Europe/Rome", "en"], [["it-IT", "es-ES"], "Europe/Rome", "es"], [["en-US", "es"], "Europe/Madrid", "en"],
  [["it-CH"], "Europe/Zurich", "de"], [["nl-BE"], "Europe/Brussels", "fr"], [["pt-BR"], "America/Sao_Paulo", "en"],
  [["ca-ES"], "Europe/Madrid", "es"], [["eu"], "America/Argentina/Cordoba", "es"], [["yue-HK"], "Asia/Hong_Kong", "zh-Hant"],
  [["it-CH"], "UTC", "de"], [["pt-MX"], undefined, "es"], [[], undefined, "en"], [[undefined], null, "en"],
];
for (const [langs, tz, want] of autoCases) {
  const got = autoLang(langs, tz);
  if (got !== want) fail(`autoLang(${JSON.stringify(langs)}, ${tz}) = ${got}, 기대 ${want}`);
}
const order = (file, a, b) => {
  const h = readFileSync(join(ROOT, file), "utf8");
  if (!(h.indexOf(a) >= 0 && h.indexOf(a) < h.indexOf(b))) fail(`${file}: ${a}가 ${b}보다 먼저 와야 함`);
};
order("index.html", "js/lang.js?v=", "js/landing.js?v=");
for (const doc of ["privacy", "term", "support"]) order(`${doc}/index.html`, "../js/lang.js?v=", "../js/legal.js?v=");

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

  // 언어 자동 결정·저장 규칙. [이름, 컨텍스트 옵션, 첫 방문 전 준비, 주소 뒤에 붙일 값, 기대 언어]
  const OLD_KEY = "spotStapler-lang";
  const CHOICE_KEY = "spotStapler-lang-choice";
  const htmlLangOf = (l) => ({ zh: "zh-Hans" }[l] || l);
  async function visit(opts, prepare, suffix = "") {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    if (prepare) await prepare(page);
    await page.goto(`${base}${suffix}`, { waitUntil: "networkidle" });
    const r = await page.evaluate(([o, c]) => ({ lang: document.documentElement.lang, old: localStorage.getItem(o), choice: localStorage.getItem(c), search: location.search }), [OLD_KEY, CHOICE_KEY]);
    return { ctx, page, r };
  }
  const setOld = (value) => async (page) => {
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [OLD_KEY, value]);
  };
  const regionCases = [
    ["ko-KR·서울", { locale: "ko-KR", timezoneId: "Asia/Seoul" }, null, "", "ko"],
    ["en-US", { locale: "en-US", timezoneId: "America/New_York" }, null, "", "en"],
    ["ja-JP", { locale: "ja-JP", timezoneId: "Asia/Tokyo" }, null, "", "ja"],
    ["zh-TW", { locale: "zh-TW", timezoneId: "Asia/Taipei" }, null, "", "zh-Hant"],
    ["zh-CN", { locale: "zh-CN", timezoneId: "Asia/Shanghai" }, null, "", "zh"],
    ["de-DE", { locale: "de-DE", timezoneId: "Europe/Berlin" }, null, "", "de"],
    ["fr-FR", { locale: "fr-FR", timezoneId: "Europe/Paris" }, null, "", "fr"],
    ["es-MX", { locale: "es-MX", timezoneId: "America/Mexico_City" }, null, "", "es"],
    ["it-IT·로마", { locale: "it-IT", timezoneId: "Europe/Rome" }, null, "", "en"],
    ["it-CH·취리히(시간대로 추정)", { locale: "it-CH", timezoneId: "Europe/Zurich" }, null, "", "de"],
    ["en-US + 옛 자동 키 es", { locale: "en-US", timezoneId: "America/New_York" }, setOld("es"), "", "en"],
    ["ko-KR + 옛 자동 키 es", { locale: "ko-KR", timezoneId: "Asia/Seoul" }, setOld("es"), "", "ko"],
    ["?lang=ja", { locale: "en-US", timezoneId: "America/New_York" }, null, "?lang=ja", "ja"],
    ["pt-BR(지원 안 함)", { locale: "pt-BR", timezoneId: "America/Sao_Paulo" }, null, "", "en"],
    ["잘못된 ?lang=", { locale: "pt-BR", timezoneId: "America/Sao_Paulo" }, null, "?lang=%3Cimg%20src%3Dx%3E", "en"],
  ];
  for (const [name, opts, prepare, suffix, want] of regionCases) {
    const { ctx, r } = await visit(opts, prepare, suffix);
    if (r.lang !== htmlLangOf(want)) fail(`${name}: ${r.lang}, 기대 ${want}`);
    if (r.choice !== null) fail(`${name}: 자동 결정인데 저장됨(${r.choice})`);
    if (r.old !== null) fail(`${name}: 옛 키가 남아 있음(${r.old})`);
    await ctx.close();
  }

  // ?lang 링크로 들어온 언어는 저장하지 않는다
  {
    const { ctx, page } = await visit({ locale: "ko-KR", timezoneId: "Asia/Seoul" }, null, "?lang=ja");
    await page.goto(base, { waitUntil: "networkidle" });
    const lang = await page.evaluate(() => document.documentElement.lang);
    if (lang !== "ko") fail(`?lang=ja 방문 후 재방문: ${lang}, 기대 ko`);
    await ctx.close();
  }

  // 랜딩 메뉴로 직접 고르면 URL·저장값·링크가 바뀌고, 재방문해도 유지된다
  {
    const { ctx, page, r } = await visit({ locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    if (r.lang !== "ja") fail(`브라우저 언어(ja-JP) 감지 실패: ${r.lang}`);
    await page.selectOption("#lang-select", "de");
    const after = await page.evaluate((c) => ({
      url: location.search,
      stored: localStorage.getItem(c),
      lang: document.documentElement.lang,
      privacy: document.querySelector('a[data-doc="privacy"]').getAttribute("href"),
    }), CHOICE_KEY);
    if (after.url !== "?lang=de" || after.stored !== "de" || after.lang !== "de" || !after.privacy.endsWith("lang=de"))
      fail(`언어 전환 실패 ${JSON.stringify(after)}`);
    await page.goto(base, { waitUntil: "networkidle" });
    const again = await page.evaluate(() => document.documentElement.lang);
    if (again !== "de") fail(`메뉴로 고른 뒤 재방문: ${again}, 기대 de`);
    // 법률 페이지도 직접 고른 언어를 따른다
    await page.goto(`${base}privacy/index.html`, { waitUntil: "networkidle" });
    const legal = await page.evaluate(() => document.documentElement.lang);
    if (legal !== "de") fail(`메뉴로 고른 뒤 개인정보 페이지: ${legal}, 기대 de`);
    await ctx.close();
  }

  // 법률 페이지: ?lang 링크는 저장하지 않고, 자동 결정은 지역을 따르며, 버튼으로 고른 것만 저장한다
  {
    const ctx = await browser.newContext({ locale: "ko-KR", timezoneId: "Asia/Seoul" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    for (const doc of ["privacy", "term", "support"]) {
      await page.goto(`${base}${doc}/index.html`, { waitUntil: "networkidle" });
      const auto = await page.evaluate(() => document.documentElement.lang);
      if (auto !== "ko") fail(`${doc}: 자동 결정 ${auto}, 기대 ko`);
    }
    await page.goto(`${base}privacy/index.html?lang=es`, { waitUntil: "networkidle" });
    const viaLink = await page.evaluate((c) => ({ lang: document.documentElement.lang, choice: localStorage.getItem(c) }), CHOICE_KEY);
    if (viaLink.lang !== "es" || viaLink.choice !== null) fail(`개인정보 ?lang=es: ${JSON.stringify(viaLink)}`);
    await page.goto(base, { waitUntil: "networkidle" });
    const landingAfter = await page.evaluate(() => document.documentElement.lang);
    if (landingAfter !== "ko") fail(`개인정보 ?lang=es 본 뒤 랜딩: ${landingAfter}, 기대 ko`);
    await page.goto(`${base}support/index.html`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Français" }).click();
    const clicked = await page.evaluate((c) => localStorage.getItem(c), CHOICE_KEY);
    if (clicked !== "fr") fail(`지원 페이지 버튼 선택 저장 실패: ${clicked}`);
    await page.goto(base, { waitUntil: "networkidle" });
    const landingFr = await page.evaluate(() => document.documentElement.lang);
    if (landingFr !== "fr") fail(`법률 페이지에서 고른 뒤 랜딩: ${landingFr}, 기대 fr`);
    for (const e of errors) fail(`법률 페이지 오류: ${e}`);
    await ctx.close();
  }

  await browser.close();
  console.log(`브라우저 검사: ${failures.length ? "실패" : "통과"}${shotsDir ? ` (스크린샷: ${shotsDir})` : ""}`);
}

if (failures.length) {
  console.error(failures.map((f) => `- ${f}`).join("\n"));
  process.exit(1);
}
console.log(`모두 통과 (${basename(ROOT)})`);
