// Stepdose 홈페이지(언어별 주소: /stepdose/ = 영어·x-default, /stepdose/<lang>/) 검사.
//
//   node tests/stepdose-landing.mjs
//     → 정적 검사: 생성 파일이 원본(tools/stepdose-home.template.html + js/content)과 같은지(빌드 누락),
//       9개 언어 문구 키가 영어와 같은지, 금지어(상표 약 이름·계산기·체중 감량 수치·가짜 평점)가 없는지,
//       페이지마다 lang·자기 canonical·hreflang 전체·OG, 정적 글자가 그 언어 문구와 같은지,
//       하위 폴더(../img/…)에서도 이미지·문서 링크·언어 메뉴 링크가 대소문자까지 맞게 풀리는지, 용량 예산.
//
//   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8770/stepdose/ \
//   SHOTS_DIR=/tmp/shots node tests/stepdose-landing.mjs
//     → 브라우저 검사도 실행: /stepdose/·/ko/·/de/ × 390·1440(가로 넘침·깨진 이미지·콘솔 오류·4xx·외부 요청),
//       언어 메뉴 전환과 기억, ?lang=ko#해시 → /ko/#해시, 첫 방문 자동 감지(사람만)·크롤러는 영어 유지, JS 끈 ko 페이지.
import { readFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { buildAll, loadLang, loadContent, pageUrl, pageFile, SITE, BADGE } from "../tools/build-stepdose-home.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "stepdose");
const Lang = loadLang();
const LANGS = Lang.SUPPORTED;
const SHOTS = ["01-home", "02-dose", "03-weight", "04-food", "05-visit"];
const failures = [];
const fail = (msg) => failures.push(msg);

function existsExact(rel) {
  let dir = ROOT;
  for (const part of rel.split("/")) {
    if (!existsSync(dir) || !readdirSync(dir).includes(part)) return false;
    dir = join(dir, part);
  }
  return true;
}
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
const get = (obj, path) => path.split(".").reduce((n, k) => (n == null ? undefined : n[k]), obj);
const leaves = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) => (v && typeof v === "object" ? leaves(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]));
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const attr = (tag, name) => decode((tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1] ?? "");

if ([...LANGS].sort().join() !== "de,en,es,fr,it,ja,ko,pt,zh") fail(`언어 목록: ${LANGS}`);
const content = loadContent(LANGS);

// ── 생성 파일이 최신인지 ──
let built = {};
try {
  built = buildAll();
} catch (e) {
  fail(`빌드 실패: ${e.message}`);
}
for (const [rel, html] of Object.entries(built)) {
  if (!existsExact(rel)) fail(`언어 페이지 없음: stepdose/${rel}`);
  else if (read(rel) !== html) fail(`stepdose/${rel}가 원본과 다름 — node tools/build-stepdose-home.mjs 실행`);
}

// ── 문구: 키 일치·빈 값·태그 문자 ──
const enKeys = leaves(content.en).map(([k]) => k);
if (enKeys.length < 100) fail(`영어 키가 너무 적음: ${enKeys.length}`);
for (const lang of LANGS) {
  const entries = leaves(content[lang] || {});
  const keys = new Set(entries.map(([k]) => k));
  for (const k of enKeys) if (!keys.has(k)) fail(`${lang}: 키 없음 ${k}`);
  for (const k of keys) if (!enKeys.includes(k)) fail(`${lang}: 영어에 없는 키 ${k}`);
  for (const [k, v] of entries) {
    if (typeof v !== "string" || !v.trim()) fail(`${lang}: 빈 값 ${k}`);
    else if (/[<>]/.test(v)) fail(`${lang}: 태그 문자 ${k}`);
  }
}
// 비영어 문구가 영어 그대로 남지 않았는지(상표 문장·저작권·가격·고유명은 예외)
const SAME_OK = /^(footer\.(trademark|copy)|nav\.faq|pricing\.(free|premium)\.price|pricing\.premium\.(priceSr|alt|altSr)|features\.premiumTag|pricing\.premium\.name|more\.items\.5\.title|pricing\.premium\.items\.3)$/;
for (const lang of LANGS.filter((l) => l !== "en")) {
  for (const [k, v] of leaves(content[lang] || {})) if (v === get(content.en, k) && v.length > 10 && !SAME_OK.test(k)) fail(`${lang}: 영어 그대로 ${k}`);
}

// ── 금지어 ──
const BANNED = [
  ["상표 약 이름", /wegovy|ozempic|mounjaro|zepbound|saxenda|victoza|trulicity|rybelsus|byetta|bydureon|위고비|오젬픽|마운자로|젭바운드|삭센다|ウゴービ|オゼンピック|マンジャロ|诺和泰/i],
  ["계산기", /calculat|계산기|計算機|计算器|calculadora|rechner|calculateur|calcolatrice/i],
  ["체중 감량 수치·약속", /lose\s+\d|\d+(\.\d+)?\s*(lb|lbs|kg|pounds|%)\s+(less|lost|down|weniger|en moins|de menos|in meno)|\d+\s*(kg|lb)\s*감량|감량\s*\d|guarantee|보장/i],
  ["가짜 평점·다운로드", /\d[\d,.]*\s*(\+\s*)?(downloads|users|reviews|ratings)|★|⭐|4\.\d\s*(stars|\/\s*5)/i],
];
for (const lang of LANGS) {
  for (const [k, v] of leaves(content[lang] || {})) for (const [name, re] of BANNED) if (re.test(v)) fail(`${lang}.${k}: ${name} — ${v}`);
}

// ── 페이지마다 ──
const landingJs = read("js/landing.js");
const css = read("css/landing.css");
for (const lang of LANGS) {
  const rel = pageFile(lang);
  if (!existsExact(rel)) continue;
  const html = read(rel);
  const c = content[lang];
  const tag = `${lang}(${rel})`;
  const dir = posix.dirname(rel); // "." 또는 "ko"
  const resolve = (href) => posix.normalize(posix.join(dir, href.split(/[?#]/)[0])).replace(/(.)\/$/, "$1");

  for (const [name, re] of BANNED) if (re.test(html)) fail(`${tag}: ${name}`);
  if (/posthog|gtag|googletagmanager|analytics|plausible|umami|hotjar/i.test(html)) fail(`${tag}: 추적 스크립트`);
  if (/cadence|케이던스|ケイデンス|카덴스/i.test(html)) fail(`${tag}: 옛 이름`);
  for (const m of html.matchAll(/<(?:script|img|link)\b[^>]*\s(?:src|href)="(?:https?:)?\/\/[^"]*"[^>]*>/g)) {
    if (!/rel="(canonical|alternate)"/.test(m[0])) fail(`${tag}: 외부 리소스 ${m[0].slice(0, 80)}`);
  }

  // lang·canonical·hreflang·OG
  if (!html.includes(`<html lang="${Lang.htmlLang(lang)}"`)) fail(`${tag}: html lang`);
  if ((lang === "en") !== /<html[^>]*data-home-root/.test(html)) fail(`${tag}: data-home-root`);
  const canon = [...html.matchAll(/<link rel="canonical"[^>]*>/g)];
  if (canon.length !== 1 || attr(canon[0][0], "href") !== pageUrl(lang)) fail(`${tag}: canonical이 자기 주소가 아님`);
  const alternates = Object.fromEntries([...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(([t]) => [attr(t, "hreflang"), attr(t, "href")]));
  for (const l of LANGS) if (alternates[Lang.htmlLang(l)] !== pageUrl(l)) fail(`${tag}: hreflang ${Lang.htmlLang(l)} = ${alternates[Lang.htmlLang(l)]}`);
  if (alternates["x-default"] !== SITE) fail(`${tag}: hreflang x-default`);
  if (Object.keys(alternates).length !== LANGS.length + 1) fail(`${tag}: hreflang 개수`);
  for (const href of Object.values(alternates)) if (!href.startsWith("https://link.getcodeforge.dev/")) fail(`${tag}: hreflang 절대 주소 아님 ${href}`);
  const meta = (prop) => {
    const m = html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`));
    return m ? decode(m[1]) : undefined;
  };
  if (meta("og:url") !== pageUrl(lang)) fail(`${tag}: og:url`);
  if (meta("description") !== c.meta.description || meta("og:description") !== c.meta.description) fail(`${tag}: description`);
  if (!meta("og:title")?.startsWith("Stepdose — ")) fail(`${tag}: og:title`);
  if (lang !== "en" && meta("og:title") === `Stepdose — ${content.en.hero.title.replace(/\n/g, " ")}`) fail(`${tag}: og:title이 영어`);
  if (meta("og:image:alt") !== c.meta.ogAlt) fail(`${tag}: og:image:alt`);
  if (meta("og:image") !== `${SITE}img/og-en.png`) fail(`${tag}: og:image`);
  if (decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "") !== c.meta.title) fail(`${tag}: title`);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  try {
    const data = JSON.parse(ld[1]);
    if (data.url !== pageUrl(lang) || data.inLanguage !== Lang.htmlLang(lang) || "aggregateRating" in data) fail(`${tag}: JSON-LD`);
  } catch {
    fail(`${tag}: JSON-LD 파싱 실패`);
  }

  // 정적 글자 = 그 언어 문구
  const seen = new Set();
  for (const m of html.matchAll(/<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
    seen.add(m[2]);
    if (decode(m[3]) !== get(c, m[2])) fail(`${tag}: 글자 ≠ 문구 ${m[2]}`);
  }
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) if (!seen.has(m[1])) fail(`${tag}: data-i18n 요소 안에 태그 ${m[1]}`);
  for (const m of html.matchAll(/<img\b[^>]*data-i18n-alt="([^"]+)"[^>]*>/g)) if (attr(m[0], "alt") !== get(c, m[1])) fail(`${tag}: alt ${m[1]}`);
  for (const m of html.matchAll(/aria-label="([^"]*)"\s+data-i18n-aria="([^"]+)"/g)) if (decode(m[1]) !== get(c, m[2])) fail(`${tag}: aria-label ${m[2]}`);
  if (lang === "en") {
    const used = new Set([...html.matchAll(/data-i18n(?:-alt|-aria)?="([^"]+)"/g)].map((m) => m[1]));
    for (const k of enKeys) if (!k.startsWith("meta.") && !used.has(k)) fail(`쓰지 않는 문구 키: ${k}`);
  }

  // 언어 메뉴: 9개 링크, 자기 언어는 aria-current, 링크가 실제 페이지로, ?lang= 없음
  const menu = [...html.matchAll(/<a href="([^"]+)" hreflang="[^"]+" lang="[^"]+" data-lang="(\w+)"( aria-current="page")?>/g)];
  if (menu.length !== LANGS.length) fail(`${tag}: 언어 메뉴 링크 ${menu.length}개`);
  for (const [, href, code, current] of menu) {
    if (resolve(href) !== posix.dirname(pageFile(code))) fail(`${tag}: 메뉴 ${code} → ${href}`);
    if (!!current !== (code === lang)) fail(`${tag}: aria-current ${code}`);
    if (href.includes("?")) fail(`${tag}: 메뉴에 검색어 ${href}`);
  }
  if (!html.includes(`<span class="lang-name">${Lang.LABELS[lang]}</span>`)) fail(`${tag}: 언어 이름`);

  // 하위 폴더에서도 파일이 풀리는지(대소문자 포함)
  const refs = new Set();
  for (const m of html.matchAll(/\s(?:src|href)="([^"#:]*?)(?:\?[^"]*)?"/g)) if (m[1]) refs.add(m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) refs.add(part.trim().split(/\s+/)[0]);
  for (const ref of refs) {
    const target = resolve(ref);
    if (target.startsWith("..")) fail(`${tag}: stepdose 밖 경로 ${ref}`);
    else if (ref.endsWith("/") || target === ".") {
      if (!existsExact(target === "." ? "index.html" : `${target}/index.html`)) fail(`${tag}: 링크 대상 없음 ${ref}`);
    } else if (!existsExact(target)) fail(`${tag}: 파일 없음 ${ref}`);
  }
  for (const doc of ["privacy", "term", "support", "delete"]) {
    const want = lang === "en" ? `${doc}/` : `../${doc}/?lang=${lang}`;
    if (!html.includes(`href="${want}"`)) fail(`${tag}: 문서 링크 ${want}`);
  }
  if (!html.includes(`img/${lang}/01-home.webp`)) fail(`${tag}: 그 언어 캡처가 아님`);
  if (!html.includes(`img/badges/${BADGE[lang]}.svg`)) fail(`${tag}: 배지`);
  if (!html.includes('href="mailto:admin@getcodeforge.dev"')) fail(`${tag}: 연락처`);
  const appLinks = [...html.matchAll(/href="(https:\/\/apps\.apple\.com[^"]*)"/g)].map((m) => m[1]);
  if (!appLinks.length || appLinks.some((u) => u !== "https://apps.apple.com/app/id6790291712")) fail(`${tag}: App Store 링크`);
  if (/play\.google\.com/i.test(html)) fail(`${tag}: Google Play 링크(출시 전)`);
  if (html.indexOf("js/lang.js") > html.indexOf("js/landing.js")) fail(`${tag}: 스크립트 순서`);
  if (gzipSync(html).length > 25 * 1024) fail(`${tag}: HTML gzip > 25KB`);
}
for (const m of css.matchAll(/url\("\.\.\/([^"]+)"\)/g)) if (!existsExact(m[1])) fail(`CSS 파일 없음: ${m[1]}`);
for (const lang of LANGS) {
  for (const shot of SHOTS) {
    for (const [suffix, max] of [["", 110], ["-320", 45]]) {
      const rel = `img/${lang}/${shot}${suffix}.webp`;
      if (!existsExact(rel)) fail(`캡처 없음: ${rel}`);
      else if (statSync(join(ROOT, rel)).size > max * 1024) fail(`${rel} > ${max}KB`);
    }
  }
}
if (gzipSync(css).length > 15 * 1024) fail("CSS gzip > 15KB");
if (/innerHTML|insertAdjacentHTML|document\.write|eval\(|new Function/.test(landingJs)) fail("landing.js가 HTML 문자열·eval을 씀");
const og = readFileSync(join(ROOT, "img/og-en.png"));
if (og.readUInt32BE(16) !== 1200 || og.readUInt32BE(20) !== 630 || og[25] !== 2) fail("og-en.png: 1200×630 RGB 아님");

const enHtml = existsExact("index.html") ? read("index.html") : "";
const firstView = ["css/landing.css", "js/lang.js", "js/landing.js", "img/app-icon.png", "img/badges/en-us.svg", "img/icons/globe.svg", "img/icons/down.svg", "img/en/01-home-320.webp", "img/en/03-weight-320.webp", "img/favicon-32.png"]
  .reduce((n, rel) => n + gzipSync(readFileSync(join(ROOT, rel))).length, gzipSync(enHtml).length);
if (firstView > 250 * 1024) fail(`첫 화면 ${firstView}B > 250KB`);

console.log(`정적 검사: ${failures.length ? "실패" : "통과"} (${LANGS.length}개 언어 페이지, 키 ${enKeys.length}개, 첫 화면 ${(firstView / 1024).toFixed(0)}KB)`);

// ── 브라우저 검사 ──
if (process.env.PLAYWRIGHT_MODULE) {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE);
  const base = process.env.BASE_URL || "http://127.0.0.1:8770/stepdose/";
  const origin = new URL(base).origin;
  const shotsDir = process.env.SHOTS_DIR;
  if (shotsDir) mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch();
  // human: true면 사람 브라우저처럼(webdriver 숨김·일반 UA) — 첫 방문 자동 감지 확인용
  const HUMAN_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
  const open = async ({ human = false, ...opts } = {}) => {
    const ctx = await browser.newContext({
      deviceScaleFactor: 1, locale: "en-US", timezoneId: "America/New_York", reducedMotion: "reduce",
      ...(human ? { userAgent: HUMAN_UA } : {}),
      ...opts,
    });
    if (human) await ctx.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    page.on("request", (r) => !r.url().startsWith(origin) && !r.url().startsWith("data:") && errors.push(`외부 요청 ${r.url()}`));
    return { ctx, page, errors };
  };

  for (const lang of ["en", "ko", "de"]) {
    for (const width of [390, 1440]) {
      const tag = `${lang}@${width}`;
      console.log(`  ${tag}`);
      const { ctx, page, errors } = await open({ viewport: { width, height: 900 } });
      const url = lang === "en" ? base : `${base}${lang}/`;
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
      const r = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        lang: document.documentElement.lang,
        h1: document.querySelector("h1").textContent,
        broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src")),
      }));
      if (page.url() !== url) fail(`${tag}: 주소가 바뀜 ${page.url()}`);
      if (r.overflow > 0) fail(`${tag}: 가로 넘침 ${r.overflow}px`);
      if (r.lang !== Lang.htmlLang(lang)) fail(`${tag}: lang ${r.lang}`);
      if (r.h1 !== content[lang].hero.title) fail(`${tag}: H1`);
      if (r.broken.length) fail(`${tag}: 깨진 이미지 ${r.broken}`);
      for (const e of errors) fail(`${tag}: ${e}`);
      if (shotsDir) await page.screenshot({ path: join(shotsDir, `${lang}-${width}.png`), fullPage: true });
      await ctx.close();
    }
  }

  // 언어 메뉴: ko 페이지에서 Deutsch → /de/, 고른 언어를 기억해 /stepdose/가 /de/로, English를 고르면 다시 영어
  {
    const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 } });
    await page.goto(`${base}ko/`, { waitUntil: "networkidle" });
    await page.click("details.lang summary");
    if (shotsDir) await page.screenshot({ path: join(shotsDir, "menu-open-ko-390.png") });
    await page.click('details.lang a[data-lang="de"]');
    await page.waitForURL(`${base}de/`);
    if ((await page.evaluate(() => document.documentElement.lang)) !== "de") fail("메뉴 전환 뒤 lang");
    await page.goto(base, { waitUntil: "networkidle" });
    if (page.url() !== `${base}de/`) fail(`고른 언어 기억 안 됨: ${page.url()}`);
    await page.click("details.lang summary");
    await page.click('details.lang a[data-lang="en"]');
    await page.waitForURL(base);
    await page.goto(base, { waitUntil: "networkidle" });
    if (page.url() !== base) fail(`English를 골랐는데 다른 언어로 감: ${page.url()}`);
    await page.click("details.lang summary");
    await page.mouse.click(10, 600);
    if (await page.evaluate(() => document.querySelector("details.lang").open)) fail("메뉴 밖을 눌러도 안 닫힘");
    for (const e of errors) fail(`메뉴: ${e}`);
    await ctx.close();
  }

  // 옛 링크 ?lang=ko#pricing → /ko/#pricing (크롤러여도), 잘못된 값은 영어 그대로
  {
    const { ctx, page, errors } = await open({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${base}?lang=ko#pricing`, { waitUntil: "networkidle" });
    if (page.url() !== `${base}ko/#pricing`) fail(`?lang=ko 리디렉션: ${page.url()}`);
    await page.goto(`${base}?lang=xx`, { waitUntil: "networkidle" });
    if ((await page.evaluate(() => document.documentElement.lang)) !== "en") fail("?lang=xx는 영어여야 함");
    for (const e of errors) fail(`?lang: ${e}`);
    await ctx.close();
  }

  // 첫 방문 자동 감지: 사람(ja 브라우저)은 /ja/로, 자동화 브라우저(webdriver)·Googlebot UA는 영어 그대로
  {
    const human = await open({ human: true, viewport: { width: 1280, height: 900 }, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await human.page.goto(base, { waitUntil: "networkidle" });
    if (human.page.url() !== `${base}ja/`) fail(`자동 감지: ${human.page.url()}`);
    for (const e of human.errors) fail(`자동 감지: ${e}`);
    await human.ctx.close();
    const bot = await open({ viewport: { width: 1280, height: 900 }, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await bot.page.goto(base, { waitUntil: "networkidle" });
    if (bot.page.url() !== base) fail(`webdriver 브라우저가 영어 페이지에서 옮겨짐: ${bot.page.url()}`);
    await bot.ctx.close();
    const crawler = await open({ human: true, userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", viewport: { width: 1280, height: 900 }, locale: "de-DE", timezoneId: "Europe/Berlin" });
    await crawler.page.goto(base, { waitUntil: "networkidle" });
    if (crawler.page.url() !== base) fail(`Googlebot UA가 옮겨짐: ${crawler.page.url()}`);
    await crawler.ctx.close();
  }

  // JS를 끈 ko 페이지: 한국어 전문, 메뉴 링크로 이동 가능 (JS가 꺼지면 setTimeout이 돌지 않으므로 스크롤 대기 없이)
  {
    const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    await page.goto(`${base}ko/`, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => ({ h1: document.querySelector("h1").textContent, lang: document.documentElement.lang, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
    if (r.h1 !== content.ko.hero.title || r.lang !== "ko") fail(`JS 끔 ko: ${r.lang} ${r.h1}`);
    if (r.overflow > 0) fail("JS 끔 ko: 가로 넘침");
    if (shotsDir) await page.screenshot({ path: join(shotsDir, "nojs-ko-390.png"), fullPage: true });
    await page.click("details.lang summary");
    await page.click('details.lang a[data-lang="ja"]');
    await page.waitForURL(`${base}ja/`);
    for (const e of errors) fail(`JS 끔: ${e}`);
    await ctx.close();
  }
  await browser.close();
  console.log(`브라우저 검사: ${failures.length ? "실패" : "통과"}${shotsDir ? ` (스크린샷: ${shotsDir})` : ""}`);
}

if (failures.length) {
  console.error(failures.map((f) => `- ${f}`).join("\n"));
  process.exit(1);
}
console.log("모두 통과 (stepdose 홈페이지)");
