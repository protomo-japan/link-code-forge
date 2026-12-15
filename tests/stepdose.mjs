// Stepdose 페이지(stepdose/) + 옛 주소 리디렉션(cadence/) 검사.
//
//   node tests/stepdose.mjs
//     → 정적 검사: 삭제 안내 9개 언어 문구 키·자리표시가 같은지, 모든 언어 본문에 id="data" 등이 있는지,
//       index.html의 정적 영어 본문이 buildArticle("en")과 같은지, 언어 결정 규칙, 리디렉션이 검색어·해시를
//       그대로 넘기는지, stepdose/에 "Cadence"·약 상표명이 없는지, legal.js가 다른 문서 내용 없이도 도는지.
//
//   node tests/stepdose.mjs --write
//     → delete/index.html의 정적 영어 본문을 delete-content.js 기준으로 다시 쓴다.
//
//   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8765/ \
//   SHOTS_DIR=/tmp/shots node tests/stepdose.mjs
//     → 브라우저 검사도 실행(BASE_URL은 저장소 루트): 리디렉션(#data·?lang 유지, JS 꺼도 이동),
//       9개 언어 × 1280·390 가로 넘침·콘솔 오류, 언어 자동 결정, 칩 전환 뒤 해시 유지, 법률 페이지 오류.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = join(REPO, "stepdose");
const LANGS = ["en", "ko", "ja", "zh", "es", "de", "fr", "pt", "it"];
const failures = [];
const fail = (msg) => failures.push(msg);
const read = (p) => readFileSync(join(REPO, p), "utf8");

function sandbox(extra = {}) {
  return { window: {}, navigator: {}, URLSearchParams, URL, Intl, console, ...extra };
}
function load(file, box) {
  vm.runInNewContext(read(file), box, { filename: file });
  return box;
}

// ── 삭제 안내 문구 ──
const box = sandbox();
load("stepdose/js/lang.js", box);
load("stepdose/js/delete-content.js", box);
load("stepdose/js/delete.js", box);
const { StepdoseLang: Lang, StepdoseDelete: Del, STEPDOSE_DELETE: content, STEPDOSE_DELETE_FACTS: facts } = box.window;

const tokens = (s) => [...new Set(s.match(/\{[A-Z_]+\}/g) || [])].sort().join(",");
const enKeys = Object.keys(content.en);
if (JSON.stringify(Object.keys(content).sort()) !== JSON.stringify([...LANGS].sort()))
  fail(`삭제 안내 언어 목록이 다름: ${Object.keys(content)}`);
for (const lang of LANGS) {
  const t = content[lang];
  if (!t) continue;
  const keys = Object.keys(t);
  for (const k of enKeys) if (!(k in t)) fail(`${lang}: 키 없음 ${k}`);
  for (const k of keys) if (!enKeys.includes(k)) fail(`${lang}: 영어에 없는 키 ${k}`);
  for (const k of keys) {
    const v = t[k];
    if (typeof v !== "string" || !v.trim()) {
      fail(`${lang}: 빈 문구 ${k}`);
      continue;
    }
    const tags = (v.match(/<\/?([a-z0-9]+)/gi) || []).map((x) => x.replace(/[</]/g, "").toLowerCase());
    if (tags.some((tag) => tag !== "strong")) fail(`${lang}: <strong> 말고 다른 태그 ${k}`);
    if ((v.match(/<strong>/g) || []).length !== (v.match(/<\/strong>/g) || []).length) fail(`${lang}: <strong> 짝이 안 맞음 ${k}`);
    // 자리표시({N_SENTRY}·{EMAIL} 등)를 번역에서 빠뜨리거나 더하지 않았는지
    if (tokens(v) !== tokens(content.en[k])) fail(`${lang}: 자리표시가 영어와 다름 ${k}: ${tokens(v)} / ${tokens(content.en[k])}`);
    if (lang !== "en" && v === content.en[k] && v.length > 12) fail(`${lang}: 영어 그대로 ${k}`);
  }
}
// 연락 메일은 한 곳(FACTS)에만
if ((read("stepdose/js/delete-content.js").match(/admin@getcodeforge\.dev/g) || []).length !== 1)
  fail("delete-content.js에 연락 메일이 FACTS 한 곳에만 있어야 함");
if (facts.email !== "admin@getcodeforge.dev") fail(`연락 메일 ${facts.email}`);
for (const key of ["N_BACKUP", "N_SENTRY", "N_ANTHROPIC", "N_EMAIL", "N_AUTHLOG"])
  if (!(key in facts.retention)) fail(`FACTS.retention에 ${key} 없음`);
const usedTokens = new Set(Object.values(content.en).flatMap((v) => v.match(/\{N_[A-Z]+\}/g) || []).map((x) => x.slice(1, -1)));
for (const key of usedTokens) if (!(key in facts.retention)) fail(`문구가 쓰는 ${key}가 FACTS.retention에 없음`);
// 문서에만 있던 두 가지(시안엔 없음): 로그인 보안 기록 줄, 직접 추가한 증상 이름
if (!/security/i.test(content.en.authWhat)) fail("보관 표에 로그인 보안 기록 줄 없음");
if (!/custom symptom names you added/.test(content.en.deletedRecords)) fail("지워지는 것에 '직접 추가한 증상 이름' 없음");
// 제3자: RevenueCat 구독 기록은 앱 1.1 이상에서 앱 삭제로, 그 전 버전은 메일 요청으로 지운다. Sentry는 자동 삭제({N_SENTRY})
for (const lang of LANGS) {
  const v = content[lang].deletedProviders;
  if (!/RevenueCat/.test(v) || !/1\.1/.test(v) || !/\{EMAIL\}/.test(v)) fail(`${lang}: deletedProviders에 RevenueCat·1.1·메일 요청이 없음`);
}
if (!/\{N_SENTRY\}/.test(content.en.crashHow)) fail("crashHow에 {N_SENTRY} 없음");
// 보관 기간: 2026-12-15 대시보드 확인값 + N_EMAIL(사용자 결정, 요청 처리 뒤 30일)
const RETENTION = { N_BACKUP: 8, N_SENTRY: 30, N_ANTHROPIC: 30, N_AUTHLOG: 7, N_EMAIL: 30 };
for (const [key, want] of Object.entries(RETENTION)) if (facts.retention[key] !== want) fail(`FACTS.retention.${key} = ${facts.retention[key]}, 기대 ${want}`);
// 모든 보관 기간이 채워져 있어야 한다(null이면 "{N_…}"가 그대로 공개된다)
for (const [key, v] of Object.entries(facts.retention)) if (!Number.isInteger(v) || v <= 0) fail(`FACTS.retention.${key}가 비어 있음: ${v}`);

// 모든 언어 본문에 필수 구역이 있는지
const REQUIRED_IDS = ["in-app", "request", "deleted", "kept", "timeline", "subscription", "guest", "data"];
for (const lang of LANGS) {
  const html = Del.buildArticle(lang);
  for (const id of REQUIRED_IDS) if ((html.match(new RegExp(`id="${id}"`, "g")) || []).length !== 1) fail(`${lang}: id="${id}"가 정확히 하나가 아님`);
  if (/\bundefined\b|\bnull\b|\{(?!N_)[A-Z_]+\}/.test(html)) fail(`${lang}: 채워지지 않은 값이 본문에 있음`);
  // 보관 기간 자리표시({N_…})는 하나도 남으면 안 된다
  for (const [token] of html.matchAll(/\{N_[A-Z_]*\}?/g)) fail(`${lang}: 채우지 않은 자리표시 ${token}`);
  const mailtos = html.match(/href="mailto:[^"]+"/g) || [];
  if (mailtos.length < 3) fail(`${lang}: mailto 링크가 ${mailtos.length}개`);
  for (const m of mailtos) if (!m.startsWith('href="mailto:admin@getcodeforge.dev')) fail(`${lang}: mailto 주소 ${m}`);
  const sub = html.match(/mailto:[^?"]+\?subject=([^&]+)&amp;body=/);
  if (!sub || decodeURIComponent(sub[1]) !== content[lang].mailSubjectFull) fail(`${lang}: mailto 제목이 그 언어 제목이 아님`);
}

// 정적 영어 본문 = buildArticle("en")
{
  const file = "stepdose/delete/index.html";
  const html = read(file);
  // 정적 영어 본문에도 자리표시가 남으면 안 된다
  if (!process.argv.includes("--write") && /\{N_/.test(html)) fail("delete/index.html에 {N_ 자리표시가 남아 있음");
  const re = /<!-- static:start -->[\s\S]*<!-- static:end -->/;
  const want = `<!-- static:start -->${Del.buildArticle("en")}<!-- static:end -->`;
  if (process.argv.includes("--write")) {
    writeFileSync(join(REPO, file), html.replace(re, () => want));
    console.log(`다시 씀: ${file}`);
  } else if ((html.match(re) || [""])[0] !== want) {
    fail(`${file}: 정적 영어 본문이 delete-content.js와 다름 → node tests/stepdose.mjs --write`);
  }
  const now = read(file);
  if (!now.includes('id="data"')) fail(`${file}: 정적 HTML에 id="data" 없음`);
  if (!now.includes('<link rel="canonical" href="https://link.getcodeforge.dev/stepdose/delete/" />')) fail(`${file}: canonical`);
  for (const lang of LANGS) {
    const hreflang = Lang.htmlLang(lang);
    if (!now.includes(`hreflang="${hreflang}" href="https://link.getcodeforge.dev/stepdose/delete/?lang=${lang}"`)) fail(`${file}: hreflang ${hreflang}`);
  }
  if (!now.includes('hreflang="x-default"')) fail(`${file}: x-default`);
}

// ── 언어 결정 ──
const matchCases = {
  "ko-KR": "ko", en: "en", "zh-CN": "zh", "zh-TW": "zh", "zh-Hant-HK": "zh", "pt-BR": "pt", "pt-PT": "pt",
  it: "it", "de-CH": "de", "fr-CA": "fr", "es-419": "es", ru: null, "<script>": null, "": null, undefined: null,
};
for (const [input, want] of Object.entries(matchCases)) {
  const arg = input === "undefined" ? undefined : input;
  if (Lang.matchLang(arg) !== want) fail(`matchLang(${input}) = ${Lang.matchLang(arg)}, 기대 ${want}`);
}
if (Lang.htmlLang("zh") !== "zh-Hans" || Lang.htmlLang("pt") !== "pt") fail("htmlLang");
const autoCases = [
  [["ko-KR"], "Asia/Seoul", "ko"], [["en-US"], "America/New_York", "en"], [["en-US"], "Asia/Seoul", "en"],
  [["pt-BR"], "America/Sao_Paulo", "pt"], [["it-IT"], "Europe/Rome", "it"], [["zh-TW"], "Asia/Taipei", "zh"],
  [["it-CH"], "Europe/Zurich", "it"], [["rm-CH"], "Europe/Zurich", "de"], [["ru-RU"], "Europe/Lisbon", "pt"],
  [["ru-RU"], "Europe/Rome", "it"], [["nl-BR"], "UTC", "pt"], [["nl-IT"], undefined, "it"], [["ca-ES"], "Europe/Madrid", "es"],
  [["ru"], "America/Argentina/Cordoba", "es"], [["ru-RU", "ja-JP"], "Europe/Moscow", "ja"], [[], undefined, "en"], [[undefined], null, "en"],
];
for (const [langs, tz, want] of autoCases) {
  const got = Lang.autoLang(langs, tz);
  if (got !== want) fail(`autoLang(${JSON.stringify(langs)}, ${tz}) = ${got}, 기대 ${want}`);
}
// ?lang= 우선, 잘못된 값은 무시, 옛 키 cadence-lang은 지운다
{
  const store = new Map([["cadence-lang", "es"]]);
  const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
  const b = sandbox();
  b.window = { localStorage, navigator: { languages: ["ko-KR"] }, location: { search: "" } };
  load("stepdose/js/lang.js", b);
  const L = b.window.StepdoseLang;
  const cases = [["?lang=ja", "ja"], ["?lang=zh", "zh"], ["?lang=%3Cimg%3E", "ko"], ["?lang=ru", "ko"], ["", "ko"]];
  for (const [search, want] of cases) if (L.detect(search) !== want) fail(`detect(${search}) = ${L.detect(search)}, 기대 ${want}`);
  if (store.has("cadence-lang")) fail("옛 키 cadence-lang이 남아 있음");
  if (store.has(L.CHOICE_KEY)) fail("자동 결정·?lang인데 저장됨");
  L.saveChoice("de");
  if (L.detect("") !== "de" || L.detect("?lang=it") !== "it") fail("직접 고른 언어(de)·?lang 우선순위");
  L.saveChoice("<x>");
  if (store.get(L.CHOICE_KEY) !== "de") fail("지원하지 않는 언어를 저장함");
  const u = L.urlWithLang("https://link.getcodeforge.dev/stepdose/delete/?lang=en&x=1#data", "ko");
  if (u !== "https://link.getcodeforge.dev/stepdose/delete/?lang=ko&x=1#data") fail(`urlWithLang이 해시를 잃음: ${u}`);
  // 상대 주소(본문 data-keep-lang 링크)도 상대 주소 그대로, 해시 유지
  for (const [href, want] of [
    ["../delete/#data", "../delete/?lang=ko#data"],
    ["../delete/", "../delete/?lang=ko"],
    ["../term/?lang=en", "../term/?lang=ko"],
  ]) if (L.urlWithLang(href, "ko") !== want) fail(`urlWithLang(${href}) = ${L.urlWithLang(href, "ko")}, 기대 ${want}`);
  if (L.SUPPORTED.some((l) => !L.LABELS[l])) fail("Lang.LABELS에 빠진 언어");
}

// ── 옛 주소 리디렉션(cadence/*) ──
const STUBS = {
  "cadence/index.html": "/stepdose/",
  "cadence/privacy/index.html": "/stepdose/privacy/",
  "cadence/support/index.html": "/stepdose/support/",
  "cadence/term/index.html": "/stepdose/term/",
  "cadence/delete/index.html": "/stepdose/delete/",
};
if (readdirSync(join(REPO, "cadence"), { recursive: true }).filter((f) => statSync(join(REPO, "cadence", f)).isFile()).sort().join() !==
    Object.keys(STUBS).map((p) => relative("cadence", p)).sort().join())
  fail("cadence/에 리디렉션 말고 다른 파일이 있음");
for (const [file, target] of Object.entries(STUBS)) {
  const html = read(file);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (scripts.length !== 2) {
    fail(`${file}: 인라인 스크립트가 2개가 아님`);
    continue;
  }
  if (html.indexOf("<script>") > html.indexOf("http-equiv")) fail(`${file}: JS 리디렉션이 meta refresh보다 먼저 와야 함`);
  if (!html.includes(`<noscript><meta http-equiv="refresh" content="0; url=${target}" /></noscript>`)) fail(`${file}: meta refresh 대체 없음`);
  if (!html.includes(`<link rel="canonical" href="https://link.getcodeforge.dev${target}" />`)) fail(`${file}: canonical`);
  if (!html.includes(`>link.getcodeforge.dev${target}</a>`) || !/Moved to/.test(html)) fail(`${file}: 보이는 "Moved to" 링크 없음`);
  for (const [search, hash] of [["", ""], ["?lang=ko", "#data"], ["", "#data"], ["?lang=ja&x=1", ""], ["?q=%22%3E%3Cscript%3E", "#x"]]) {
    let replaced = null;
    const link = { href: target };
    const location = { search, hash, replace: (u) => (replaced = u) };
    vm.runInNewContext(scripts[0], { location });
    vm.runInNewContext(scripts[1], { location, document: { getElementById: (id) => (id === "moved-link" ? link : null) } });
    if (replaced !== `${target}${search}${hash}`) fail(`${file}: ${search}${hash} → ${replaced}`);
    if (link.href !== `${target}${search}${hash}`) fail(`${file}: 보이는 링크 ${link.href}`);
  }
}

// ── stepdose/에 옛 이름·상표명 없음 ──
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
// 옛 언어 키를 지우는 코드 한 줄만 허용(사용자에게 보이지 않음)
const ALLOW_CADENCE = [/LEGACY_KEYS = \["cadence-lang"\]/, /읽지 않고 지운다/];
const DRUG_NAMES = /wegovy|ozempic|mounjaro|zepbound|saxenda|victoza|trulicity|rybelsus|byetta|위고비|오젬픽|마운자로|젭바운드|삭센다|ウゴービ|オゼンピック|マンジャロ/i;
for (const file of walk(ROOT).filter((f) => /\.(html|js|css|svg)$/.test(f))) {
  const rel = relative(REPO, file);
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    if (/cadence|케이던스|ケイデンス|카덴스/i.test(line) && !ALLOW_CADENCE.some((re) => re.test(line))) fail(`${rel}:${i + 1}: 옛 이름 Cadence`);
    if (DRUG_NAMES.test(line)) fail(`${rel}:${i + 1}: 약 상표명`);
    if (/>\s*CD\s*</.test(line)) fail(`${rel}:${i + 1}: 옛 "CD" 아이콘 글자`);
    if (/posthog/i.test(line)) fail(`${rel}:${i + 1}: 더 이상 쓰지 않는 분석 서비스 이름(PostHog)`);
  });
}
for (const file of ["index.html", "README.md", "js/products.js", ...Object.keys(STUBS)]) {
  if (DRUG_NAMES.test(read(file))) fail(`${file}: 약 상표명`);
}

// ── 법률·지원 문서 ──
const legalBox = sandbox();
for (const f of ["privacy-content.js", "terms-content.js", "support-content.js"]) load(`stepdose/js/${f}`, legalBox);
const legal = legalBox.window.STEPDOSE_LEGAL;
for (const doc of ["privacy", "terms", "support"]) {
  for (const lang of ["ko", "en", "ja", "zh", "es"]) {
    const d = legal[doc]?.[lang];
    if (!d) {
      fail(`${doc}: ${lang} 없음`);
      continue;
    }
    if (!/Stepdose/.test(d.pageTitle)) fail(`${doc}/${lang}: 제목에 Stepdose 없음`);
    if (!d.navLabel) fail(`${doc}/${lang}: navLabel 없음`);
  }
}
// 지원 페이지: 앱엔 이메일 로그인이 없다(Google·Apple·게스트). 삭제 안내 링크가 있다.
for (const lang of ["ko", "en", "ja", "zh", "es"]) {
  const html = legal.support[lang].html;
  if (/이메일로 로그인|·이메일로|or email enables|メールでログイン|・メール|或电子邮件登录|o correo,/.test(html)) fail(`support/${lang}: 이메일 로그인 문구`);
  if (!/href="\.\.\/delete\/" data-keep-lang/.test(html)) fail(`support/${lang}: 삭제 안내 링크 없음`);
  if (/index\.html/.test(html)) fail(`support/${lang}: index.html 링크가 남아 있음`);
  for (const doc of ["term", "privacy"])
    if (!html.includes(`href="../${doc}/" data-keep-lang`)) fail(`support/${lang}: ${doc} 링크에 data-keep-lang 없음`);
}
for (const [doc, contentFile] of [["privacy", "privacy-content.js"], ["support", "support-content.js"], ["term", "terms-content.js"]]) {
  const html = read(`stepdose/${doc}/index.html`);
  if (!html.includes('id="delete-doc-link" href="../delete/"')) fail(`${doc}: 푸터에 삭제 안내 링크 없음`);
  // JS가 꺼지면 본문이 비므로 삭제 안내·메일 주소를 noscript로 보여 준다
  const ns = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
  if (!ns || !ns[1].includes('href="/stepdose/delete/"') || !ns[1].includes("admin@getcodeforge.dev")) fail(`${doc}: noscript 안내 없음`);
  const order = ["../js/lang.js?v=", `../js/${contentFile}?v=`, "../js/legal.js?v="].map((s) => html.indexOf(s));
  if (order.some((i) => i < 0) || !(order[0] < order[1] && order[1] < order[2])) fail(`${doc}: 스크립트 순서`);
}

// legal.js: 한 문서 내용만 있는 페이지에서 오류 없이 돌고, 상대 문서 링크 문구는 navLabel을 쓴다(예전 TypeError)
function fakeEl(id) {
  return {
    id, textContent: "", href: "", innerHTML: "", lang: "", attrs: {}, children: [],
    setAttribute(k, v) { this.attrs[k] = v; }, getAttribute(k) { return this.attrs[k]; },
    appendChild(c) { this.children.push(c); }, addEventListener() {}, querySelectorAll: () => [],
  };
}
// 문서는 영어로 폴백해도(de) 삭제 안내 링크는 요청한 언어(de)를 넘긴다 — 삭제 안내는 9개 언어가 있다.
for (const [doc, contentFile, path, search, wantLang, wantNav, wantDelete, wantDeleteLabel] of [
  ["privacy", "privacy-content.js", "/stepdose/privacy/", "?lang=ja", "ja", "利用規約", "../delete/?lang=ja", "アカウントとデータの削除"],
  ["terms", "terms-content.js", "/stepdose/term/", "?lang=ko", "ko", "개인정보 처리방침", "../delete/?lang=ko", "계정·데이터 삭제"],
  ["privacy", "privacy-content.js", "/stepdose/privacy/", "?lang=de", "en", "Terms of Service", "../delete/?lang=de", "Konto und Daten löschen"],
  ["support", "support-content.js", "/stepdose/support/", "?lang=zh", "zh-Hans", null, "../delete/?lang=zh", "删除账户和数据"],
]) {
  const els = Object.fromEntries(["lang-switcher", "legal-content", "doc-type-label", "other-doc-link", "delete-doc-link"].map((id) => [id, fakeEl(id)]));
  let ready;
  const document = {
    documentElement: {}, title: "",
    getElementById: (id) => els[id] || null, createElement: () => fakeEl(),
    addEventListener: (ev, fn) => (ready = fn),
  };
  const b = sandbox({ document });
  b.window = { location: { pathname: path, search, href: `https://link.getcodeforge.dev${path}${search}` }, navigator: { languages: ["en-US"] }, history: { replaceState() {} } };
  try {
    load("stepdose/js/lang.js", b);
    load(`stepdose/js/${contentFile}`, b);
    load("stepdose/js/legal.js", b);
    ready();
    if (document.documentElement.lang !== wantLang) fail(`legal.js ${doc}${search}: lang ${document.documentElement.lang}, 기대 ${wantLang}`);
    if (wantNav && els["other-doc-link"].textContent !== wantNav) fail(`legal.js ${doc}${search}: 상대 문서 링크 "${els["other-doc-link"].textContent}"`);
    if (els["delete-doc-link"].href !== wantDelete) fail(`legal.js ${doc}${search}: 삭제 링크 ${els["delete-doc-link"].href}, 기대 ${wantDelete}`);
    if (els["delete-doc-link"].textContent !== wantDeleteLabel) fail(`legal.js ${doc}${search}: 삭제 링크 문구 "${els["delete-doc-link"].textContent}"`);
    if (els["lang-switcher"].children.length !== 5) fail(`legal.js ${doc}: 칩 ${els["lang-switcher"].children.length}개(번역 있는 5개만)`);
  } catch (e) {
    fail(`legal.js ${doc}${search}: ${e}`);
  }
}

console.log(`정적 검사: ${failures.length ? "실패" : "통과"}`);

// ── 브라우저 검사 ──
if (process.env.PLAYWRIGHT_MODULE) {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE);
  const base = (process.env.BASE_URL || "http://127.0.0.1:8765/").replace(/\/?$/, "/");
  const shotsDir = process.env.SHOTS_DIR;
  if (shotsDir) mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch();
  const open = async (opts = {}) => {
    const ctx = await browser.newContext({ locale: "en-US", timezoneId: "America/New_York", ...opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    return { ctx, page, errors };
  };
  // #data가 헤더에 가리지 않고 화면 안에 있는지
  const dataVisible = (page) =>
    page.evaluate(() => {
      const el = document.getElementById("data");
      const header = document.querySelector(".header").getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return r.top >= header.bottom - 1 && r.top < window.innerHeight;
    });

  // 리디렉션: 상태 200, 검색어·해시 유지
  for (const [from, to, lang] of [
    ["cadence/delete/#data", "stepdose/delete/#data", "en"],
    ["cadence/delete/?lang=ko#data", "stepdose/delete/?lang=ko#data", "ko"],
    ["cadence/delete/", "stepdose/delete/", "en"],
    ["cadence/privacy/?lang=ja", "stepdose/privacy/?lang=ja", "ja"],
    ["cadence/term/?lang=es", "stepdose/term/?lang=es", "es"],
    ["cadence/support/", "stepdose/support/", "en"],
    ["cadence/", "stepdose/", null],
  ]) {
    const { ctx, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
    const first = await page.request.get(`${base}${from.split("#")[0]}`);
    if (first.status() !== 200) fail(`${from}: 상태 ${first.status()}`);
    await page.goto(`${base}${from}`);
    await page.waitForURL(`${base}${to}`, { timeout: 5000 }).catch(() => {});
    await page.waitForLoadState("networkidle");
    if (page.url() !== `${base}${to}`) fail(`${from} → ${page.url()}, 기대 ${to}`);
    if (lang && (await page.evaluate(() => document.documentElement.lang)) !== lang) fail(`${from}: 언어`);
    if (to.endsWith("#data") && !(await dataVisible(page))) fail(`${from}: #data가 화면에 안 보임`);
    if (shotsDir && from === "cadence/delete/#data") await page.screenshot({ path: join(shotsDir, "redirect-cadence-delete-data-1280.png") });
    for (const e of errors) fail(`${from}: ${e}`);
    await ctx.close();
  }
  // JS를 꺼도 meta refresh로 이동
  {
    const { ctx, page } = await open({ javaScriptEnabled: false });
    await page.goto(`${base}cadence/delete/`);
    await page.waitForURL(`${base}stepdose/delete/`, { timeout: 5000 }).catch(() => {});
    if (page.url() !== `${base}stepdose/delete/`) fail(`JS 꺼짐: ${page.url()}`);
    if (!(await page.locator("#data").count())) fail("JS 꺼짐: #data 없음");
    await ctx.close();
  }

  // 9개 언어 × 1280·390
  for (const lang of LANGS) {
    for (const width of [1280, 390]) {
      const { ctx, page, errors } = await open({ viewport: { width, height: 900 } });
      await page.goto(`${base}stepdose/delete/?lang=${lang}`, { waitUntil: "networkidle" });
      const r = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        lang: document.documentElement.lang,
        title: document.title,
        data: !!document.getElementById("data"),
        chips: document.querySelectorAll(".lang-btn").length,
        pressed: document.querySelector('.lang-btn[aria-pressed="true"]')?.lang,
      }));
      const tag = `delete ${lang}@${width}`;
      if (r.overflow) fail(`${tag}: 가로 넘침`);
      if (r.lang !== Lang.htmlLang(lang) || r.pressed !== Lang.htmlLang(lang)) fail(`${tag}: lang ${r.lang}/${r.pressed}`);
      if (r.title !== content[lang].pageTitle) fail(`${tag}: title ${r.title}`);
      if (!r.data || r.chips !== 9) fail(`${tag}: #data ${r.data}, 칩 ${r.chips}`);
      for (const e of errors) fail(`${tag}: ${e}`);
      if (shotsDir) await page.screenshot({ path: join(shotsDir, `delete-${lang}-${width}.png`), fullPage: true });
      await ctx.close();
    }
  }

  // 자동 결정(브라우저 언어·시간대) — 저장하지 않는다
  for (const [locale, timezoneId, want] of [["de-DE", "Europe/Berlin", "de"], ["pt-BR", "America/Sao_Paulo", "pt"], ["zh-TW", "Asia/Taipei", "zh-Hans"], ["ko-KR", "Asia/Seoul", "ko"], ["ru-RU", "Europe/Rome", "it"]]) {
    const { ctx, page } = await open({ locale, timezoneId });
    await page.goto(`${base}stepdose/delete/`, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => ({ lang: document.documentElement.lang, saved: localStorage.getItem("stepdose-lang-choice") }));
    if (r.lang !== want || r.saved !== null) fail(`자동 ${locale}/${timezoneId}: ${JSON.stringify(r)}, 기대 ${want}`);
    // 번역이 없는 법률 문서는 영어로(칩도 영어가 눌림)
    if (want === "de") {
      await page.goto(`${base}stepdose/privacy/`, { waitUntil: "networkidle" });
      const p = await page.evaluate(() => ({ lang: document.documentElement.lang, pressed: document.querySelector('.lang-btn[aria-pressed="true"]')?.textContent }));
      if (p.lang !== "en" || p.pressed !== "English") fail(`개인정보(de 브라우저): ${JSON.stringify(p)}`);
    }
    await ctx.close();
  }

  // 칩 전환: ?lang만 바뀌고 #data 유지, 직접 고른 언어는 저장
  {
    const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 }, permissions: ["clipboard-read", "clipboard-write"] });
    await page.goto(`${base}stepdose/delete/?lang=en#data`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Italiano" }).click();
    const r = await page.evaluate(() => ({ search: location.search, hash: location.hash, lang: document.documentElement.lang, saved: localStorage.getItem("stepdose-lang-choice") }));
    if (r.search !== "?lang=it" || r.hash !== "#data" || r.lang !== "it" || r.saved !== "it") fail(`칩 전환: ${JSON.stringify(r)}`);
    if (!(await dataVisible(page))) fail("칩 전환 뒤 #data가 화면에 안 보임");
    if (shotsDir) await page.screenshot({ path: join(shotsDir, "delete-chip-it-data-390.png") });
    // 다시 그린 본문에서도 "주소 복사"가 한 번만 동작한다
    await page.getByRole("button", { name: content.it.copyAddress }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    if (copied !== facts.email) fail(`주소 복사: ${copied}`);
    if (!(await page.getByRole("button", { name: content.it.copied }).count())) fail("주소 복사 뒤 '복사됨' 표시 없음");
    // 직접 고른 언어는 다음 방문에도
    await page.goto(`${base}stepdose/delete/`, { waitUntil: "networkidle" });
    if ((await page.evaluate(() => document.documentElement.lang)) !== "it") fail("고른 언어가 재방문에 유지되지 않음");
    for (const e of errors) fail(`칩 전환: ${e}`);
    await ctx.close();
  }

  // 법률·지원 문서: 오류 없음, 푸터 링크 번역, 삭제 링크
  for (const [doc, lang, otherText] of [["privacy", "ko", "이용약관"], ["term", "ja", "プライバシーポリシー"], ["support", "es", null], ["privacy", "zh", "服务条款"]]) {
    const { ctx, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${base}stepdose/${doc}/?lang=${lang}`, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => ({
      other: document.getElementById("other-doc-link")?.textContent,
      del: document.getElementById("delete-doc-link")?.getAttribute("href"),
      body: document.getElementById("legal-content").textContent,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));
    if (otherText && r.other !== otherText) fail(`${doc}/${lang}: 푸터 링크 "${r.other}"`);
    if (r.del !== `../delete/?lang=${lang}`) fail(`${doc}/${lang}: 삭제 링크 ${r.del}`);
    if (!r.body.includes("Stepdose") || /Cadence/.test(r.body)) fail(`${doc}/${lang}: 본문 이름`);
    if (r.overflow) fail(`${doc}/${lang}: 가로 넘침`);
    for (const e of errors) fail(`${doc}/${lang}: ${e}`);
    await ctx.close();
  }
  await browser.close();
  console.log(`브라우저 검사: ${failures.length ? "실패" : "통과"}${shotsDir ? ` (스크린샷: ${shotsDir})` : ""}`);
}

if (failures.length) {
  console.error(failures.map((f) => `- ${f}`).join("\n"));
  process.exit(1);
}
console.log("모두 통과 (stepdose)");
