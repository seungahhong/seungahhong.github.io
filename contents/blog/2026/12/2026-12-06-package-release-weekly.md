---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-12-06
date: 2026-12-06
published: 2026-12-06
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/06/weekly/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Storybook이 Node.js 22.12 이상·TypeScript 5.9 이상을 요구하는 메이저 11.0을 냈고, Istio 세 라인이 `source.trustDomains` 기반 DENY 정책이 적용되지 않던 보안 문제를, Consul 2.1.1과 pnpm 12.25~12.27이 여러 보안 권고를 고쳤습니다.

## 이번 주 한눈에 보기

기간은 2026-11-29 ~ 2026-12-06(KST)입니다. 직전 글(2026-11-29)에서 이미 다룬 버전(ClickHouse v26.8.50.9-lts, ollama v0.40.19, Homebrew 7.0.17 등)은 다시 넣지 않았습니다. 추적 중인 87개 패키지 가운데 29개의 새 변경점을 확인했습니다. ClickHouse는 직전 글과 같이 LTS 라인만 다뤘습니다.

이번 주도 GitHub 릴리스 페이지를 읽을 수 없어, CHANGELOG나 저장소 안 릴리스 노트가 있는 패키지는 그 파일을 읽었습니다. Zed, Electron, Next.js, Nx, Homebrew, Omarchy, Istio, Nuxt, Rspack, Turborepo, Argo CD, Jotai, ollama, React Native Skia는 읽을 수 있는 릴리스 노트가 없어 새 태그까지의 변경 이력(커밋 제목)을 읽고 정리했습니다. 이 패키지들은 `릴리스 공지`를 `없음`으로 표시했고, 변경 이력만 읽은 정리라 breaking change(기존 코드를 고쳐야 하는 변경) 여부는 확인하지 못했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js (자바스크립트 런타임) | v26.14.0 (LTS) · v24.23.0 (LTS) | [있음](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) | `fs.mkstemp()`·`subprocess.timedOut`·`zlib.crc32c` 추가, 24는 `Buffer.stringLength()` 등 추가 |
| astro (JavaScript 웹 프레임워크) | 7.4.14 | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | 템플릿 HTML 이스케이프·액션 이름 인코딩·이미지 data URI 허용 범위 수정 |
| ClickHouse (컬럼형 데이터베이스) | v26.8.56.12-lts (패치 6개) · v26.3.77.6-lts (패치 3개) | [있음](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | MySQL SQL 인젝션·권한 우회·ODBC 비밀번호 노출 등 보안 수정 다수 |
| Zed (코드 에디터) | v1.31.0 | 없음 | Windows 네이티브 샌드박스, macOS 보호 경로 우회 차단, Ollama 사고 수준 선택 |
| pnpm (Node.js 패키지 매니저) | 12.27.0 · 12.26.0 · 12.25.0 (패치 1개) | [있음](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) | `aqua:`·`gh-release:` CLI 도구 설치, Rust crate 전역 설치, 보안 수정 다수 |
| 🔺 메이저 Electron (데스크톱 앱 플랫폼) | 45.6.1 · 44.12.1 · 43.9.1 | 없음 | Chromium·V8 등 수정 일괄 반영, 창 소유권·OSR 텍스처 버그 수정 |
| Oxlint (JS/TS Linter) | 1.96.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | jest/vitest `padding-around-*` 규칙 6종 추가 |
| Next.js (서버렌더링 React 프레임워크) | 16.5.0 | 없음 | Turbopack 청크 전 압축·GC 기본 켜짐, 실험적 Go 서버·`@next/mcp` |
| 🔺 메이저 Nx (모노레포 빌드 시스템) | 24.1.1 | 없음 | 데몬·플러그인 워커 시작 속도 개선, 태스크 해시에 Nx 버전 포함 |
| FastAPI (Python 웹 프레임워크) | 0.165.2 (패치 2개) | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | OpenTelemetry 1.46 로깅 호환, Swagger UI 다중 파일 업로드 수정 |
| Homebrew (macOS 패키지 매니저) | 7.0.19 (패치 2개) | 없음 | 스스로 업데이트하는 cask 버전 기록, `uninstall`·`doctor` 정리, M6 CPU 인식 |
| 🔺 메이저 Omarchy (Arch Linux Hyprland 설정) | v4.6.0 | 없음 | 선택형 Secure Boot, Windows 듀얼 부팅, Auto Dock, VRR 기본 끔 |
| Vite (프론트엔드 빌드 도구) | 8.4.1 | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `mergeConfig` 환경별 설정 병합·`bun` 내장 모듈 처리 수정 |
| Angular (JavaScript 프레임워크) | 22.3.2 · 21.2.27 · 20.3.36 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | 하이드레이션·`@defer`·폼 수정, 살균된 링크의 `window.opener` 노출 차단 |
| Istio (서비스 메시) | 1.32.1 · 1.31.5 · 1.30.9 | 없음 | `source.trustDomains` DENY 정책 미적용 보안 수정, istiod 크래시 수정 |
| Nuxt (서버렌더링 Vue.js 프레임워크) | 4.7.1 | 없음 | Nitro v3 빌더 호환 수정 다수, `useCookie` 공유 수정 |
| Prettier (코드 포매터) | 3.10.2 | [있음](https://github.com/prettier/prettier/blob/main/CHANGELOG.md) | `prettier-ignore` 클래스 속성 세미콜론, `.eslintrc` YAML 추론 중단 |
| Rspack (웹 번들러) | 2.3.6 (패치 2개) | 없음 | CSS Modules view transition 이름 스코프, ESM SRI, 성능 개선 |
| Turborepo (JS/TS 빌드 시스템) | 2.11.14 | 없음 | vlt 패키지 매니저 지원, `turbo trace why`·`@turbo/trace` |
| Argo CD (Kubernetes 배포 도구) | v3.6.4 · v3.5.10 | 없음 | FIPS 모드 암호화 정리, `resource.selectors` 제외 동작 변경(3.6) |
| Biome (프론트엔드 툴체인) | 2.6.10 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 대량 추가(Convex·Vue·Tailwind), 처리 속도 14~18% 개선 |
| Consul (서비스 디스커버리/설정) | v2.1.1 | [있음](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md) | go-jose·x/net 보안 권고 대응, XSS 완화, 피어링 교착 수정 |
| Flutter (네이티브 앱 프레임워크) | 3.50.2 | [있음](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md) | Windows GPU 크래시·Linux 렌더링 멈춤 수정, 저장소 URL 자격 증명 제거 |
| Jotai (React 상태 관리) | 3.1.0 | 없음 | `useReducerAtom`·`freezeAtomCreator` 제거, Activity 안 값 표시 수정 |
| ollama (로컬 오픈 모델 실행) | v0.40.21 (패치 2개) | 없음 | molmo3 지원, OpenAI 호환 API 스트림 오류 처리, Gemma 4 도구 호출 복구 |
| React Native Skia (RN용 Skia) | v3.14.0 | 없음 | 이름 있는 오류, `MakeFromEncodedAsync` 비동기 디코딩, GPU 메모리 예산 노출 |
| Rolldown (JS/TS 번들러) | 1.4.0 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | 실험적 `import defer`, 영구 스캔 캐시, 출력 파일 병렬 쓰기 |
| 🔺 메이저 Storybook (UI 컴포넌트 개발 도구) | 11.0.2 · 10.6.10 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | 메이저 11: Node 22.12+·TS 5.9+, CRA·Yarn PnP·test-runner 지원 제거 |
| Vue Router (Vue.js 라우팅 라이브러리) | 5.6.1 · 5.6.0 | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | 실험적 데이터 로더 API 변경, SSR에서 컴포넌트 가드 건너뜀 |

## 패키지별 변경 내용

### Node.js v26.14.0 · v24.23.0

자바스크립트 런타임입니다.

**무엇이 바뀌었나** — 두 버전 모두 LTS(장기 지원) 라인의 마이너 릴리스입니다. 26.14.0('Lithium')에는 임시 파일을 안전하게 만드는 `fs.mkstemp()`, 자식 프로세스가 시간 초과로 끝났는지 알려주는 `subprocess.timedOut`, `zlib`의 `crc32c`, 테스트 러너의 `mockReturnValue`와 프로미스 헬퍼, 비공개 모듈의 타입을 벗겨내는 `--experimental-strip-private-modules`가 추가됐고 `AbortSignal`이 빨라졌습니다. 24.23.0('Krypton')에는 문자열의 바이트 길이를 구하는 `Buffer.stringLength()`와 `isLatin1`, HTTP 헤더 이름·값 검사 함수 `isValidHeaderName()`·`isValidHeaderValue()`, `perf_hooks` 히스토그램의 `diff()`·`snapshot()`이 들어왔고 `process.ref`/`unref`가 실험 단계를 벗어났습니다. Alpine Linux는 tier 2 지원으로 올라갔습니다.

**업그레이드할 때 확인할 점** — 마이너 릴리스라 그대로 올려도 되는 릴리스입니다. 26 계열은 이번 변경 이력에서 LTS로 표시되어 있으니, Current로 쓰던 환경이라면 지원 일정을 다시 확인해 두면 좋습니다.

릴리스 공지: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.23.0)

### astro 7.4.14

JavaScript 웹 프레임워크입니다.

**무엇이 바뀌었나** — 보안과 관련된 수정이 여러 건 들어간 패치입니다. 템플릿 식과 JSX/MDX에서 `Error`처럼 문자열로 바뀌는 객체가 이스케이프되지 않고 그대로 HTML로 그려지던 문제가 고쳐졌고, 여러 번 퍼센트 인코딩된 액션 이름이 `getActionContext()`가 알려주는 것과 다른 액션에 닿을 수 있던 문제가 막혔습니다. `image.domains`와 `protocol` 없는 `image.remotePatterns` 항목이 호스트가 붙은 data URI까지 허용하던 문제도 고쳐져, 이제 `http`·`https`만 허용합니다. 이 밖에 Cloudflare Workers에서 초기화 중 요청이 취소되면 이후 요청이 모두 실패하던 문제, `memoryCache()`가 캐시된 204·205·304 응답에서 500을 내던 문제, Fonts API 대체 글꼴이 굵게·기울임을 잃던 문제가 수정됐습니다.

**업그레이드할 때 확인할 점** — 이미지 설정에서 data URI를 쓰고 있었다면 `remotePatterns`에 `{ protocol: 'data' }` 항목을 따로 추가해야 합니다. `remotePatterns: [{}]` 하나만으로는 더 이상 data URI가 허용되지 않습니다.

릴리스 공지: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.56.12-lts · v26.3.77.6-lts

컬럼형 데이터베이스입니다.

**무엇이 바뀌었나** — LTS 두 라인에 백포트 패치가 거의 매일 나왔고, 보안 성격의 수정이 많습니다. `NO_BACKSLASH_ESCAPES`를 쓰는 MySQL 서버로 보내는 쿼리에 SQL 인젝션이 가능하던 문제, CA를 설정했는데도 TLS를 제공하지 않는 MySQL 서버에 자격 증명을 평문으로 보내던 문제, `getServerSetting`·`getMacro` 같은 함수가 권한 검사 없이 서버 설정을 보여주던 문제, 위조한 `TCP_INTERSERVER` 인터페이스로 전달된 역할의 권한 검사를 우회하던 문제가 고쳐졌습니다. ODBC/JDBC 연결 문자열의 비밀번호가 브리지 요청 URL에 평문으로 남던 문제와, 다른 사용자 디렉토리(예: LDAP)에 같은 이름의 사용자가 있을 때의 로그인 처리도 26.3 라인까지 함께 수정됐습니다. 26.8 라인에서는 Kafka 같은 스트리밍 엔진이 읽는 `Values` 데이터의 SQL 식 해석 중단, `quantileDD` 오차 수정, 머티리얼라이즈드 뷰가 있는 테이블 삽입 시 CPU 부담 감소, `normalizedQueryHashUnordered` 함수 추가가 있었습니다.

**업그레이드할 때 확인할 점** — MySQL 연동이나 사용자·역할 권한을 쓰는 환경이라면 같은 LTS 라인의 최신 패치로 올리는 것을 권합니다. `Filesystem` 데이터베이스의 테이블은 이제 데이터베이스 디렉토리 안의 파일이어야 하니 해당 기능을 쓰고 있다면 경로를 확인하세요.

릴리스 공지: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.31.0

코드 에디터입니다.

**무엇이 바뀌었나** — 1.31 계열의 첫 안정판입니다. Windows에서 네이티브 AppContainer 샌드박스를 쓰게 됐고, macOS에서 보호 경로를 우회할 수 있던 구멍이 막혔으며 Linux 샌드박스의 네트워크 검사도 고쳐졌습니다. Ollama 모델에서 사고(thinking) 수준을 고를 수 있게 됐고, 스레드마다 모델·프로필·사고 강도를 따로 고를 수 있습니다. 터미널은 마우스 모드에서 링크에 마우스를 올리면 강조하고, Amazon Bedrock 공급자는 실행 중에 모델 목록을 찾아오도록 바뀌었습니다. 1.31 브랜치의 커밋 가운데 일부만 골라 정리한 내용입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. Windows에서 샌드박스 안에서 도구를 실행하고 있었다면 실행 방식이 바뀌었으니 동작을 한 번 확인하세요.

릴리스 공지: 없음

### pnpm 12.27.0 · 12.26.0 · 12.25.0

Node.js 패키지 매니저입니다.

**무엇이 바뀌었나** — 한 주에 마이너 세 개가 나왔습니다. 12.26.0부터 jq·ripgrep·GitHub CLI 같은 명령줄 도구를 배포처의 릴리스 파일에서 설치할 수 있습니다(`pnpm add gh@aqua:cli/cli`). lockfile에 플랫폼별 다운로드와 체크섬이 기록되고, 12.27.0에서는 아무 GitHub 저장소의 릴리스에서 도구를 받는 `gh-release:` 프로토콜이 더해졌습니다. 12.25.0은 `pnpm add -g crate:<name>`·`pnx crate:<name>`으로 Rust crate를 빌드해 실행하고, `pnpm pack`이 `npm pack`처럼 패키지 지정자를 받습니다. 보안 쪽에서는 `package.json`의 `name`이 잘못된 tarball·git·디렉토리 의존성 거부, 다른 URL 의존성이 같은 가상 스토어 디렉토리를 나눠 쓰던 문제 수정, lifecycle 스크립트를 기본 `/bin/sh`로 실행해 `sh`라는 이름의 bin이 셸을 바꿔치기하지 못하게 한 변경, `pnpm view` 출력에서 제어 문자 제거, 번들된 node-gyp의 tar 권고(GHSA-7c32-79xj-j3jp) 대응이 있었습니다.

**업그레이드할 때 확인할 점** — `name`이 없는 tarball URL·git 의존성은 이제 `ERR_PNPM_MISSING_PACKAGE_NAME`으로 실패하니, 그런 의존성을 쓰고 있다면 설치가 깨지지 않는지 확인하세요. 이름 있는 레지스트리를 `aqua`라고 부를 수 없게 됐습니다.

릴리스 공지: [pnpm@12.27.0](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) · [pnpm@12.26.0](https://github.com/pnpm/pnpm/blob/v12.26.0/.changeset/changelogs/pnpm%4012.26.0.md) · [pnpm@12.25.0](https://github.com/pnpm/pnpm/blob/v12.25.0/.changeset/changelogs/pnpm%4012.25.0.md)

### 🔺 메이저 Electron 45.6.1 · 44.12.1 · 43.9.1

데스크톱 앱 플랫폼입니다.

**무엇이 바뀌었나** — 세 라인 모두 Chromium·V8·Skia·ANGLE 등에서 고른 수정을 대량으로 반영했습니다(45는 109건, 44·43은 230여 건). zstd 수정도 함께 들어왔습니다. 45·44에서는 WebContents가 다른 창으로 옮겨질 때 네이티브 창 연결을 다시 잡도록 고쳤고, 메뉴 바 단축키 밑줄을 글자색으로 그리도록 바뀌었으며, 45에서는 오프스크린 렌더링의 공유 텍스처를 놓을 때 생기던 댕글링 포인터 문제가 수정됐습니다. 43.9 계열은 내장 Node.js를 v24.23.0으로 올렸습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. Chromium 수정이 많이 들어온 릴리스이니 같은 라인의 최신 패치로 올리는 것을 권합니다. 45 계열은 기준(44)보다 메이저가 높으니 45.0.0의 변경을 따로 확인하세요.

릴리스 공지: 없음

### Oxlint 1.96.0

JS/TS Linter입니다.

**무엇이 바뀌었나** — jest/vitest 테스트 코드에서 `describe` 블록, `beforeEach`·`beforeAll`·`afterEach` 블록, `expect` 묶음 앞뒤에 빈 줄을 강제하는 `padding-around-*` 규칙 6종이 추가됐고, JSDoc 템플릿 태그에 설명을 요구하는 `require-template-description`이 들어왔습니다. `preserve-caught-error`는 새 오류를 던질 때만 catch 매개변수 누락을 보고하도록 오탐이 줄었습니다.

**업그레이드할 때 확인할 점** — 새 규칙은 켜야 동작하니 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.0

서버렌더링 React 프레임워크입니다.

**무엇이 바뀌었나** — 16.4.0 이후 980개 가까운 커밋이 모인 마이너 릴리스로, 그중 눈에 띄는 것만 골랐습니다. Turbopack은 청크로 나누기 전에 압축하는 `turbopackMinifyBeforeChunking`과 가비지 컬렉션이 기본으로 켜졌고, 운영 빌드에 최대 청크 크기 설정이 생겼습니다. `'use cache'` 쪽에서는 `durableUseCacheEntries`가 기본으로 켜졌고 `fetch`·`unstable_cache`의 차단 재검증 문제가 고쳐졌습니다. 실험 기능으로 `next start`용 Go 프런트 서버와 Go 라우트(`experimental.goRoutes`), 인증·도구 기본 요소를 담은 `@next/mcp` 패키지, `router.experimental_prepare()`가 추가됐습니다. `experimental.lockDistDir` 끄기 옵션은 제거됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. `experimental.lockDistDir: false`를 쓰고 있었다면 옵션이 사라졌으니 설정을 정리하고, Turbopack 기본값이 바뀌었으니 빌드 결과물 크기와 청크 구성을 한 번 비교해 보세요.

릴리스 공지: 없음

### 🔺 메이저 Nx 24.1.1

모노레포 빌드 시스템입니다.

**무엇이 바뀌었나** — 시작 속도를 다듬은 패치입니다. 플러그인 워커가 시작할 때 프로젝트 그래프와 데몬 클라이언트를 불러오지 않고, 데몬이 시작할 때 패키지 매니저 실행을 기다리며 멈추지 않으며, 원격 저장소가 없는 repo에서 모든 Nx 프로세스가 git을 실행하던 동작도 없어졌습니다. 태스크 해시에 Nx 버전이 항상 들어가도록 바뀌었고, 워크스페이스 안을 가리키는 링크가 있는 원격 캐시 결과를 복원하지 못하던 문제, `nx:run-script`가 전달 인자를 따옴표 없이 넘기던 문제가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 태스크 해시에 Nx 버전이 들어가므로 올린 직후 첫 실행은 캐시를 다시 채울 수 있습니다.

릴리스 공지: 없음

### FastAPI 0.165.2

Python 웹 프레임워크입니다.

**무엇이 바뀌었나** — 0.165.1에서 Swagger UI의 다중 파일 업로드 선택기가 제대로 동작하지 않던 문제가, 0.165.2에서 OpenTelemetry 1.46과 함께 쓸 때의 로깅 호환 문제가 고쳐졌습니다. 문서에는 Pydantic `Json` 타입을 쓸 때의 CSRF 위험이 설명으로 추가됐습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 폼 필드로 `Json` 타입을 받고 있다면 새로 추가된 CSRF 관련 문서를 한 번 읽어 보세요.

릴리스 공지: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.19

macOS 패키지 매니저입니다.

**무엇이 바뀌었나** — 앱이 스스로 업데이트하는 cask에서 새 앱 버전을 기록하고 업그레이드 줄에 보여주며, 이미 최신인 자가 업데이트 cask를 다시 설치하지 않도록 바뀌었습니다. `uninstall`은 실제 의존 패키지만 이름을 대고 각 설치 기록에서 옵션을 읽으며, `doctor`는 목록에 없는 의존성에 `autoremove`를 안내합니다. Apple M6 CPU 인식, 출력 파이프가 일찍 닫혔을 때 종료 코드 141 반환, `tap-info --installed` 크래시 수정도 들어갔습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. Homebrew는 자동으로 갱신되니 따로 할 일은 거의 없습니다.

릴리스 공지: 없음

### 🔺 메이저 Omarchy v4.6.0

Arch Linux 위에 Hyprland 데스크톱을 꾸려 주는 설정 모음입니다.

**무엇이 바뀌었나** — 부팅 쪽 변화가 큽니다. UEFI Secure Boot를 선택해서 켤 수 있게 됐고(문서 포함), Limine을 쓰던 기기를 systemd-boot로 옮기는 메뉴와 XBOOTLDR 파티션을 이용한 Windows 듀얼 부팅이 추가됐습니다. 창이 있는 작업 공간에서만 나타나는 Auto Dock이 생겼고 독은 기본으로 반투명해졌습니다. Hyprland의 VRR(가변 주사율)은 기본으로 꺼졌고, Epic Games Launcher를 Steam 옆에 설치할 수 있습니다. 노트북 덮개를 열면 화면과 잠금 화면을 깨우고, 일부 MacBook·HP 기기의 하드웨어 지원이 보강됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 기준(v3.8.0)보다 메이저가 높고 부트 로더 관련 변경이 많으니, 업데이트 전에 스냅샷을 만들어 두는 것을 권합니다.

릴리스 공지: 없음

### Vite 8.4.1

프론트엔드 빌드 도구입니다.

**무엇이 바뀌었나** — `mergeConfig`가 환경(environment)별 설정을 제대로 합치지 못하던 문제, `bun`을 Node 내장 모듈로 취급하던 문제가 고쳐졌습니다. 개발 서버의 `this.resolve`는 기본 `external: false`로 동작하고, WASM SIMD를 쓸 수 없는 환경에서는 일반 es-module-lexer로 대체합니다. CSS 모듈 크기를 Rolldown에 알려주는 기능과 `ResolvedEnvironmentOptions` 타입 노출도 추가됐습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 여러 환경 설정을 `mergeConfig`로 합치고 있었다면 결과가 의도와 같은지 한 번 확인하세요.

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.2 · 21.2.27 · 20.3.36

JavaScript 프레임워크입니다.

**무엇이 바뀌었나** — 22.3.2는 버그 수정이 많은 패치입니다. 하이드레이션 중 `<ng-content>`나 `@let` 뒤 노드를 잘못 잡던 문제, 부모가 하이드레이트되는 동안 중첩된 `@defer` 블록이 사라지던 문제, 반복할 수 없는 `@for` 컬렉션에 코드가 있는 오류를 던지도록 한 변경이 들어갔습니다. 살균(sanitize)된 HTML 링크로 `window.opener`가 노출되던 문제가 막혔고, 시그널 폼의 무한대 숫자 처리, 인젝터가 파괴될 때 진행 중인 `FetchBackend` 요청 중단, 라우터 해제 시 진행 중 내비게이션 취소가 고쳐졌습니다. 21.2.27과 20.3.36은 `upgrade` 패키지의 다운그레이드 컴포넌트 템플릿 수정 한 건만 담았습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 사용자 입력 HTML을 `innerHTML`로 그리는 화면이 있다면 22.3.2로 올리는 것을 권합니다.

릴리스 공지: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Istio 1.32.1 · 1.31.5 · 1.30.9

서비스 메시입니다.

**무엇이 바뀌었나** — 세 라인에 같은 보안 수정이 들어갔습니다. `source.trustDomains`로 거부(DENY)하는 AuthorizationPolicy가 조용히 적용되지 않던 문제가 고쳐졌고, SAN 태그 구분에서 생기던 신원 혼동, istiod가 JWKS·OpenID 디스커버리 응답 크기를 제한하지 않던 문제도 수정됐습니다. 이 밖에 Gateway API를 끈 상태에서 gateway-name 레이블로 istiod가 죽던 문제, 구독하지 않은 타입의 xDS NACK과 엔드포인트 없는 웨이포인트 DNS 클러스터에서 생기던 panic이 고쳐졌고, 웨이포인트·게이트웨이 템플릿에 CA CRL이 마운트됩니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했고, CVE 번호는 확인하지 못했습니다. `source.trustDomains`로 DENY 정책을 걸어 두었다면 그 정책이 실제로 적용되지 않았을 수 있으니 바로 올리는 것을 권합니다.

릴리스 공지: 없음

### Nuxt 4.7.1

서버렌더링 Vue.js 프레임워크입니다.

**무엇이 바뀌었나** — 4.7.0에서 들어온 Nitro v3 서버 빌더 주변을 다듬은 패치입니다. Nitro v2 미들웨어 마운트, `swr` 기본값, 레거시 핸들러의 `matchedRoute.path`, 사전 렌더링 전 public 자산 복사, `generate.routes` 사전 렌더링이 고쳐졌습니다. 컴포넌트 밖에서 만든 `useCookie` ref가 공유되도록 바뀌었고, WebKit 26에서 `useAsyncData`·`useFetch`가 오류를 던지던 문제와 엔트리 스크립트 modulepreload 누락이 수정됐습니다. Vite 환경을 동시에 빌드하고 정적 앱 head를 요청마다 재사용하는 성능 개선도 있습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. Nitro v3 빌더를 시험 중이라면 이번 패치로 올리는 것을 권합니다.

릴리스 공지: 없음

### Prettier 3.10.2

코드 포매터입니다.

**무엇이 바뀌었나** — `// prettier-ignore`가 붙은 클래스 속성 뒤에 세미콜론이 빠지던 문제가 고쳐졌습니다. `.eslintrc` 파일을 더 이상 YAML로 추론하지 않으며(`--file-info`의 `inferredParser`가 `null`), Flow의 명확한 할당 단언(`value!: number`)을 지원합니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 확장자 없는 `.eslintrc`를 Prettier로 포맷하고 있었다면 이제 파서를 직접 지정해야 합니다.

릴리스 공지: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### Rspack 2.3.6

웹 번들러입니다.

**무엇이 바뀌었나** — 2.3.5와 2.3.6을 합친 내용입니다. CSS Modules 안의 view transition 이름을 스코프 처리하고, ESM 청크에 import map 무결성(SRI)을 지원합니다. 레거시 캐시로 재시작할 때 Module Federation 공급자를 복원하지 못하던 문제, RSC 액션 엔트리의 문자열 export 이름, 인라인 요청의 로더 메타데이터 보존, 전역 keyframe 이름의 ICSS 값 치환이 고쳐졌습니다. stats 생성과 로더 처리 쪽 성능 개선이 많습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. CSS Modules에서 `view-transition-name`을 쓰고 있다면 이름이 스코프 처리되니 전역 이름에 기대던 코드를 확인하세요.

릴리스 공지: 없음

### Turborepo 2.11.14

JS/TS 빌드 시스템입니다.

**무엇이 바뀌었나** — 패치 번호지만 기능이 꽤 들어갔습니다. vlt 패키지 매니저를 지원하고, 변경된 코드가 영향을 주는 테스트만 고르는 `turbo trace`에 선택 이유를 보여주는 `turbo trace why --summary`와 jest·vitest용 플러그인 `@turbo/trace`가 추가됐습니다. 도구 설치 쪽에서는 여러 레지스트리를 순서대로 묻고 저장소 안 파일에서 레지스트리를 읽을 수 있습니다. `node_modules` 링크 뒤 파일을 태스크 입력으로 해시하지 않도록, 입력 없이 확장한 태스크가 기본 입력을 유지하도록 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 태스크 입력 해시 계산이 바뀌어 올린 직후 캐시가 다시 채워질 수 있습니다.

릴리스 공지: 없음

### Argo CD v3.6.4 · v3.5.10

Kubernetes 배포 도구입니다.

**무엇이 바뀌었나** — 두 라인 모두 FIPS 140 모드를 다듬었습니다. FIPS 140-3 모드에서 서버 암호화 키를 HKDF로 만들고, FIPS 전용 모드에서 무작위 nonce를 쓰는 AES-GCM과 호환되는 SSH 암호만 쓰며, Endpoints 정렬에 MD5 대신 SHA-256을 씁니다. 앱 목록 정렬, UI 확장 로딩, 운영 번들에 CSS 소스맵이 들어가던 문제도 고쳐졌습니다. 3.6.4에는 `resource.selectors`로 걸러진 대상 리소스를 제외하는 컨트롤러 변경이 breaking 표시(`!`)와 함께 들어갔고, 3.5.10에는 레지스트리 ping이 실패할 때 저장소 범위 요청으로 대체하는 OCI 수정이 들어갔습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 상세한 영향은 확인하지 못했습니다. 3.6 라인에서 `resource.selectors`를 쓰고 있다면 동기화 대상이 달라질 수 있으니 올리기 전에 diff를 확인하세요.

릴리스 공지: 없음

### Biome 2.6.10

프론트엔드 툴체인입니다.

**무엇이 바뀌었나** — nursery(시험 단계) 규칙이 대량으로 추가됐습니다. Convex 백엔드용 규칙 10여 종, Vue 규칙(`noVueComputedPropertyCall` 등), Tailwind의 옛 `!important` 표기를 잡는 `noTailwindLegacyImportant`, TanStack Query 규칙, `noArrayReduce`·`useElseIf`·`useSetMethods` 같은 일반 규칙이 들어왔습니다. `biome check`·`lint`·`format` 같은 명령이 14~18% 빨라졌고, Tailwind 규칙이 프로젝트 전체를 스캔하던 문제, `node_modules` 안의 심볼릭 링크를 따라가던 회귀, Markdown 포매터의 여러 문제가 고쳐졌습니다. `biome migrate`는 `"recommended": true`를 새 `"preset"` 설정으로 옮겨 줍니다.

**업그레이드할 때 확인할 점** — nursery 규칙은 켜야 동작하니 그대로 올려도 되는 릴리스입니다. 설정에 `"recommended": true`가 남아 있다면 `biome migrate`를 한 번 돌려 보세요.

릴리스 공지: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Consul v2.1.1

서비스 디스커버리·설정 도구입니다.

**무엇이 바뀌었나** — 보안 수정이 중심인 패치입니다. `go-jose`를 v4로 옮겨 GHSA-mgcc-cww5-fp2q 등 여러 권고에 대응했고, `golang.org/x/net`을 올려 GO-2026-6860·GO-2026-6866을 해결했으며, 잘못된 `max_stale` 오류 응답에 `Content-Type: text/plain`을 붙여 XSS를 완화했습니다. `CONSUL_HTTP_SSL_VERIFY`에 `yes` 같은 잘못된 값을 넣으면 인증서 검증이 꺼지던 문제, gRPC 리소스 명령이 TLS 인증서를 검증하지 않던 문제도 고쳐졌습니다. 버그 쪽에서는 서버 재시작 후 클러스터 피어링 스트림이 멈추던 교착, 스냅샷 복원과 스트리밍 구독 사이의 교착, 카탈로그 쓰기 처리량 급감이 수정됐습니다.

**업그레이드할 때 확인할 점** — 보안 수정이 많아 바로 올리는 것을 권합니다. 메시 설정의 `TLS.Outgoing.ECDHCurves`에서 `P-256`을 빼면 이제 거부되니, 해당 설정을 쓰고 있다면 확인하세요.

릴리스 공지: [CHANGELOG.md](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md)

### Flutter 3.50.2

네이티브 앱 프레임워크입니다.

**무엇이 바뀌었나** — 핫픽스입니다. Windows에서 IO·래스터 스레드가 동시에 GPU 작업을 할 때 생기던 크래시, 새 Linux 렌더링의 성능 저하와 멈춤, 엔진이 종료된 뒤 플러그인이 메시지를 보내면 iOS 앱이 죽던 문제가 고쳐졌습니다. `flutter test --platform=chrome`이 테스트마다 자산을 다시 내려받던 문제도 수정됐습니다. `flutter_tools`가 Flutter SDK 저장소 URL과 `FLUTTER_GIT_URL`에 들어 있는 자격 증명을 그대로 보관하던 문제가 고쳐졌고, Dart는 3.14.2로 올라갔습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 저장소 URL에 토큰을 넣어 Flutter SDK를 받아 왔다면 이번 버전으로 올리는 것을 권합니다.

릴리스 공지: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md)

### Jotai 3.1.0

React 상태 관리 라이브러리입니다.

**무엇이 바뀌었나** — 남아 있던 deprecated 유틸리티인 `useReducerAtom`과 `freezeAtomCreator`가 제거됐고, 문서의 v3 마이그레이션 안내에 대체 방법이 추가됐습니다. React `Activity`로 숨겨진 동안 설정한 값이 다시 보일 때 반영되지 않던 문제, `store.set`에서 변경을 감지하지 못하던 문제, 대체된 프로미스가 끝날 때 의존성을 잘못 정리하던 문제가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리입니다. `useReducerAtom`이나 `freezeAtomCreator`를 쓰고 있다면 3.1.0에서 import가 깨지니 마이그레이션 문서의 대체 방법으로 바꾼 뒤 올리세요.

릴리스 공지: 없음

### ollama v0.40.21

로컬에서 오픈 모델을 실행하는 도구입니다.

**무엇이 바뀌었나** — v0.40.20과 v0.40.21을 합친 내용입니다. molmo3 모델을 MLX에서 지원하고 그라운딩도 처리합니다. OpenAI 호환 API는 스트림 중간에 오류가 나면 SSE 오류 프레임과 `[DONE]`을 보내고, 응답 ID를 고유하게 만듭니다. Gemma 4의 도구 호출에서 닫는 괄호가 빠진 경우를 복구하거나 보고하고, Gemma 4가 선언한 큰 이미지 예산을 따릅니다. macOS 메뉴 막대에서 Claude·ChatGPT 전환 항목이 빠졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. OpenAI 호환 API의 스트림 오류를 직접 처리하고 있었다면 오류 프레임 형식을 확인하세요.

릴리스 공지: 없음

### React Native Skia v3.14.0

React Native용 Skia 그래픽 라이브러리입니다.

**무엇이 바뀌었나** — 오류 처리가 정리됐습니다. 네이티브 코드와 디코딩·컴파일·GPU 팩토리가 이름 있는 Skia 오류를 던지고, 읽어오기(readback)는 데이터로 끝나거나 이름 있는 오류로 거부되며, WebGPU 기기를 잃었을 때도 따라갑니다. JS 스레드 밖에서 이미지를 디코딩하는 `MakeFromEncodedAsync`와 GPU 메모리 예산을 JS에 노출하는 기능이 추가됐습니다. `<TextPath>`의 글리프 누락, 네이티브의 Group 클립 안티앨리어싱, `TypefaceFontProvider`를 `FontMgr` 자리에 쓰지 못하던 문제가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 오류 메시지 문자열로 Skia 오류를 구분하고 있었다면 이름 있는 오류로 바뀌었으니 확인하세요.

릴리스 공지: 없음

### Rolldown 1.4.0

JS/TS 번들러입니다.

**무엇이 바뀌었나** — 모듈 평가를 실제로 쓸 때까지 미루는 `import defer`를 `experimental.importDefer`로 지원하기 시작했고, 단일·다중 청크, 순환 import, 최상위 `await`, CommonJS·JSON 모듈에서도 지연 평가가 유지됩니다. 실험적 영구 스캔 캐시가 추가됐고, `experimental.nativeMagicString`이 기본으로 켜지며 옵션이 사라졌습니다. 같은 ES 모듈을 여러 번 `require()`하면 같은 객체를 돌려주고, 출력 파일을 병렬로 씁니다. 코드 분할의 최상위 `await`, CommonJS export 해석, HMR 관련 버그가 다수 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 설정에 `experimental.nativeMagicString`을 적어 두었다면 옵션이 제거됐으니 지우세요. ES5 출력은 지원하지 않는다는 점이 문서에 명시됐습니다.

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 메이저 Storybook 11.0.2 · 10.6.10

UI 컴포넌트 개발 도구입니다.

**무엇이 바뀌었나** — 메이저 11.0이 나왔습니다. 사람과 AI 에이전트 모두를 위한 UI 개발을 내세워 자동 설정·업그레이드, 타입 안전한 스토리, 빠른 컴포넌트 테스트, 에이전트용 UI 리뷰를 강조합니다. 그만큼 정리도 큽니다. Node.js 22.12 이상과 TypeScript 5.9 이상이 필요하고, Angular는 21 이상만 지원하며, Create React App·Yarn PnP·test-runner 지원과 `storybook ai` 명령이 제거됐습니다. `ExternalDocs`, `viewport.defaultViewport`, `argTypes`의 `defaultValue`, render·decorator 컨텍스트의 `argTypes` 같은 deprecated API도 빠졌고, `@storybook/nextjs`는 deprecated되어 12에서 제거될 예정입니다. 11.0.2는 Vitest 애드온과 Vite 빌더의 성능 개선, 편집할 때마다 개발 서버 메모리가 늘던 문제 수정을 담았고, 10.6.10은 React Native 엔트리 import 순서 수정입니다.

**업그레이드할 때 확인할 점** — 기준(10.4)보다 메이저가 높은 breaking release입니다. Node.js·TypeScript 버전을 먼저 맞추고, 업그레이드 명령이 적용하는 자동 마이그레이션 결과와 제거된 API 사용 여부를 확인한 뒤 올리세요. test-runner로 스토리를 테스트하고 있다면 지원이 끊겼으니 Vitest 애드온 같은 다른 방식으로 옮길 준비가 필요합니다.

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.6.1 · 5.6.0

Vue.js 라우팅 라이브러리입니다.

**무엇이 바뀌었나** — 5.6.0은 실험적 데이터 로더를 다시 썼습니다. `defineColadaLoader()`가 Pinia Colada 쿼리 옵션을 돌려주는 함수를 받고 `lazy`·`server`·`errors` 같은 로더 옵션은 마지막 인자로 옮겨졌으며, 데이터 로더의 `commit` 옵션이 사라져 `'after-load'` 동작만 남았습니다. 경로 대소문자 구분(`caseSensitive`)은 기본 `false`로 정해지고 설정하지 않으면 경고가 뜨며, unplugin에 `trailingSlash` 옵션이 생겼습니다. 5.6.1은 SSR에서 컴포넌트 안 가드를 건너뛰고, 파스칼 케이스 라우트 이름의 세그먼트 디코딩을 고쳤습니다.

**업그레이드할 때 확인할 점** — 실험적 데이터 로더(`defineColadaLoader`·`defineBasicLoader`)를 쓰고 있다면 호출 형태와 `commit` 옵션을 고쳐야 합니다. 그 기능을 쓰지 않는다면 그대로 올려도 됩니다.

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

Next.js는 16.5.0과 함께 실험 기능(Go 서버, `@next/mcp`)을 여럿 들였으니, 다음 마이너에서 이 기능들이 어떻게 바뀌는지 지켜볼 만합니다. Storybook의 `@storybook/nextjs`는 12에서 제거될 예정이라고 변경 이력에 적혀 있습니다.

변경점을 확인하지 못해 본문에서 뺀 릴리스 3건(생략)은 Oxfmt 0.81.0(CHANGELOG에 "No significant changes"), Visual Studio Code 1.149.0(읽을 수 있는 릴리스 노트가 없고 변경 이력이 너무 많아 정리하지 못함), Terraform 1.17.3(CHANGELOG 항목이 비어 있고 변경 이력이 Go 1.26.11·OpenTelemetry 의존성 갱신뿐)입니다.

확인 실패 11개는 세션 네트워크에서 호스트가 막혀(프록시 403) 읽지 못한 공식 사이트 기반 소스입니다. Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu, Xcode입니다.

확인 방식: npm/PyPI/git 태그 기반 (GitHub 릴리스 본문 미접근)
