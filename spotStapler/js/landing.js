// Spot Stapler 랜딩 페이지 언어 처리.
// 순서: ?lang= → 이전에 고른 언어(localStorage, 법률 페이지와 같은 키) → 브라우저 언어 → 영어.
// 문구는 landing-content.js에서 가져와 textContent/속성으로만 넣는다(HTML 문자열로 넣지 않는다).
(function () {
  const SUPPORTED = ["ko", "en", "ja", "es", "zh", "zh-Hant", "de", "fr"];
  const STORAGE_KEY = "spotStapler-lang";
  // <html lang>·hreflang에 쓰는 BCP 47 태그
  const HTML_LANG = { zh: "zh-Hans", "zh-Hant": "zh-Hant" };
  // Apple 공식 배지 파일(img/badges/<코드>.svg)
  const BADGE = {
    ko: "ko-kr",
    en: "en-us",
    ja: "ja-jp",
    es: "es-es",
    zh: "zh-cn",
    "zh-Hant": "zh-tw",
    de: "de-de",
    fr: "fr-fr",
  };
  const BASE_URL = "https://link.getcodeforge.dev/spotStapler/";

  // 언어 태그를 지원 언어 코드로 바꾼다. 지원하지 않으면 null.
  function matchLang(tag) {
    if (typeof tag !== "string" || !tag) return null;
    const t = tag.trim().toLowerCase().replace(/_/g, "-");
    if (/^zh-(hant|tw|hk|mo)\b/.test(t)) return "zh-Hant";
    const code = t.split("-")[0];
    return SUPPORTED.includes(code) ? code : null;
  }

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function writeStored(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* 저장 불가(사파리 개인 정보 보호 모드 등)면 무시 */
    }
  }

  function detectLang() {
    const fromQuery = matchLang(new URLSearchParams(window.location.search).get("lang"));
    if (fromQuery) return fromQuery;
    const stored = matchLang(readStored());
    if (stored) return stored;
    const browser = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (const tag of browser) {
      const lang = matchLang(tag);
      if (lang) return lang;
    }
    return "en";
  }

  function lookup(obj, path) {
    return path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), obj);
  }

  function t(lang, path) {
    const all = window.SPOT_STAPLER_LANDING;
    const value = lookup(all[lang], path);
    return typeof value === "string" ? value : lookup(all.en, path);
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el && typeof value === "string") el.setAttribute("content", value);
  }

  function render(lang) {
    document.documentElement.lang = HTML_LANG[lang] || lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(lang, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const value = t(lang, el.dataset.i18nAlt);
      if (typeof value === "string") el.alt = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = t(lang, el.dataset.i18nAria);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    const folder = lang.toLowerCase();
    document.querySelectorAll("img[data-shot]").forEach((img) => {
      img.src = `img/${folder}/${img.dataset.shot}.webp`;
    });

    const badge = document.getElementById("store-badge");
    if (badge) {
      const file = BADGE[lang];
      badge.src = `img/badges/${file}.svg`;
      badge.dataset.badge = file;
    }

    document.querySelectorAll("a[data-doc]").forEach((a) => {
      a.href = `${a.dataset.doc}/index.html?lang=${encodeURIComponent(lang)}`;
    });

    const title = t(lang, "meta.title");
    const description = t(lang, "meta.description");
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', t(lang, "meta.ogLocale"));
    setMeta('meta[property="og:url"]', `${BASE_URL}?lang=${encodeURIComponent(lang)}`);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const select = document.getElementById("lang-select");
    if (select) select.value = lang;
  }

  function setLanguage(lang) {
    const next = matchLang(lang);
    if (!next) return;
    writeStored(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
    render(next);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("lang-select");
    if (select) select.addEventListener("change", () => setLanguage(select.value));
    render(detectLang());
  });

  // 테스트용으로 순수 함수만 노출
  window.SpotStaplerLanding = { matchLang, SUPPORTED, BADGE };
})();
