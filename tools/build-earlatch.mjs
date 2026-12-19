// EarLatch 웹페이지(랜딩·지원·개인정보·약관) 언어별 정적 페이지 만들기.
//
//   node tools/build-earlatch.mjs          → earlatch/<페이지>/index.html(영어, x-default)과 earlatch/<언어>/<페이지>/index.html을 쓴다.
//   node tools/build-earlatch.mjs --check  → 파일이 지금 문구와 같은지만 확인(다르면 종료 코드 1).
//
// 문구 원본: earlatch/content/<언어>.json(영어 en.json이 정본, 구조 점검은 tools/check-earlatch-content.mjs).
// 문구는 모두 이스케이프해서 넣고, {email}·{eula}만 링크로 바꾼다. 디자인: Figma "Web — EarLatch (link-code-forge)"(다크).
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
export const ROOT = join(REPO, "earlatch");
export const SITE = "https://link.getcodeforge.dev/earlatch/";
export const STORE_URL = "https://apps.apple.com/app/id6849434209";
const EMAIL = "admin@getcodeforge.dev";
const EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
export const RTL = new Set(["ar", "he"]);

// earlatch/js/lang.js를 브라우저 없이 실행해 { SEGMENTS, match }를 꺼낸다. 언어 목록의 원본은 lang.js 하나.
export function loadLang() {
  const box = { window: {}, document: { documentElement: { hasAttribute: () => false }, addEventListener() {} }, URLSearchParams };
  vm.runInNewContext(readFileSync(join(ROOT, "js/lang.js"), "utf8"), box);
  return box.window.EarLatchLang;
}
// 주소 조각은 문구 파일 이름(html lang 코드, 예: fr-CA)을 소문자로 바꾼 것이다.
const FILE_CODES = Object.fromEntries(
  readdirSync(join(ROOT, "content")).filter((f) => f.endsWith(".json")).map((f) => [f.slice(0, -5).toLowerCase(), f.slice(0, -5)])
);
export const fileCode = (seg) => FILE_CODES[seg] || seg;

export const PAGES = [
  { id: "home", path: "" },
  { id: "support", path: "support/" },
  { id: "privacy", path: "privacy/" },
  { id: "terms", path: "term/" },
];
const BY_ID = Object.fromEntries(PAGES.map((p) => [p.id, p]));

export const escText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const escAttr = (s) => escText(s).replace(/"/g, "&quot;");
const linkify = (s) =>
  escText(s)
    .replace("{email}", `<a href="mailto:${EMAIL}">${EMAIL}</a>`)
    .replace("{eula}", `<a href="${EULA}" rel="noopener">${EULA.replace("https://www.", "")}</a>`);

export const pageUrl = (seg, page) => `${SITE}${seg === "en" ? "" : `${seg}/`}${page.path}`;
export const pageFile = (seg, page) => join(ROOT, seg === "en" ? "" : seg, page.path, "index.html");

const ICON = {
  check: '<svg class="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" class="ic-bg"/><path d="M7 12.5 10.5 16 17 8.5" class="ic-fg" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  globe: '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M15.3 9A6.3 6.3 0 1 1 2.7 9a6.3 6.3 0 0 1 12.6 0ZM2.7 9h12.6M9 2.7c1.8 1.73 2.7 3.83 2.7 6.3S10.8 13.58 9 15.3C7.2 13.58 6.3 11.48 6.3 9S7.2 4.43 9 2.7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
};

function render(seg, page, ctx) {
  const t = ctx.content[seg];
  const code = fileCode(seg);
  const depth = (seg === "en" ? 0 : 1) + (page.path ? 1 : 0);
  const up = "../".repeat(depth); // earlatch/ 폴더까지
  const to = (p, s = seg) => `${up}${s === "en" ? "" : `${s}/`}${p.path}` || "./";
  const home = to(BY_ID.home); // 이 언어의 랜딩
  const legal = page.id === "home" ? null : t[`${page.id}Page`];
  const title = legal ? `${legal.title} — EarLatch` : t.meta.title;
  const description = legal ? legal.lead : t.meta.description;
  const isRoot = seg === "en";

  const hreflang = [
    ...ctx.segments.map((s) => `    <link rel="alternate" hreflang="${fileCode(s)}" href="${pageUrl(s, page)}" />`),
    `    <link rel="alternate" hreflang="x-default" href="${pageUrl("en", page)}" />`,
  ].join("\n");
  const langMenu = ctx.segments
    .map((s) => `            <li><a href="${to(page, s)}${s === "en" ? "?lang=en" : ""}" hreflang="${fileCode(s)}" lang="${fileCode(s)}" data-lang="${s}"${s === seg ? ' aria-current="true"' : ""}>${escText(ctx.content[s].meta.langName)}</a></li>`)
    .join("\n");
  const anchor = (id) => (page.id === "home" ? `#${id}` : `${home.replace(/^\.\/$/, "")}#${id}`);

  const nav = `    <header class="nav">
      <div class="wrap nav-inner">
        <a class="brand" href="${home}"><img src="${up}img/app-icon-64.png" width="32" height="32" alt="" />EarLatch</a>
        <nav class="nav-links" aria-label="EarLatch">
${["features", "how", "pricing", "faq"].map((id) => `          <a href="${anchor(id)}">${escText(t.nav[id])}</a>\n`).join("")}          <a href="${to(BY_ID.support)}"${page.id === "support" ? ' aria-current="page"' : ""}>${escText(t.nav.support)}</a>
        </nav>
        <details class="lang">
          <summary aria-label="${escAttr(t.nav.language)}">${ICON.globe}<span>${escText(t.meta.langName)}</span></summary>
          <ul>
${langMenu}
          </ul>
        </details>
      </div>
    </header>`;

  const footer = `    <footer class="footer">
      <div class="wrap">
        <div class="footer-row">
          <a class="brand" href="${home}"><img src="${up}img/app-icon-64.png" width="28" height="28" alt="" />EarLatch</a>
          <nav class="footer-links" aria-label="EarLatch">
            <a href="${to(BY_ID.privacy)}">${escText(t.footer.privacy)}</a>
            <a href="${to(BY_ID.terms)}">${escText(t.footer.terms)}</a>
            <a href="${to(BY_ID.support)}">${escText(t.footer.support)}</a>
          </nav>
        </div>
        <p class="footer-legal">© 2026 Won gyo Lee. ${escText(t.footer.legal)}</p>
      </div>
    </footer>`;

  const main = page.id === "home" ? homeBody(t, up) : legalBody(legal, page.id === "support" ? t.supportPage : null);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "EarLatch",
    operatingSystem: "macOS 14",
    applicationCategory: "UtilitiesApplication",
    description: t.meta.description,
    url: pageUrl(seg, BY_ID.home),
    downloadUrl: STORE_URL,
    inLanguage: code,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  }).replace(/</g, "\\u003c");

  return `<!DOCTYPE html>
<!-- 생성 파일. 원본: earlatch/content/${code}.json → node tools/build-earlatch.mjs. 직접 고치지 말 것. -->
<html lang="${code}" dir="${RTL.has(seg) ? "rtl" : "ltr"}"${isRoot ? ` data-root data-page="${page.path}" data-base="${up || "./"}"` : ""}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${escText(title)}</title>
    <meta name="description" content="${escAttr(description)}" />
    <meta name="color-scheme" content="dark" />
    <meta name="theme-color" content="#0E1112" />
    <link rel="canonical" href="${pageUrl(seg, page)}" />
${hreflang}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="EarLatch" />
    <meta property="og:title" content="${escAttr(title)}" />
    <meta property="og:description" content="${escAttr(description)}" />
    <meta property="og:url" content="${pageUrl(seg, page)}" />
    <meta property="og:image" content="${SITE}img/app-icon-512.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="${up}img/favicon-32.png" />
    <link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png" />
    <!-- 영어 페이지는 첫 방문 언어 감지로 다른 언어 주소로 보내야 해서 CSS보다 먼저, 그리기 전에(동기) 실행한다. 분석·추적 스크립트 없음. -->
    <script src="${up}js/lang.js?v=1"${isRoot ? "" : " defer"}></script>
    <link rel="stylesheet" href="${up}css/earlatch.css?v=1" />
${page.id === "home" ? `    <script type="application/ld+json">${jsonLd}</script>\n` : ""}  </head>
  <body>
    <a class="skip-link" href="#main">${escText(t.nav.skip)}</a>
${nav}
    <main id="main">
${main}
    </main>
${footer}
  </body>
</html>
`;
}

const shot = (up, [file, w, h], alt, eager = false) =>
  `<img src="${up}img/${file}" width="${w}" height="${h}" alt="${escAttr(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" />`;
const storeLink = (label, cls) => `<a class="${cls}" href="${STORE_URL}" rel="noopener">${escText(label)}</a>`;
const heading = (eyebrow, title, sub, id) =>
  `<div class="heading"><p class="eyebrow">${escText(eyebrow)}</p><h2${id ? ` id="${id}-title"` : ""}>${escText(title)}</h2>${sub ? `<p class="sub">${escText(sub)}</p>` : ""}</div>`;

function homeBody(t, up) {
  const shots = [
    ["panel-meeting.png", 320, 281],
    ["settings-detection.png", 560, 419],
    ["settings-general.png", 560, 355],
  ];
  const plan = (p, hi) => `          <div class="plan${hi ? " plan-hi" : ""}">
            <p class="plan-name">${escText(p.name)}</p>
            <p class="plan-price"><strong>${escText(p.price)}</strong> <span>${escText(p.unit)}</span></p>
            <ul class="checks">${p.items.map((i) => `<li>${ICON.check}<span>${escText(i)}</span></li>`).join("")}</ul>
          </div>`;
  return `      <section class="hero">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">${escText(t.hero.eyebrow)}</p>
            <h1>${escText(t.hero.title)}</h1>
            <p class="sub">${escText(t.hero.sub)}</p>
            ${storeLink(t.hero.cta, "btn")}
            <p class="note">${escText(t.hero.note)}</p>
          </div>
          <div class="desk">
            <div class="desk-bar"><span class="desk-dot"></span></div>
            ${shot(up, shots[0], t.hero.shotAlt, true)}
          </div>
        </div>
      </section>
      <section class="facts" aria-label="${escAttr(t.features.eyebrow)}">
        <ul class="wrap checks facts-list">${t.facts.map((f) => `<li>${ICON.check}<span>${escText(f)}</span></li>`).join("")}</ul>
      </section>
      <section class="section" id="how" aria-labelledby="how-title">
        <div class="wrap">
          ${heading(t.how.eyebrow, t.how.title, null, "how")}
          <ol class="steps">${t.how.steps.map((s, i) => `<li class="step"><span class="num">${i + 1}</span><h3>${escText(s.title)}</h3><p>${escText(s.body)}</p></li>`).join("")}</ol>
        </div>
      </section>
      <section class="section section-gray" id="features" aria-labelledby="features-title">
        <div class="wrap">
          ${heading(t.features.eyebrow, t.features.title, null, "features")}
${t.features.items
  .map(
    (f, i) => `          <div class="feature${i % 2 ? " feature-flip" : ""}">
            <div class="feature-text"><h3>${escText(f.title)}</h3><p>${escText(f.body)}</p></div>
            <div class="screen">${shot(up, shots[i], f.alt)}</div>
          </div>`
  )
  .join("\n")}
        </div>
      </section>
      <section class="section section-deep" aria-labelledby="privacy-title">
        <div class="wrap">
          ${heading(t.privacy.eyebrow, t.privacy.title, null, "privacy")}
          <div class="points">${t.privacy.points.map((p) => `<div class="point"><h3>${escText(p.title)}</h3><p>${escText(p.body)}</p></div>`).join("")}</div>
        </div>
      </section>
      <section class="section" id="pricing" aria-labelledby="pricing-title">
        <div class="wrap">
          ${heading(t.pricing.eyebrow, t.pricing.title, t.pricing.sub, "pricing")}
          <div class="plans">
${plan(t.pricing.trial, false)}
${plan(t.pricing.full, true)}
          </div>
        </div>
      </section>
      <section class="section section-gray" id="faq" aria-labelledby="faq-title">
        <div class="wrap narrow">
          ${heading(t.faq.eyebrow, t.faq.title, null, "faq")}
          <div class="faq">${t.faq.items.map((f) => `<details><summary>${escText(f.q)}</summary><p>${escText(f.a)}</p></details>`).join("")}</div>
        </div>
      </section>
      <section class="section cta">
        <div class="wrap">
          <h2>${escText(t.cta.title)}</h2>
          ${storeLink(t.cta.link, "text-link")}
        </div>
      </section>`;
}

function legalBody(doc, support) {
  const block = (s) => {
    const tag = s.ordered ? "ol" : "ul";
    return `          <section class="doc-section">
            <h2>${escText(s.h)}</h2>${s.p ? `\n            <p>${linkify(s.p)}</p>` : ""}${s.list ? `\n            <${tag}>${s.list.map((i) => `<li>${linkify(i)}</li>`).join("")}</${tag}>` : ""}
          </section>`;
  };
  const contact = support
    ? `          <div class="contact">
            <p class="eyebrow">${escText(support.emailLabel)}</p>
            <p class="contact-email"><a href="mailto:${EMAIL}">${EMAIL}</a></p>
            <p>${escText(support.emailNote)}</p>
          </div>\n`
    : "";
  return `      <section class="doc-head">
        <div class="wrap narrow">
          <h1>${escText(doc.title)}</h1>${doc.updated ? `\n          <p class="updated">${escText(doc.updated)}</p>` : ""}
          <p class="sub">${escText(doc.lead)}</p>
        </div>
      </section>
      <section class="doc">
        <div class="wrap narrow">
${contact}${doc.sections.map(block).join("\n")}
        </div>
      </section>`;
}

// [[파일 경로, html], ...]. 테스트가 쓰도록 언어 목록·문구·match도 함께 돌려준다.
export function buildAll() {
  const { SEGMENTS: segments, match } = loadLang();
  const content = {};
  for (const seg of segments) {
    const f = join(ROOT, "content", `${fileCode(seg)}.json`);
    if (!existsSync(f)) throw new Error(`문구 파일 없음: content/${fileCode(seg)}.json`);
    content[seg] = JSON.parse(readFileSync(f, "utf8"));
  }
  const ctx = { segments, content };
  const out = [];
  for (const seg of segments) for (const page of PAGES) out.push([pageFile(seg, page), render(seg, page, ctx)]);
  return { files: out, segments, content, match };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [file, html] of buildAll().files) {
    if (existsSync(file) && readFileSync(file, "utf8") === html) continue; // 같은 파일은 다시 쓰지 않는다
    if (check) { console.log(`다름: ${file.slice(REPO.length + 1)}`); stale++; continue; }
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
  if (check) {
    console.log(stale ? `원본과 다른 파일 ${stale}개 — node tools/build-earlatch.mjs` : "생성 파일 최신");
    process.exit(stale ? 1 : 0);
  }
  console.log("생성 완료");
}
