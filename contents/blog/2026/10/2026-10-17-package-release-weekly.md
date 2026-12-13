---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-10-17
date: 2026-10-17
published: 2026-10-17
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/17/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Next.js 16.4.1·15.5.28은 인증 없이 원격 코드를 실행할 수 있는 치명적 취약점(이미지 최적화 API)을 고친 보안 릴리스이고, Grafana(CVE 4건)·Storybook(보안 강화 10건)·podman(CVE-2026-107935)도 보안 패치가 이어졌습니다. React Native 0.88.0은 기존 코드를 고쳐야 하는 변경(breaking change)이 여럿 들어 있어 올리기 전 점검이 필요합니다.

## 이번 주 한눈에 보기

기간은 2026-10-10 ~ 2026-10-17(KST)이며, 추적 중인 87개 패키지 가운데 31개에 새 정식 릴리스가 있었습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js | v26.12.0 (Current) · v24.22.0 (LTS) | [있음](https://github.com/nodejs/node/releases/tag/v26.12.0) | ES 모듈 동기 로딩, 설정 파일 안정화 / 암호화 API 추가 |
| Zed | v1.24.2 · v1.23.3 | [있음](https://github.com/zed-industries/zed/releases/tag/v1.24.2) | Git 태그 생성, 바이너리 약 23% 축소 |
| pnpm | v12.14.0 · v11.28.6 · v10.34.7 | [있음](https://github.com/pnpm/pnpm/releases/tag/v12.14.0) | 원격 캐시 등 신규 기능, publish 토큰 검증 보안 수정 |
| Electron | v44.9.0 · v44.8.0 · v43.8.0 · v42.11.15 | [있음](https://github.com/electron/electron/releases/tag/v44.9.0) | Linux 알림 버튼, 안정성 수정 |
| Oxfmt | v0.73.0 | [있음](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.73.0) | `associations` 설정, Astro 지원 |
| Oxlint | v1.88.0 | [있음](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.88.0) | LSP 설정 오류 표시, 규칙 옵션 추가 |
| Next.js | v16.4.2 · v15.5.28 | [있음](https://github.com/vercel/next.js/releases/tag/v16.4.1) | 치명적 RCE 취약점 수정 |
| Nuxt UI | v4.12.0 | [있음](https://github.com/nuxt/ui/releases/tag/v4.12.0) | 새 `Chart` 컴포넌트 |
| FastAPI | 0.143.3 (패치 3개) | [있음](https://github.com/fastapi/fastapi/releases/tag/0.143.3) | 스트림 직렬화 등 버그 수정 |
| Grafana | 13.2.4 · 13.1.8 · 13.0.11 · 12.4.13 | [있음](https://github.com/grafana/grafana/releases/tag/v13.2.4) | CVE 4건 보안 패치 |
| Grafana Tempo | v3.0.4 | [있음](https://github.com/grafana/tempo/releases/tag/v3.0.4) | Go 업데이트로 CVE 해소, 패닉 수정 |
| React Native | 0.88.0 | [있음](https://github.com/react/react-native/releases/tag/v0.88.0) | 가변 글꼴, breaking change 다수 |
| Angular | 22.2.3 · 20.3.34 | [있음](https://github.com/angular/angular/releases/tag/v22.2.3) | 프로토타입 오염 방어, XSRF 적용 범위 확대 |
| ESLint | v10.13.0 | [있음](https://github.com/eslint/eslint/releases/tag/v10.13.0) | 규칙 3개의 검사 범위 확대 |
| Nuxt | v4.6.2 (패치 2개) | [있음](https://github.com/nuxt/nuxt/releases/tag/v4.6.2) | 서버 라우트 규칙 대소문자 무시 |
| Prettier | 3.9.10 | [있음](https://github.com/prettier/prettier/releases/tag/3.9.10) | Markdown 표 파싱 성능 개선 |
| Rspack | v2.2.9 | [있음](https://github.com/web-infra-dev/rspack/releases/tag/v2.2.9) | 청크 분할 개선, 바이너리 축소 |
| Turborepo | v2.11.9 (패치 2개) | [있음](https://github.com/vercel/turborepo/releases/tag/v2.11.9) | `turbo setup`·`turbo exec` 추가 |
| Visual Studio Code | 1.141.1 | 없음 | MCP 샌드박스 승인 격리 수정 |
| Vitest | v5.0.5 (패치 2개) · v4.1.12 | [있음](https://github.com/vitest-dev/vitest/releases/tag/v5.0.5) | 캐시 디렉터리 표시, 브라우저 인스턴스 변경 |
| Argo CD | v3.5.5 · v3.4.11 · v3.3.16 | [있음](https://github.com/argoproj/argo-cd/releases/tag/v3.5.5) | CMP·하이드레이터 버그 수정 |
| KubeVirt | v1.9.1 | [있음](https://github.com/kubevirt/kubevirt/releases/tag/v1.9.1) | 핫플러그 제한, 알림 설정 변경 |
| ollama | v0.40.6 (패치 3개) | [있음](https://github.com/ollama/ollama/releases/tag/v0.40.6) | decision model 실행, 신규 모델 |
| podman | v6.1.4 · v5.8.9 | [있음](https://github.com/podman-container-tools/podman/releases/tag/v6.1.4) | gvproxy CVE 해소, WSL 3 수정 |
| React Native Skia | v3.6.1 · v3.5.0 · v3.4.4 | [있음](https://github.com/wcandillon/react-native-skia/releases/tag/v3.6.1) | snapshot view API 제거, `onSize` 폐기 |
| Rolldown | v1.2.14 | [있음](https://github.com/rolldown/rolldown/releases/tag/v1.2.14) | `output.charset`, re-export 처리 수정 |
| Rust | 1.99.1 | [있음](https://github.com/rust-lang/rust/releases/tag/1.99.1) | FFI `bool` 반환 등 버그 수정 |
| Storybook | v10.6.2 · v9.1.21 · v8.6.19 | [있음](https://github.com/storybookjs/storybook/releases/tag/v10.6.2) | 보안 강화 10건, Preact 11 지원 |
| Terraform | v1.16.6 | [있음](https://github.com/hashicorp/terraform/releases/tag/v1.16.6) | CVE-2026-78669 수정 |
| Ubuntu | 26.10 Stonking Stingray | [있음](https://ubuntu.com/blog/canonical-releases-ubuntu-26-10-stonking-stingray) | GNOME 51, 커널 7.3, Sequoia PGP |
| React | 19.3.1 · 19.2.9 · 19.1.10 · 19.0.9 | [있음](https://github.com/react/react/releases/tag/v19.3.1) | RSC 전송 규약 개선 |

## 패키지별 변경 내용

### Node.js v26.12.0 (Current) · v24.22.0 (LTS)

서버에서 자바스크립트를 실행하는 런타임입니다.

- **v26.12.0 (Current)**
  - HTTP에 `websocketMask()`/`websocketUnmask()` 추가
  - 대부분의 ES 모듈을 동기 방식으로 로드
  - `process.finalization`이 RC 단계로 올라감
  - 설정 파일(config file) 기능이 안정(stable) 단계로 올라감
  - SQLite가 너무 큰 문자열을 만나면 비정상 종료 대신 예외를 던짐
  - `AbortSignal.any()` 누수 수정
  - querystring 디코딩 버그 수정
  - WebAssembly나 RX 지원이 없는 환경에서 예외를 던지도록 변경 (semver-minor 항목)
- **v24.22.0 (LTS)**
  - `crypto.parsePKCS12()` 추가
  - 범용 MAC API 추가
  - SIV/GCM-SIV 암호 모드 추가
  - `util.throttle`/`util.debounce` 추가
  - SQLite `StatementSync.close()` 추가
  - HTTP/2 쓰기 교착 수정
  - Windows `rmSync` 문제 수정
  - FIPS 모드(미국 정부 암호 인증 규격)에서 비 FIPS WebCrypto 경로 비활성화
  - `net`의 `Server.prototype._listen2`와 HTTP/2의 `aborted` 속성이 deprecated(향후 제거 예정)로 표시됨
- npm을 11.19.1로 올림

릴리스 공지: [v26.12.0](https://github.com/nodejs/node/releases/tag/v26.12.0) · [v24.22.0](https://github.com/nodejs/node/releases/tag/v24.22.0)

### Zed v1.24.2 · v1.23.3

Rust로 만든 빠른 코드 에디터입니다.

- **v1.24.2**
  - Git 태그 생성 명령 추가
  - 터미널 탭을 Agent Panel로 끌어다 놓는 기능 추가
  - `file_finder.prefill_query_from_selection` 추가 — 선택한 텍스트로 파일 찾기를 미리 채움
  - Go 테스트 버튼 추가
  - Markdown/Mermaid 글꼴 설정 추가
  - Gerrit/Gitiles 퍼머링크 추가
  - 사용자 지정 Amazon Bedrock 모델 설정 추가
  - Linux x86_64 바이너리가 약 23% 작아지고 시작도 빨라짐
  - 인레이 힌트 편집 중 크래시, Linux 이모지 글꼴 깨짐, 원격 프로젝트 검색 멈춤 수정
- **v1.23.3 (이전 안정 라인 패치)**
  - Markdown 미리보기 글꼴, 편집 예측(edit predictions)의 워크트리 처리, Threads Sidebar 투명 배경 등 수정
  - Node.js를 v24 LTS 최신으로 올림
  - 에이전트 체크포인트 기능에 동의한 경우에만 동작하는 텔레메트리 추가

릴리스 공지: [v1.24.2](https://github.com/zed-industries/zed/releases/tag/v1.24.2) · [v1.23.3](https://github.com/zed-industries/zed/releases/tag/v1.23.3)

### pnpm v12.14.0 · v11.28.6 · v10.34.7

Node.js 패키지 매니저입니다.

- **v12.14.0**
  - `sideEffectsCache.exclude` 설정 추가 — 시스템 라이브러리에 의존해 캐시 키를 만들 수 없는 패키지를 빌드 캐시에서 뺄 수 있음
  - `pnpm install`이 일일 업데이트 확인보다 먼저 끝나면 확인을 건너뜀
- **v12.13.0**
  - `pnpm profile`·`pnpm token` 명령 추가
  - 네트워크 파일시스템용 `storeIndexFormat: files` 설정 추가
- **v12.12.x**
  - 작업 결과·의존성 빌드의 원격 캐시 추가
  - `addMissingPeerTypes` 설정 추가
  - OIDC 인증을 쓰는 `pnpm dist-tag` 추가
  - 다운로드 도구용 `tool:` 프로토콜 추가
  - `pnpm publish`가 토큰 audience를 레지스트리와 대조
- **v11.28.6** — 보안 수정: `pnpm publish`가 CI 신원 토큰을 대상 레지스트리와 audience(토큰이 쓰일 대상)가 일치할 때만 사용
- **v10.34.7** — 미러가 npm 서명을 제거하거나 다시 서명해도 `packageManager`에 지정한 pnpm 버전으로 전환되도록 수정

릴리스 공지: [v12.14.0](https://github.com/pnpm/pnpm/releases/tag/v12.14.0) · [v11.28.6](https://github.com/pnpm/pnpm/releases/tag/v11.28.6) · [v10.34.7](https://github.com/pnpm/pnpm/releases/tag/v10.34.7)

### Electron v44.9.0 · v44.8.0 · v43.8.0 · v42.11.15

웹 기술로 데스크톱 앱을 만드는 플랫폼입니다.

- **v44.9.0**
  - macOS에서 다른 앱의 Dock 아이콘 아래에 창을 표시하는 앱 shim 추가
  - 링크로 연 창이 오프너(연 쪽 창)의 세션과 `webPreferences`를 쓰도록 수정
  - `setCertificateVerifyProc`이 첫 요청과 동시에 들어간 요청에도 적용됨
- **v44.8.0**
  - Linux 알림 액션 버튼 추가
  - `net.fetch`가 Network Service 재시작 후 실패하던 문제 수정
  - `utilityProcess` 메시지 유실 수정
  - Windows에서 `win.isFullScreen()`이 낡은 값을 돌려주던 문제 수정
  - Chromium 152.0.7977.167, Node.js v24.22.0으로 올림
- **v43.8.0 · v42.11.15** — Linux GTK 크래시, macOS 배경 클릭 누락, `net.fetch` 실패, `utilityProcess` 메시지 유실을 고친 백포트 패치

릴리스 공지: [v44.9.0](https://github.com/electron/electron/releases/tag/v44.9.0) · [v44.8.0](https://github.com/electron/electron/releases/tag/v44.8.0) · [v43.8.0](https://github.com/electron/electron/releases/tag/v43.8.0) · [v42.11.15](https://github.com/electron/electron/releases/tag/v42.11.15)

### Oxfmt v0.73.0

JavaScript/TypeScript 포매터입니다.

- `associations` 설정 추가 — 파일 경로별 언어 지정
- Astro 지원 추가 (LSP, `prettier-plugin-astro`, `--migrate prettier`)
- LSP 루트 설정 오류 표시 추가
- 새 TOML 포매터 crate 추가
- 심볼릭 링크 설정 파일 탐색, CSS-in-JS 자리표시자 처리, `export default` 줄바꿈 문제 수정
- `--migrate prettier`(Prettier 설정을 옮겨 주는 기능)의 동작 변경 — breaking으로 표시됨

릴리스 공지: [oxfmt_v0.73.0](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.73.0)

### Oxlint v1.88.0

JavaScript/TypeScript 린터입니다.

- LSP가 설정 오류를 클라이언트에 표시
- `prefer-query-selector` 규칙에 `allowWithVariables` 옵션 추가
- `sort-keys`가 ESLint와 같은 자연 정렬 사용
- `prefer-bigint-literals`가 정밀도가 손실되는 경우 자동 수정을 하지 않음
- 심볼릭 링크 설정을 따라가도록 수정
- stderr를 blocking으로 설정하도록 수정
- 주석 위치를 저장하는 방식(AST) 변경 2건이 breaking으로 표시됨 — 파서 API를 직접 쓰는 사용자에게 해당

릴리스 공지: [oxlint_v1.88.0](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.88.0)

### Next.js v16.4.2 · v15.5.28

서버 렌더링 React 프레임워크입니다.

- **v16.4.1 (10-14, 보안 전용)**
  - `use cache` 함수가 typed array를 반환할 때 발생하는 인증 없는 원격 코드 실행 수정 (Critical, GHSA-673q-mjm6-r5xr)
  - SVG를 쓰는 Image Optimization API의 인증 없는 원격 코드 실행 수정 (Critical, GHSA-2464-fhr4-w9xw)
  - App Router Server Actions의 서비스 거부 수정 (High, GHSA-p3m5-59mp-jv5r)
- **v15.5.28** — SVG 이미지 최적화 RCE와 Server Actions 서비스 거부 수정
- **v16.4.2 (10-15, Turbopack 중심 백포트)**
  - turbo-tasks 스냅샷 일관성 수정
  - 지연 dynamic import 청크 충돌 수정
  - 모듈 해석 시 realpath 오류 무시 (Node.js와 동일)
  - GC 경로 수정

릴리스 공지: [v16.4.1](https://github.com/vercel/next.js/releases/tag/v16.4.1) · [v16.4.2](https://github.com/vercel/next.js/releases/tag/v16.4.2) · [v15.5.28](https://github.com/vercel/next.js/releases/tag/v15.5.28)

### Nuxt UI v4.12.0

Nuxt/Vue용 UI 컴포넌트 라이브러리입니다.

- TanStack Charts 기반의 새 `Chart` 컴포넌트 추가 (라인·영역·막대·도넛, 서버 렌더 SVG) — `@tanstack/charts`는 선택적 peer 의존성이라 차트를 쓸 때만 설치
- `@nuxtjs/i18n`을 쓰면 `App`이 로케일을 자동으로 따름 — i18n 연동 안내에 따라 `import * as locales`와 `UApp`의 수동 `:locale` 바인딩은 제거하는 편이 좋음
- 여러 컴포넌트에 props와 이벤트 추가
- 페이지 JS가 최대 27% 줄어듦
- 오버레이를 지연 로딩
- SelectMenu, Table, Drawer 등의 버그와 접근성 라벨 수정

릴리스 공지: [v4.12.0](https://github.com/nuxt/ui/releases/tag/v4.12.0)

### FastAPI 0.143.3 (패치 3개)

Python 웹 프레임워크입니다.

- **0.143.3** — JSONL·SSE 스트림에서 NaN·Infinity 같은 유한하지 않은 실수 값을 직렬화할 때 생기던 문제 수정
- **0.143.2** — 프론트엔드 폴백 파일 확인이 막히던 문제 수정, 번역 갱신과 의존성 업데이트 포함
- **0.143.1** — `iter_route_contexts()`에 라우트 메타데이터가 빠지던 문제 수정

릴리스 공지: [0.143.3](https://github.com/fastapi/fastapi/releases/tag/0.143.3)

### Grafana 13.2.4 · 13.1.8 · 13.0.11 · 12.4.13

메트릭 대시보드 도구입니다.

- **13.2.4 · 13.1.8 · 13.0.11** — CVE-2026-15577, CVE-2026-33374, CVE-2026-93294, CVE-2026-95502 수정
- **12.4.13** — CVE-2026-95502를 제외한 세 건 수정
- 네 버전 모두 Enterprise의 SCIM 프로비저닝(계정 자동 연동) 관련 CVE-2026-92539 수정
- 알림(Alerting)에서 다른 호스트로 OAuth2 리다이렉트할 때 민감한 헤더 제거
- 컬렉션 삭제가 지원되지 않을 때 대시보드가 대체 동작을 함
- **13.2.4 (Git Sync·프로비저닝 개선)**
  - 미동기화 폴더 미리보기 허용
  - 잘못된 리소스 이름 사전 거부
  - 포크 PR 미리보기 건너뛰기

릴리스 공지: [13.2.4](https://github.com/grafana/grafana/releases/tag/v13.2.4) · [13.1.8](https://github.com/grafana/grafana/releases/tag/v13.1.8) · [13.0.11](https://github.com/grafana/grafana/releases/tag/v13.0.11) · [12.4.13](https://github.com/grafana/grafana/releases/tag/v12.4.13)

### Grafana Tempo v3.0.4

분산 트레이싱 백엔드입니다.

- Go를 1.26.9로 올려 여러 CVE 해소
- grpc, thrift, x/net, x/text, x/crypto, OpenTelemetry 로그 모듈 등 의존성 갱신
- live-store에서 같은 트레이스에 새 스팬이 들어올 때 `FindTraceByID`에서 나던 패닉(비정상 종료) 수정
- query-frontend에서 인스턴트 쿼리와 범위 메트릭 쿼리 사이에 드물게 생기던 캐시 충돌 수정

릴리스 공지: [v3.0.4](https://github.com/grafana/tempo/releases/tag/v3.0.4)

### React Native 0.88.0

React로 모바일 앱을 만드는 프레임워크입니다.

- Android에서 `Text`·`TextInput`의 `fontVariationSettings`(가변 글꼴 축 조절) 지원
- Android에서 Java TurboModule의 `ArrayBuffer` 지원
- iOS에 SceneDelegate 수명주기 지원과 에셋 카탈로그 이미지 추가
- React 19.3.0과 Metro 0.87.0으로 맞춰지고 Hermes도 올라감
- `shell-quote`를 1.8.4로 올려 CVE-2026-9277 해소
- **breaking change**
  - Babel에서 `Platform.OS`·`Platform.select`를 인라인하려면 `inlinePlatform` 옵션이 추가로 필요
  - 최소 Metro 버전은 0.87.1
  - Android `ArrayBuffer`는 동기 호출 중에만 유효 — 오래 쓰려면 복사해야 함
  - `backgroundSize`·`backgroundPosition`·`backgroundRepeat`의 `experimental_` 접두사 제거
  - 일부 핵심 컴포넌트 뷰 설정에서 `RCT` 접두사 이름이 빠짐
  - C++ `UIManager::startSurface` 시그니처 변경
- **지원 중단 대상**
  - Android `InputAccessoryView`
  - `react-native/Libraries/Core/InitializeCore` (대체: `react-native/setup-env`)
  - `ReactFragment`의 `fabricEnabled` 등

릴리스 공지: [v0.88.0](https://github.com/react/react-native/releases/tag/v0.88.0)

### Angular 22.2.3 · 20.3.34

JavaScript 프레임워크입니다.

- **22.2.3**
  - common의 파라미터 인코딩과 compiler의 JIT 컴파일에서 프로토타입 오염(객체 기본 속성을 조작하는 공격) 방어 강화
  - compiler — 클래스 바인딩 이름의 점 지원과 popover 속성 바인딩 지원 추가
  - compiler — 주석 스코프 처리와 동등성 비교 오류 수정
  - core — 두 앱이 `APP_ID`를 공유할 때 이벤트 리플레이가 충돌하던 문제 수정
  - core — 애니메이션 중인 임베디드 뷰 파괴 오류 수정
  - forms — blur 시 불필요한 변경 감지를 줄임
- **20.3.34**
  - 오류 시 i18n 플래그가 누수되던 문제 수정
  - 같은 출처(same-origin)의 절대 URL 요청에도 XSRF 보호 적용 — 절대 URL로 같은 서버를 부르던 요청에 XSRF 헤더가 붙음

릴리스 공지: [v22.2.3](https://github.com/angular/angular/releases/tag/v22.2.3) · [v20.3.34](https://github.com/angular/angular/releases/tag/v20.3.34)

### ESLint v10.13.0

JavaScript 코드 분석 도구입니다.

- **규칙 세 가지의 검사 범위 확대**
  - `no-use-before-define` — IIFE(즉시 실행 함수) 안의 참조도 보고
  - `no-obj-calls` — `globalThis`를 호출 가능한 객체처럼 쓰는 경우를 잡음
  - `no-unsafe-optional-chaining` — `yield*` 표현식도 검사
  - 기존 코드에서 새 경고가 나올 수 있음
- `no-var`와 `one-var` 자동 수정을 함께 쓸 때 `let`이 중복 선언되던 문제 수정
- `no-redeclare`가 선언이 하나뿐인 변수 스캔을 건너뛰어 빨라짐

릴리스 공지: [v10.13.0](https://github.com/eslint/eslint/releases/tag/v10.13.0)

### Nuxt v4.6.2 (패치 2개)

서버 렌더링 Vue.js 프레임워크입니다.

- **v4.6.1** — Nitro(Nuxt의 서버 엔진)가 요청 이벤트의 웹 표준 뷰를 처음 접근할 때 만들도록 변경 (성능 개선)
- **v4.6.2**
  - 서버 아일랜드(서버에서 렌더링하는 부분 컴포넌트)의 head 출력이 `useHeadSafe` 규칙을 따름
  - 서버 라우트 규칙을 기본적으로 대소문자 구분 없이 매칭
  - 페이지 전환과 내비게이션 오류 상태 처리 수정
- 개발 서버 오류 오버레이 동작 변경

릴리스 공지: [v4.6.2](https://github.com/nuxt/nuxt/releases/tag/v4.6.2) · [v4.6.1](https://github.com/nuxt/nuxt/releases/tag/v4.6.1)

### Prettier 3.9.10

코드 포매터입니다.

- Markdown 표를 해석하는 라이브러리(micromark-extension-gfm-table)를 업데이트해 표 파싱 성능 문제 수정 — 큰 표가 많은 문서에서 느리던 포맷이 개선됨

릴리스 공지: [3.9.10](https://github.com/prettier/prettier/releases/tag/3.9.10)

### Rspack v2.2.9

Rust로 만든 웹 번들러입니다.

- 청크 분할(코드를 여러 파일로 나누는 작업) 알고리즘 개선 — 청크 사이에 중복되는 모듈이 줄고 번들이 작아질 수 있음
- 브라우저 목록 데이터를 압축해 네이티브 바이너리가 2.13MB(3.08%) 줄어듦
- 성능 최적화 다수
- CSS, 지연 컴파일(lazy compilation), 파일 감시(watcher), 타입 관련 버그 수정 다수
- `xxhash-rust`를 v0.8.16으로 올림 — 보안 수정으로 표시됨

릴리스 공지: [v2.2.9](https://github.com/web-infra-dev/rspack/releases/tag/v2.2.9)

### Turborepo v2.11.9 (패치 2개)

JavaScript/TypeScript 모노레포 빌드 시스템입니다.

- `turbo setup` 대폭 추가 — Node, pnpm, Yarn, Bun, npm, uv/Python, Rust, Go 같은 도구를 설치·검증
- `turbo exec` 추가 — 관리되는 환경에서 명령 실행
- bash, zsh, fish, PowerShell용 셸 훅 추가
- `turbo.json`의 루트 전용 setup 정책 추가
- `turbo.lock` 항목 추가
- Windows x64 지원 추가
- 유닉스 셸 훅을 자동 설치하지 않도록 변경
- setup 라이프사이클 스크립트 제어 옵션 제거
- 0이 아닌 종료 코드 뒤에도 태스크 출력 보존
- 비 UTF-8 인자로 인한 크래시 수정
- 캐시 복원 시 Git 메타데이터 쓰기 차단 문제 수정
- 성능 개선

릴리스 공지: [v2.11.9](https://github.com/vercel/turborepo/releases/tag/v2.11.9)

### Visual Studio Code 1.141.1

Microsoft의 코드 에디터입니다.

- MCP(AI 도구 연동 프로토콜) 샌드박스 권한 승인 격리 수정, MSRC(Microsoft 보안 대응 센터) 케이스 138669 참조 — 루트 샌드박스 설정은 공유 deny 규칙으로 제한하고 승인은 요청한 서버 범위로 한정

릴리스 공지: 없음 (태그: [1.141.1](https://github.com/microsoft/vscode/releases/tag/1.141.1))

### Vitest v5.0.5 (패치 2개) · v4.1.12

Vite 기반 유닛 테스트 프레임워크입니다.

- **v5.0.4**
  - `CACHEDIR.TAG`로 캐시 디렉터리를 표시 (experimental)
  - `test.ui.theme` 옵션 추가
  - 트레이스 뷰 확대/맞춤 조작 추가
  - `--changed` 실행 시 영향받은 테스트 수 출력 추가
  - 브라우저 인스턴스를 워커처럼 실행하게 되면서 기본 인스턴스 수가 줄어듦 — 커스텀 `maxWorkers`를 쓰면 성능이 떨어질 수 있다는 경고가 있음
  - `fsModuleCache` 기본 활성화
- **v5.0.5**
  - Vite 기본 `fs.deny` 규칙을 유지하도록 수정
  - `--changed`의 따옴표 파일명 처리 수정
  - 뒤 훅이 실패해도 훅 정리를 실행하도록 수정
- **v4.1.12** — 수동 목(mock)과 리다이렉트 목을 견고하게 하는 수정 1건 백포트

릴리스 공지: [v5.0.5](https://github.com/vitest-dev/vitest/releases/tag/v5.0.5) · [v4.1.12](https://github.com/vitest-dev/vitest/releases/tag/v4.1.12)

### Argo CD v3.5.5 · v3.4.11 · v3.3.16

Kubernetes 배포(GitOps) 도구입니다.

- **백포트 버그 수정 (세 라인 공통)**
  - Reposerver에서 CMP(설정 관리 플러그인) 실패 후 오래된 매니페스트와 고루틴 누수가 생기던 문제
  - 하이드레이터의 ref lock 오류 재시도와 영구 노트 푸시 실패 보고
  - OCI 태그 목록 캐시
  - 심볼릭 링크 대상 경로의 untar 검사
  - CronWorkflow 예약 시간 형식
  - 쓰기 repo(creds) 엔드포인트의 URL 라우팅
- 의존성을 go-git, grpc 1.84.0, oras-go 2.6.2, Go 1.26.9 등으로 갱신

릴리스 공지: [v3.5.5](https://github.com/argoproj/argo-cd/releases/tag/v3.5.5) · [v3.4.11](https://github.com/argoproj/argo-cd/releases/tag/v3.4.11) · [v3.3.16](https://github.com/argoproj/argo-cd/releases/tag/v3.3.16)

### KubeVirt v1.9.1

Kubernetes 위에서 가상 머신을 관리하는 애드온입니다.

- 게스트가 디스크, 메모리 balloon, RNG, watchdog 같은 핵심 PCI 장치를 핫플러그 방식으로 분리하지 못하게 막음
- Vera Rubin GPU(10de:3041)를 Grace GPU로 인식해 패스스루 지원
- libvirt를 11.10.0-19.el9로 올림
- hyperv panic 장치를 쓰는 Windows VM이 크래시 후 메모리 덤프를 마치고 재부팅할 수 있도록 수정
- VFIO CDEV 커널 옵션이 없는 커널에서의 PCI 패스스루 회귀 수정
- VM 복원 실패 수정
- OrphanedVirtualMachineInstances와 VirtLauncherPodsStuckFailed 알림이 클러스터 범위 네임스페이스 레이블을 요구
- CBT를 켠 VM의 백엔드 스토리지 PVC가 1Gi 커짐

릴리스 공지: [v1.9.1](https://github.com/kubevirt/kubevirt/releases/tag/v1.9.1)

### ollama v0.40.6 (패치 3개)

오픈 모델을 로컬에서 실행하는 도구입니다.

- **v0.40.4** — `ollama run`으로 decision model(예/아니오 질문, 분류, 점수화용 모델) 실행 가능 (예: `ollama run nimble --ask ...`)
- **v0.40.5** — Nemotron 3.5 Super(120B)와 Bolt(74B) 모델 추가
- **v0.40.6**
  - Windows 러너 프로세스 고아 문제 수정
  - GGUF q2_0 텐서 타입 지원
  - 클라우드 clef 실행 추가
- `ollama launch`가 유료 플랜 없이 사용량 크레딧으로 동작
- Responses API 커스텀 툴 콜 오류 수정
- 멀티모달 임베딩 문제 수정
- MLX 러너 안정성 개선
- `--ask` 모드의 질문 키가 식별자 방식으로 변경

릴리스 공지: [v0.40.6](https://github.com/ollama/ollama/releases/tag/v0.40.6)

### podman v6.1.4 · v5.8.9

컨테이너 엔진입니다.

- **두 버전 공통**
  - WSL 3에서 Podman이 동작하지 않던 문제 수정 (#29749)
  - gvproxy(네트워크 프록시 구성요소)를 v0.9.0으로 올려 CVE-2026-107935 해결
- **v6.1.4** — Buildah v1.45.2와 Storage v1.64.2로 갱신
- **v5.8.9**
  - Buildah v1.43.5와 Storage v1.62.2로 갱신
  - `podman machine start`가 시그널로 중단될 때 Mac에서 VM이 불일치 상태로 남던 버그 수정

릴리스 공지: [v6.1.4](https://github.com/podman-container-tools/podman/releases/tag/v6.1.4) · [v5.8.9](https://github.com/podman-container-tools/podman/releases/tag/v5.8.9)

### React Native Skia v3.6.1 · v3.5.0 · v3.4.4

React Native에서 Skia 그래픽 엔진을 쓰게 해 주는 라이브러리입니다.

- **v3.6.1 (3.6.0 포함)**
  - SurfaceView 캔버스를 그릴 때 디스플레이 주사율을 요청하도록 수정
  - v3.6.0에서 snapshot view API 제거 (#4249)
- **v3.5.0**
  - canvaskit-wasm을 0.41.1로 올림 — 새 path builder가 도형을 선형 시간에 추가
  - Apple 플랫폼에서 백그라운드일 때 렌더링을 멈췄다가 포그라운드 복귀 시 따라잡음
  - `onSize` prop이 deprecated됨 (#4244)
- **v3.4.x (3.4.0\~3.4.4)**
  - tvOS용 Skia Graphite와 Dawn 지원 추가
  - 폰트 family style 매칭과 컨텍스트 등록 오류 수정

릴리스 공지: [v3.6.1](https://github.com/wcandillon/react-native-skia/releases/tag/v3.6.1) · [v3.5.0](https://github.com/wcandillon/react-native-skia/releases/tag/v3.5.0) · [v3.4.4](https://github.com/wcandillon/react-native-skia/releases/tag/v3.4.4)

### Rolldown v1.2.14

Rust로 만든 JavaScript/TypeScript 번들러입니다.

- `output.charset` 옵션 추가
- 코드 스플리팅 시 서로 독립적인 ESM re-export를 소비자별로 따로 라우팅
- **수정**
  - 래핑된 ESM re-export의 초기화 보존
  - strict 실행 순서 모드의 eager 로딩
  - 네임스페이스 shim의 깊은 읽기와 이름 충돌
  - 소스맵 경계 보존
  - dev 모드 HMR 파일 감시
  - CommonJS 최상위 `this` 처리
- re-export된 네임스페이스 멤버에 쓰면 에러를 보고
- `close()`를 반복 호출해도 아무 일도 일어나지 않음
- oxc를 0.154.0으로 올림
- 번들 결과가 달라질 수 있음

릴리스 공지: [v1.2.14](https://github.com/rolldown/rolldown/releases/tag/v1.2.14)

### Rust 1.99.1

프로그래밍 언어입니다.

- UEFI와 임베디드 대상에서 `wcslen` 심볼이 빠져 있던 문제 수정
- x86_64에서 FFI(다른 언어와 연결하는 기능)의 `bool` 반환값이 잘못 컴파일되던 문제 수정
- macOS에서 rust-lld 링커가 `libLLVM` 검색 경로(rpath)를 추가하지 않던 문제 수정

릴리스 공지: [1.99.1](https://github.com/rust-lang/rust/releases/tag/1.99.1)

### Storybook v10.6.2 · v9.1.21 · v8.6.19

UI 컴포넌트 개발 도구입니다.

- **v9.1.21 · v8.6.19 (보안 강화 10건)**
  - 개발 서버 채널에서 매니저와 프리뷰의 역할 분리
  - 메뉴 항목이 임의 채널 이벤트를 보내지 못하게 막음
  - postMessage를 알려진 매니저 출처로 제한
  - localhost가 아닌 출처의 iframe 삽입 차단
  - 프로젝트 밖 컴포넌트 검색 요청 거부
  - MCP에 호스트 경고와 출처 검증 추가
  - 스토리 저장 경로를 프로젝트 루트 안으로 제한
  - 이름과 인자 키를 식별자로 검증
  - Addon Vitest의 브라우저 파일 쓰기와 명령 실행 비활성화
- **v10.6.2**
  - Preact 11 지원
  - Yarn 1에서 CLI 출력이 숨겨지던 문제 수정
  - `enhanceArgTypes`의 TypeScript 타입 수정
  - 보안 권고 GHSA-f2ph-cmg5-wxc8, GHSA-px85-f4q5-jh77 패치
  - Angular-Vite를 쓴다면 `@analogjs/vite-plugin-angular` 2.7.3 이상 필요

릴리스 공지: [v10.6.2](https://github.com/storybookjs/storybook/releases/tag/v10.6.2) · [v9.1.21](https://github.com/storybookjs/storybook/releases/tag/v9.1.21) · [v8.6.19](https://github.com/storybookjs/storybook/releases/tag/v8.6.19)

### Terraform v1.16.6

Infrastructure as Code 도구입니다.

- `terraform init`이 대소문자가 섞인 태그 키로 선택한 클라우드 워크스페이스를 제대로 찾도록 수정
- 테스트에서 대상 모듈이 폐기(deprecated)된 출력을 쓸 수 있게 함
- HTTP/2 자원 고갈 문제(CVE-2026-78669) 수정 — 악용하려면 침해된 레지스트리가 필요하며, 릴리스 노트는 이를 Terraform 코어 보안 보장 범위 밖으로 설명함

릴리스 공지: [v1.16.6](https://github.com/hashicorp/terraform/releases/tag/v1.16.6)

### Ubuntu 26.10 Stonking Stingray

Linux 배포판입니다(LTS가 아닌 중간 릴리스).

- GNOME 51 도입
- 개편된 App Center 도입
- dbus-broker(기본 D-Bus 구현) 도입
- Linux 커널 7.3 도입 (Intel Xe3P, AMD Zen 6, NVIDIA 615 지원)
- 오프라인 온디바이스 음성 인식 에이전트 Myna 도입 (선택 사용)
- Microsoft Entra ID 연동 도입
- 툴체인을 ROCm 10.0, LLVM 22.1.6, GCC 15.2.0, Python 3.14.7, Rust 1.97.1, Go 1.27로 갱신
- **보안**
  - Sequoia PGP 기반 APT 저장소 서명 검증 추가 (양자내성 서명 대비)
  - openCryptoki의 ML-DSA·ML-KEM 연동 추가
  - TPM 기반 전체 디스크 암호화 추가 (선택적 PIN/암호) — 신뢰 루트 하드웨어가 없는 장치에서도 쓸 수 있음
- 기존 구성 요소 교체 — GnuPG가 Sequoia PGP로 대체, Rust 기반 coreutils 전환 완료 등

릴리스 공지: [Canonical releases Ubuntu 26.10](https://ubuntu.com/blog/canonical-releases-ubuntu-26-10-stonking-stingray)

### React 19.3.1 · 19.2.9 · 19.1.10 · 19.0.9

자바스크립트 UI 라이브러리입니다.

- 네 버전 모두 React Server Components의 transport protocol(서버와 클라이언트가 컴포넌트 데이터를 주고받는 통신 규약) 개선

릴리스 공지: [19.3.1](https://github.com/react/react/releases/tag/v19.3.1) · [19.2.9](https://github.com/react/react/releases/tag/v19.2.9) · [19.1.10](https://github.com/react/react/releases/tag/v19.1.10) · [19.0.9](https://github.com/react/react/releases/tag/v19.0.9)
