// Spot Stapler 페이지(랜딩·개인정보·약관·지원) 공용 언어 결정.
// 순서: ?lang= → 언어 메뉴에서 직접 고른 언어 → 브라우저 언어 목록(첫 항목부터)
//       → 기기 시간대·지역으로 나라 추정 → 영어.
// 직접 고른 언어만 저장한다(?lang 링크·자동 감지 결과는 저장하지 않는다).
// 외부 서비스(IP 위치 조회 등)는 쓰지 않는다.
(function () {
  const SUPPORTED = ["ko", "en", "ja", "es", "zh", "zh-Hant", "de", "fr"];
  // 예전 키(spotStapler-lang)는 자동 감지 결과와 섞여 있어 쓰지 않는다.
  const CHOICE_KEY = "spotStapler-lang-choice";
  const LEGACY_KEY = "spotStapler-lang";

  // 나라(ISO 3166 지역 코드) → 언어
  const REGION_LANG = {
    KR: "ko",
    JP: "ja",
    TW: "zh-Hant", HK: "zh-Hant", MO: "zh-Hant",
    CN: "zh",
    DE: "de", AT: "de", CH: "de", LI: "de",
    FR: "fr", BE: "fr", LU: "fr", MC: "fr",
    ES: "es", MX: "es", AR: "es", CO: "es", PE: "es", CL: "es", VE: "es", EC: "es", GT: "es", CU: "es",
    BO: "es", DO: "es", HN: "es", PY: "es", SV: "es", NI: "es", CR: "es", PA: "es", UY: "es", PR: "es", GQ: "es",
  };

  // IANA 시간대 → 언어(대표 도시만. 나머지는 영어)
  const TZ_LANG = {
    "Asia/Seoul": "ko",
    "Asia/Tokyo": "ja",
    "Asia/Taipei": "zh-Hant", "Asia/Hong_Kong": "zh-Hant", "Asia/Macau": "zh-Hant",
    "Asia/Shanghai": "zh", "Asia/Urumqi": "zh", "Asia/Chongqing": "zh", "Asia/Harbin": "zh",
    "Europe/Berlin": "de", "Europe/Busingen": "de", "Europe/Vienna": "de", "Europe/Zurich": "de", "Europe/Vaduz": "de",
    "Europe/Paris": "fr", "Europe/Brussels": "fr", "Europe/Luxembourg": "fr", "Europe/Monaco": "fr",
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
    const t = tag.trim().toLowerCase().replace(/_/g, "-");
    if (/^zh-(hant|tw|hk|mo)\b/.test(t)) return "zh-Hant";
    const code = t.split("-")[0];
    return SUPPORTED.includes(code) ? code : null;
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
    try {
      const s = storage();
      return s ? matchLang(s.getItem(CHOICE_KEY)) : null;
    } catch (e) {
      return null;
    }
  }

  // 언어 메뉴에서 직접 고를 때만 부른다.
  function saveChoice(lang) {
    try {
      const s = storage();
      if (s && matchLang(lang)) s.setItem(CHOICE_KEY, matchLang(lang));
    } catch (e) {
      /* 저장 불가면 무시 */
    }
  }

  function forgetLegacy() {
    try {
      const s = storage();
      if (s) s.removeItem(LEGACY_KEY);
    } catch (e) {
      /* 무시 */
    }
  }

  function detect() {
    forgetLegacy();
    const fromQuery = matchLang(new URLSearchParams(window.location.search).get("lang"));
    if (fromQuery) return fromQuery;
    return readChoice() || autoLang(browserLanguages(), deviceTimeZone());
  }

  window.SpotStaplerLang = { SUPPORTED, CHOICE_KEY, matchLang, autoLang, detect, saveChoice };
})();
