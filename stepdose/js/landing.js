// Stepdose 홈페이지 언어 처리.
// 언어 결정은 lang.js(삭제 안내·법률 페이지와 공용): ?lang= → 메뉴에서 직접 고른 언어 → 브라우저 언어 → 시간대·지역 → 영어.
// 정적 HTML이 영어 전문이라, 영어면 아무것도 바꾸지 않는다. 다른 언어면 js/content/<lang>.js를 불러와 바꾼다(실패하면 영어 유지).
// 문구는 textContent·속성으로만 넣는다(HTML 문자열을 넣지 않는다). 파일 경로는 SUPPORTED에 있는 코드로만 만든다.
(function () {
  const Lang = window.StepdoseLang;
  // Apple 공식 배지 파일(img/badges/<코드>.svg). 포르투갈어는 브라질판.
  const BADGE = { en: "en-us", ko: "ko-kr", ja: "ja-jp", zh: "zh-cn", es: "es-es", de: "de-de", fr: "fr-fr", pt: "pt-br", it: "it-it" };
  const CONTENT_VERSION = "1";
  const pending = {};
  let current = "en"; // 지금 화면에 그려진 언어(정적 HTML = 영어)
  let wanted = "en"; // 마지막으로 요청한 언어(늦게 도착한 문구 파일은 버린다)

  const all = () => window.STEPDOSE_HOME || {};

  function lookup(obj, path) {
    return path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), obj);
  }

  function loadContent(lang) {
    if (all()[lang]) return Promise.resolve(true);
    if (!pending[lang]) {
      pending[lang] = new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = `js/content/${lang}.js?v=${CONTENT_VERSION}`;
        script.onload = () => resolve(!!all()[lang]);
        script.onerror = () => {
          delete pending[lang]; // 다음에 다시 시도할 수 있게
          resolve(false);
        };
        document.head.appendChild(script);
      });
    }
    return pending[lang];
  }

  function setText(selector, attr, apply, strings) {
    document.querySelectorAll(selector).forEach((el) => {
      const value = lookup(strings, el.getAttribute(attr));
      if (typeof value === "string") apply(el, value);
    });
  }

  function render(lang) {
    const strings = all()[lang];
    if (!strings) return;
    document.documentElement.lang = Lang.htmlLang(lang);
    setText("[data-i18n]", "data-i18n", (el, v) => (el.textContent = v), strings);
    setText("[data-i18n-alt]", "data-i18n-alt", (el, v) => (el.alt = v), strings);
    setText("[data-i18n-aria]", "data-i18n-aria", (el, v) => el.setAttribute("aria-label", v), strings);

    document.querySelectorAll("img[data-shot]").forEach((img) => {
      const base = `img/${lang}/${img.dataset.shot}`;
      img.srcset = `${base}-320.webp 320w, ${base}.webp 640w`;
      img.src = `${base}.webp`;
    });
    const badge = document.getElementById("store-badge");
    if (badge) badge.src = `img/badges/${BADGE[lang]}.svg`;
    // 법률·지원·삭제 안내에도 같은 언어를 넘긴다(번역이 없는 문서는 그 페이지가 영어로 보여 준다).
    document.querySelectorAll("a[data-doc]").forEach((a) => {
      a.href = Lang.urlWithLang(`${a.dataset.doc}/`, lang);
    });

    const title = lookup(strings, "meta.title");
    const description = lookup(strings, "meta.description");
    if (typeof title === "string") document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && typeof description === "string") meta.setAttribute("content", description);

    document.getElementById("lang-name").textContent = Lang.LABELS[lang];
    document.getElementById("lang-code").textContent = lang.toUpperCase();
    document.getElementById("lang-select").value = lang;
    current = lang;
  }

  function show(lang) {
    wanted = lang;
    if (lang === current) return Promise.resolve();
    return loadContent(lang).then((ok) => {
      if (ok && wanted === lang) render(lang);
      // 불러오지 못하면 지금 언어 그대로 두고 메뉴도 되돌린다.
      if (!ok && wanted === lang) document.getElementById("lang-select").value = current;
    });
  }

  function onPick(value) {
    const lang = Lang.matchLang(value);
    if (!lang) return;
    Lang.saveChoice(lang); // 직접 고른 언어만 저장
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
    show(lang);
  }

  function start() {
    const select = document.getElementById("lang-select");
    select.addEventListener("change", () => onPick(select.value));
    // 첫 화면은 주소를 바꾸지 않는다(옛 주소에서 넘어온 /stepdose/ 그대로).
    show(Lang.detect());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  // 테스트용
  window.StepdoseLanding = { BADGE, show };
})();
