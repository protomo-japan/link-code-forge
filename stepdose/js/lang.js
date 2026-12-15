// Stepdose 페이지(삭제 안내·개인정보·약관·지원) 공용 언어 결정. spotStapler/js/lang.js와 같은 규칙.
// 순서: ?lang= → 언어 칩에서 직접 고른 언어 → 브라우저 언어 목록(첫 항목부터)
//       → 기기 시간대·지역으로 나라 추정 → 영어.
// 직접 고른 언어만 저장한다(?lang 링크·자동 감지 결과는 저장하지 않는다).
// 외부 서비스(IP 위치 조회 등)는 쓰지 않는다.
(function () {
  // 앱과 같은 9개 언어(칩 순서도 이대로). 중국어는 간체만(zh-TW·zh-HK도 zh로 보낸다).
  const SUPPORTED = ["ko", "en", "ja", "zh", "es", "de", "fr", "pt", "it"];
  // 칩에 쓰는 자기 언어 이름
  const LABELS = {
    ko: "한국어",
    en: "English",
    ja: "日本語",
    zh: "简体中文",
    es: "Español",
    de: "Deutsch",
    fr: "Français",
    pt: "Português",
    it: "Italiano",
  };
  const CHOICE_KEY = "stepdose-lang-choice";
  // 예전 키: ?lang·자동 결과까지 저장해 지역과 상관없이 같은 언어가 계속 떴다. 읽지 않고 지운다.
  const LEGACY_KEYS = ["cadence-lang"];

  // 나라(ISO 3166 지역 코드) → 언어
  const REGION_LANG = {
    KR: "ko",
    JP: "ja",
    CN: "zh", TW: "zh", HK: "zh", MO: "zh", SG: "zh",
    DE: "de", AT: "de", CH: "de", LI: "de",
    FR: "fr", BE: "fr", LU: "fr", MC: "fr",
    BR: "pt", PT: "pt", AO: "pt", MZ: "pt", CV: "pt", GW: "pt", ST: "pt", TL: "pt",
    IT: "it", SM: "it", VA: "it",
    ES: "es", MX: "es", AR: "es", CO: "es", PE: "es", CL: "es", VE: "es", EC: "es", GT: "es", CU: "es",
    BO: "es", DO: "es", HN: "es", PY: "es", SV: "es", NI: "es", CR: "es", PA: "es", UY: "es", PR: "es", GQ: "es",
  };

  // IANA 시간대 → 언어(대표 도시만. 나머지는 영어)
  const TZ_LANG = {
    "Asia/Seoul": "ko",
    "Asia/Tokyo": "ja",
    "Asia/Shanghai": "zh", "Asia/Urumqi": "zh", "Asia/Chongqing": "zh", "Asia/Harbin": "zh",
    "Asia/Taipei": "zh", "Asia/Hong_Kong": "zh", "Asia/Macau": "zh",
    "Europe/Berlin": "de", "Europe/Busingen": "de", "Europe/Vienna": "de", "Europe/Zurich": "de", "Europe/Vaduz": "de",
    "Europe/Paris": "fr", "Europe/Brussels": "fr", "Europe/Luxembourg": "fr", "Europe/Monaco": "fr",
    "Europe/Rome": "it", "Europe/San_Marino": "it", "Europe/Vatican": "it",
    "Europe/Lisbon": "pt", "Atlantic/Azores": "pt", "Atlantic/Madeira": "pt",
    "America/Sao_Paulo": "pt", "America/Noronha": "pt", "America/Belem": "pt", "America/Fortaleza": "pt",
    "America/Recife": "pt", "America/Araguaina": "pt", "America/Maceio": "pt", "America/Bahia": "pt",
    "America/Campo_Grande": "pt", "America/Cuiaba": "pt", "America/Santarem": "pt", "America/Porto_Velho": "pt",
    "America/Boa_Vista": "pt", "America/Manaus": "pt", "America/Eirunepe": "pt", "America/Rio_Branco": "pt",
    "Africa/Luanda": "pt", "Africa/Maputo": "pt", "Atlantic/Cape_Verde": "pt", "Africa/Bissau": "pt",
    "Africa/Sao_Tome": "pt", "Asia/Dili": "pt",
    "Europe/Madrid": "es", "Atlantic/Canary": "es", "Africa/Ceuta": "es", "Africa/Malabo": "es",
    "America/Mexico_City": "es", "America/Cancun": "es", "America/Merida": "es", "America/Monterrey": "es",
    "America/Matamoros": "es", "America/Chihuahua": "es", "America/Ciudad_Juarez": "es", "America/Ojinaga": "es",
    "America/Mazatlan": "es", "America/Bahia_Banderas": "es", "America/Hermosillo": "es", "America/Tijuana": "es",
    "America/Bogota": "es", "America/Lima": "es", "America/Buenos_Aires": "es", "America/Santiago": "es",
    "America/Punta_Arenas": "es", "America/Caracas": "es", "America/Guayaquil": "es", "America/Guatemala": "es",
    "America/Havana": "es", "America/La_Paz": "es", "America/Santo_Domingo": "es", "America/Tegucigalpa": "es",
    "America/Asuncion": "es", "America/El_Salvador": "es", "America/Managua": "es", "America/Costa_Rica": "es",
    "America/Panama": "es", "America/Montevideo": "es", "America/Puerto_Rico": "es",
    "Pacific/Galapagos": "es", "Pacific/Easter": "es",
  };

  // 언어 태그를 지원 언어 코드로 바꾼다. 지원하지 않으면 null.
  function matchLang(tag) {
    if (typeof tag !== "string" || !tag) return null;
    const code = tag.trim().toLowerCase().replace(/_/g, "-").split("-")[0];
    return SUPPORTED.includes(code) ? code : null;
  }

  // <html lang>·hreflang에 쓰는 BCP 47 태그
  function htmlLang(lang) {
    return lang === "zh" ? "zh-Hans" : lang;
  }

  // "it-CH", "es-419", "zh-Hant-TW" 등에서 두 글자 나라 코드를 꺼낸다.
  function regionOf(tag) {
    if (typeof tag !== "string") return null;
    const parts = tag.replace(/_/g, "-").split("-").slice(1);
    const region = parts.find((p) => /^[a-z]{2}$/i.test(p));
    return region ? region.toUpperCase() : null;
  }

  function langFromTimeZone(tz) {
    if (typeof tz !== "string") return null;
    if (tz.startsWith("America/Argentina/")) return "es";
    return TZ_LANG[tz] || null;
  }

  // 브라우저 언어 목록 → 시간대 → 언어 태그의 나라 부분 → 영어
  function autoLang(languages, timeZone) {
    const list = (languages || []).filter((t) => typeof t === "string" && t);
    for (const tag of list) {
      const lang = matchLang(tag);
      if (lang) return lang;
    }
    const fromTz = langFromTimeZone(timeZone);
    if (fromTz) return fromTz;
    for (const tag of list) {
      const lang = REGION_LANG[regionOf(tag)];
      if (lang) return lang;
    }
    return "en";
  }

  function browserLanguages() {
    const nav = window.navigator || {};
    return nav.languages && nav.languages.length ? nav.languages : [nav.language];
  }

  function deviceTimeZone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch (e) {
      return null;
    }
  }

  function storage() {
    try {
      return window.localStorage || null;
    } catch (e) {
      return null; // 저장소 접근 불가(개인 정보 보호 모드 등)
    }
  }

  function readChoice() {
    const s = storage();
    return s ? matchLang(s.getItem(CHOICE_KEY)) : null;
  }

  // 언어 칩을 직접 누를 때만 부른다.
  function saveChoice(lang) {
    const s = storage();
    const code = matchLang(lang);
    if (!s || !code) return;
    try {
      s.setItem(CHOICE_KEY, code);
    } catch (e) {
      /* 저장 불가(용량·개인 정보 보호 모드)면 무시 */
    }
  }

  function forgetLegacy() {
    try {
      const s = storage();
      if (s) LEGACY_KEYS.forEach((k) => s.removeItem(k));
    } catch (e) {
      /* 무시 */
    }
  }

  function detect(search) {
    forgetLegacy();
    const query = search !== undefined ? search : window.location.search;
    const fromQuery = matchLang(new URLSearchParams(query).get("lang"));
    if (fromQuery) return fromQuery;
    return readChoice() || autoLang(browserLanguages(), deviceTimeZone());
  }

  // 주소의 ?lang=만 바꾼다. 상대 주소("../delete/#data")도 그대로 상대 주소로, 해시와 다른 검색어는 유지.
  function urlWithLang(href, lang) {
    const hashAt = href.indexOf("#");
    const hash = hashAt >= 0 ? href.slice(hashAt) : "";
    const rest = hashAt >= 0 ? href.slice(0, hashAt) : href;
    const queryAt = rest.indexOf("?");
    const path = queryAt >= 0 ? rest.slice(0, queryAt) : rest;
    const params = new URLSearchParams(queryAt >= 0 ? rest.slice(queryAt + 1) : "");
    params.set("lang", lang);
    return `${path}?${params}${hash}`;
  }

  // 언어 칩(자기 언어 이름). 누르면 onPick(lang).
  function renderChips(container, langs, current, onPick) {
    if (!container) return;
    container.textContent = "";
    langs.forEach((lang) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lang-btn";
      button.lang = htmlLang(lang);
      button.textContent = LABELS[lang];
      button.setAttribute("aria-pressed", lang === current ? "true" : "false");
      button.addEventListener("click", () => onPick(lang));
      container.appendChild(button);
    });
  }

  window.StepdoseLang = { SUPPORTED, LABELS, CHOICE_KEY, LEGACY_KEYS, matchLang, htmlLang, autoLang, detect, readChoice, saveChoice, urlWithLang, renderChips };
})();
