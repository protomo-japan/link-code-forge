// EarLatch 웹페이지 언어: 페이지는 언어마다 주소가 따로다(/earlatch/… = 영어, /earlatch/<언어>/… = 그 언어).
// 이 파일은 두 가지만 한다.
//  1) 영어 페이지(<html data-root>)에서 첫 방문이면 브라우저 언어의 같은 페이지로 보낸다 — 그리기 전에(head에서 동기 실행).
//     순서: ?lang=xx → 메뉴에서 직접 고른 언어(저장값) → 브라우저 언어. 크롤러·자동화 브라우저는 자동 감지하지 않는다.
//  2) 언어 메뉴에서 고른 언어를 기억하고, 메뉴 밖을 누르거나 Esc면 닫는다.
// 지원 언어 목록(SEGMENTS)은 빌드(tools/build-earlatch.mjs)가 같은 목록으로 확인한다.
(function () {
  const SEGMENTS = ["en","ar","ca","cs","da","de","el","es","es-419","fi","fr","fr-ca","he","hi","hr","hu","id","it","ja","ko","ms","nb","nl","pl","pt-br","pt-pt","ro","ru","sk","sv","th","tr","uk","vi","zh-hans","zh-hant","zh-hk"];
  const KEY = "earlatch-lang";
  const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless|whatsapp|telegram|discord|slack|twitter|linkedin|pinterest|yandex|baidu|duckduck|semrush|ahrefs/i;

  // 브라우저 언어 태그(예: "zh-TW", "pt", "es-MX") → 지원하는 주소 조각. 없으면 null.
  function match(tag) {
    if (!tag) return null;
    const t = String(tag).toLowerCase().replace(/_/g, "-");
    if (SEGMENTS.includes(t)) return t;
    const [base, ...rest] = t.split("-");
    const region = rest.find((p) => p.length === 2 || /^\d{3}$/.test(p));
    if (base === "zh") {
      // 문자 체계(Hans·Hant)를 지역보다 먼저 본다: zh-Hans-HK는 간체, zh-Hant-HK는 홍콩 번체.
      if (rest.includes("hans")) return "zh-hans";
      if (region === "hk" || region === "mo") return "zh-hk";
      if (rest.includes("hant") || region === "tw") return "zh-hant";
      return "zh-hans";
    }
    if (base === "pt") return region === "pt" ? "pt-pt" : "pt-br";
    if (base === "es") return !region || region === "es" ? "es" : "es-419";
    if (base === "fr") return region === "ca" ? "fr-ca" : "fr";
    if (base === "no" || base === "nn" || base === "nb") return "nb";
    if (base === "iw") return "he";
    if (base === "in") return "id";
    return SEGMENTS.includes(base) ? base : null;
  }

  function saved() {
    try { return match(window.localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save(seg) {
    try { window.localStorage.setItem(KEY, seg); } catch (e) { /* 저장 못 해도 링크로 이동은 된다 */ }
  }

  const nav = window.navigator || {};

  function detect() {
    for (const tag of nav.languages || [nav.language]) {
      const seg = match(tag);
      if (seg) return seg;
    }
    return "en";
  }

  function isBot() {
    return nav.webdriver === true || BOT_UA.test(nav.userAgent || "");
  }

  window.EarLatchLang = { SEGMENTS, match, detect };

  const root = document.documentElement;
  if (root.hasAttribute("data-root")) {
    const asked = new URLSearchParams(window.location.search).get("lang");
    const target = asked !== null ? match(asked) || "en" : saved() || (isBot() ? "en" : detect());
    if (asked !== null) save(target); // ?lang=로 고른 언어(메뉴의 English 링크 포함)는 다음 페이지에서도 지킨다
    if (target !== "en") {
      // 영어 페이지 /earlatch/<page>/ → /earlatch/<lang>/<page>/. data-page는 "" 또는 "support/" 같은 값.
      const page = root.getAttribute("data-page") || "";
      const base = root.getAttribute("data-base") || "./";
      window.location.replace(`${base}${target}/${page}${window.location.hash}`);
      return;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const menu = document.querySelector("details.lang");
    if (!menu) return;
    menu.querySelectorAll("a[data-lang]").forEach((a) => a.addEventListener("click", () => save(a.dataset.lang)));
    document.addEventListener("click", (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  });
})();
