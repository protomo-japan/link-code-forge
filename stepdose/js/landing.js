// Stepdose 홈페이지: 언어마다 주소가 따로다(/stepdose/ = 영어·x-default, /stepdose/<lang>/). 본문은 빌드된 정적 HTML이라
// 이 파일은 두 가지만 한다.
//  1) 영어 루트(/stepdose/, <html data-home-root>)에서 언어 주소로 보내기 — 그리기 전에(head에서 동기 실행).
//     순서: 옛 링크의 ?lang=xx → 메뉴에서 직접 고른 언어(저장값) → 첫 방문 자동 감지(lang.js 규칙).
//     자동 감지는 크롤러·자동화 브라우저(navigator.webdriver·봇 UA)에는 하지 않는다 — 검색엔진이 영어 페이지를 보게.
//  2) 언어 메뉴에서 고른 언어를 기억하고, 메뉴 밖을 누르거나 Esc면 닫는다.
(function () {
  const Lang = window.StepdoseLang;
  const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless|whatsapp|telegram|discord|slack|twitter|linkedin|pinterest|yandex|baidu|duckduck|semrush|ahrefs/i;

  function savedChoice() {
    try {
      return Lang.matchLang(window.localStorage.getItem(Lang.CHOICE_KEY));
    } catch (e) {
      return null; // 저장소 접근 불가
    }
  }

  function isBot() {
    const nav = window.navigator || {};
    return nav.webdriver === true || BOT_UA.test(nav.userAgent || "");
  }

  // 영어 루트에서 갈 언어(영어면 "en" 또는 null)
  function targetFromRoot() {
    const asked = new URLSearchParams(window.location.search).get("lang");
    if (asked !== null) return Lang.matchLang(asked); // 옛 ?lang= 링크는 크롤러여도 따른다(잘못된 값이면 영어)
    const saved = savedChoice();
    if (saved) return saved;
    return isBot() ? null : Lang.detect("");
  }

  if (Lang && document.documentElement.hasAttribute("data-home-root")) {
    const target = targetFromRoot();
    if (target && target !== "en") {
      // 코드는 SUPPORTED 안의 값뿐이다. 해시(#pricing 등)는 그대로.
      window.location.replace(`${target}/${window.location.hash}`);
      return;
    }
  }

  function setupMenu() {
    const menu = document.querySelector("details.lang");
    if (!menu) return;
    menu.querySelectorAll("a[data-lang]").forEach((a) => {
      a.addEventListener("click", () => Lang.saveChoice(a.dataset.lang));
    });
    document.addEventListener("click", (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setupMenu);
  else setupMenu();
})();
