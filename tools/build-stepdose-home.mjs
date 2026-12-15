// Stepdose 홈페이지 언어별 정적 페이지 만들기.
//
//   node tools/build-stepdose-home.mjs          → stepdose/index.html(영어, x-default)·stepdose/<lang>/index.html 8개를 쓴다.
//   node tools/build-stepdose-home.mjs --check  → 파일이 지금 원본과 같은지 확인만 한다(다르면 종료 코드 1).
//
// 원본: tools/stepdose-home.template.html(구조) + stepdose/js/content/<lang>.js(문구) + stepdose/js/lang.js(언어 목록·이름).
// 문구는 모두 이스케이프해서 넣는다(문구에 HTML을 쓰지 않는다).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const STEPDOSE = join(REPO, "stepdose");
export const SITE = "https://link.getcodeforge.dev/stepdose/";
// Apple 공식 배지 파일(img/badges/<코드>.svg). 포르투갈어는 브라질판.
export const BADGE = { en: "en-us", ko: "ko-kr", ja: "ja-jp", zh: "zh-cn", es: "es-es", de: "de-de", fr: "fr-fr", pt: "pt-br", it: "it-it" };
const OG_LOCALE = { en: "en_US", ko: "ko_KR", ja: "ja_JP", zh: "zh_CN", es: "es_ES", de: "de_DE", fr: "fr_FR", pt: "pt_BR", it: "it_IT" };

export function loadLang() {
  const box = { window: {}, navigator: {}, URLSearchParams, Intl };
  vm.runInNewContext(readFileSync(join(STEPDOSE, "js/lang.js"), "utf8"), box);
  return box.window.StepdoseLang;
}

export function loadContent(langs) {
  const box = { window: {} };
  for (const lang of langs) vm.runInNewContext(readFileSync(join(STEPDOSE, `js/content/${lang}.js`), "utf8"), box);
  return box.window.STEPDOSE_HOME;
}

const escText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => escText(s).replace(/"/g, "&quot;");
const get = (obj, path) => path.split(".").reduce((n, k) => (n == null ? undefined : n[k]), obj);

// 영어는 /stepdose/, 나머지는 /stepdose/<lang>/
export const pageUrl = (lang) => (lang === "en" ? SITE : `${SITE}${lang}/`);
export const pageFile = (lang) => (lang === "en" ? "index.html" : `${lang}/index.html`);

export function buildPage(lang, ctx) {
  const { Lang, content, template } = ctx;
  const strings = content[lang];
  const need = (key) => {
    const v = get(strings, key);
    if (typeof v !== "string") throw new Error(`${lang}: 문구 없음 ${key}`);
    return v;
  };
  const root = lang === "en" ? "" : "../";
  // 메뉴 링크: 지금 페이지 기준 상대 주소
  const hrefTo = (other) => (other === lang ? "./" : `${root}${other === "en" ? "" : `${other}/`}` || "./");
  const ogTitle = `Stepdose — ${need("hero.title").replace(/\n/g, lang === "ja" || lang === "zh" ? "" : " ")}`;
  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Stepdose",
      operatingSystem: "iOS",
      applicationCategory: "HealthApplication",
      description: need("meta.description"),
      url: pageUrl(lang),
      downloadUrl: "https://apps.apple.com/app/id6790291712",
      image: `${SITE}img/app-icon-512.png`,
      inLanguage: Lang.htmlLang(lang),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "CodeForge" },
    },
    null,
    2
  )
    .replace(/</g, "\\u003c")
    .replace(/^/gm, "      ");

  const fixed = {
    HTML_LANG: Lang.htmlLang(lang),
    ROOT_ATTR: lang === "en" ? " data-home-root" : "",
    SELF_URL: pageUrl(lang),
    HREFLANG: [
      ...Lang.SUPPORTED.map((l) => `    <link rel="alternate" hreflang="${Lang.htmlLang(l)}" href="${pageUrl(l)}" />`),
      `    <link rel="alternate" hreflang="x-default" href="${SITE}" />`,
    ].join("\n"),
    OG_LOCALE: [
      `    <meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
      ...Lang.SUPPORTED.filter((l) => l !== lang).map((l) => `    <meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    ].join("\n"),
    JSON_LD: jsonLd,
    LABEL: escText(Lang.LABELS[lang]),
    CODE: lang.toUpperCase(),
    LANG_MENU: Lang.SUPPORTED.map((l) => {
      const current = l === lang ? ' aria-current="page"' : "";
      return `              <li><a href="${hrefTo(l)}" hreflang="${Lang.htmlLang(l)}" lang="${Lang.htmlLang(l)}" data-lang="${l}"${current}>${escText(Lang.LABELS[l])}</a></li>`;
    }).join("\n"),
    BADGE: BADGE[lang],
    R: root,
    L: lang,
    Q: lang === "en" ? "" : `?lang=${lang}`,
  };

  let html = template.replace(/\{\{(t|a):([\w.]+)\}\}|\{\{([A-Z_]+)\}\}/g, (m, kind, key, name) => {
    if (name) {
      if (!(name in fixed)) throw new Error(`알 수 없는 자리표시 ${m}`);
      return fixed[name];
    }
    const value = key === "OG_TITLE" ? ogTitle : need(key);
    return kind === "t" ? escText(value) : escAttr(value);
  });
  // data-i18n 요소의 글자(안에 태그가 없는 요소만 — 템플릿 검사로 보장)
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _old, close) => `${open}${escText(need(key))}${close}`);
  html = html.replace(/<img\b[^>]*\sdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\salt="[^"]*"/, ` alt="${escAttr(need(key))}"`));
  html = html.replace(/\saria-label="[^"]*"(\s+data-i18n-aria="([^"]+)")/g, (m, rest, key) => ` aria-label="${escAttr(need(key))}"${rest}`);
  if (/\{\{|\}\}/.test(html)) throw new Error(`${lang}: 남은 자리표시`);
  return html;
}

export function buildAll() {
  const Lang = loadLang();
  const content = loadContent(Lang.SUPPORTED);
  const template = readFileSync(join(REPO, "tools/stepdose-home.template.html"), "utf8");
  // 모든 data-i18n 요소는 안에 태그가 없어야 한다(있으면 위 치환이 놓친다)
  const all = [...template.matchAll(/data-i18n="([^"]+)"/g)].length;
  const simple = [...template.matchAll(/<(\w+)\b[^>]*\sdata-i18n="[^"]+"[^>]*>[^<]*<\/\1>/g)].length;
  if (all !== simple) throw new Error(`템플릿: data-i18n 요소 ${all - simple}개 안에 태그가 있음`);
  const ctx = { Lang, content, template };
  return Object.fromEntries(Lang.SUPPORTED.map((lang) => [pageFile(lang), buildPage(lang, ctx)]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pages = buildAll();
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [rel, html] of Object.entries(pages)) {
    const file = join(STEPDOSE, rel);
    let current = null;
    try {
      current = readFileSync(file, "utf8");
    } catch {
      /* 새 파일 */
    }
    if (current === html) continue;
    stale++;
    if (check) console.error(`오래됨: stepdose/${rel}`);
    else {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html);
      console.log(`썼음: stepdose/${rel}`);
    }
  }
  if (check && stale) process.exit(1);
  console.log(check ? "최신 상태" : `완료(${Object.keys(pages).length}개 중 ${stale}개 바뀜)`);
}
