# link-code-forge

**각 링크(제품)별로 `Spot Stapler`와 같은 전용 페이지를 만드는 프로젝트입니다.**

하나의 저장소에서 여러 제품의 이용약관·개인정보 처리방침·고객 지원 정적 페이지를 관리합니다. 제품마다 고유한 링크(폴더)를 갖고, 각 링크는 `spotStapler/`처럼 자체 허브·법적 문서·다국어 지원을 포함하는 독립된 페이지 묶음으로 구성됩니다. 새 제품을 추가하면 그 제품만의 `Spot Stapler` 같은 페이지가 하나 더 생기는 구조입니다.

현재 등록된 제품: **Spot Stapler**(위치 기반 리마인더 앱), **Cadence**(GLP-1 복약 기록 앱).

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
| Cadence | `cadence/index.html` | http://localhost:8080/cadence/ |
| 이용약관 | `cadence/term/index.html` | http://localhost:8080/cadence/term |
| 개인정보 처리방침 | `cadence/privacy/index.html` | http://localhost:8080/cadence/privacy |
| 고객 지원 | `cadence/support/index.html` | http://localhost:8080/cadence/support |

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
├── cadence/                # 제품별 폴더 (spotStapler와 동일 구조)
│   ├── index.html
│   ├── css/legal.css
│   ├── js/
│   ├── term/index.html
│   ├── privacy/index.html
│   └── support/index.html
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

## Cadence

GLP-1 약물(위고비·오젬픽·마운자로 등)의 투여를 기록하고, 증량 일정을 따라가며, 증상·체중을 남기는 앱입니다. `spotStapler/`와 동일한 구조를 따릅니다.

### 지원 언어

한국어(`ko`), 영어(`en`), 일본어(`ja`), 중국어(`zh`), 스페인어(`es`)

언어는 URL 쿼리(`?lang=ko`) 또는 상단 언어 버튼으로 전환됩니다.

### 문서 작성 시 유의점

Cadence는 **건강 데이터**(복약·증상·체중 기록, Apple 건강 / Health Connect 연동)를 다루므로, 법적 문서에 spotStapler에는 없는 조항이 포함됩니다.

- **의학적 조언이 아님**: 앱은 기록 도구이며 용량을 자동으로 바꾸지 않습니다. 증량 사다리는 표준 일정을 근거로 한 예시입니다. 약관 제6조·개인정보 처리방침 상단 고지·지원 페이지 FAQ에 모두 명시되어 있습니다.
- **민감정보 처리**: 복약·증상·체중 기록은 「개인정보 보호법」상 민감정보에 해당합니다. 광고·마케팅 이용 및 제3자 판매를 하지 않는다는 점을 명시합니다.
- **로컬 우선·동기화 옵트인**: 기기(SQLite)가 진실의 원천이며, 게스트 이용 시 기록이 서버로 전송되지 않습니다. 로그인 시에만 Supabase로 동기화되고, 충돌은 마지막 쓰기 우선으로 해결됩니다.

### 배포 URL

이 저장소 전체를 `link.getcodeforge.dev`에 배포하므로 경로는 다음과 같습니다.

- `https://link.getcodeforge.dev/cadence/term`
- `https://link.getcodeforge.dev/cadence/privacy`
- `https://link.getcodeforge.dev/cadence/support` (앱스토어 지원 URL)

## 랜딩 페이지 검사

```bash
node tests/spotStapler-landing.mjs   # 문구 키·이미지 경로(대소문자) 정적 검사
# 브라우저 검사(8개 언어 × 1440·900·390·320): 로컬 서버를 띄운 뒤
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs BASE_URL=http://127.0.0.1:8080/spotStapler/ node tests/spotStapler-landing.mjs
```
