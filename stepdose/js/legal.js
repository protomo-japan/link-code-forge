// Stepdose 법률·지원 문서(privacy·term·support) 렌더.
// 언어 결정·칩·?lang 링크는 lang.js(삭제 안내와 공용). 이 문서들은 5개 언어(ko·en·ja·zh·es)만 있어서
// 번역이 없는 언어는 영어로 보여 주고, 칩도 번역이 있는 언어만 그린다.
(function () {
  // 푸터의 "계정·데이터 삭제" 링크 문구(9개 언어 — 삭제 안내는 9개 언어가 다 있다)
  const DELETE_LINK_LABELS = {
    ko: "계정·데이터 삭제",
    en: "Account & data deletion",
    ja: "アカウントとデータの削除",
    zh: "删除账户和数据",
    es: "Eliminar tu cuenta y datos",
    de: "Konto und Daten löschen",
    fr: "Supprimer votre compte et vos données",
    pt: "Excluir sua conta e seus dados",
    it: "Eliminare account e dati",
  };

  const Lang = window.StepdoseLang;

  function getDocType() {
    const path = window.location.pathname;
    if (path.includes("/privacy")) return "privacy";
    if (path.includes("/support")) return "support";
    return "terms";
  }

  const docType = getDocType();
  const docs = (window.STEPDOSE_LEGAL && window.STEPDOSE_LEGAL[docType]) || {};
  const available = Lang.SUPPORTED.filter((lang) => docs[lang]);

  // 번역이 없는 문서는 영어로 보여 준다.
  function resolve(lang) {
    return docs[lang] ? lang : "en";
  }

  // requestedLang: 사용자가 원하는 언어(9개 중). currentLang: 이 문서를 실제로 보여 주는 언어(없으면 en).
  // 다른 페이지로 가는 링크(삭제 안내 등)는 requestedLang을 넘긴다 — 삭제 안내는 9개 언어가 다 있다.
  let requestedLang = Lang.detect();
  let currentLang = resolve(requestedLang);

  function setLanguage(lang) {
    requestedLang = lang;
    currentLang = resolve(lang);
    Lang.saveChoice(lang); // 직접 고른 언어만 저장
    window.history.replaceState({}, "", Lang.urlWithLang(window.location.href, currentLang));
    render();
  }

  function renderContent() {
    const contentRoot = document.getElementById("legal-content");
    const doc = docs[currentLang];
    if (!contentRoot || !doc) return;

    document.title = doc.pageTitle;
    contentRoot.innerHTML = doc.html; // 저장소 안의 고정 문구(사용자 입력 아님)

    // 본문 안 같은 사이트 링크(삭제 안내 등)에 지금 언어를 붙인다.
    contentRoot.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      a.href = Lang.urlWithLang(a.getAttribute("href"), requestedLang);
    });

    const docTypeLabel = document.getElementById("doc-type-label");
    if (docTypeLabel) docTypeLabel.textContent = doc.docLabel;

    // 개인정보 ↔ 약관 링크. 문구는 지금 문서의 navLabel(상대 문서 이름)을 쓴다 —
    // 상대 문서의 내용 파일은 이 페이지에 없다(예전 TypeError의 원인).
    const otherLink = document.getElementById("other-doc-link");
    if (otherLink && (docType === "terms" || docType === "privacy")) {
      otherLink.href = Lang.urlWithLang(docType === "terms" ? "../privacy/" : "../term/", requestedLang);
      otherLink.textContent = doc.navLabel;
    }

    const deleteLink = document.getElementById("delete-doc-link");
    if (deleteLink) {
      deleteLink.href = Lang.urlWithLang("../delete/", requestedLang);
      deleteLink.textContent = DELETE_LINK_LABELS[requestedLang];
    }
  }

  function render() {
    document.documentElement.lang = Lang.htmlLang(currentLang);
    Lang.renderChips(document.getElementById("lang-switcher"), available, currentLang, setLanguage);
    renderContent();
  }

  document.addEventListener("DOMContentLoaded", render);
})();
