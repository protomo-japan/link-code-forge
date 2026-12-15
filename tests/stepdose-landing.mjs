// Stepdose 홈페이지(stepdose/index.html) 검사.
//
//   node tests/stepdose-landing.mjs
//     → 정적 검사: 9개 언어 문구 키가 영어와 같은지, 문구에 HTML 태그·금지어(상표 약 이름·계산기·체중 감량 수치)가 없는지,
//       canonical·hreflang, 정적 HTML이 en 문구와 같은지, 푸터 문서·참조 이미지가 대소문자까지 있는지, 용량 예산.
//
//   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8770/stepdose/ \
//   SHOTS_DIR=/tmp/shots node tests/stepdose-landing.mjs
//     → 브라우저 검사도 실행: en·ko·ja·de × 390·1440에서 가로 넘침, 깨진 이미지, 콘솔 오류, 4xx, 첫 화면 주소 유지,
//       언어 메뉴 전환(?lang= 저장), JS 꺼도 영어 본문.
import { readFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "stepdose");
const LANGS = ["en", "ko", "ja", "zh", "es", "de", "fr", "pt", "it"];
const SHOTS = ["01-home", "02-dose", "03-weight", "04-food", "05-visit"];
const SITE = "https://link.getcodeforge.dev/stepdose/";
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

// ── 문구 불러오기 ──
const sandbox = { window: {} };
for (const lang of LANGS) {
  if (!existsExact(`js/content/${lang}.js`)) {
    fail(`문구 파일 없음: ${lang}`);
    continue;
  }
  vm.runInNewContext(readFileSync(join(ROOT, `js/content/${lang}.js`), "utf8"), sandbox);
}
const content = sandbox.window.STEPDOSE_HOME || {};
const langBox = { window: {}, navigator: {}, URLSearchParams, localStorage: null, Intl };
vm.runInNewContext(readFileSync(join(ROOT, "js/lang.js"), "utf8"), langBox);
const Lang = langBox.window.StepdoseLang;

function leaves(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) => (v && typeof v === "object" ? leaves(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]));
}
const get = (obj, path) => path.split(".").reduce((n, k) => (n == null ? undefined : n[k]), obj);

// 키가 영어와 같은지·값이 빈 문자열이 아닌지
const enKeys = leaves(content.en || {}).map(([k]) => k);
if (enKeys.length < 100) fail(`영어 키가 너무 적음: ${enKeys.length}`);
for (const lang of LANGS) {
  if (!content[lang]) continue;
  const entries = leaves(content[lang]);
  const keys = new Set(entries.map(([k]) => k));
  for (const k of enKeys) if (!keys.has(k)) fail(`${lang}: 키 없음 ${k}`);
  for (const k of keys) if (!enKeys.includes(k)) fail(`${lang}: 영어에 없는 키 ${k}`);
  for (const [k, v] of entries) {
    if (typeof v !== "string" || !v.trim()) fail(`${lang}: 빈 값 ${k}`);
    else if (/[<>]/.test(v)) fail(`${lang}: 태그 문자 ${k}`); // 문구는 textContent로만 넣는다
  }
}
// 언어 목록이 lang.js와 같은지
if (Lang && [...Lang.SUPPORTED].sort().join() !== [...LANGS].sort().join()) fail(`lang.js SUPPORTED 불일치: ${Lang.SUPPORTED}`);

// ── 금지어: 상표 약 이름, 용량 계산기, 체중 감량 수치·약속 ──
const DRUG_NAMES = /wegovy|ozempic|mounjaro|zepbound|saxenda|victoza|trulicity|rybelsus|byetta|bydureon|위고비|오젬픽|마운자로|젭바운드|삭센다|ウゴービ|オゼンピック|マンジャロ|诺和泰|司美格鲁肽注射液/i;
const CALCULATOR = /calculat|계산기|計算機|计算器|calculadora|rechner|calculateur|calcolatrice/i;
const WEIGHT_LOSS = /lose\s+\d|\d+(\.\d+)?\s*(lb|lbs|kg|pounds|%)\s+(less|lost|down|weniger|en moins|de menos|in meno)|\d+\s*(kg|lb)\s*감량|감량\s*\d|痩せ|瘦\s*\d|guaranteed|보장|guarantee/i;
const FAKE_SOCIAL = /\d[\d,.]*\s*(\+\s*)?(downloads|users|reviews|ratings)|★|⭐|4\.\d\s*(stars|\/\s*5)/i;
const BANNED = [["상표 약 이름", DRUG_NAMES], ["계산기", CALCULATOR], ["체중 감량 수치", WEIGHT_LOSS], ["가짜 평점·다운로드", FAKE_SOCIAL]];
for (const lang of LANGS) {
  for (const [k, v] of leaves(content[lang] || {})) {
    for (const [name, re] of BANNED) if (re.test(v)) fail(`${lang}.${k}: ${name} — ${v}`);
  }
}
const html = readFileSync(join(ROOT, "index.html"), "utf8");
for (const [name, re] of BANNED) if (re.test(html)) fail(`index.html: ${name}`);
// 분석·추적 스크립트·외부 요청 없음
if (/posthog|gtag|googletagmanager|analytics|plausible|umami|segment\.|hotjar/i.test(html)) fail("index.html: 추적 스크립트");
for (const m of html.matchAll(/<(?:script|link|img)[^>]+(?:src|href)="(https?:)?\/\/[^"]+"/g)) {
  if (!/rel="(canonical|alternate)"/.test(m[0])) fail(`외부 리소스: ${m[0].slice(0, 80)}`);
}

// ── canonical·hreflang·OG ──
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`)) || [])[1];
const canon = [...html.matchAll(/<link rel="canonical"[^>]*>/g)];
if (canon.length !== 1 || attr(canon[0][0], "href") !== SITE) fail("canonical");
const alternates = Object.fromEntries([...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(([t]) => [attr(t, "hreflang"), attr(t, "href")]));
for (const lang of LANGS) {
  const code = Lang ? Lang.htmlLang(lang) : lang;
  if (alternates[code] !== `${SITE}?lang=${lang}`) fail(`hreflang ${code}: ${alternates[code]}`);
}
if (alternates["x-default"] !== SITE) fail("hreflang x-default");
if (Object.keys(alternates).length !== LANGS.length + 1) fail(`hreflang 개수 ${Object.keys(alternates).length}`);
for (const prop of ["og:title", "og:description", "og:url", "og:image", "og:image:alt", "twitter:card", "twitter:image"]) {
  if (!new RegExp(`(property|name)="${prop}"\\s+content="[^"]+"`).test(html)) fail(`메타 없음: ${prop}`);
}
const og = (html.match(/property="og:image" content="([^"]+)"/) || [])[1] || "";
if (!og.startsWith(SITE) || !existsExact(og.slice(SITE.length))) fail(`og:image 파일 없음: ${og}`);
else {
  const png = readFileSync(join(ROOT, og.slice(SITE.length)));
  const [w, h, colorType] = [png.readUInt32BE(16), png.readUInt32BE(20), png[25]];
  if (w !== 1200 || h !== 630) fail(`og:image 크기 ${w}×${h}`);
  if (colorType !== 2) fail(`og:image 알파 채널 있음(color type ${colorType})`);
}
if (!/"@type": "MobileApplication"/.test(html) || /aggregateRating|ratingValue|reviewCount/.test(html)) fail("JSON-LD");

// ── 정적 HTML = en 문구(JS를 꺼도 영어 전문) ──
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const seen = new Set();
for (const m of html.matchAll(/<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
  const [, , key, text] = m;
  seen.add(key);
  const en = get(content.en || {}, key);
  if (typeof en !== "string") fail(`data-i18n 키가 문구에 없음: ${key}`);
  else if (decode(text) !== en) fail(`정적 HTML ≠ en: ${key}\n    html: ${JSON.stringify(decode(text))}\n    en:   ${JSON.stringify(en)}`);
}
const allI18n = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
for (const key of allI18n) if (!seen.has(key)) fail(`data-i18n 요소 안에 태그가 있음(textContent로 지워진다): ${key}`);
for (const m of html.matchAll(/<img[^>]*>/g)) {
  const key = attr(m[0], "data-i18n-alt");
  if (key && decode(attr(m[0], "alt") || "") !== get(content.en || {}, key)) fail(`alt ≠ en: ${key}`);
}
for (const m of html.matchAll(/aria-label="([^"]*)" data-i18n-aria="([^"]+)"/g)) {
  if (m[1] !== get(content.en || {}, m[2])) fail(`aria-label ≠ en: ${m[2]}`);
}
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
if (decode(title || "") !== content.en?.meta?.title) fail("title ≠ en meta.title");
const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1];
if (decode(desc || "") !== content.en?.meta?.description) fail("description ≠ en meta.description");
// 화면에 쓰는 키가 모두 정적 HTML에 있는지(meta 제외)
const usedKeys = new Set([...allI18n, ...[...html.matchAll(/data-i18n-(?:alt|aria)="([^"]+)"/g)].map((m) => m[1])]);
for (const k of enKeys) if (!k.startsWith("meta.") && !usedKeys.has(k)) fail(`쓰지 않는 문구 키: ${k}`);

// 비영어 문구가 영어 그대로 남지 않았는지(상표 문장·저작권·짧은 낱말은 예외)
const SAME_OK = /^(footer\.(trademark|copy)|nav\.faq|pricing\.(free|premium)\.price|pricing\.premium\.(priceSr|alt|altSr)|features\.premiumTag|pricing\.premium\.name|more\.items\.5\.title|pricing\.premium\.items\.3)$/;
for (const lang of LANGS.filter((l) => l !== "en" && content[l])) {
  for (const [k, v] of leaves(content[lang])) if (v === get(content.en, k) && v.length > 10 && !SAME_OK.test(k)) fail(`${lang}: 영어 그대로 ${k}`);
}

// ── 링크·파일 ──
for (const doc of ["privacy", "term", "support", "delete"]) {
  if (!new RegExp(`data-doc="${doc}" href="${doc}/"`).test(html)) fail(`푸터 링크 없음: ${doc}`);
  if (!existsExact(`${doc}/index.html`)) fail(`푸터 문서 없음: ${doc}/index.html`);
}
if (!html.includes('href="mailto:admin@getcodeforge.dev"')) fail("연락처 메일 없음");
const appLinks = [...html.matchAll(/href="(https:\/\/apps\.apple\.com[^"]*)"/g)].map((m) => m[1]);
if (!appLinks.length || appLinks.some((u) => u !== "https://apps.apple.com/app/id6790291712")) fail(`App Store 링크: ${appLinks}`);
if (/play\.google\.com|google-play.*\.svg/i.test(html)) fail("Google Play 배지·링크가 있음(출시 전)");

const refs = new Set();
for (const m of html.matchAll(/(?:src|href)="([^"#:?]+)(?:\?[^"]*)?"/g)) if (!m[1].endsWith("/")) refs.add(m[1]);
for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) refs.add(part.trim().split(/\s+/)[0]);
const css = readFileSync(join(ROOT, "css/landing.css"), "utf8");
for (const m of css.matchAll(/url\("\.\.\/([^"]+)"\)/g)) refs.add(m[1]);
for (const lang of LANGS) {
  for (const shot of SHOTS) refs.add(`img/${lang}/${shot}.webp`).add(`img/${lang}/${shot}-320.webp`);
}
const landingJs = readFileSync(join(ROOT, "js/landing.js"), "utf8");
const badgeMap = Object.fromEntries([...landingJs.matchAll(/(\w+): "([a-z]{2}-[a-z]{2})"/g)].map((m) => [m[1], m[2]]));
for (const lang of LANGS) {
  if (!badgeMap[lang]) fail(`배지 매핑 없음: ${lang}`);
  else refs.add(`img/badges/${badgeMap[lang]}.svg`);
}
for (const rel of refs) if (!existsExact(rel)) fail(`파일 없음(대소문자 포함): ${rel}`);
// 스크립트 순서·innerHTML 금지
if (html.indexOf('src="js/lang.js') > html.indexOf('src="js/landing.js')) fail("lang.js가 landing.js보다 뒤에 있음");
if (/innerHTML|insertAdjacentHTML|document\.write|eval\(/.test(landingJs)) fail("landing.js가 HTML 문자열을 넣음");
// 첫 화면에서는 주소를 바꾸지 않는다(옛 /cadence/ → /stepdose/ 리디렉션 검사와 맞춤): replaceState는 onPick 안에서만
const pickBody = landingJs.slice(landingJs.indexOf("function onPick"), landingJs.indexOf("function start"));
if ((landingJs.match(/replaceState/g) || []).length !== 1 || !pickBody.includes("replaceState")) fail("replaceState가 메뉴 선택 밖에서 쓰임");

// 이 폴더 어디에도 옛 이름이 없어야 한다(stepdose.mjs와 같은 규칙 — 새 파일도 포함)
for (const rel of ["index.html", "css/landing.css", "js/landing.js", ...LANGS.map((l) => `js/content/${l}.js`)]) {
  readFileSync(join(ROOT, rel), "utf8").split("\n").forEach((line, i) => {
    if (/cadence|케이던스|ケイデンス|카덴스/i.test(line)) fail(`${rel}:${i + 1}: 옛 이름`);
  });
}

// ── 용량 예산 ──
const gz = (rel) => gzipSync(readFileSync(join(ROOT, rel))).length;
const size = (rel) => statSync(join(ROOT, rel)).size;
const KB = 1024;
if (gz("index.html") > 25 * KB) fail(`HTML gzip ${gz("index.html")}B > 25KB`);
if (gz("css/landing.css") > 15 * KB) fail(`CSS gzip ${gz("css/landing.css")}B > 15KB`);
const jsGz = gz("js/lang.js") + gz("js/landing.js") + Math.max(...LANGS.map((l) => gz(`js/content/${l}.js`)));
if (jsGz > 25 * KB) fail(`JS gzip ${jsGz}B > 25KB`);
for (const lang of LANGS) {
  for (const shot of SHOTS) {
    if (size(`img/${lang}/${shot}.webp`) > 110 * KB) fail(`${lang}/${shot}.webp > 110KB`);
    if (size(`img/${lang}/${shot}-320.webp`) > 45 * KB) fail(`${lang}/${shot}-320.webp > 45KB`);
  }
}
// 첫 화면(영어, 모바일): HTML·CSS·JS + 위쪽 이미지(아이콘·배지·히어로 캡처 320)
const firstView = ["index.html", "css/landing.css", "js/lang.js", "js/landing.js", "img/app-icon.png", "img/badges/en-us.svg", "img/icons/globe.svg", "img/icons/down.svg", "img/en/01-home-320.webp", "img/en/03-weight-320.webp", "img/favicon-32.png"]
  .reduce((n, rel) => n + gz(rel), 0);
if (firstView > 250 * KB) fail(`첫 화면 ${firstView}B > 250KB`);
// 페이지 전체(영어, 데스크톱 640w 캡처 기준)
const pageAll = [...refs].filter((r) => !/^img\/(?!en\/)[a-z]{2}\//.test(r) && !/-320\.webp$/.test(r) && !/^img\/badges\/(?!en-us)/.test(r) && !/\.(css|js)$/.test(r)).reduce((n, rel) => n + size(rel), 0) + gz("css/landing.css") + jsGz;
if (pageAll > 900 * KB) fail(`페이지 전체 ${pageAll}B > 900KB`);

console.log(`정적 검사: ${failures.length ? "실패" : "통과"} (키 ${enKeys.length}개 × ${LANGS.length}개 언어, 첫 화면 ${(firstView / KB).toFixed(0)}KB, 전체 ${(pageAll / KB).toFixed(0)}KB)`);

// ── 브라우저 검사 ──
if (process.env.PLAYWRIGHT_MODULE) {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE);
  const base = process.env.BASE_URL || "http://127.0.0.1:8770/stepdose/";
  const shotsDir = process.env.SHOTS_DIR;
  if (shotsDir) mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch();
  const open = async (opts = {}) => {
    const ctx = await browser.newContext({ deviceScaleFactor: 1, locale: "en-US", timezoneId: "America/New_York", reducedMotion: "reduce", ...opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    page.on("request", (r) => !r.url().startsWith(new URL(base).origin) && !r.url().startsWith("data:") && errors.push(`외부 요청 ${r.url()}`));
    return { ctx, page, errors };
  };
  // lazy 이미지까지 불러오게 끝까지 스크롤한 뒤 모두 끝날 때까지(최대 10초) 기다린다. 못 끝나면 아래 "깨진 이미지"로 잡힌다.
  const loadAll = async (page) => {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
  };

  for (const lang of ["en", "ko", "ja", "de"]) {
    for (const width of [390, 1440]) {
      const { ctx, page, errors } = await open({ viewport: { width, height: 900 } });
      await page.goto(`${base}?lang=${lang}`, { waitUntil: "networkidle" });
      await loadAll(page);
      const r = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        lang: document.documentElement.lang,
        h1: document.querySelector("h1").textContent,
        title: document.title,
        broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src")),
        shot: document.querySelector("img[data-shot]").getAttribute("src"),
        badge: document.getElementById("store-badge").getAttribute("src"),
        doc: document.querySelector('a[data-doc="privacy"]').getAttribute("href"),
        select: document.getElementById("lang-select").value,
        search: location.search,
      }));
      const c = content[lang];
      const tag = `${lang}@${width}`;
      console.log(`  ${tag}`);
      if (r.overflow > 0) fail(`${tag}: 가로 넘침 ${r.overflow}px`);
      if (r.lang !== Lang.htmlLang(lang)) fail(`${tag}: html lang ${r.lang}`);
      if (r.h1 !== c.hero.title) fail(`${tag}: H1 ${r.h1}`);
      if (r.title !== c.meta.title) fail(`${tag}: title`);
      if (r.broken.length) fail(`${tag}: 깨진 이미지 ${r.broken}`);
      if (r.shot !== `img/${lang}/01-home.webp`) fail(`${tag}: 캡처 ${r.shot}`);
      if (!r.badge.endsWith(`${badgeMap[lang]}.svg`)) fail(`${tag}: 배지 ${r.badge}`);
      if (r.doc !== (lang === "en" ? "privacy/" : `privacy/?lang=${lang}`) && r.doc !== `privacy/?lang=${lang}`) fail(`${tag}: 문서 링크 ${r.doc}`);
      if (r.select !== lang) fail(`${tag}: 메뉴 값 ${r.select}`);
      for (const e of errors) fail(`${tag}: ${e}`);
      if (shotsDir) await page.screenshot({ path: join(shotsDir, `${lang}-${width}.png`), fullPage: true });
      await ctx.close();
    }
  }

  // 첫 화면은 주소를 그대로 두고, 메뉴로 고르면 ?lang=을 붙이고 다음 방문에도 유지
  {
    const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 }, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await page.goto(base, { waitUntil: "networkidle" });
    if (page.url() !== base) fail(`첫 화면 주소가 바뀜: ${page.url()}`);
    if ((await page.evaluate(() => document.documentElement.lang)) !== "ja") fail("ja 브라우저 자동 감지 실패");
    await page.selectOption("#lang-select", "fr");
    await page.waitForFunction(() => document.documentElement.lang === "fr");
    if (!page.url().endsWith("?lang=fr")) fail(`메뉴 선택 뒤 주소: ${page.url()}`);
    if ((await page.locator("h1").textContent()) !== content.fr.hero.title) fail("fr 전환 H1");
    if ((await page.locator("#lang-code").textContent()) !== "FR") fail("모바일 언어 코드 표시");
    await page.selectOption("#lang-select", "en");
    await page.waitForFunction(() => document.documentElement.lang === "en");
    if ((await page.locator("h1").textContent()) !== content.en.hero.title) fail("en으로 되돌림 H1");
    await page.goto(base, { waitUntil: "networkidle" });
    if ((await page.evaluate(() => document.documentElement.lang)) !== "en") fail("고른 언어가 재방문에 유지되지 않음");
    for (const e of errors) fail(`메뉴 전환: ${e}`);
    await ctx.close();
  }

  // 옛 주소 /cadence/ → /stepdose/ 로 그대로 도착(첫 화면 replaceState 없음)
  {
    const { ctx, page, errors } = await open({ viewport: { width: 1280, height: 900 }, locale: "de-DE" });
    await page.goto(new URL("../cadence/", base).href, { waitUntil: "networkidle" });
    if (page.url() !== base) fail(`리디렉션 도착 주소: ${page.url()}`);
    if ((await page.evaluate(() => document.documentElement.lang)) !== "de") fail("리디렉션 뒤 de 감지");
    for (const e of errors) fail(`리디렉션: ${e}`);
    await ctx.close();
  }

  // JS를 꺼도 영어 전문 (JS가 꺼져도 page.evaluate는 동작한다 — 페이지 스크립트만 꺼짐)
  {
    const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false, locale: "ko-KR" });
    await page.goto(base, { waitUntil: "networkidle" });
    // (스크롤 대기는 쓰지 않는다: JS가 꺼지면 setTimeout이 돌지 않는다)
    const r = await page.evaluate(() => ({ h1: document.querySelector("h1").textContent, faq: document.querySelectorAll("details").length, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth })).catch(() => null);
    // evaluate는 JS가 꺼져도 동작한다(페이지 스크립트만 꺼짐)
    if (!r || r.h1 !== content.en.hero.title) fail(`JS 끔: H1 ${r && r.h1}`);
    if (r && r.overflow > 0) fail("JS 끔: 가로 넘침");
    for (const e of errors) fail(`JS 끔: ${e}`);
    if (shotsDir) await page.screenshot({ path: join(shotsDir, "nojs-390.png"), fullPage: true });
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
