(function () {
  const SUPPORTED_LANGS = ["ko", "en", "ja", "zh", "zh-Hant", "es", "de", "fr"];
  const LANG_LABELS = {
    ko: "한국어",
    en: "English",
    ja: "日本語",
    zh: "简体中文",
    "zh-Hant": "繁體中文",
    es: "Español",
    de: "Deutsch",
    fr: "Français",
  };

  const params = new URLSearchParams(window.location.search);
  const storedLang = localStorage.getItem("spotStapler-lang");
  let currentLang = normalizeLang(
    params.get("lang") || storedLang || navigator.language || "en"
  );

  function normalizeLang(lang) {
    const tag = lang.toLowerCase();
    if (/^zh-(hant|tw|hk|mo)/.test(tag)) return "zh-Hant";
    const code = tag.split("-")[0];
    return SUPPORTED_LANGS.includes(code) ? code : "en";
  }

  function getDocType() {
    const path = window.location.pathname;
    if (path.includes("/privacy")) return "privacy";
    if (path.includes("/support")) return "support";
    if (path.includes("/term")) return "terms";
    return "terms";
  }

  function getDocPath(docType) {
    return docType === "terms" ? "term" : "privacy";
  }

  function getSiblingDocUrl(docType) {
    const params = new URLSearchParams();
    if (currentLang) params.set("lang", currentLang);
    const query = params.toString();
    return `../${getDocPath(docType)}/index.html${query ? `?${query}` : ""}`;
  }

  function renderLanguageSwitcher() {
    const container = document.getElementById("lang-switcher");
    if (!container) return;

    container.innerHTML = "";
    SUPPORTED_LANGS.forEach((lang) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lang-btn";
      button.textContent = LANG_LABELS[lang];
      button.setAttribute("aria-pressed", lang === currentLang ? "true" : "false");
      button.addEventListener("click", () => setLanguage(lang));
      container.appendChild(button);
    });
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("spotStapler-lang", lang);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url);

    renderLanguageSwitcher();
    renderContent();
    document.documentElement.lang = lang;
  }

  // 번역이 없는 문서는 영어로 보여 준다(새 언어의 이용약관 등).
  function getDoc(docType) {
    const docs = window.SPOT_STAPLER_LEGAL?.[docType];
    return docs?.[currentLang] || docs?.en;
  }

  function renderContent() {
    const docType = getDocType();
    const contentRoot = document.getElementById("legal-content");
    const doc = getDoc(docType);

    if (!contentRoot || !doc) {
      if (contentRoot) {
        const keys = window.SPOT_STAPLER_LEGAL
          ? Object.keys(window.SPOT_STAPLER_LEGAL).join(", ")
          : "(SPOT_STAPLER_LEGAL undefined)";
        const langKeys =
          window.SPOT_STAPLER_LEGAL && window.SPOT_STAPLER_LEGAL[docType]
            ? Object.keys(window.SPOT_STAPLER_LEGAL[docType]).join(", ")
            : "(none)";
        contentRoot.innerHTML =
          "<p>Content is not available for the selected language.</p>" +
          "<pre style='font-size:12px;white-space:pre-wrap'>" +
          "path=" + window.location.pathname + "\n" +
          "docType=" + docType + "\n" +
          "currentLang=" + currentLang + "\n" +
          "top-level keys=" + keys + "\n" +
          docType + " lang keys=" + langKeys +
          "</pre>";
      }
      return;
    }

    document.title = doc.pageTitle;
    contentRoot.innerHTML = doc.html;

    const docTypeLabel = document.getElementById("doc-type-label");
    if (docTypeLabel) docTypeLabel.textContent = doc.docLabel;

    const otherLink = document.getElementById("other-doc-link");
    if (otherLink && (docType === "terms" || docType === "privacy")) {
      const otherType = docType === "terms" ? "privacy" : "terms";
      otherLink.href = getSiblingDocUrl(otherType);
      otherLink.textContent = doc.navLabel;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = currentLang;
    renderLanguageSwitcher();
    renderContent();
  });
})();
