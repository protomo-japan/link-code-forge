// EarLatch 웹페이지(earlatch/) 정적 검사.
//
//   node tests/earlatch.mjs
//     → 언어 목록(lang.js)과 문구 파일이 맞는지, 번역이 영어와 같은 구조·자리표시인지, 생성 파일이 최신인지,
//       모든 페이지의 lang·dir·canonical·hreflang, 남은 자리표시, 상대 링크·이미지가 실제 파일을 가리키는지,
//       브라우저 언어 → 주소 조각 규칙을 확인한다.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compare } from "../tools/check-earlatch-content.mjs";
import { buildAll, fileCode, ROOT, PAGES, RTL, pageUrl } from "../tools/build-earlatch.mjs";

const failures = [];
const fail = (m) => failures.push(m);
const check = (ok, m) => ok || fail(m);

// ── 빌드(언어 목록·문구를 함께 돌려준다) ──
let built;
try { built = buildAll(); } catch (e) { console.log(`✗ 빌드 실패: ${e.message}`); process.exit(1); }
const { segments, match } = built;

// ── 언어 목록과 문구 파일 ──
const files = readdirSync(join(ROOT, "content")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
const expected = segments.map(fileCode).sort();
check(JSON.stringify(files) === JSON.stringify(expected), `문구 파일 ≠ 언어 목록: 파일 ${files.join(",")} / 목록 ${expected.join(",")}`);
check(segments.length === 37, `언어 수 ${segments.length} (앱과 같은 37개여야 함)`);

const en = built.content.en;
const names = new Set();
for (const seg of segments) {
  const code = fileCode(seg), tr = built.content[seg];
  for (const p of compare(en, tr)) fail(`${code}: ${p}`);
  if (names.has(tr.meta?.langName)) fail(`${code}: 언어 이름 중복 ${tr.meta?.langName}`);
  names.add(tr.meta?.langName);
  if (code !== "en" && JSON.stringify(tr.faq) === JSON.stringify(en.faq)) fail(`${code}: FAQ가 번역되지 않음`);
}

// ── 생성 파일: 디스크와 같은지, 각 페이지의 lang·dir·canonical·hreflang·자리표시·상대 링크 ──
const exists = new Map(); // 같은 파일을 여러 페이지가 가리키므로 확인 결과를 재사용
const existsCached = (f) => (exists.has(f) ? exists.get(f) : exists.set(f, existsSync(f)).get(f));
let i = 0;
for (const seg of segments) {
  for (const page of PAGES) {
    const [file, html] = built.files[i++];
    const where = file.slice(ROOT.length + 1);
    if (!existsSync(file) || readFileSync(file, "utf8") !== html) fail(`생성 파일이 최신이 아님: ${where} — node tools/build-earlatch.mjs`);
    check(html.includes(`<html lang="${fileCode(seg)}" dir="${RTL.has(seg) ? "rtl" : "ltr"}"`), `${where}: lang/dir`);
    check(html.includes(`<link rel="canonical" href="${pageUrl(seg, page)}" />`), `${where}: canonical`);
    check((html.match(/rel="alternate" hreflang=/g) || []).length === segments.length + 1, `${where}: hreflang 수`);
    check(!/\{(email|eula)\}|\{\{/.test(html), `${where}: 자리표시가 남음`);
    check(seg === "en" ? html.includes("data-root") : !html.includes("data-root"), `${where}: data-root(영어 페이지만)`);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|#)/.test(url)) continue;
      const clean = url.split(/[?#]/)[0];
      let target = resolve(dirname(file), clean);
      if (clean === "" || clean.endsWith("/")) target = join(target, "index.html");
      check(existsCached(target), `${where}: 없는 파일을 가리킴 ${url}`);
    }
  }
}
check(RTL.has("ar") && RTL.has("he") && RTL.size === 2, "오른쪽→왼쪽 언어는 ar·he");

// ── macOS 화면 이름과 날짜 표기 (Apple 지원 문서 기준) ──
const TERMS = { ko: { "블루투스": "Bluetooth" }, he: { "› הודעות": "› עדכונים" }, th: { "การตั้งค่าระบบ › Bluetooth": "การตั้งค่าระบบ › บลูทูธ" } };
for (const [lang, terms] of Object.entries(TERMS)) {
  const text = JSON.stringify(built.content[lang]);
  for (const [bad, good] of Object.entries(terms)) check(!text.includes(bad), `${lang}: ‘${bad}’ 대신 macOS 표기 ‘${good}’`);
}
for (const page of ["privacyPage", "termsPage"]) {
  const updated = built.content.th[page]?.updated ?? "";
  check(/ค\.ศ\. \d{4}/.test(updated), `th ${page}.updated: 불기 연도만 쓰지 말고 서기(ค.ศ.)를 함께 — ${updated}`);
}

// ── 브라우저 언어 → 주소 조각 ──
const cases = {
  "en-US": "en", ko: "ko", "ko-KR": "ko", "zh-CN": "zh-hans", "zh-Hans-CN": "zh-hans", "zh-TW": "zh-hant", "zh-Hant-HK": "zh-hk", "zh-Hans-HK": "zh-hans", "zh-Hant-TW": "zh-hant", "zh-MO": "zh-hk",
  "zh-HK": "zh-hk", pt: "pt-br", "pt-BR": "pt-br", "pt-PT": "pt-pt", es: "es", "es-ES": "es", "es-MX": "es-419", "es-419": "es-419",
  "fr-FR": "fr", "fr-CA": "fr-ca", no: "nb", "nn-NO": "nb", "nb-NO": "nb", iw: "he", "he-IL": "he", "ar-SA": "ar", "de-AT": "de", xx: null, "": null,
};
for (const [tag, want] of Object.entries(cases)) check(match(tag) === want, `lang.js match(${JSON.stringify(tag)}) = ${match(tag)}, 기대 ${want}`);

if (failures.length) {
  console.log(failures.map((f) => `✗ ${f}`).join("\n"));
  console.log(`earlatch fail=${failures.length}`);
  process.exit(1);
}
console.log(`earlatch ok (언어 ${segments.length}개 × 페이지 ${PAGES.length}개)`);
