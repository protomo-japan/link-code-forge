# link-code-forge

**각 링크(제품)별로 `Spot Stapler`와 같은 전용 페이지를 만드는 프로젝트입니다.**

하나의 저장소에서 여러 제품의 이용약관·개인정보 처리방침·고객 지원 정적 페이지를 관리합니다. 제품마다 고유한 링크(폴더)를 갖고, 각 링크는 `spotStapler/`처럼 자체 허브·법적 문서·다국어 지원을 포함하는 독립된 페이지 묶음으로 구성됩니다. 새 제품을 추가하면 그 제품만의 `Spot Stapler` 같은 페이지가 하나 더 생기는 구조입니다.

현재 등록된 제품: **Spot Stapler**(위치 기반 리마인더 앱), **Stepdose**(GLP-1 복약 기록 앱 — 옛 이름·경로 `cadence/`), **EarLatch**(회의 중 에어팟을 맥에 붙잡아 두는 macOS 메뉴 막대 앱).

## 로컬 미리보기

### 방법 1: 파일로 바로 열기

`index.html`을 브라우저에서 직접 열면 전체 제품 목록이 표시됩니다.

### 방법 2: 로컬 서버 (권장)

```bash
./serve.sh
```

서버가 실행 중이어야 `http://localhost:8080/...` 주소로 접근할 수 있습니다.

| 페이지 | 파일 경로 | 서버 URL |
|--------|-----------|----------|
| 전체 목록 | `index.html` | http://localhost:8080/ |
| Spot Stapler 랜딩 | `spotStapler/index.html` | http://localhost:8080/spotStapler/ (`?lang=ko` 등 8개 언어) |
| 이용약관 | `spotStapler/term/index.html` | http://localhost:8080/spotStapler/term |
| 개인정보 처리방침 | `spotStapler/privacy/index.html` | http://localhost:8080/spotStapler/privacy |
| 고객 지원 | `spotStapler/support/index.html` | http://localhost:8080/spotStapler/support |
| 설치(공유 링크) | `spotStapler/install/index.html` | http://localhost:8080/spotStapler/install |
| Stepdose | `stepdose/index.html` | http://localhost:8080/stepdose/ |
| 이용약관 | `stepdose/term/index.html` | http://localhost:8080/stepdose/term/ |
| 개인정보 처리방침 | `stepdose/privacy/index.html` | http://localhost:8080/stepdose/privacy/ |
| 고객 지원 | `stepdose/support/index.html` | http://localhost:8080/stepdose/support/ |
| 계정·데이터 삭제 | `stepdose/delete/index.html` | http://localhost:8080/stepdose/delete/ (`?lang=ko` 등 9개 언어, `#data`) |
| EarLatch | `earlatch/index.html` | http://localhost:8080/earlatch/ (37개 언어: `/earlatch/<언어>/`) |
| 지원·개인정보·약관 | `earlatch/{support,privacy,term}/index.html` | http://localhost:8080/earlatch/support/ 등 |
| 옛 주소 | `cadence/**/index.html` | http://localhost:8080/cadence/… → `/stepdose/…`로 리디렉션 |

## 구조

```
link-code-forge/
├── index.html              # 전체 제품 목록
├── CNAME                   # GitHub Pages 커스텀 도메인 (link.getcodeforge.dev)
├── css/site.css            # 목록·제품 허브 공통 스타일
├── js/
│   ├── config.js           # 공통 설정
│   ├── products.js         # 제품 등록 (새 제품 추가 시 수정)
│   └── site.js             # 목록·허브 렌더링
├── spotStapler/            # 제품별 폴더
│   ├── index.html          # 랜딩(마케팅) 페이지, 8개 언어(?lang=)
│   ├── css/legal.css       # 법률 문서 스타일 (landing.css: 랜딩)
│   ├── img/                # 랜딩 이미지(언어별 캡처 img/<lang 소문자>/, Apple 공식 배지 img/badges/)
│   ├── js/                 # legal.js·*-content.js(법률), landing.js·landing-content.js(랜딩 문구)
│   ├── term/index.html
│   ├── privacy/index.html
│   └── support/index.html
├── stepdose/               # Stepdose(옛 이름 Cadence) — spotStapler와 같은 구조
│   ├── index.html
│   ├── css/legal.css
│   ├── img/app-icon.svg
│   ├── js/                 # lang.js(언어 결정), legal.js·*-content.js(법률), delete.js·delete-content.js(삭제 안내)
│   ├── term/index.html
│   ├── privacy/index.html
│   ├── support/index.html
│   └── delete/index.html   # 계정·데이터 삭제 안내(Google Play 계정 삭제 URL)
├── cadence/                # 옛 주소 리디렉션만(앱·스토어 양식이 이 주소를 씀 — 지우지 말 것)
└── .github/workflows/
    └── deploy.yml          # main push 시 gh-pages 자동 배포
```

## 새 제품 추가 방법

1. `js/products.js`의 `CODE_FORGE_PRODUCTS` 배열에 제품 정보 추가
2. `{productName}/` 폴더 생성 (`spotStapler/` 구조 참고)
3. `{productName}/index.html` 생성 후 `CodeForgeSite.renderProductPage(..., "productId")` 호출

## 배포

GitHub Pages로 배포합니다. `main` 브랜치에 push하면 `.github/workflows/deploy.yml` 워크플로우가 저장소 전체를 `gh-pages` 브랜치로 자동 배포합니다.

```bash
git push origin main   # 이후 자동 배포
```

- **소스**: `main` 브랜치
- **배포본**: `gh-pages` 브랜치 (자동 생성·갱신, 직접 수정하지 않음)
- **라이브 URL**: https://link.getcodeforge.dev/

### 커스텀 도메인 (link.getcodeforge.dev)

루트의 `CNAME` 파일에 도메인이 지정되어 있어, 배포 시 GitHub Pages가 자동으로 인식합니다.

DNS는 도메인 등록처(Squarespace)에서 아래 CNAME 레코드로 설정합니다.

| Host | Type | Value |
|------|------|-------|
| `link` | `CNAME` | `wglee0511.github.io` |

GitHub 저장소 `Settings → Pages`에서 Custom domain 확인 후, 인증서 발급이 끝나면 **Enforce HTTPS**를 켭니다.

## Spot Stapler

### 지원 언어

한국어(`ko`), 영어(`en`), 일본어(`ja`), 중국어(`zh`), 스페인어(`es`)

언어는 URL 쿼리(`?lang=ko`) 또는 상단 언어 버튼으로 전환됩니다.

### 배포 (spotstapler.app)

앱에서 사용하는 URL:

- `https://spotstapler.app/term`
- `https://spotstapler.app/privacy`
- `https://spotstapler.app/support`

`spotstapler.app` 도메인에는 **`spotStapler/` 폴더 내용을 사이트 루트**로 배포합니다.

이 저장소 전체를 하나의 도메인(`link.getcodeforge.dev`)에 배포할 경우 경로는 `/spotStapler/term`, `/spotStapler/privacy`, `/spotStapler/support` 입니다.

### 고객 지원 (앱스토어 지원 URL)

`support/index.html`은 App Store·Google Play 심사에서 요구하는 지원 URL 용도입니다. 문의 이메일(`admin@getcodeforge.dev`)과 알림·구독·환불 관련 FAQ를 5개 언어로 제공합니다. 콘텐츠는 `js/support-content.js`에 있습니다.

## Stepdose

GLP-1 약물의 투여를 기록하고, 증량 일정을 따라가며, 증상·체중을 남기는 앱입니다(옛 이름 Cadence). `spotStapler/`와 같은 구조를 따릅니다.

### 지원 언어

- 계정·데이터 삭제 안내: 한국어(`ko`), 영어(`en`), 일본어(`ja`), 중국어 간체(`zh`), 스페인어(`es`), 독일어(`de`), 프랑스어(`fr`), 포르투갈어(`pt`), 이탈리아어(`it`) — de·fr·pt·it·ja·zh·es는 기계 번역(원어민 검수 전)
- 이용약관·개인정보 처리방침·고객 지원: ko, en, ja, zh, es (그 밖의 언어는 영어로 보여 줌)

언어는 `?lang=ko` → 언어 칩에서 직접 고른 언어 → 브라우저 언어 → 시간대·지역 → 영어 순서로 정합니다(`stepdose/js/lang.js`).

### 문서 작성 시 유의점

Stepdose는 **건강 데이터**(복약·증상·체중 기록, Apple 건강 / Health Connect 연동)를 다루므로, 법적 문서에 spotStapler에는 없는 조항이 포함됩니다.

- **의학적 조언이 아님**: 앱은 기록 도구이며 용량을 자동으로 바꾸지 않습니다. 증량 사다리는 표준 일정을 근거로 한 예시입니다. 약관 제6조·개인정보 처리방침 상단 고지·지원 페이지 FAQ에 모두 명시되어 있습니다.
- **민감정보 처리**: 복약·증상·체중 기록은 「개인정보 보호법」상 민감정보에 해당합니다. 광고·마케팅 이용 및 제3자 판매를 하지 않는다는 점을 명시합니다.
- **로컬 우선·동기화 옵트인**: 기기(SQLite)가 진실의 원천이며, 게스트 이용 시 기록이 서버로 전송되지 않습니다. 로그인(Google·Apple)할 때만 Supabase로 동기화되고, 충돌은 마지막 쓰기 우선으로 해결됩니다.
- **약 상표명·체중 감량 효과 문구를 쓰지 않습니다.**
- **삭제 안내의 보관 기간**은 `stepdose/js/delete-content.js` 맨 위 `STEPDOSE_DELETE_FACTS.retention`에 숫자(일)를 넣으면 9개 언어에 한 번에 들어갑니다. 비어 있으면 `{N_BACKUP}` 같은 자리표시가 그대로 보입니다.

### 배포 URL

- `https://link.getcodeforge.dev/stepdose/term/`
- `https://link.getcodeforge.dev/stepdose/privacy/`
- `https://link.getcodeforge.dev/stepdose/support/` (앱스토어 지원 URL)
- `https://link.getcodeforge.dev/stepdose/delete/` (계정·데이터 삭제, 일부 삭제는 `#data`)
- 옛 주소 `https://link.getcodeforge.dev/cadence/…`(`/cadence/delete/`·`/cadence/delete/#data` 포함)는 같은 `/stepdose/…`로 리디렉션합니다(검색어·해시 유지). 출시된 iOS 앱과 Play 데이터 보안 양식이 옛 주소를 쓰므로 `cadence/`는 지우지 않습니다.

## 랜딩 페이지 검사

```bash
node tests/spotStapler-landing.mjs   # 문구 키·이미지 경로(대소문자) 정적 검사
# 브라우저 검사(8개 언어 × 1440·900·390·320): 로컬 서버를 띄운 뒤
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8080/spotStapler/ node tests/spotStapler-landing.mjs
```

## Stepdose 검사

```bash
node tests/stepdose.mjs           # 정적 검사(문구 키·자리표시, id="data", 언어 결정, 리디렉션, 옛 이름·상표명)
node tests/stepdose.mjs --write   # 삭제 안내 문구를 고친 뒤 delete/index.html의 정적 영어 본문 다시 쓰기
# 브라우저 검사(리디렉션·9개 언어 × 1280·390·언어 자동 결정): 저장소 루트에서 서버를 띄운 뒤
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8765/ node tests/stepdose.mjs
```

## EarLatch

회의가 시작되면 에어팟을 맥으로 가져오고 회의가 끝날 때까지 붙잡아 두는 macOS 메뉴 막대 앱입니다. 앱 저장소는 비공개라 App Store의 마케팅·지원·개인정보 처리방침 URL을 이 저장소에서 제공합니다. 디자인은 Figma "Web — EarLatch (link-code-forge)"(다크 모드)입니다.

### 배포 URL

- `https://link.getcodeforge.dev/earlatch/` (마케팅 URL)
- `https://link.getcodeforge.dev/earlatch/support/` (지원 URL)
- `https://link.getcodeforge.dev/earlatch/privacy/` (개인정보 처리방침 URL)
- `https://link.getcodeforge.dev/earlatch/term/` (이용약관 — App Store 표준 EULA를 가리킴)

### 언어

앱과 같은 **37개 언어**(ar·he는 오른쪽→왼쪽). 언어마다 주소가 따로입니다: 영어는 `/earlatch/…`(x-default), 나머지는 `/earlatch/<언어>/…`(`ko`, `ja`, `zh-hans`, `pt-br`, `es-419`, `fr-ca` 등 소문자). 영어 페이지는 첫 방문 때 `?lang=` → 메뉴에서 고른 언어 → 브라우저 언어 순서로 그 언어 주소로 보냅니다(크롤러 제외, `earlatch/js/lang.js`). 영어 외 언어는 기계 번역(원어민 검수 전)이고, 앱 화면 용어는 앱의 String Catalog 번역과 맞췄습니다.

### 문구 고치기

1. `earlatch/content/en.json`(정본)과 각 언어 `earlatch/content/<언어>.json`을 고칩니다. HTML은 쓰지 않고, `{email}`·`{eula}` 자리표시는 그대로 둡니다.
2. `node tools/check-earlatch-content.mjs` — 번역이 영어와 같은 구조·자리표시인지 확인
3. `node tools/build-earlatch.mjs` — 언어별 정적 페이지(37개 언어 × 4페이지) 다시 만들기. 생성된 `index.html`은 직접 고치지 않습니다.
4. `node tests/earlatch.mjs` — 생성 파일이 최신인지, lang·dir·hreflang·링크·언어 감지 규칙 검사

App Store 버튼은 `https://apps.apple.com/app/id6849434209`로 갑니다(앱 출시 전에는 열리지 않음). 공식 Mac App Store 배지는 아직 넣지 않았습니다.
