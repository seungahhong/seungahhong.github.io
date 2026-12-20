---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-12-20
date: 2026-12-20
published: 2026-12-20
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/20/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Kubernetes 1.38.0이 DRA 디바이스 테인트를 GA로 올리고 업그레이드 전 조치가 필요한 변경을 여럿 담았고, Istio·Argo CD·Next.js·Hono·ClickHouse는 인증 우회와 경로 탈출을 막는 보안 수정을 냈습니다.

## 이번 주 한눈에 보기

기간은 2026-12-13 ~ 2026-12-20(KST)입니다. 추적 중인 87개 패키지 가운데 30개의 새 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js (자바스크립트 런타임) | v26.15.1 (LTS) | [있음](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.1) | `sqlite`에 권한 모델 적용, QUIC·TLS 안정성 수정, `stream/iter` 성능 개선 |
| astro (JavaScript 웹 프레임워크) | 7.5.2 | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | CSP 켠 상태의 아일랜드 하이드레이션, `memoryCache()` 중복 재검증 수정 |
| ClickHouse (컬럼형 데이터베이스) | v26.8.70.13-lts (패치 7개) · v26.3.80.13-lts (패치 3개) | [있음](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.70.13-lts.md) | 내장 함수 이름을 가로채는 UDF 차단, 권한 우회 수정, Iceberg 손상 수정 |
| Zed (코드 에디터) | v1.33.0 | 없음 | 딥링크 프롬프트 안전장치, 미리 선택된 LSP 자동완성, Mermaid 테마 적용 |
| pnpm (Node.js 패키지 매니저) | 12.30.1 (패치 2개) | [있음](https://github.com/pnpm/pnpm/blob/v12.30.0/.changeset/changelogs/pnpm%4012.30.0.md) | 도구 설치 방식, `add --save-tool`, configDependencies 보안 패치 배포, 선택 의존성 오류 |
| 🔺 메이저 Electron (데스크톱 앱 플랫폼) | 45.8.2 · 44.13.3 · 43.10.1 | 없음 | Chromium 156.0.8078.159 반영(45), Linux node 자식 프로세스 크래시 보고 |
| Oxfmt (JS/TS 포매터) | 0.83.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | Breaking: `.astro` 파일을 자체 포매팅 |
| Next.js (서버렌더링 React 프레임워크) | 16.5.3 (패치 2개) | 없음 | `next/image`의 Sharp 입력 검증 강화, `ImageResponse` 기본 렌더러를 `resvg`로 |
| Nuxt UI (UI 라이브러리) | 4.13.3 | 없음 | prose 컴포넌트가 스크립트 링크를 무시 |
| TypeScript (JavaScript transpiler) | 7.1.2 | 없음 | 7.1 첫 정식 릴리스, content mapper 크래시 수정, API에 `getSymbolFlags` 추가 |
| FastAPI (Python 웹 프레임워크) | 0.168.3 (패치 3개) | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | `Depends(max_concurrency=...)`의 지연 어노테이션 수정, FastAPI 스킬 확장 |
| React Native (모바일 앱 프레임워크) | 0.89.1 | [있음](https://github.com/facebook/react-native/blob/main/CHANGELOG.md) | DevTools 리다이렉트 보고, Fast Refresh 훅 시그니처 유실, OkHttp 5 크래시 수정 |
| Vite (프론트엔드 빌드 도구) | 8.4.4 (패치 2개) | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `chunkImportMap.include` 지원, 오류 위치 표시 개선, bundled dev 수정 |
| Angular (JavaScript 프레임워크) | 22.3.4 · 21.2.28 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | Signal Forms·라우터 오류 경계·`toSignal` 수정, 21에서 domino 갱신 |
| 🔺 메이저 Hono (엣지용 웹 프레임워크) | 5.0.3 | 없음 | SSG 심볼릭 링크 탈출, `serveStatic`의 `rewriteRequestPath` 경로 검사 |
| Istio (서비스 메시) | 1.32.2 · 1.31.6 · 1.30.10 | 없음 | ambient 인가 정책 fail open, SDS 시크릿 노출, JWKS 루프백 차단 등 보안 수정 |
| Kubernetes (컨테이너 오케스트레이션) | v1.38.0 | [있음](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md) | DRA 디바이스 테인트 GA, ML-DSA 토큰 서명, 기능 게이트 제거 등 조치 필요 변경 |
| Prettier (코드 포매터) | 3.10.3 | [있음](https://github.com/prettier/prettier/blob/main/CHANGELOG.md) | `prettier-ignore`된 export 선언 뒤에 세미콜론이 붙던 문제 수정 |
| React Router (React 라우팅 라이브러리) | 8.5.5 | [있음](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | 슬래시 3개 이상 리다이렉트 거부, `<Links crossOrigin>` 프리로드 적용 |
| Turborepo (JS/TS 빌드 시스템) | 2.11.17 (패치 3개) | 없음 | `turbo run` 대화형 태스크 선택기, `--affected` 판정 수정, 분석 작업 상한 |
| Visual Studio Code (에디터) | 1.151.1 · 1.151.0 | 없음 | 에이전트 핸드오프, 실험적 MCP 서버 패널, `${pathListSeparator}` 변수 |
| Argo CD (Kubernetes 배포 도구) | v3.6.7 · v3.5.13 · v3.4.19 | 없음 | 배지 SVG 이스케이프, 확장 헤더 전달 차단, Helm post-renderer 거부 |
| Base UI (UI 컴포넌트 라이브러리) | 1.10.0 | [있음](https://github.com/mui/base-ui/blob/master/CHANGELOG.md) | Listbox·Password Field 추가(미리보기), Select 필터링, 팝업 포커스 수정 |
| 🔺 메이저 Bazel (빌드 도구) | 9.4.0 | [있음](https://github.com/bazelbuild/bazel/blob/9.4.0/CHANGELOG.md) | `--inject_module`·`--watch_registry` 추가, `--run_under=` 동작 변경, 프록시 인증 헤더 누출 수정 |
| Dragonfly (P2P 파일 배포·이미지 가속) | v2.5.5 | 없음 | 스케줄러 `ListPeers`·이미지 매니페스트 API, Redis TLS 설정 적용 |
| ollama (로컬 오픈 모델 실행) | v0.40.25 (패치 3개) | 없음 | GLM 5.3·Nemotron 3.5 등 모델 지원, OpenAI·Anthropic 호환 API 수정 |
| Rolldown (JS/TS 번들러) | 1.5.1 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | `import.defer()` 지원 확대, import glob `phase` 옵션, CJS·코드 분할 수정 다수 |
| Spring AI (Spring AI 프레임워크) | 2.1.1 · 2.0.4 | 없음 | MCP 세션 제한·요청 크기 제한, 벡터 스토어 필터 이스케이프 |
| 🔺 메이저 Storybook (UI 컴포넌트 개발 도구) | 11.0.7 (패치 2개) · 10.6.11 · 9.1.22 · 8.6.20 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | docgen 메모리 4.4GB→1.5GB, MCP Apps 지원 제거, `storybook.lock` 기록 |
| Vue Router (Vue.js 라우팅 라이브러리) | 5.7.6 (패치 5개) | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | 실험적 라우터 breaking: `linkClass` 도입, `?q`·`?q=` 동일 처리 |

## 패키지별 변경 내용

### Node.js v26.15.1

자바스크립트 런타임입니다.

- **권한 모델**
  - `sqlite`의 `Database`에도 권한 모델 적용
  - `permission.drop()`이 빈 참조를 거부하고, 경로의 현재 타입과 관계없이 fs 권한을 회수
- **QUIC**
  - `connect()` 핸드셰이크 실패 시 프로세스가 abort되던 문제 수정
  - 서버에서 `enableEarlyData` 옵션 반영
  - 세션별 SSL 객체 누수와 스트림 FIN 유실 수정
- **TLS·HTTP**
  - 치명적 TLS 오류 뒤 소켓을 파기하도록 변경
  - 만료된 유휴 소켓을 HTTP 에이전트가 재사용하지 않도록 수정
  - HTTP/2에서 `'aborted'` 전에 RST_STREAM을 보내도록 변경
- `fs.mkdir({ recursive: true })`가 읽기 전용 파일 시스템에서 `EROFS`를 보고하도록 수정
- `fs/promises`의 `readFile`·`writeFile`·`stat` 오류 스택 트레이스 복원
- source map scopes 디코더 추가
- `stream/iter` 결과 객체의 필드 순서 변경, 내부 처리에서 비동기 제너레이터를 걷어낸 성능 개선 다수
- `process.exit()`에서 워커를 기다리다 멈추던 문제, `node --run`이 파일 시스템 오류로 abort되던 문제 수정

릴리스 공지: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.1)

### astro 7.5.2

JavaScript 웹 프레임워크입니다.

- `security.csp`를 켰을 때 인라인 하이드레이션 스크립트를 쓰는 렌더러(`@astrojs/solid-js` 등)의 아일랜드가 하이드레이션되지 않던 문제 수정 — 스크립트 해시를 `script-src`에 자동 추가
- `navigator.connection`이 `null`인 브라우저(Samsung Internet 등)에서 프리페치가 `TypeError`를 내던 문제 수정
- 리다이렉트와 생성 페이지가 많은 정적 빌드의 마무리 단계가 느려지던 문제 수정
- `memoryCache()`가 오래된 항목에 요청마다 별도 백그라운드 재검증을 시작하던 문제 수정 — `swr` 구간에서 항목당 하나만 실행

릴리스 공지: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.70.13-lts · v26.3.80.13-lts

컬럼형 데이터베이스입니다.

- **보안·권한**
  - 내장 함수와 대소문자만 다른 이름의 SQL UDF(`CREATE FUNCTION UPPER ...`)가 모든 사용자의 쿼리와 행 정책 필터에서 내장 함수를 대체하던 문제 수정 — 이제 `FUNCTION_ALREADY_EXISTS`로 거부, 이미 저장된 함수는 더 이상 쓰이지 않음
  - `/processors-profile` 페이지가 다른 사용자의 쿼리를 보는 사람의 권한으로 다시 분석하던 문제 수정
  - `/jemalloc` 페이지의 쿼리 ID가 SQL·인라인 스크립트에 그대로 들어가던 문제 수정
  - 권한 목록으로 저장된 사용자·역할에서 회수한 `SOURCES` 권한이 재시작 뒤 되살아나던 문제 수정 — 이전 버전이 저장한 목록이면 업그레이드 후 `REVOKE`를 다시 실행해야 함
  - (26.3) `CREATE TABLE dst AS src`가 행 정책을 우회하거나 자격 증명을 상속하던 문제, `http` 인증에서 `a:b` 사용자로 로그인되던 문제 수정
- Iceberg 카탈로그가 INSERT 커밋을 받고 응답이 유실됐을 때 테이블이 손상되던 문제 수정
- `ARRAY JOIN`이 Array(Tuple) 열에서 쿼리가 쓰는 원소만 읽도록 개선
- Cassandra 딕셔너리, 깊은 식, `system.contributors` 조회 시 서버 크래시 수정

릴리스 공지: [v26.8.70.13-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.70.13-lts.md) · [v26.3.80.13-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.3.80.13-lts.md)

### Zed v1.33.0

코드 에디터입니다.

- 딥링크로 가져온 에이전트 프롬프트의 안전장치 강화
- 언어 모델 제공자의 도구 검색으로 지연 로드 도구 지원
- 미리 선택된 LSP 자동완성 항목 지원
- 모든 Mermaid 다이어그램을 에디터 테마로 렌더링
- Wayland에서 활성 IME 구간 강조, macOS에서 마우스 클릭 시 IME 조합 종료
- 파일·URL에서 읽는 이미지 크기 제한, 창별 글리프 캐시 추가
- 증분 JSON 파싱 크래시, Tailwind 설정이 객체가 아닐 때 패닉, 붙여 넣은 블록의 자동 들여쓰기 수정

릴리스 공지: 없음

### pnpm 12.30.1 · 12.30.0

Node.js 패키지 매니저입니다.

- **12.30.0 새 기능**
  - `devDependencies`의 npm 패키지를 도구로 설치 — `dependenciesMeta.<name>.tool: true`로 지정하면 명령만 `node_modules/.bin`에 링크되고 코드에서 import할 수 없음
  - `pnpm add --save-tool` 추가 — `crate:`·`aqua:`·`gh-release:` 패키지를 도구로 추가
  - `configDependencies`로 `patchedDependencies`를 배포해 보안 패치를 공유, 패치에 GHSA ID(`fixes`)를 달면 `pnpm audit`이 해당 권고를 숨김
  - `pnpm permissions`에 `--capability`·`--status` 추가, `approve-builds`·`ignored-builds`는 그 별칭으로 바뀜
  - `skills.dirs`를 전역 설정에서 지정, `skills.gitignore` 설정 추가
- **12.30.0 동작 변경**
  - 프로젝트가 선언한 선택 의존성을 해석하지 못하면 `pnpm install` 실패 — `--frozen-lockfile`에서 lockfile에 없는 선택 의존성은 `ERR_PNPM_OUTDATED_LOCKFILE`
  - 버전 범위를 npm `semver`와 같게 해석 — `* || latest`처럼 npm이 거부하는 범위는 더 이상 모든 버전과 맞지 않음
  - `npm:` 같은 프로토콜로 시작하는 지정자를 로컬 경로로 읽지 않음
- **12.30.0 보안 수정**
  - 워크스페이스 밖에서 프로젝트 디렉토리(`node_modules/.bin` 등)의 Python 인터프리터를 찾지 않음
  - PowerShell 명령 shim이 경로 안의 `$`·백틱·따옴표를 문자 그대로 유지
  - 절대 경로나 `..`로 시작하는 경로를 가진 패치 파일 적용 거부
- **12.30.1** — SHA-256 객체 형식 저장소의 Git 의존성 설치 지원

릴리스 공지: [pnpm@12.30.0.md](https://github.com/pnpm/pnpm/blob/v12.30.0/.changeset/changelogs/pnpm%4012.30.0.md) · [pnpm@12.30.1.md](https://github.com/pnpm/pnpm/blob/v12.30.1/.changeset/changelogs/pnpm%4012.30.1.md)

### 🔺 메이저 Electron 45.8.2 · 44.13.3 · 43.10.1

데스크톱 앱 플랫폼입니다.

- **45.8.x**
  - Chromium 156.0.8078.157·156.0.8078.159 반영, V8 수정 하나 체리픽
  - 보안 백포트 뒤 깨졌던 45 릴리스 빌드 복구
- **세 라인 공통** — Linux 릴리스 빌드에서 node 자식 프로세스의 크래시가 보고되지 않던 문제 수정

릴리스 공지: 없음

### Oxfmt 0.83.0

JS/TS 포매터입니다.

- `.astro` 파일을 자체적으로 포매팅 — breaking change(기존 코드를 고쳐야 하는 변경)로 분류되어 포매팅 결과가 달라질 수 있음

릴리스 공지: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### Next.js 16.5.3 · 16.5.2

서버렌더링 React 프레임워크입니다.

- **`next/image` 보안 강화**
  - Sharp로 리사이즈하기 전에 PNG 청크를 검증하고 입력 크기를 제한
  - Sharp에 넘기기 전에 EXIF를 정리
  - TIFF 이미지는 최적화를 건너뜀
- `ImageResponse`의 기본 렌더러를 `sharp`에서 `resvg`로 변경
- 세그먼트 캐시의 프리페치 요청을 현재 오리진에만 보내도록 수정
- Server Action 리다이렉트 체인에서 플랫폼 헤더가 새던 문제 수정
- 정적 파일 루트와 겹치는 `distDir` 거부
- HEAD 요청의 응답 본문을 취소하도록 수정
- `@next/mcp`를 다시 공개 패키지로 배포

릴리스 공지: 없음

### Nuxt UI 4.13.3

UI 라이브러리입니다.

- prose 컴포넌트가 스크립트 링크를 무시하고 `copy`·`avatar` 키를 걸러내도록 수정

릴리스 공지: 없음

### TypeScript 7.1.2

JavaScript transpiler입니다.

- 7.1 계열의 첫 정식 릴리스 — 7.1.0-beta, 7.1.1-rc 뒤에 나옴
- content mapper 관련 크래시와 프로젝트 참조 버그 수정
- API에 `checker.getSymbolFlags` 추가
- `transpileModule`·`transpileDeclaration` 실행 방식 수정
- 실행 파일 경로 탐색(`getExePath.js`) 강화
- 언어 서비스의 이스케이프 관련 버그 수정

릴리스 공지: 없음

### FastAPI 0.168.3 · 0.168.2 · 0.168.1

Python 웹 프레임워크입니다.

- **0.168.3** — 지연 평가 어노테이션을 쓸 때 `Depends(max_concurrency=...)`가 동작하지 않던 문제 수정
- **0.168.2** — FastAPI 스킬에 FastAPI Cloud·Pydantic 스킬을 함께 포함
- **0.168.1** — FastAPI 스킬에 업그레이드 가이드 추가

릴리스 공지: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### React Native 0.89.1

모바일 앱 프레임워크입니다.

- **추가**
  - React Native DevTools에 리다이렉트를 보고하는 네트워크 리포터 API 추가(Android·iOS)
  - iOS에서 Swift로 응답 본문 미리보기를 저장하는 메서드 추가
- **변경**
  - `react-devtools-core` 8.0.0으로 올림
  - iOS `ScrollView`가 첫 프레임부터 안전 영역 패딩 적용
- **수정**
  - Metro 0.83.2 이상에서 Fast Refresh가 훅 시그니처와 export하지 않은 컴포넌트를 잃던 문제
  - `VirtualizedList`가 `ListEmptyComponent`의 레이아웃으로 `onLayout`을 부르던 문제
  - Android에서 OkHttp 5를 쓰는 앱의 쿠키 로딩 크래시, dev 서버를 바꿔도 이전 Metro에 디버거가 붙어 있던 문제

릴리스 공지: [CHANGELOG.md](https://github.com/facebook/react-native/blob/main/CHANGELOG.md)

### Vite 8.4.4 · 8.4.3

프론트엔드 빌드 도구입니다.

- **8.4.3**
  - Rolldown의 `chunkImportMap.include` 지원
  - glob 파싱 오류가 문제의 인자를 가리킴
  - 워커 출력이 빌드 환경별로 분리되도록 수정
  - 시작에 실패한 preview 서버를 닫도록 수정
- **8.4.4**
  - 워커 옵션·`/public` import 오류가 소스 위치를 가리킴
  - bundled 모드에서 import한 에셋 변경을 감시
  - `server.sourcemapIgnoreList`를 `ignoreList`에도 적용

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.4 · 21.2.28

JavaScript 프레임워크입니다.

- **22.3.4**
  - 부모 라우트를 재사용할 때 오류 경계가 자식 오류를 잡지 못하던 문제 수정
  - `toSignal`이 `requireSync` 검사에 실패하면 구독 해제
  - Signal Forms에서 형제 컨트롤의 touched·dirty가 초기화되던 문제, 유한하지 않은 값의 min·max 검증 수정
  - `NgOptimizedImage`가 파괴된 뒤 지연 이미지를 가져오던 문제 수정
- **21.2.28** — `platform-server`의 domino를 최신 버전으로 갱신

릴리스 공지: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### 🔺 메이저 Hono 5.0.3

엣지용 웹 프레임워크입니다.

- SSG가 출력 디렉토리 밖을 가리키는 심볼릭 링크를 통해 파일을 쓰지 않도록 수정
- `serveStatic`이 `rewriteRequestPath`가 돌려준 경로도 검사하도록 수정

릴리스 공지: 없음

### Istio 1.32.2 · 1.31.6 · 1.30.10

서비스 메시입니다.

- **보안 수정**
  - ambient 모드에서 셀렉터가 빈 인가 정책·PeerAuthentication이 fail open되던 문제 수정
  - 바인딩되지 않은 클러스터 클레임에 다른 클러스터의 시크릿을 SDS가 내주던 문제 수정
  - JWKS URI를 가져올 때 루프백 주소를 기본 차단
  - 클라이언트가 보고한 Istio 버전 때문에 istiod 메모리가 계속 늘던 문제 수정
  - wasm 모듈 추출 시 tar 항목 크기 제한
- 게이트웨이의 DNS 이름 테이블 채우기, 리비전 태그 변경 뒤 Gateway API 상태 갱신
- (1.32) Kubernetes 1.36에서 관리형 게이트웨이 조정이 멈추던 문제, ztunnel L7 인가 거부 동작 개선

릴리스 공지: 없음

### Kubernetes v1.38.0

컨테이너 오케스트레이션입니다.

- **새 기능**
  - DRA 디바이스 테인트·디바이스 테인트 규칙 GA
  - `DRANodeAllocatableResources` Beta — 기본 꺼짐, `--min-compatibility-version` 1.38 이상이면 켜짐
  - ML-DSA(양자 내성 서명) 키로 ServiceAccount 토큰 서명 Beta(기본 켜짐), kubeadm·client-go의 ML-DSA 키 지원
  - `kubectl explain` 자동완성
  - kube-proxy가 iptables-legacy·iptables-nft를 스스로 감지 — 자체 이미지에 iptables-wrapper 불필요
  - `ConsistentGetFromCache`·`WatchFromStorageWithoutPrevKV`·`OpenAPIV2LazyBuild` Beta(기본 켜짐)로 API 서버·etcd 부하 감소
- **업그레이드 전 조치 필요**
  - `DRADeviceTaints`·`DRADeviceTaintRules` 게이트를 false로 둔 설정 제거
  - `PodSchedulingReadiness`·`SeparateTaintEvictionController` 기능 게이트 제거 — `--feature-gates`에서 삭제
  - kubelet이 `KEY='value'#suffix` 형태의 env-file 항목을 거부 — 해당 컨테이너가 시작되지 않을 수 있음
  - Windows의 메모리 working set 지표가 committed memory 기준으로 바뀜 — 대시보드·알림·메모리 기반 오토스케일링 확인
  - 사용자 네임스페이스용 `/etc/subuid`·`/etc/subgid` 범위가 4294967295 이상까지 가면 줄여야 kubelet이 시작됨
  - go-jose 갱신(CVE-2026-116587 등)으로 4096비트보다 큰 RSA 키를 쓰는 OIDC 발급자 인증 실패
  - `cel-go` 모듈 경로가 `cel.dev/cel-go`로 바뀜, scheduler 프레임워크 인터페이스 변경
  - OpenTelemetry 갱신으로 HTTP 클라이언트 span 이름이 `HTTP GET`에서 `GET`으로 바뀜
- **deprecation** — `endpoint_slice_controller_changes` 지표를 `endpoint_slice_controller_changes_total`로 대체
- Go 1.27 계열로 빌드

릴리스 공지: [CHANGELOG-1.38.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md)

### Prettier 3.10.3

코드 포매터입니다.

- `// prettier-ignore`가 붙은 export 선언 뒤에 세미콜론이 하나 더 붙던 문제 수정

릴리스 공지: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### React Router 8.5.5

React 라우팅 라이브러리입니다.

- 슬래시가 셋 이상이거나 앞 두 슬래시 뒤에 역슬래시가 오는 리다이렉트·내비게이션 대상을 거부 — `https:///example.com`처럼 슬래시가 더 붙은 주소는 외부 이동으로 막힘
- `<Links crossOrigin>`을 클라이언트 내비게이션·`<Link prefetch>`가 추가하는 스타일시트 preload·prefetch 링크에도 적용 — 스타일시트를 두 번 받지 않음
- 다른 업데이트가 먼저 렌더되면 `fetcher.data`에 의존하는 effect가 실행되지 않던 문제 수정
- 메모리 세션 저장소의 잘못된 세션 처리 개선
- 불안정 기능(RSC): 프로덕션 빌드에서 서버 `ErrorBoundary`로 넘기는 오류를 일반 오류로 정리, `GET`·`HEAD`의 `rsc-action-id` 헤더 무시

릴리스 공지: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Turborepo 2.11.17 · 2.11.16 · 2.11.15

JS/TS 빌드 시스템입니다.

- `turbo run`에 대화형 태스크 선택기 추가
- Azure workload identity 환경 변수를 기본으로 전달
- `--affected`가 패키지 추론 전에 전체 그래프를 보고, 바뀐 lockfile을 모두 반영하도록 수정
- 호스트 도구가 없거나 맞지 않으면 관리형 런타임을 준비
- 셸 파서·경로 결합·정적 분석이 입력 크기에 비례해 멈추지 않도록 작업량 상한 추가 다수

릴리스 공지: 없음

### Visual Studio Code 1.151.1 · 1.151.0

에디터입니다.

- **1.151.0**
  - 에이전트 호스트에 커스텀 에이전트 핸드오프와 핸드오프 모델 선택 추가
  - 세션에 실험적 MCP Servers 패널 추가 — 세션 한정 켜기·끄기
  - 미리 정의 변수 `${pathListSeparator}`(별칭 `${:}`) 추가
  - 확장 API 제안 `ExtensionContext.withLock` 추가
  - npm 취약점 경고에서 `npm audit` 터미널 빠른 수정 제공
  - 주석 거터 글리프에 컨텍스트 메뉴 추가
  - GPU 가속 시 인레이 힌트 호버·Cmd+클릭 수정
- **1.151.1**
  - 에이전트 호스트가 내장 파일 소스에도 샌드박스 정책 적용
  - V8 수정 하나 체리픽

릴리스 공지: 없음

### Argo CD v3.6.7 · v3.5.13 · v3.4.19

Kubernetes 배포 도구입니다.

- **보안 수정**
  - 상태 배지 SVG에 넣는 문자열 이스케이프
  - 확장 프록시가 클라이언트가 보낸 Argo CD 헤더를 백엔드로 넘기지 않음
  - Kustomize의 Helm 래퍼에서 Helm post-renderer 거부
  - 암묵적 bare 저장소 거부
- 순환 `parentRefs`에서 PodLogs가 스택 오버플로를 내던 문제 수정
- `ARGOCD_GPG_ENABLED=false`가 첫 번째 소스의 무결성 검사만 건너뛰던 문제 수정

릴리스 공지: 없음

### Base UI 1.10.0

UI 컴포넌트 라이브러리입니다.

- **새 컴포넌트·기능(미리보기)**
  - Listbox, Password Field 컴포넌트 추가
  - Select에 `<Select.FilterProvider>`·`<Select.Input>`·`<Select.Clear>`·`<Select.Empty>`로 필터링 추가
  - `<Menu.RadioGroup>`에 값 제네릭 타입 추가
- **변경**
  - `<Combobox.Chip>`에서 `aria-readonly` 제거
  - Toast `add()` 옵션에서 `transitionStatus` 제외
- **수정**
  - 모달 팝업에서 Tab을 프레임보다 빨리 눌러도 포커스가 안에 머물도록 수정
  - 포털 팝업의 이벤트가 React 조상에 두 번 전달되던 문제 수정
  - React Server Components를 쓰는 Vite 앱에서 팝업 컴포넌트 import 시 크래시 수정
  - 제어 컴포넌트로 쓴 Autocomplete의 update depth 오류·입력 유실 수정

릴리스 공지: [CHANGELOG.md](https://github.com/mui/base-ui/blob/master/CHANGELOG.md)

### 🔺 메이저 Bazel 9.4.0

빌드 도구입니다.

- **새 기능**
  - `--inject_module={모듈}={경로}` 추가 — `MODULE.bazel`을 고치지 않고 로컬 모듈을 의존성으로 추가
  - `--watch_registry` 추가 — 로컬 `file://` 레지스트리 변경을 서버 재시작 없이 반영
  - `module_ctx.root_module`·`module_ctx.defining_module` 추가, `watch()`가 경로 여러 개를 받음
  - `bazel mod show_toolchains`·`show_execution_platforms` 추가
  - `--file_write_strategy=remote`로 파일 쓰기 액션의 출력을 원격·디스크 캐시에만 둠
  - `git_repository`가 SHA-256 객체 형식 저장소 지원
  - Windows 테스트가 커버리지 수집 때 외에는 Bash 불필요
- **동작 변경** — `--run_under=`(빈 값)이 기본 동작으로 되돌리도록 바뀜(Incompatible)
- **보안 수정**
  - 인증 프록시를 거쳐 받을 때 `Proxy-Authorization` 헤더가 HTTPS 원 서버로 전달되던 문제 수정
  - 자격 증명 헬퍼가 실패하면 인증 없이 계속하지 않고 다운로드 중단
  - 외부 저장소 다운로드·쓰기·패치를 심볼릭 링크 경로 탈출로부터 보호
- 번들 JDK 25.0.5.1로 갱신, 클라이언트가 죽은 뒤 서버가 명령 잠금을 쥐고 있던 문제 수정

릴리스 공지: [CHANGELOG.md](https://github.com/bazelbuild/bazel/blob/9.4.0/CHANGELOG.md)

### Dragonfly v2.5.5

P2P 파일 배포·이미지 가속 도구입니다.

- 스케줄러에 `ListPeers` 추가, `ListPeers`·`ListHosts` 페이지네이션
- 스케줄러에 `StatImageManifest`·`AnnounceImageManifest` 추가
- 스케줄러에 쓸 수 있는 피어가 없으면 시드 피어에서 태스크를 찾음
- 매니저 캐시·잡 큐에 Redis TLS 설정 적용

릴리스 공지: 없음

### ollama v0.40.25 · v0.40.24 · v0.40.23

로컬 오픈 모델 실행 도구입니다.

- **모델 지원**
  - GLM 5.3·5.3 Flash, Nemotron 3.5 Decision 8B, NemoChonk(Mistral 5), Cloudflare Clef 2, muse-glimmer-1.5 추가
  - MolmoWeb2 브라우저 액션 지원
- **API 호환**
  - OpenAI Responses API가 `json_object` 텍스트 형식을 받고, 도구 스키마의 숫자 제약 유지
  - Anthropic 호환 API가 thinking을 켠 상태의 effort를 반영하고, 길이 제한에 걸린 도구 턴에 `max_tokens`를 보고
  - 파싱한 텍스트와 함께 도구 호출을 보존
- 헤드리스 Linux에서 로그인 시 브라우저를 열지 않음
- 제어 토큰을 글자로 쓴 메시지를 일반 텍스트로 토큰화

릴리스 공지: 없음

### Rolldown 1.5.1

JS/TS 번들러입니다.

- **새 기능**
  - `inlineChunks`에서도 `import defer`의 지연 평가 유지, 동적 import 변수 플러그인이 `import.defer()` 지원
  - import glob 플러그인에 `phase` 옵션 추가
  - JSON 모듈에서 named export를 만들지 않음
  - 영구 캐시 키에 네이티브 바이너리 해시 포함
- **수정**
  - CommonJS 모듈을 `export *`로 다시 내보낼 때의 값 읽기·패닉·`import()` 해석 수정 다수
  - 코드 분할에서 런타임을 다른 청크에 합칠 때 실행 순서 유지
  - JS 정규식의 `\b`·`\w`·`\d`를 JS의 ASCII 의미대로 처리

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Spring AI 2.1.1 · 2.0.4

Spring AI 프레임워크입니다.

- **보안 수정**
  - MCP 세션 수 제한과 기본 유휴 타임아웃 추가
  - WebMVC MCP 서버 전송의 요청 본문 크기 제한
  - `RedisVectorStore` 텍스트 검색의 필터 값 이스케이프, Azure `search.in` 값의 쉼표 거부
  - PDF 목차의 형제 순환 감지
- `OracleVectorStore` 메타데이터 직렬화를 스레드 안전하게 수정
- (2.1.1) Bedrock Converse 채팅 모델에 가드레일 추가, Spring Boot 4.2.1·MCP Java SDK 2.2.1로 올림, 기본 OpenAI 모델 변경

릴리스 공지: 없음

### 🔺 메이저 Storybook 11.0.7 · 11.0.6 · 10.6.11 · 9.1.22 · 8.6.20

UI 컴포넌트 개발 도구입니다.

- **11.0.6**
  - docgen이 기본으로 스토리와 preview에서 TypeScript 프로그램을 만듦 — 모노레포에서 dev 서버 메모리 4.4GB→1.5GB
  - Addon MCP에서 MCP Apps 지원 제거
  - `init`이 JavaScript 프로젝트에 `main.js` 대신 `main.mjs` 작성
  - Vite 빌더가 `--host` 호스트 이름을 `allowedHosts`에 허용
  - Web Components의 기본 코드 스니펫 형식을 Lit으로 변경
- **11.0.7**
  - Addon Vitest의 테스트 실행 도구에서 스토리 globals·props 제거
  - docgen이 직접 props, 상속 인터페이스, 제네릭 타입 매개변수를 문서화
- **11.0.7 · 10.6.11 · 9.1.22 · 8.6.20** — 설정·업그레이드·시작 기록을 `storybook.lock`에 남김

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.7.6 · 5.7.5 · 5.7.4 · 5.7.3 · 5.7.2

Vue.js 라우팅 라이브러리입니다.

- **5.7.2 실험적 라우터 breaking change**
  - `linkActiveClass`·`linkExactActiveClass` 옵션 제거 — 링크 활성 상태와 props를 받아 클래스를 돌려주는 `linkClass`로 교체
  - 쿼리 파서가 `?q`와 `?q=`를 똑같이 빈 문자열로 처리
  - `bool` 파라미터 파서가 `true`·`false`만 받음
- **새 기능**
  - `definePage` 기본 요소와 쿼리 헬퍼 공개
  - 실험적 라우터에 `getLinkState`, `$router`·`$route` 추가
  - unplugin에 `parsersFrom` 옵션, `generateResolverModule` 추가
- **수정**
  - 실험적 라우터의 스크롤 복원 기본값·해시 디코딩·히스토리 base 수정
  - 선택적 경로 파라미터를 `push`에서 생략 가능, 절대 위치에는 파라미터 필수
  - typed router가 TypeScript 7 AST 지원

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

Kubernetes 1.38은 `DRADeviceTaints`·`DRADeviceTaintRules` 게이트를 v1.41에서 제거할 예정이라고 밝혔습니다. kubelet의 `cgroupDriver` 대체 동작 제거 예정 시점은 1.39로 미뤄졌습니다.
