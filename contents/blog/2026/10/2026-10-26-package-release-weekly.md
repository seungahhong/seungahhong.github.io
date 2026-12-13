---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-10-26
date: 2026-10-26
published: 2026-10-26
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/26/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

침해된 eMudhra 중간 인증서를 신뢰하지 않도록 바꾸는 패치가 Electron·Deno·Bazel·Crossplane·Terraform·Argo CD·Turborepo 등 여러 도구에 한꺼번에 나왔고, Node.js(CVE 9건)와 Kyverno(보안 권고 24건)도 보안 릴리스를 냈습니다. Electron 45와 Nx 24는 메이저 릴리스이고, Bazel은 9.x 라인이 확인돼 올리기 전 breaking change(기존 코드를 고쳐야 하는 변경) 점검이 필요합니다.

## 이번 주 한눈에 보기

기간은 2026-10-19 ~ 2026-10-26(KST)이며, 추적 중인 87개 패키지 가운데 35개에 새 정식 릴리스가 있었습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js | v26.12.1 · v24.22.1 · v22.23.4 | [있음](https://github.com/nodejs/node/releases/tag/v26.12.1) | CVE 9건 보안 릴리스 |
| astro | 7.4.2 | [있음](https://github.com/withastro/astro/releases/tag/astro%407.4.2) | 최소 Node.js 22.23.4, content sync 가속 |
| Zed | v1.25.3 (패치 3개) · v1.24.4 | [있음](https://github.com/zed-industries/zed/releases/tag/v1.25.3) | 바이너리 축소, 환경변수 노출 수정 |
| pnpm | v12.15.0 · v11.28.8 · v10.34.9 | [있음](https://github.com/pnpm/pnpm/releases/tag/v12.15.0) | `include` 설정, 레지스트리 메타데이터 검증 강화 |
| 🔺 Electron | v45.0.0 · v44.9.3 · v43.8.3 · v42.11.18 | [있음](https://github.com/electron/electron/releases/tag/v45.0.0) | 메이저: 32비트 제거, `safeStorage` 동기 메서드 deprecated |
| Oxfmt | v0.74.0 | [있음](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.74.0) | 포매터 버그 수정, JSON 오류 거부 |
| Oxlint | v1.89.0 | [있음](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.89.0) | 여러 규칙 recommended 승격 |
| Next.js | v16.4.3 | [있음](https://github.com/vercel/next.js/releases/tag/v16.4.3) | 버그 수정 백포트 |
| 🔺 Nx | 24.0.0 · 24.0.1 · 23.3.1 | [있음](https://github.com/nrwl/nx/releases/tag/24.0.0) | 메이저: deprecated 기능 제거, 프로젝트 이름 규칙 변경 |
| Deno | v2.9.8 | [있음](https://github.com/denoland/deno/releases/tag/v2.9.8) | eMudhra CA 불신, 권한 검사 수정 |
| FastAPI | 0.162.0 (10개 릴리스) | [있음](https://github.com/fastapi/fastapi/releases/tag/0.162.0) | 폼·파라미터 모델 확장, breaking 2건 |
| Grafana Tempo | v3.1.1 · v3.0.5 · v2.10.10 (패치 2개) | [있음](https://github.com/grafana/tempo/releases/tag/v3.1.1) | Go 업데이트로 CVE 해소 |
| Homebrew | 7.0.11 (패치 2개) | [있음](https://github.com/Homebrew/brew/releases/tag/7.0.11) | 패키지 출처·체크섬 검증 강화 |
| Vite | v8.3.5 | [있음](https://github.com/vitejs/vite/releases/tag/v8.3.5) | 번들 dev 모드·CSS `url()` 버그 수정 |
| Falco | 0.45.1 | [있음](https://github.com/falcosecurity/falco/releases/tag/0.45.1) | 구형 커널 설치, 메트릭 크래시 수정 |
| Hono | v4.13.14 | [있음](https://github.com/honojs/hono/releases/tag/v4.13.14) | `serve-static`, path 파라미터 동작 수정 |
| Kyverno | v1.19.2 | [있음](https://github.com/kyverno/kyverno/releases/tag/v1.19.2) | 보안 권고 24건 수정 |
| OpenSearch | 3.9.0 · 2.19.7 | [있음](https://github.com/opensearch-project/OpenSearch/releases/tag/3.9.0) | 신규 API, CVE 2건 수정 |
| Turborepo | v2.11.10 | [있음](https://github.com/vercel/turborepo/releases/tag/v2.11.10) | Windows 행 수정, eMudhra CA 불신 |
| Argo CD | v3.5.6 · v3.4.12 · v3.3.18 (패치 2개) | [있음](https://github.com/argoproj/argo-cd/releases/tag/v3.5.6) | SOCKS5 SSH fetch 수정, CA 보안 수정 |
| 🔺 Bazel | 9.3.1 · 8.8.2 · 7.7.2 | [있음](https://github.com/bazelbuild/bazel/releases/tag/9.3.1) | 철회된 루트 CA 제거 |
| Biome | v2.6.3 | [있음](https://github.com/biomejs/biome/releases/tag/%40biomejs%2Fbiome%402.6.3) | nursery 규칙 대거 추가, 요약 출력 stderr로 |
| celld | v0.6.3 | [있음](https://github.com/denoland/celld/releases/tag/v0.6.3) | rustls 보안 수정, 소유권 기록 유실 셀 거부 |
| Consul | v2.1.0 | [있음](https://github.com/hashicorp/consul/releases/tag/v2.1.0) | nftables 전환 등 breaking 포함 |
| Crossplane | v2.4.3 · v2.3.7 · v2.2.7 · v1.20.14 | [있음](https://github.com/crossplane/crossplane/releases/tag/v2.4.3) | Go 1.26.10, eMudhra 루트 제거 |
| Gradle | 9.8.2 | [있음](https://github.com/gradle/gradle/releases/tag/v9.8.2) | Java 27 지원 등 |
| ollama | v0.40.11 (패치 4개) | [있음](https://github.com/ollama/ollama/releases/tag/v0.40.11) | 음성 생성, 신규 모델 |
| React Native Skia | v3.8.0 · v3.7.4 (패치 5개) · v2.15.2 | [있음](https://github.com/wcandillon/react-native-skia/releases/tag/v3.8.0) | `SkiaPictureView` 제거 |
| Rolldown | v1.2.15 | [있음](https://github.com/rolldown/rolldown/releases/tag/v1.2.15) | `isBundled` 옵션, 출력 주석 형식 변경 |
| Rstest | v0.12.4 | [있음](https://github.com/web-infra-dev/rstest/releases/tag/v0.12.4) | 브라우저 모드 스크린샷 테스트 |
| Spring AI | v2.0.2 | [있음](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2) | 관측성·MCP 개선, 버그 수정 |
| Spring Modulith | 2.1.2 · 2.0.9 · 1.4.14 | [있음](https://github.com/spring-projects/spring-modulith/releases/tag/2.1.2) | 이벤트 발행·테스트 버그 수정 |
| Spring Vault | 4.1.1 | [있음](https://github.com/spring-projects/spring-vault/releases/tag/4.1.1) | `RestClientAdapter` POST 본문 유실 수정 |
| Storybook | v10.6.4 (패치 2개) | [있음](https://github.com/storybookjs/storybook/releases/tag/v10.6.4) | Vitest 5 지원, Jest 로더 수정 |
| Terraform | v1.17.0 · v1.16.7 | [있음](https://github.com/hashicorp/terraform/releases/tag/v1.17.0) | provider 요구사항에 변수 사용, Policy GA |

## 패키지별 변경 내용

### Node.js v26.12.1 · v24.22.1 · v22.23.4

서버에서 자바스크립트를 실행하는 런타임입니다.

- **v26.12.1 (Current) · v24.22.1 (LTS)** — CVE 9건을 고친 보안 릴리스
- **High**
  - TLS가 비정규 형식의 IP 주소를 거부, IP 정규화 회귀 수정
  - DNS resolve 입력의 null 바이트 검증
  - Brotli 관련 수정
- **Medium**
  - HTTP agent의 데이터 가드
  - 스냅샷 간 캐시 무작위 리셋
- **Low**
  - zlib ZIP 헤더 캐시
  - fs 권한 와일드카드
  - `realpathSync` 권한 검사
- 루트 인증서를 NSS 3.131.1로, c-ares를 1.34.9로 갱신
- 차단된 공개키가 들어 있는 인증서 체인을 TLS에서 거부
- **v22.23.4 (유지보수 라인)** — 같은 보안 수정 묶음 반영

릴리스 공지: [v26.12.1](https://github.com/nodejs/node/releases/tag/v26.12.1) · [v24.22.1](https://github.com/nodejs/node/releases/tag/v24.22.1) · [v22.23.4](https://github.com/nodejs/node/releases/tag/v22.23.4)

### astro 7.4.2

JavaScript 웹 프레임워크입니다.

- 최소 지원 Node.js가 22.23.4로 상향
- `experimental.collectionStorage: "chunked"` 사용 시 content sync 가속 — 약 4.4만 개 항목 기준 60초에서 1초 미만
- Cloudflare 어댑터와 `astro dev`의 node-fetch 오류 수정
- 낡은 lock 파일 때문에 무관한 프로세스가 종료되던 문제 수정
- i18n의 `defaultLocale`·`fallback`·`domains` 타입 수정
- `server:defer` 아일랜드 오류 수정
- `$`가 들어간 env 값에서 잘못된 JS가 생성되던 문제 수정

릴리스 공지: [astro@7.4.2](https://github.com/withastro/astro/releases/tag/astro%407.4.2)

### Zed v1.25.3 · v1.24.4

Rust로 만든 빠른 코드 에디터입니다.

- **v1.25.2**
  - 바이너리 크기 감소 — macOS 약 33%, Windows 28%, Linux 7%
  - Amazon Bedrock에 GPT-6 Astra·Claude Fable 5.1·Claude Opus 5.5 모델 추가
  - 외부 에이전트(ACP) 세션 알림과 컨텍스트 압축 추가
  - inlay hint 더블클릭 편집 추가
  - SSH 연결 속도 개선
- **보안 수정** — 원격 프로젝트에서 외부 에이전트와 MCP 서버에 넘기는 환경변수·시크릿이 로컬 프로세스 목록에 노출되던 문제 수정
- **v1.25.3** — 소프트웨어 생태계 취약점 대응용 의존성 업데이트만 포함
- **v1.24.4** — `npm` 필드가 없어 OpenCode 모델이 로드되지 않던 문제 수정

릴리스 공지: [v1.25.3](https://github.com/zed-industries/zed/releases/tag/v1.25.3) · [v1.24.4](https://github.com/zed-industries/zed/releases/tag/v1.24.4)

### pnpm v12.15.0 · v11.28.8 · v10.34.9

Node.js 패키지 매니저입니다.

- **v12.15.0**
  - 설정을 여러 파일로 나눌 수 있는 `include` 필드 추가
  - `lockfile.integrityTarget: tar`와 tar 레지스트리 지원 추가
  - zstd 응답 처리 추가
  - `deploy`·`install`의 `SOURCE_DATE_EPOCH` 지원 추가
  - 다른 패키지 이름의 레지스트리 메타데이터 거부
  - 워크스페이스 install과 macOS 링크 속도 개선
- **v11.28.8** — 독립 실행 빌드에 Node.js 26.12.1 내장 (이전 26.0.0은 Node.js가 불신하기로 한 중간 CA를 계속 신뢰)
- **v11.28.7** — `trustPolicy` 적용, `maxTarballUnpackedSize`(기본 4GiB) 추가
- **v10.34.9** — 새 `pnpm-lock.yaml`에 `packageManager`로 고정한 pnpm 버전을 기록해 이후 `--frozen-lockfile` install이 성공

릴리스 공지: [v12.15.0](https://github.com/pnpm/pnpm/releases/tag/v12.15.0) · [v11.28.8](https://github.com/pnpm/pnpm/releases/tag/v11.28.8) · [v10.34.9](https://github.com/pnpm/pnpm/releases/tag/v10.34.9)

### 🔺 메이저 Electron v45.0.0 · v44.9.3 · v43.8.3 · v42.11.18

웹 기술로 데스크톱 앱을 만드는 플랫폼입니다.

- **v45.0.0**
  - Chromium 156.0.8078.48, Node v24.22.0, V8 15.6 탑재
  - macOS 14 이상의 MenuItem `badge` 추가
  - 플랫폼 공통 창 상태 저장·복원 API 추가
  - iCloud 키체인 패스키용 `app.configureWebAuthn()` 추가
  - Windows Error Reporting 도우미 추가
- **v45 breaking change**
  - 32비트 빌드 제거
  - 동기 방식 `safeStorage` 메서드 deprecated(지원 중단 예고) — v46에서 제거 예정
  - 화면 캡처 권한 보고 방식 변경
- **v44.9.1** — 침해된 eMudhra 중간 인증서에 대응한 보안 수정(GHSA-jr5w-w6x2-84p9)
- **v44.9.3 · v43.8.3** — ANGLE·Chromium·PDFium·Skia·V8 수정을 백포트
- **v42.11.18** — 릴리스 노트에 Electron 42 지원 종료 경고 포함

릴리스 공지: [v45.0.0](https://github.com/electron/electron/releases/tag/v45.0.0) · [v44.9.3](https://github.com/electron/electron/releases/tag/v44.9.3) · [v43.8.3](https://github.com/electron/electron/releases/tag/v43.8.3) · [v42.11.18](https://github.com/electron/electron/releases/tag/v42.11.18)

### Oxfmt v0.74.0

JavaScript/TypeScript 포매터입니다.

- 포매터 버그 수정 — YAML, Markdown, JSDoc, TOML, 설정 파일의 BOM 처리, 주석 위치, 괄호, Vue 바인딩
- JSON의 잘못된 입력을 조용히 버리지 않고 오류로 거부하도록 변경
- 일부 성능 개선과 문서 갱신

릴리스 공지: [oxfmt v0.74.0](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.74.0)

### Oxlint v1.89.0

JavaScript/TypeScript 린터(코드 검사 도구)입니다.

- Vue 3, React, Promise, Node, Next.js, JSX a11y, JSDoc, Jest/Vitest, import, unicorn, TypeScript, ESLint 계열 플러그인의 많은 규칙이 recommended(기본 권장)로 승격 — 새 경고가 늘 수 있음
- 일부 ESLint·unicorn 규칙 버그 수정
- `react/jsx-key` 성능 개선
- 정적 속성·멤버 이름에서 lone surrogate(짝이 맞지 않는 유니코드 글자 조각)를 보존하는 방식 변경 (breaking change)

릴리스 공지: [oxlint v1.89.0](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.89.0)

### Next.js v16.4.3

서버렌더링 React 애플리케이션 프레임워크입니다.

- 확장자 없는 Google 폰트 URL 처리 수정 (두 번들러 모두)
- `proxy.ts`에서 app-page 런타임이 로드되던 문제 수정
- Turbopack 로더 변경 무효화 수정 되돌림
- OpenTelemetry 요청 트레이스 통합 유지
- 서버 부트스트랩에서 standalone React를 불러오지 않도록 변경

릴리스 공지: [v16.4.3](https://github.com/vercel/next.js/releases/tag/v16.4.3)

### 🔺 메이저 Nx 24.0.0 · 24.0.1 · 23.3.1

모노레포 빌드 시스템입니다.

- **24.0.0**
  - Angular 22.2 지원 추가
  - dev server가 기본으로 준비 완료를 기다리도록 변경
  - SCAM generator, Module Federation, Remix generator/executor, Gradle plugin-v1 등 deprecated 기능 제거
- **breaking change**
  - 추론되는 프로젝트 이름 규칙 변경 — 프로젝트 이름 변경에 따라 task 참조가 깨질 수 있음
  - typecheck를 `@nx/js/typescript`로 넘김
  - dotnet restore 타깃을 opt-in으로 전환
- **24.0.1** — 데몬 동작, dev server 준비 감지, 캐시 처리, Rspack, Angular Rspack, Maven, Storybook 등 약 24건 수정
- **23.3.1** — Angular 패키지가 peer로 Vitest 5를 선언해도 허용하도록 한 수정 하나

릴리스 공지: [24.0.0](https://github.com/nrwl/nx/releases/tag/24.0.0) · [24.0.1](https://github.com/nrwl/nx/releases/tag/24.0.1) · [23.3.1](https://github.com/nrwl/nx/releases/tag/23.3.1)

### Deno v2.9.8

TypeScript/JavaScript 런타임입니다.

- 컴파일된 바이너리에서 동적 import한 로컬 파일의 읽기 권한 검사
- bare `deno run`의 zsh 자동완성 지원
- fetch의 idle-interval 문제 해결을 위해 hyper와 hyper-util 갱신
- napi 경계·예외 처리 수정
- X.509v1 인증서 처리를 OpenSSL과 맞추는 수정
- `mock.reset()` 개선
- npm 패키지 링크 이름 검증
- 침해된 eMudhra CA를 신뢰하지 않도록 변경
- rand 0.9.x 보안 업데이트 포함

릴리스 공지: [v2.9.8](https://github.com/denoland/deno/releases/tag/v2.9.8)

### FastAPI 0.157.0 ~ 0.162.0

Python 웹 프레임워크입니다.

- 폼 모델과 query·header·cookie 파라미터 모델 확장 — 결합하거나 optional·union으로 사용 가능
- 폼 미디어 타입이 OpenAPI 출력에 유지되도록 변경
- nullable 폼 union의 스키마 수정
- **breaking change**
  - 0.162.0부터 폼에서 생략된 `bool`·`bool | None` 필드가 예전처럼 `False`가 되지 않고 선언된 기본값을 쓰거나 필수 누락 오류를 냄
  - 0.160.0부터 파라미터 모델의 `extra` 설정이 같은 위치로 제출된 모든 필드(다른 곳에서 선언된 필드 포함)에 적용됨

릴리스 공지: [0.162.0](https://github.com/fastapi/fastapi/releases/tag/0.162.0) · [0.160.0](https://github.com/fastapi/fastapi/releases/tag/0.160.0)

### Grafana Tempo v3.1.1 · v3.0.5 · v2.10.10

분산 트레이싱 백엔드입니다.

- **v3.1.1** — Go를 1.27.3으로 올려 다수의 CVE 해소
- **v3.0.5 · v2.10.10** — Go 1.26.10으로 CVE-2026-111943 수정
- **v2.10.9 (패치 2개 중 앞의 것)** — Go 1.26.9와 golang.org/x/net, grpc, OpenTelemetry 등 의존성 갱신으로 CVE 다수 수정

릴리스 공지: [v3.1.1](https://github.com/grafana/tempo/releases/tag/v3.1.1) · [v3.0.5](https://github.com/grafana/tempo/releases/tag/v3.0.5) · [v2.10.10](https://github.com/grafana/tempo/releases/tag/v2.10.10)

### Homebrew 7.0.11

macOS/Linux 패키지 매니저입니다.

- **7.0.11 (약 43건)**
  - API formula 패치 다운로드 검증
  - 공식 formula 출처 검증 필수화
  - cask에 명시된 체크섬을 따름
  - 새 cask에 `zap` stanza 필요
  - Rosetta가 필요한 새 cask 거부
- **7.0.10 (약 50건)**
  - tap 리다이렉트 신뢰
  - bottle attestation(빌드 증명) 검증 강화
  - 취약점 인지 패키지 관리
  - cleanup 시 Brewfile formula 보호
  - 새 패키지에 livecheck 필수화

릴리스 공지: [7.0.11](https://github.com/Homebrew/brew/releases/tag/7.0.11) · [7.0.10](https://github.com/Homebrew/brew/releases/tag/7.0.10)

### Vite v8.3.5

프론트엔드 빌드 도구입니다.

- **빌드 수정**
  - 청크 import map
  - preload 의존성
- **번들 dev 모드 수정**
  - 에셋 URL의 서버 origin
  - UTF-8 폴백 페이지
  - `import.meta.env` define
  - 소스맵 에러 스택
  - HMR 전파
- CSS `url()` 처리 수정
- optimizer lockfile 해시 수정
- subpath imports 수정
- 소켓 에러 처리 수정
- 소스맵 성능 개선과 Oxlint 마이그레이션 같은 내부 정리

릴리스 공지: [v8.3.5](https://github.com/vitejs/vite/releases/tag/v8.3.5)

### Falco 0.45.1

클라우드 네이티브 런타임 보안 도구입니다.

- modern eBPF를 쓸 수 없는 커널(예: Ubuntu 20.04의 커널 5.4)에서 deb/rpm 패키지가 반쯤 설정된 채 남던 문제 수정
- `file_output`의 `keep_alive`가 쓰기 실패(디스크 가득 참 등) 뒤에도 다음 알림에서 파일을 다시 열어 계속 씀
- Prometheus 메트릭 수집 중 이벤트 처리와 경합해 크래시하던 문제 수정
- 규칙 reload 중 감시 디렉터리의 파일이 사라져도 종료하지 않음

릴리스 공지: [0.45.1](https://github.com/falcosecurity/falco/releases/tag/0.45.1)

### Hono v4.13.14

엣지 환경용 웹 프레임워크입니다.

- `serve-static`이 GET/HEAD만 처리
- `serve-static`이 미리 압축된 파일에서 `Accept-Encoding`의 q-value를 존중
- `basePath()`의 정규식 파라미터가 라우터와 일치하도록 변경
- 중복된 path 파라미터는 첫 값을 유지
- strict가 false일 때 `getPath` 사용을 허용하지 않음
- JSX `cloneElement`가 self-closing void 요소를 보존
- Bearer 인증의 `MessageFunction`이 `Response`를 반환할 수 있음
- hono peer 범위가 v5 프리릴리스를 허용

릴리스 공지: [v4.13.14](https://github.com/honojs/hono/releases/tag/v4.13.14)

### Kyverno v1.19.2

Kubernetes 정책 엔진입니다.

- **공개된 보안 권고 24건 수정 (Critical 9, High 14, Moderate 1)**
  - 스크립트 인젝션 하드닝
  - API 경로·네임스페이스 제한
  - 이미지 검증
  - CEL cost 제한
  - generate 보호
- 성능, CI, 의존성 업데이트
- 정책·RBAC 동작이 바뀔 수 있음

릴리스 공지: [v1.19.2](https://github.com/kyverno/kyverno/releases/tag/v1.19.2)

### OpenSearch 3.9.0 · 2.19.7

분산형 검색 엔진입니다.

- **3.9.0**
  - 저장된 태스크 결과를 지우는 DELETE task API 추가
  - 무중단 노드 배포를 위한 deployment drain/finish API 추가
  - 액션별 적응형 동시성 제한 추가
  - virtual thread executor 지원 추가
  - pull-based ingestion payload decoder 프레임워크 추가
  - 노드 손실 시 remote store 자동 복원 추가
  - 집계·캐시·translog 성능 개선
  - completion suggester 수정(CVE-2026-63136)
  - Log4j 수정(CVE-2026-49844)
  - `RestHighLevelClient` deprecated(지원 중단 예고) — `opensearch-java`로 이전 계획 필요
- **2.19.7**
  - hot_threads 스냅샷 상한 추가
  - query_string 중첩 깊이 제한 추가
  - completion suggester 정규식 상태 수 상한 추가
  - 검색 템플릿의 Mustache partial 해석을 끔
  - fs repository `base_path` 경로 검증 추가

릴리스 공지: [3.9.0](https://github.com/opensearch-project/OpenSearch/releases/tag/3.9.0) · [2.19.7](https://github.com/opensearch-project/OpenSearch/releases/tag/2.19.7)

### Turborepo v2.11.10

JavaScript/TypeScript 모노레포 빌드 시스템입니다.

- root 태스크에서 비재귀 Turbo 명령 허용
- Windows에서 pnpm batch-shim 종료 시 멈추던 문제 수정
- 도구가 관리하는 디렉터리를 로컬 의존성 입력에서 제외
- 파일 해시를 git의 바이너리 감지 방식과 맞춤 — 해시 방식이 바뀌어 캐시 미스가 한 번 늘 수 있음
- 출력이 이미 있어도 캐시된 심볼릭 링크를 복원
- 침해된 eMudhra 중간 인증서를 신뢰하지 않도록 변경

릴리스 공지: [v2.11.10](https://github.com/vercel/turborepo/releases/tag/v2.11.10)

### Argo CD v3.5.6 · v3.4.12 · v3.3.18

Kubernetes 배포(GitOps) 도구입니다.

- **세 라인 공통**
  - SOCKS5 프록시를 거치는 SSH 저장소 fetch 수정
  - 다른 manager가 제거한 필드의 server-side diff 보고 수정
  - DOMPurify·Go 갱신
- **v3.5.6** — gRPC SRV 조회 문제 수정
- **v3.3.18** — eMudhra CA 인증서 관련 보안 수정

릴리스 공지: [v3.5.6](https://github.com/argoproj/argo-cd/releases/tag/v3.5.6) · [v3.4.12](https://github.com/argoproj/argo-cd/releases/tag/v3.4.12) · [v3.3.18](https://github.com/argoproj/argo-cd/releases/tag/v3.3.18)

### 🔺 메이저 Bazel 9.3.1 · 8.8.2 · 7.7.2

빌드 도구입니다.

- **세 LTS 라인 공통** — 유출된 개인키 문제로 신뢰가 철회된 eMudhra·Sectigo AAA 루트 CA 인증서를 번들 JDK에서 제거
- **9.3.1**
  - 최상위 alias 체인의 패키지를 사전 실행 캐시 폐기 때도 보존
  - 락 획득 실패 시 락 파일 채널을 닫음
  - 다운로드 전에 출력이 유실된 액션을 되감아 다시 실행

릴리스 공지: [9.3.1](https://github.com/bazelbuild/bazel/releases/tag/9.3.1) · [8.8.2](https://github.com/bazelbuild/bazel/releases/tag/8.8.2) · [7.7.2](https://github.com/bazelbuild/bazel/releases/tag/7.7.2)

### Biome v2.6.3

프론트엔드 린터·포매터 툴체인입니다.

- JavaScript, CSS, Vue, Playwright, TanStack Query용 nursery(실험 단계) 린트 규칙 대거 추가
- JS/TS/Markdown 포매터와 GraphQL, CSS 버그 수정
- CLI 기본 리포터의 요약을 stderr로 출력 — stdout을 파싱하는 CI 스크립트에서는 요약이 사라진 것처럼 보일 수 있음

릴리스 공지: [v2.6.3](https://github.com/biomejs/biome/releases/tag/%40biomejs%2Fbiome%402.6.3)

### celld v0.6.3

직접 운영할 수 있는 분산 durable object입니다.

- 아웃바운드 TLS에서 emSign ECC Root CA - G3와 키가 공개된 eMudhra 중간 CA 8개를 신뢰하지 않음
- rustls를 0.23.46으로 올려 TLS 1.3 핸드셰이크에서 암호화 수준 경계 메시지를 받아들이던 문제(GHSA-2mjx-qc3c-rqvc) 수정
- 소유권 기록이 없는데 LTX가 버킷에 남은 셀은 노드가 획득을 거부하고 "celld ownership record lost" 로그를 셀당 10초에 최대 1회 남김
- v0.6.2 노드와 섞여 있으면 v0.6.2 노드가 소유권 기록이 유실된 셀을 빈 상태로 시작할 수 있음 — 모든 노드를 v0.6.3으로 맞춰야 함

릴리스 공지: [v0.6.3](https://github.com/denoland/celld/releases/tag/v0.6.3)

### Consul v2.1.0

서비스 디스커버리·설정 도구입니다.

- OIDC 로그아웃 추가
- API Gateway의 HTTP2/gRPC 지원 추가
- 기능 게이트 프레임워크 추가
- 보안 의존성 업그레이드
- **breaking change 포함**
  - Enterprise 요청 본문 크기에 기본 512 KiB 제한 추가
  - 투명 프록시가 iptables에서 nftables로 변경 — 노드의 nftables 지원 필요
  - leaf 인증서와 헬스체크의 토큰 권한이 더 엄격해짐

릴리스 공지: [v2.1.0](https://github.com/hashicorp/consul/releases/tag/v2.1.0)

### Crossplane v2.4.3 · v2.3.7 · v2.2.7 · v1.20.14

외부 인프라를 관리하는 Kubernetes 애드온입니다.

- **v2.4.3**
  - Go를 1.26.10으로 올려 침해된 eMudhra 루트 제거
  - 잘린 패키지 다운로드를 캐시하지 않음
  - Usage 레이블 재작성 문제 수정
  - crossplane-edit/admin의 XR 스케일링 허용
- **v2.3.7** — 같은 수정에 더해 XRD를 나열하지 못하면 claim을 fail-closed(거부 쪽으로 닫힘)로 처리
- **v2.2.7** — 같은 Go·다운로드·Usage 수정과 의존성 갱신
- **v1.20.14** — Go 1.26.10과 새 distroless 베이스 이미지만 담은 보안 전용 패치

릴리스 공지: [v2.4.3](https://github.com/crossplane/crossplane/releases/tag/v2.4.3) · [v2.3.7](https://github.com/crossplane/crossplane/releases/tag/v2.3.7) · [v2.2.7](https://github.com/crossplane/crossplane/releases/tag/v2.2.7) · [v1.20.14](https://github.com/crossplane/crossplane/releases/tag/v1.20.14)

### Gradle 9.8.2

Java 빌드 도구입니다.

- Java 27 지원
- Maven 미러 설정 재사용
- 빌드 출력에서 문제 위치로 이동하는 링크

릴리스 공지: [9.8.2](https://github.com/gradle/gradle/releases/tag/v9.8.2)

### ollama v0.40.11 (패치 4개)

오픈 모델을 로컬에서 실행하는 도구입니다.

- **v0.40.11**
  - macOS에서 `ollama run`과 `/v1/audio/speech` 엔드포인트로 음성 생성 지원
  - d3 decision 모델 계열(2B\~27B) 추가
- **v0.40.10** — NVIDIA Nemotron 3.5 Bolt E4B(Gemma 4 기반 비전-언어, 128K 컨텍스트) 소개
- **v0.40.8** — MoE 코딩 모델 Flint(총 40B, 활성 약 2.5B, 262K 컨텍스트, macOS 전용으로 시작) 소개
- **v0.40.9**
  - Flint를 Linux·Windows로 확대
  - 스트리밍 생성 실패를 보고
  - 클라우드 모델의 컨텍스트 설정을 코딩 도구에 전달

릴리스 공지: [v0.40.11](https://github.com/ollama/ollama/releases/tag/v0.40.11)

### React Native Skia v3.8.0 · v3.7.4 · v2.15.2

React Native용 2D 그래픽(Skia) 라이브러리입니다.

- **v3.8.0**
  - 네임스페이스가 반복되던 팩토리 메서드 이름 수정
  - `SkiaPictureView` 제거 — 쓰고 있다면 올리기 전에 대체 방법으로 이전
- **v3.7.x (패치 5개)**
  - Skia m157로 업데이트
  - Android 3중 FIFO 스왑체인 추가
  - ProMotion 기기의 전체 주사율 표시 추가
  - React 19.2 reconciler 기반 Canvas 자식 렌더링 추가
  - recorder pooling 추가
  - 디바이스 손실을 JS에 노출
- **v2.15.2** — 2.x 백포트로 네이티브 뷰 ID 처리와 Metal 디바이스 유지 등 수정

릴리스 공지: [v3.8.0](https://github.com/wcandillon/react-native-skia/releases/tag/v3.8.0) · [v3.7.4](https://github.com/wcandillon/react-native-skia/releases/tag/v3.7.4) · [v2.15.2](https://github.com/wcandillon/react-native-skia/releases/tag/v2.15.2)

### Rolldown v1.2.15

JavaScript/TypeScript 번들러입니다.

- 브라우저 external 스텁 형식을 고르는 `isBundled` 옵션 추가
- HMR 모듈 그래프에서 엔트리 모듈을 표시
- 모듈 시작 표시가 `#region` 대신 `// <id>` 주석으로 변경 — 번들 출력 문자열에 의존하는 도구는 확인 필요
- `skipSelf: true` 플러그인 간 `this.resolve` 재귀 수정
- ssr.target이 webworker일 때의 external require 수정
- 정적 specifier 동적 import만 `__vitePreload`로 감싸는 처리 수정
- 엄격한 실행 순서에서의 eager 모듈 래핑 수정
- oxc를 0.155.0으로 올림

릴리스 공지: [v1.2.15](https://github.com/rolldown/rolldown/releases/tag/v1.2.15)

### Rstest v0.12.4

Rspack 기반 테스트 프레임워크입니다.

- **브라우저 모드에 스크린샷 테스트 추가**
  - `toMatchScreenshot()` 매처가 요소나 페이지 전체를 기준 이미지와 비교하고 불일치 시 실제·diff 이미지를 저장
  - 페이지 스크린샷은 기본이 뷰포트, `fullPage` 옵션 제공
- `locator.pressSequentially` 추가
- browser-react `render`의 하이드레이션 지원
- 프로그래매틱 API의 `--trace` 추가
- coverage-v8의 호스트 측 원시 커버리지 병합
- OOM으로 죽은 워커 재시도

릴리스 공지: [v0.12.4](https://github.com/web-infra-dev/rstest/releases/tag/v0.12.4)

### Spring AI v2.0.2

AI 엔지니어링을 위한 Spring 애플리케이션 프레임워크입니다.

- Anthropic SDK 2.72.0 포함
- TTS·전사·Stability AI 이미지 모델의 관측성(observability) 추가
- Redis 벡터 스토어 메타데이터 설정 추가
- stateless MCP 서버 customizer 추가
- Cassandra, Anthropic, OpenAI, Ollama, Bedrock, Neo4j 통합의 버그 다수 수정
- OpenAI SDK를 4.80.0, AWS SDK를 2.55.14로 올림

릴리스 공지: [v2.0.2](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2)

### Spring Modulith 2.1.2 · 2.0.9 · 1.4.14

모듈형 Spring Boot 애플리케이션을 만드는 도구입니다.

- **2.1.2**
  - Spring Boot 4.2의 중첩 테스트 클래스에서 `@ApplicationModuleTest`가 동작하도록 수정
  - 발행 실패 재제출, MongoDB archive 모드, staleness monitor, 이벤트 해싱, AOT initializer 순서 등 약 15건 수정
- **2.0.9**
  - 같은 수정을 2.0 라인에 반영
  - 공유 모듈이 허용 대상에 자신을 나열하는 문제 수정
- **1.4.14**
  - 공유 모듈이 허용 대상에 자신을 나열하는 문제 수정
  - git submodule 작업 트리에서 `WorkingDirectoryChangesDetector`가 실패하던 문제 수정

릴리스 공지: [2.1.2](https://github.com/spring-projects/spring-modulith/releases/tag/2.1.2) · [2.0.9](https://github.com/spring-projects/spring-modulith/releases/tag/2.0.9) · [1.4.14](https://github.com/spring-projects/spring-modulith/releases/tag/1.4.14)

### Spring Vault 4.1.1

Spring용 시크릿 관리 라이브러리입니다.

- `RestClientAdapter`가 POST 본문을 버리던 문제 수정
- 헬스 상태 역직렬화 문제 수정
- `CertificateBundle` 타입 오류 수정
- `SecretLeaseCreatedEvent`의 null 값 오류 수정
- Spring Framework, Jackson, Bouncy Castle 등 의존성 업그레이드

릴리스 공지: [4.1.1](https://github.com/spring-projects/spring-vault/releases/tag/4.1.1)

### Storybook v10.6.4 (패치 2개)

UI 컴포넌트 개발 도구입니다.

- **v10.6.3**
  - Vitest 5 지원 추가
  - Next.js 16.4의 app-router mock 크래시 수정
  - `ArgsStore` 반환 타입 수정
- **v10.6.4** — Jest에서 TypeScript 로더 훅 등록을 건너뛰도록 하는 단일 수정

릴리스 공지: [v10.6.4](https://github.com/storybookjs/storybook/releases/tag/v10.6.4) · [v10.6.3](https://github.com/storybookjs/storybook/releases/tag/v10.6.3)

### Terraform v1.17.0 · v1.16.7

Infrastructure as Code 도구입니다.

- **v1.17.0**
  - provider requirements에서 변수와 locals 사용 가능
  - 계획 옵션 `-minimal-refresh` 추가
  - Terraform Policy GA(정식 출시)
  - init 로그에 provider 버전 출력
  - ephemeral resource용 mock provider 지원
  - `pow`·`log` 함수의 panic 수정
  - JSON 출력에 `format_version` 필드 추가
- **v1.16.7**
  - 폐기된 값이 있는 스키마를 `terraform test`할 때 나던 panic 수정
  - Go 1.26.10으로 빌드해 침해된 eMudhra 중간 CA를 거친 인증서를 신뢰하지 않음

릴리스 공지: [v1.17.0](https://github.com/hashicorp/terraform/releases/tag/v1.17.0) · [v1.16.7](https://github.com/hashicorp/terraform/releases/tag/v1.16.7)
