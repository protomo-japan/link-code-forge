// EarLatch 문구 점검: 번역 파일이 영어(정본)와 같은 구조인지, 자리표시가 남아 있는지 본다.
//   node tools/check-earlatch-content.mjs [언어...]            → earlatch/content/<lang>.json (없으면 전부)
// App Store 등록 문구의 길이 제한은 앱 저장소의 tests/store/locales.test.sh가 점검한다.
// 문제가 있으면 한 줄씩 출력하고 종료 코드 1.
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(REPO, "earlatch/content");
const PLACEHOLDERS = /\{(email|eula)\}/g;

const kind = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);

// 영어와 같은 키·같은 배열 길이·같은 타입인지, 문자열이 비지 않았는지, 자리표시가 같은지.
export function compare(en, tr, path = "", out = []) {
  if (kind(en) !== kind(tr)) { out.push(`${path || "(root)"}: 타입이 다름(${kind(en)} ≠ ${kind(tr)})`); return out; }
  if (Array.isArray(en)) {
    if (en.length !== tr.length) out.push(`${path}: 항목 수가 다름(${en.length} ≠ ${tr.length})`);
    en.forEach((v, i) => i < tr.length && compare(v, tr[i], `${path}[${i}]`, out));
  } else if (kind(en) === "object") {
    for (const k of Object.keys(en)) k in tr ? compare(en[k], tr[k], path ? `${path}.${k}` : k, out) : out.push(`${path ? path + "." : ""}${k}: 없음`);
    for (const k of Object.keys(tr)) if (!(k in en)) out.push(`${path ? path + "." : ""}${k}: 영어에 없는 키`);
  } else if (typeof en === "string") {
    if (!tr.trim()) out.push(`${path}: 비어 있음`);
    const a = (en.match(PLACEHOLDERS) || []).sort().join(), b = (tr.match(PLACEHOLDERS) || []).sort().join();
    if (a !== b) out.push(`${path}: 자리표시가 다름(${a || "없음"} ≠ ${b || "없음"})`);
    if (/<[a-z/]/i.test(tr)) out.push(`${path}: HTML 태그 금지`);
  }
  return out;
}

const listLangs = (dir) => readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "en.json").map((f) => f.slice(0, -5)).sort();

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let problems = 0;
  const en = JSON.parse(readFileSync(join(CONTENT, "en.json"), "utf8"));
  for (const lang of args.length ? args : listLangs(CONTENT)) {
    let tr;
    try { tr = JSON.parse(readFileSync(join(CONTENT, `${lang}.json`), "utf8")); } catch (e) { console.log(`${lang}: 읽기 실패 ${e.message}`); problems++; continue; }
    for (const p of compare(en, tr)) { console.log(`${lang}: ${p}`); problems++; }
  }
  console.log(problems ? `문제 ${problems}개` : "문제 없음");
  process.exit(problems ? 1 : 0);
}
