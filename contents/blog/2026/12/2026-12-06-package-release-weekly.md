---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-12-06
date: 2026-12-06
published: 2026-12-06
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/06/weekly/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Storybook이 Node.js 22.12 이상·TypeScript 5.9 이상을 요구하는 메이저 11.0을 냈고, Istio 세 라인이 `source.trustDomains` 기반 DENY 정책이 적용되지 않던 보안 문제를, Consul 2.1.1과 pnpm 12.25~12.27이 여러 보안 권고를 고쳤습니다.

## 이번 주 한눈에 보기

기간은 2026-11-29 ~ 2026-12-06(KST)입니다. 추적 중인 87개 패키지 가운데 29개의 새 변경점을 확인했습니다.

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

- **v26.14.0 (LTS, 'Lithium')**
  - `fs.mkstemp()` 추가 — 임시 파일을 안전하게 생성
  - `subprocess.timedOut` 추가 — 자식 프로세스가 시간 초과로 끝났는지 확인
  - `zlib`에 `crc32c` 추가
  - 테스트 러너에 `mockReturnValue`·프로미스 헬퍼 추가
  - `--experimental-strip-private-modules` 추가 — 비공개 모듈의 타입 제거
  - `AbortSignal` 속도 개선
- **v24.23.0 (LTS, 'Krypton')**
  - `Buffer.stringLength()`(문자열의 바이트 길이)·`isLatin1` 추가
  - HTTP 헤더 이름·값 검사 함수 `isValidHeaderName()`·`isValidHeaderValue()` 추가
  - `perf_hooks` 히스토그램에 `diff()`·`snapshot()` 추가
  - `process.ref`/`unref`가 실험 단계를 벗어남
- Alpine Linux가 tier 2 지원으로 승격

릴리스 공지: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.23.0)

### astro 7.4.14

JavaScript 웹 프레임워크입니다.

- 템플릿 식과 JSX/MDX에서 `Error`처럼 문자열로 바뀌는 객체가 이스케이프 없이 HTML로 그려지던 문제 수정
- 여러 번 퍼센트 인코딩된 액션 이름이 `getActionContext()`가 알려주는 것과 다른 액션에 닿던 문제 차단
- `image.domains`와 `protocol` 없는 `image.remotePatterns` 항목이 `http`·`https`만 허용 — data URI를 쓰려면 `remotePatterns`에 `{ protocol: 'data' }` 항목을 따로 추가 (`remotePatterns: [{}]`만으로는 허용되지 않음)
- Cloudflare Workers에서 초기화 중 요청이 취소되면 이후 요청이 모두 실패하던 문제 수정
- `memoryCache()`가 캐시된 204·205·304 응답에서 500을 내던 문제 수정
- Fonts API 대체 글꼴이 굵게·기울임을 잃던 문제 수정

릴리스 공지: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.56.12-lts · v26.3.77.6-lts

컬럼형 데이터베이스입니다.

- `NO_BACKSLASH_ESCAPES`를 쓰는 MySQL 서버로 보내는 쿼리의 SQL 인젝션 수정
- CA를 설정했는데도 TLS를 제공하지 않는 MySQL 서버에 자격 증명을 평문으로 보내던 문제 수정
- `getServerSetting`·`getMacro` 같은 함수가 권한 검사 없이 서버 설정을 보여주던 문제 수정
- 위조한 `TCP_INTERSERVER` 인터페이스로 전달된 역할의 권한 검사를 우회하던 문제 수정
- ODBC/JDBC 연결 문자열의 비밀번호가 브리지 요청 URL에 평문으로 남던 문제 수정 (26.3 라인까지)
- 다른 사용자 디렉토리(예: LDAP)에 같은 이름의 사용자가 있을 때의 로그인 처리 수정 (26.3 라인까지)
- **26.8 라인**
  - Kafka 같은 스트리밍 엔진이 읽는 `Values` 데이터의 SQL 식 해석 중단
  - `quantileDD` 오차 수정
  - 머티리얼라이즈드 뷰가 있는 테이블 삽입 시 CPU 부담 감소
  - `normalizedQueryHashUnordered` 함수 추가
- `Filesystem` 데이터베이스의 테이블은 데이터베이스 디렉토리 안의 파일이어야 함

릴리스 공지: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.31.0

코드 에디터입니다.

- 1.31 계열의 첫 안정판
- Windows에서 네이티브 AppContainer 샌드박스 사용
- macOS에서 보호 경로를 우회할 수 있던 구멍 차단
- Linux 샌드박스의 네트워크 검사 수정
- Ollama 모델에서 사고(thinking) 수준 선택
- 스레드마다 모델·프로필·사고 강도를 따로 선택
- 터미널이 마우스 모드에서 링크에 마우스를 올리면 강조
- Amazon Bedrock 공급자가 실행 중에 모델 목록을 조회

릴리스 공지: 없음

### pnpm 12.27.0 · 12.26.0 · 12.25.0

Node.js 패키지 매니저입니다.

- **12.27.0**
  - 아무 GitHub 저장소의 릴리스에서 도구를 받는 `gh-release:` 프로토콜 추가
- **12.26.0**
  - jq·ripgrep·GitHub CLI 같은 명령줄 도구를 배포처의 릴리스 파일에서 설치 (`pnpm add gh@aqua:cli/cli`)
  - lockfile에 플랫폼별 다운로드와 체크섬 기록
- **12.25.0**
  - `pnpm add -g crate:<name>`·`pnx crate:<name>`으로 Rust crate를 빌드해 실행
  - `pnpm pack`이 `npm pack`처럼 패키지 지정자를 받음
- **보안 수정**
  - `package.json`의 `name`이 잘못된 tarball·git·디렉토리 의존성 거부 — `name`이 없는 tarball URL·git 의존성은 `ERR_PNPM_MISSING_PACKAGE_NAME`으로 실패
  - 다른 URL 의존성이 같은 가상 스토어 디렉토리를 나눠 쓰던 문제 수정
  - lifecycle 스크립트를 기본 `/bin/sh`로 실행 — `sh`라는 이름의 bin이 셸을 바꿔치기하지 못함
  - `pnpm view` 출력에서 제어 문자 제거
  - 번들된 node-gyp의 tar 권고(GHSA-7c32-79xj-j3jp) 대응
- 이름 있는 레지스트리를 `aqua`라고 부를 수 없음

릴리스 공지: [pnpm@12.27.0](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) · [pnpm@12.26.0](https://github.com/pnpm/pnpm/blob/v12.26.0/.changeset/changelogs/pnpm%4012.26.0.md) · [pnpm@12.25.0](https://github.com/pnpm/pnpm/blob/v12.25.0/.changeset/changelogs/pnpm%4012.25.0.md)

### 🔺 메이저 Electron 45.6.1 · 44.12.1 · 43.9.1

데스크톱 앱 플랫폼입니다.

- 세 라인 모두 Chromium·V8·Skia·ANGLE 등에서 고른 수정을 대량 반영 (45는 109건, 44·43은 230여 건), zstd 수정 포함
- **45 · 44** — WebContents가 다른 창으로 옮겨질 때 네이티브 창 연결을 다시 잡도록 수정, 메뉴 바 단축키 밑줄을 글자색으로 그리도록 변경
- **45** — 오프스크린 렌더링의 공유 텍스처를 놓을 때 생기던 댕글링 포인터 문제 수정
- **43.9 계열** — 내장 Node.js를 v24.23.0으로 올림

릴리스 공지: 없음

### Oxlint 1.96.0

JS/TS Linter입니다.

- jest/vitest용 `padding-around-*` 규칙 6종 추가 — `describe` 블록, `beforeEach`·`beforeAll`·`afterEach` 블록, `expect` 묶음 앞뒤에 빈 줄 강제
- `require-template-description` 규칙 추가 — JSDoc 템플릿 태그에 설명 요구
- `preserve-caught-error` 오탐 감소 — 새 오류를 던질 때만 catch 매개변수 누락 보고

릴리스 공지: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.0

서버렌더링 React 프레임워크입니다.

- **Turbopack**
  - 청크로 나누기 전에 압축하는 `turbopackMinifyBeforeChunking`과 가비지 컬렉션이 기본으로 켜짐
  - 운영 빌드에 최대 청크 크기 설정 추가
- **`'use cache'`**
  - `durableUseCacheEntries`가 기본으로 켜짐
  - `fetch`·`unstable_cache`의 차단 재검증 문제 수정
- **실험 기능**
  - `next start`용 Go 프런트 서버와 Go 라우트(`experimental.goRoutes`) 추가
  - 인증·도구 기본 요소를 담은 `@next/mcp` 패키지 추가
  - `router.experimental_prepare()` 추가
- `experimental.lockDistDir` 끄기 옵션 제거 — `experimental.lockDistDir: false`를 쓰고 있었다면 설정에서 삭제

릴리스 공지: 없음

### 🔺 메이저 Nx 24.1.1

모노레포 빌드 시스템입니다.

- 플러그인 워커가 시작할 때 프로젝트 그래프와 데몬 클라이언트를 불러오지 않음
- 데몬이 시작할 때 패키지 매니저 실행을 기다리며 멈추지 않음
- 원격 저장소가 없는 repo에서 모든 Nx 프로세스가 git을 실행하던 동작 제거
- 태스크 해시에 Nx 버전이 항상 포함 — 올린 직후 첫 실행은 캐시를 다시 채울 수 있음
- 워크스페이스 안을 가리키는 링크가 있는 원격 캐시 결과를 복원하지 못하던 문제 수정
- `nx:run-script`가 전달 인자를 따옴표 없이 넘기던 문제 수정

릴리스 공지: 없음

### FastAPI 0.165.2

Python 웹 프레임워크입니다.

- **0.165.2** — OpenTelemetry 1.46과 함께 쓸 때의 로깅 호환 문제 수정
- **0.165.1** — Swagger UI의 다중 파일 업로드 선택기가 제대로 동작하지 않던 문제 수정
- 문서에 Pydantic `Json` 타입을 쓸 때의 CSRF 위험 설명 추가

릴리스 공지: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.19

macOS 패키지 매니저입니다.

- 앱이 스스로 업데이트하는 cask의 새 앱 버전을 기록하고 업그레이드 줄에 표시
- 이미 최신인 자가 업데이트 cask를 다시 설치하지 않음
- `uninstall`이 실제 의존 패키지만 이름을 대고 각 설치 기록에서 옵션을 읽음
- `doctor`가 목록에 없는 의존성에 `autoremove`를 안내
- Apple M6 CPU 인식
- 출력 파이프가 일찍 닫혔을 때 종료 코드 141 반환
- `tap-info --installed` 크래시 수정

릴리스 공지: 없음

### 🔺 메이저 Omarchy v4.6.0

Arch Linux 위에 Hyprland 데스크톱을 꾸려 주는 설정 모음입니다.

- UEFI Secure Boot를 선택해서 켤 수 있음 (문서 포함)
- Limine을 쓰던 기기를 systemd-boot로 옮기는 메뉴 추가
- XBOOTLDR 파티션을 이용한 Windows 듀얼 부팅 추가
- 창이 있는 작업 공간에서만 나타나는 Auto Dock 추가, 독은 기본으로 반투명
- Hyprland의 VRR(가변 주사율)이 기본으로 꺼짐
- Epic Games Launcher를 Steam 옆에 설치 가능
- 노트북 덮개를 열면 화면과 잠금 화면을 깨움
- 일부 MacBook·HP 기기의 하드웨어 지원 보강

릴리스 공지: 없음

### Vite 8.4.1

프론트엔드 빌드 도구입니다.

- `mergeConfig`가 환경(environment)별 설정을 제대로 합치지 못하던 문제 수정
- `bun`을 Node 내장 모듈로 취급하던 문제 수정
- 개발 서버의 `this.resolve`가 기본 `external: false`로 동작
- WASM SIMD를 쓸 수 없는 환경에서는 일반 es-module-lexer로 대체
- CSS 모듈 크기를 Rolldown에 알려주는 기능 추가
- `ResolvedEnvironmentOptions` 타입 노출

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.2 · 21.2.27 · 20.3.36

JavaScript 프레임워크입니다.

- **22.3.2**
  - 하이드레이션 중 `<ng-content>`나 `@let` 뒤 노드를 잘못 잡던 문제 수정
  - 부모가 하이드레이트되는 동안 중첩된 `@defer` 블록이 사라지던 문제 수정
  - 반복할 수 없는 `@for` 컬렉션에 코드가 있는 오류를 던지도록 변경
  - 살균(sanitize)된 HTML 링크로 `window.opener`가 노출되던 문제 차단
  - 시그널 폼의 무한대 숫자 처리 수정
  - 인젝터가 파괴될 때 진행 중인 `FetchBackend` 요청 중단
  - 라우터 해제 시 진행 중 내비게이션 취소
- **21.2.27 · 20.3.36** — `upgrade` 패키지의 다운그레이드 컴포넌트 템플릿 수정 한 건

릴리스 공지: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Istio 1.32.1 · 1.31.5 · 1.30.9

서비스 메시입니다.

- **보안 수정 (세 라인 공통)**
  - `source.trustDomains`로 거부(DENY)하는 AuthorizationPolicy가 조용히 적용되지 않던 문제 수정
  - SAN 태그 구분에서 생기던 신원 혼동 수정
  - istiod가 JWKS·OpenID 디스커버리 응답 크기를 제한하지 않던 문제 수정
- Gateway API를 끈 상태에서 gateway-name 레이블로 istiod가 죽던 문제 수정
- 구독하지 않은 타입의 xDS NACK과 엔드포인트 없는 웨이포인트 DNS 클러스터에서 생기던 panic 수정
- 웨이포인트·게이트웨이 템플릿에 CA CRL 마운트

릴리스 공지: 없음

### Nuxt 4.7.1

서버렌더링 Vue.js 프레임워크입니다.

- **Nitro v3 서버 빌더(4.7.0 도입) 관련 수정**
  - Nitro v2 미들웨어 마운트
  - `swr` 기본값
  - 레거시 핸들러의 `matchedRoute.path`
  - 사전 렌더링 전 public 자산 복사
  - `generate.routes` 사전 렌더링
- 컴포넌트 밖에서 만든 `useCookie` ref가 공유되도록 변경
- WebKit 26에서 `useAsyncData`·`useFetch`가 오류를 던지던 문제 수정
- 엔트리 스크립트 modulepreload 누락 수정
- 성능 개선 — Vite 환경을 동시에 빌드, 정적 앱 head를 요청마다 재사용

릴리스 공지: 없음

### Prettier 3.10.2

코드 포매터입니다.

- `// prettier-ignore`가 붙은 클래스 속성 뒤에 세미콜론이 빠지던 문제 수정
- `.eslintrc` 파일을 더 이상 YAML로 추론하지 않음 (`--file-info`의 `inferredParser`가 `null`) — 확장자 없는 `.eslintrc`를 포맷하려면 파서를 직접 지정
- Flow의 명확한 할당 단언(`value!: number`) 지원

릴리스 공지: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### Rspack 2.3.6

웹 번들러입니다.

- CSS Modules 안의 view transition 이름을 스코프 처리 — 전역 `view-transition-name`에 기대던 코드는 확인 필요
- ESM 청크에 import map 무결성(SRI) 지원
- 레거시 캐시로 재시작할 때 Module Federation 공급자를 복원하지 못하던 문제 수정
- RSC 액션 엔트리의 문자열 export 이름 수정
- 인라인 요청의 로더 메타데이터가 보존되도록 수정
- 전역 keyframe 이름의 ICSS 값 치환 수정
- stats 생성과 로더 처리 쪽 성능 개선 다수

릴리스 공지: 없음

### Turborepo 2.11.14

JS/TS 빌드 시스템입니다.

- vlt 패키지 매니저 지원
- `turbo trace why --summary` 추가 — 변경된 코드가 영향을 주는 테스트만 고르는 `turbo trace`의 선택 이유 표시
- jest·vitest용 플러그인 `@turbo/trace` 추가
- 도구 설치 시 여러 레지스트리를 순서대로 묻고, 저장소 안 파일에서 레지스트리를 읽을 수 있음
- `node_modules` 링크 뒤 파일을 태스크 입력으로 해시하지 않음 — 올린 직후 캐시가 다시 채워질 수 있음
- 입력 없이 확장한 태스크가 기본 입력을 유지

릴리스 공지: 없음

### Argo CD v3.6.4 · v3.5.10

Kubernetes 배포 도구입니다.

- **두 라인 공통**
  - FIPS 140-3 모드에서 서버 암호화 키를 HKDF로 생성
  - FIPS 전용 모드에서는 무작위 nonce를 쓰는 AES-GCM과 호환되는 SSH 암호만 사용
  - Endpoints 정렬에 MD5 대신 SHA-256 사용
  - 앱 목록 정렬, UI 확장 로딩, 운영 번들에 CSS 소스맵이 들어가던 문제 수정
- **v3.6.4** — `resource.selectors`로 걸러진 대상 리소스를 제외하는 컨트롤러 변경(breaking 표시 `!`), 동기화 대상이 달라질 수 있음
- **v3.5.10** — 레지스트리 ping이 실패할 때 저장소 범위 요청으로 대체하는 OCI 수정

릴리스 공지: 없음

### Biome 2.6.10

프론트엔드 툴체인입니다.

- **nursery(시험 단계) 규칙 추가**
  - Convex 백엔드용 규칙 10여 종
  - Vue 규칙 (`noVueComputedPropertyCall` 등)
  - Tailwind의 옛 `!important` 표기를 잡는 `noTailwindLegacyImportant`
  - TanStack Query 규칙
  - `noArrayReduce`·`useElseIf`·`useSetMethods` 같은 일반 규칙
- `biome check`·`lint`·`format` 같은 명령이 14\~18% 빨라짐
- Tailwind 규칙이 프로젝트 전체를 스캔하던 문제 수정
- `node_modules` 안의 심볼릭 링크를 따라가던 회귀 수정
- Markdown 포매터의 여러 문제 수정
- `biome migrate`가 `"recommended": true`를 새 `"preset"` 설정으로 옮김

릴리스 공지: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Consul v2.1.1

서비스 디스커버리·설정 도구입니다.

- **보안 수정**
  - `go-jose`를 v4로 옮겨 GHSA-mgcc-cww5-fp2q 등 여러 권고에 대응
  - `golang.org/x/net`을 올려 GO-2026-6860·GO-2026-6866 해결
  - 잘못된 `max_stale` 오류 응답에 `Content-Type: text/plain`을 붙여 XSS 완화
  - `CONSUL_HTTP_SSL_VERIFY`에 `yes` 같은 잘못된 값을 넣으면 인증서 검증이 꺼지던 문제 수정
  - gRPC 리소스 명령이 TLS 인증서를 검증하지 않던 문제 수정
- **버그 수정**
  - 서버 재시작 후 클러스터 피어링 스트림이 멈추던 교착
  - 스냅샷 복원과 스트리밍 구독 사이의 교착
  - 카탈로그 쓰기 처리량 급감
- 메시 설정의 `TLS.Outgoing.ECDHCurves`에서 `P-256`을 빼면 거부됨

릴리스 공지: [CHANGELOG.md](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md)

### Flutter 3.50.2

네이티브 앱 프레임워크입니다.

- Windows에서 IO·래스터 스레드가 동시에 GPU 작업을 할 때 생기던 크래시 수정
- 새 Linux 렌더링의 성능 저하와 멈춤 수정
- 엔진이 종료된 뒤 플러그인이 메시지를 보내면 iOS 앱이 죽던 문제 수정
- `flutter test --platform=chrome`이 테스트마다 자산을 다시 내려받던 문제 수정
- `flutter_tools`가 Flutter SDK 저장소 URL과 `FLUTTER_GIT_URL`에 들어 있는 자격 증명을 그대로 보관하던 문제 수정
- Dart를 3.14.2로 올림

릴리스 공지: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md)

### Jotai 3.1.0

React 상태 관리 라이브러리입니다.

- deprecated 유틸리티 `useReducerAtom`·`freezeAtomCreator` 제거 — 쓰고 있다면 import가 깨지므로 마이그레이션 문서의 대체 방법으로 교체
- 문서의 v3 마이그레이션 안내에 대체 방법 추가
- React `Activity`로 숨겨진 동안 설정한 값이 다시 보일 때 반영되지 않던 문제 수정
- `store.set`에서 변경을 감지하지 못하던 문제 수정
- 대체된 프로미스가 끝날 때 의존성을 잘못 정리하던 문제 수정

릴리스 공지: 없음

### ollama v0.40.21

로컬에서 오픈 모델을 실행하는 도구입니다.

- molmo3 모델을 MLX에서 지원, 그라운딩 처리 포함
- OpenAI 호환 API가 스트림 중간에 오류가 나면 SSE 오류 프레임과 `[DONE]`을 전송
- OpenAI 호환 API의 응답 ID를 고유하게 생성
- Gemma 4 도구 호출에서 닫는 괄호가 빠진 경우를 복구하거나 보고
- Gemma 4가 선언한 큰 이미지 예산을 따름
- macOS 메뉴 막대에서 Claude·ChatGPT 전환 항목 제거

릴리스 공지: 없음

### React Native Skia v3.14.0

React Native용 Skia 그래픽 라이브러리입니다.

- 네이티브 코드와 디코딩·컴파일·GPU 팩토리가 이름 있는 Skia 오류를 던짐
- 읽어오기(readback)가 데이터로 끝나거나 이름 있는 오류로 거부됨
- WebGPU 기기를 잃었을 때도 추적
- `MakeFromEncodedAsync` 추가 — JS 스레드 밖에서 이미지 디코딩
- GPU 메모리 예산을 JS에 노출
- `<TextPath>`의 글리프 누락 수정
- 네이티브의 Group 클립 안티앨리어싱 수정
- `TypefaceFontProvider`를 `FontMgr` 자리에 쓰지 못하던 문제 수정

릴리스 공지: 없음

### Rolldown 1.4.0

JS/TS 번들러입니다.

- `import defer`를 `experimental.importDefer`로 지원 시작 — 단일·다중 청크, 순환 import, 최상위 `await`, CommonJS·JSON 모듈에서도 지연 평가 유지
- 실험적 영구 스캔 캐시 추가
- `experimental.nativeMagicString`이 기본으로 켜지고 옵션은 제거 — 설정에 적어 두었다면 삭제
- 같은 ES 모듈을 여러 번 `require()`하면 같은 객체를 반환
- 출력 파일을 병렬로 씀
- 코드 분할의 최상위 `await`, CommonJS export 해석, HMR 관련 버그 다수 수정
- ES5 출력은 지원하지 않는다는 점을 문서에 명시

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 메이저 Storybook 11.0.2 · 10.6.10

UI 컴포넌트 개발 도구입니다.

- **11.0 (메이저)**
  - 자동 설정·업그레이드, 타입 안전한 스토리, 빠른 컴포넌트 테스트, 에이전트용 UI 리뷰를 내세움
  - Node.js 22.12 이상·TypeScript 5.9 이상 필요
  - Angular는 21 이상만 지원
  - Create React App·Yarn PnP·test-runner 지원과 `storybook ai` 명령 제거
  - `ExternalDocs`, `viewport.defaultViewport`, `argTypes`의 `defaultValue`, render·decorator 컨텍스트의 `argTypes` 같은 deprecated API 제거
  - `@storybook/nextjs` deprecated — 12에서 제거 예정
- **11.0.2** — Vitest 애드온과 Vite 빌더의 성능 개선, 편집할 때마다 개발 서버 메모리가 늘던 문제 수정
- **10.6.10** — React Native 엔트리 import 순서 수정

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.6.1 · 5.6.0

Vue.js 라우팅 라이브러리입니다.

- **5.6.0**
  - 실험적 데이터 로더 재작성 — `defineColadaLoader()`가 Pinia Colada 쿼리 옵션을 돌려주는 함수를 받고, `lazy`·`server`·`errors` 같은 로더 옵션은 마지막 인자로 이동
  - 데이터 로더의 `commit` 옵션 제거 — `'after-load'` 동작만 남음
  - 경로 대소문자 구분(`caseSensitive`)의 기본값이 `false`, 설정하지 않으면 경고
  - unplugin에 `trailingSlash` 옵션 추가
- **5.6.1**
  - SSR에서 컴포넌트 안 가드를 건너뜀
  - 파스칼 케이스 라우트 이름의 세그먼트 디코딩 수정

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

Next.js는 16.5.0과 함께 실험 기능(Go 서버, `@next/mcp`)을 여럿 들였으니, 다음 마이너에서 이 기능들이 어떻게 바뀌는지 지켜볼 만합니다. Storybook의 `@storybook/nextjs`는 12에서 제거될 예정입니다.
