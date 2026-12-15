// Stepdose 계정·데이터 삭제 안내(delete/) 렌더.
// - 언어 결정은 lang.js(?lang= → 직접 고른 언어 → 브라우저 언어 → 시간대·지역 → 영어).
// - 문구는 delete-content.js(window.STEPDOSE_DELETE), 키 단위로 영어 폴백.
// - 본문은 buildArticle(lang)이 만든다. index.html에 들어 있는 정적 영어 본문도 같은 함수로 만든 것
//   (tests/stepdose.mjs가 같은지 검사하고, `node tests/stepdose.mjs --write`로 다시 쓴다).
// - 칩을 누르면 ?lang=만 바꾸고 해시(#data 등)는 그대로 둔다.
(function () {
  const CONTENT = window.STEPDOSE_DELETE;
  const FACTS = window.STEPDOSE_DELETE_FACTS;

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  // 키 단위 영어 폴백
  function strings(lang) {
    return Object.assign({}, CONTENT.en, CONTENT[lang] || {});
  }

  function mailtoHref(subject, body) {
    return `mailto:${FACTS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  }

  // 문구 안의 자리표시를 채운다. 보관 기간은 FACTS.retention에 숫자가 있으면 그 값, 없으면 자리표시 그대로.
  function fill(text, t) {
    return text
      .replace(/\{EMAIL\}/g, `<a class="email-inline" href="mailto:${FACTS.email}"><strong>${FACTS.email}</strong></a>`)
      .replace(/\{SUBJECT_FULL\}/g, escapeHtml(t.mailSubjectFull))
      .replace(/\{SUBJECT_PART\}/g, escapeHtml(t.mailSubjectPart))
      .replace(/\{(N_[A-Z]+)\}/g, (whole, key) => {
        const value = FACTS.retention[key];
        return value === null || value === undefined ? whole : escapeHtml(value);
      });
  }

  const KEPT_ROWS = ["backup", "crash", "purchase", "photo", "email", "auth"];

  function buildArticle(lang) {
    const t = strings(lang);
    const f = (key) => fill(t[key], t);
    const li = (keys) => keys.map((k) => `<li>${f(k)}</li>`).join("\n        ");
    const fullMail = mailtoHref(t.mailSubjectFull, t.mailBodyFull);
    const partMail = mailtoHref(t.mailSubjectPart, t.mailBodyPart);
    const keptRows = KEPT_ROWS.map(
      (row) => `<tr>
              <td>${f(`${row}What`)}</td>
              <td><span class="cell-label">${f("whyLabel")} </span>${f(`${row}Why`)}</td>
              <td><span class="cell-label">${f("howLabel")} </span>${f(`${row}How`)}</td>
            </tr>`
    ).join("\n            ");

    return `
      <h1>${f("h1")}</h1>
      <p class="meta-line">${f("metaLine")}</p>
      <div class="summary" id="summary">
        <p class="summary-title">${f("summaryTitle")}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#request">${f("summaryEmail")}</a>
          <a class="btn btn-secondary" href="#in-app">${f("summaryInApp")}</a>
        </div>
        <p class="summary-note">${f("summaryNote")}</p>
      </div>
      <hr class="divider" />
      <section>
      <h2 id="in-app">${f("inAppH")}</h2>
      <ol class="steps">
        ${li(["inAppStep1", "inAppStep2", "inAppStep3", "inAppStep4"])}
      </ol>
      <p>${f("inAppResult")}</p>
      <div class="note"><p>${f("inAppNote")}</p></div>
      </section>
      <section>
      <h2 id="request">${f("requestH")}</h2>
      <p>${f("requestIntro")}</p>
      <div class="email-box">
        <p class="email-address"><a href="${escapeHtml(fullMail)}" id="email-address">${FACTS.email}</a></p>
        <p class="email-subject">${f("subjectLabel")} ${escapeHtml(t.mailSubjectFull)}</p>
        <div class="actions">
          <a class="btn btn-primary btn-small" href="${escapeHtml(fullMail)}">${f("writeEmail")}</a>
          <button type="button" class="btn btn-secondary btn-small" data-copy-email data-copied-label="${escapeHtml(t.copied)}">${f("copyAddress")}</button>
        </div>
      </div>
      <h3>${f("includeH")}</h3>
      <ul>
        ${li(["include1", "include2", "include3"])}
      </ul>
      <p>${f("requestConfirm")}</p>
      <div class="note">
        <p>${f("noSend")}</p>
        <p>${f("hideEmail")}</p>
      </div>
      </section>
      <section>
      <h2 id="deleted">${f("deletedH")}</h2>
      <ul>
        ${li(["deletedLogin", "deletedRecords", "deletedPhotoCount", "deletedOnPhone", "deletedProviders"])}
      </ul>
      </section>
      <section>
      <h2 id="kept">${f("keptH")}</h2>
      <div class="table-wrap kept-wrap">
        <table class="kept-table">
          <thead>
            <tr><th scope="col">${f("colWhat")}</th><th scope="col">${f("colWhy")}</th><th scope="col">${f("colHow")}</th></tr>
          </thead>
          <tbody>
            ${keptRows}
          </tbody>
        </table>
      </div>
      <h3>${f("yourselfH")}</h3>
      <ul>
        ${li(["yourself1", "yourself2", "yourself3"])}
      </ul>
      </section>
      <section>
      <h2 id="timeline">${f("timelineH")}</h2>
      <ul>
        ${li(["timelineInApp", "timelineEmail"])}
      </ul>
      </section>
      <section>
      <h2 id="subscription">${f("subH")}</h2>
      <p class="callout-warn">${f("subWarn")}</p>
      <ul>
        ${li(["subPlay", "subAppStore"])}
      </ul>
      </section>
      <section>
      <h2 id="guest">${f("guestH")}</h2>
      <p>${f("guest1")}</p>
      <p>${f("guest2")}</p>
      </section>
      <section>
      <h2 id="data">${f("dataH")}</h2>
      <p>${f("dataIntro")}</p>
      <h3>${f("dataInAppH")}</h3>
      <ul>
        ${li(["dataInApp1", "dataInApp2", "dataInApp3"])}
      </ul>
      <div class="note"><p>${f("dataMarker")}</p></div>
      <h3>${f("dataEmailH")}</h3>
      <p>${f("dataEmail")}</p>
      <div class="actions"><a class="btn btn-primary btn-small" href="${escapeHtml(partMail)}">${f("writeEmail")}</a></div>
      <p class="fine-print">${f("dataFree")}</p>
      </section>
    `;
  }

  window.StepdoseDelete = { strings, buildArticle, mailtoHref };

  if (typeof document === "undefined" || !document.getElementById) return; // 테스트(vm)에선 렌더하지 않는다

  const Lang = window.StepdoseLang;
  let currentLang = Lang.detect();

  // "주소 복사" — 본문을 다시 그려도 한 번만 걸리도록 article에 위임한다.
  async function onArticleClick(event) {
    const button = event.target.closest("[data-copy-email]");
    if (!button) return;
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(FACTS.email);
      button.textContent = button.dataset.copiedLabel;
      setTimeout(() => (button.textContent = original), 2000);
    } catch (e) {
      // 클립보드를 못 쓰면 주소를 선택해 둔다(직접 복사).
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email-address"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  function render() {
    const t = strings(currentLang);
    document.documentElement.lang = Lang.htmlLang(currentLang);
    document.title = t.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.description);
    const label = document.getElementById("doc-type-label");
    if (label) label.textContent = t.docLabel;

    const article = document.getElementById("delete-content");
    if (article && currentLang !== article.dataset.lang) {
      article.innerHTML = buildArticle(currentLang); // 저장소 안의 고정 문구(언어는 허용 목록에서만)
      article.dataset.lang = currentLang;
    }

    const privacy = document.getElementById("footer-privacy");
    if (privacy) {
      privacy.href = Lang.urlWithLang("../privacy/", currentLang);
      privacy.textContent = t.footerPrivacy;
    }
    const support = document.getElementById("footer-support");
    if (support) {
      support.href = Lang.urlWithLang("../support/", currentLang);
      support.textContent = t.footerSupport;
    }
    Lang.renderChips(document.getElementById("lang-switcher"), Lang.SUPPORTED, currentLang, setLanguage);
  }

  function scrollToHash() {
    const raw = window.location.hash.slice(1);
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch (e) {
      /* 잘못된 % 인코딩이면 그대로 쓴다 */
    }
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" }); // 다시 그린 뒤라 부드러운 스크롤 없이 바로
  }

  function setLanguage(lang) {
    currentLang = Lang.matchLang(lang) || "en";
    Lang.saveChoice(currentLang); // 직접 고른 언어만 저장
    window.history.replaceState({}, "", Lang.urlWithLang(window.location.href, currentLang)); // 해시 유지
    render();
    scrollToHash();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const article = document.getElementById("delete-content");
    if (article) article.addEventListener("click", onArticleClick);
    render();
    // 첫 해시 이동(#data)은 html의 scroll-behavior: smooth 때문에 천천히 움직이다가, 본문을 다시 그리면
    // 엉뚱한 곳에서 멈춘다. 그린 뒤와 다 불러온 뒤에 바로 맞춘다.
    scrollToHash();
    window.addEventListener("load", scrollToHash, { once: true });
  });
})();
