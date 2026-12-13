---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-12-13
date: 2026-12-13
published: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/13/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Node.js LTS 세 라인·Valkey 여섯 라인·Gradle·Grafana·Kubernetes가 한꺼번에 보안 릴리스를 냈고, Hono는 ESM 전용으로 바뀌고 런타임 어댑터를 `@hono/*` 패키지로 떼어낸 메이저 5.0을 냈습니다.

## 이번 주 한눈에 보기

기간은 2026-12-06 ~ 2026-12-13(KST)입니다. 직전 글(2026-12-06)에서 이미 다룬 버전(ClickHouse v26.8.56.12-lts, Turborepo 2.11.14 등)은 다시 넣지 않았습니다. 추적 중인 87개 패키지 가운데 35개의 새 변경점을 확인했습니다. ClickHouse는 직전 글과 같이 LTS 라인만 다뤘습니다.

이번 주도 GitHub 릴리스 페이지를 읽을 수 없어, CHANGELOG나 저장소 안 릴리스 노트가 있는 패키지는 그 파일을 읽었습니다. Zed, Electron, Next.js, Nuxt UI, Homebrew, Omarchy, Rspack, Argo CD, Go, Lima, ollama는 읽을 수 있는 릴리스 노트가 없어 새 태그까지의 변경 이력(커밋 제목)을 읽고 정리했습니다. 이 패키지들은 `릴리스 공지`를 `없음`으로 표시했고, 변경 이력만 읽은 정리라 breaking change(기존 코드를 고쳐야 하는 변경) 여부는 확인하지 못했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js (자바스크립트 런타임) | v26.15.0 (LTS) · v24.24.0 (LTS) · v22.24.0 (LTS) | [있음](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.0) | 보안 릴리스: TLS·HTTP/2·crypto 등 High 4건 포함 CVE 15~17건 수정 |
| astro (JavaScript 웹 프레임워크) | 7.5.1 · 7.5.0 | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | `serverIslands.routePrefix`, 빌드 결과물 이동 지원, 실험적 컬렉션 메타데이터 |
| ClickHouse (컬럼형 데이터베이스) | v26.8.63.7-lts (패치 7개) | [있음](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | 자격 증명 마스킹 통일, `dictHas` 등 권한 검사, KeeperMap 경로 고정, 크래시 수정 |
| Zed (코드 에디터) | v1.32.0 | 없음 | Git 패널의 staged/unstaged 단독 diff, Linux 샌드박스 부정 패턴, GPU 메모리 누수 수정 |
| pnpm (Node.js 패키지 매니저) | 12.29.0 · 12.28.0 | [있음](https://github.com/pnpm/pnpm/blob/v12.29.0/.changeset/changelogs/pnpm%4012.29.0.md) | `install --filter`로 일부 의존성만 설치, `rustup` 도구, pnpm 13 대비 경고, 보안 수정 |
| 🔺 메이저 Electron (데스크톱 앱 플랫폼) | 45.7.0 · 44.12.2 · 43.9.2 | 없음 | Chromium·V8 등 수정 84건 반영(45), Windows Ctrl+C 처리 복구(45·44) |
| Oxlint (JS/TS Linter) | 1.97.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | JSDoc 규칙 3종 추가, `require-param` 검사 범위 확대 |
| Next.js (서버렌더링 React 프레임워크) | 16.5.1 | 없음 | 번들된 Go SDK 모듈 검증, Ubuntu 26.04 의존성 설치, Go 라우트 진단 수정 |
| Nuxt UI (UI 라이브러리) | 4.13.2 | 없음 | prose Accordion·Tabs가 신뢰할 수 없는 `items`의 컴포넌트를 무시 |
| Deno (TypeScript 런타임) | v2.9.9 | [있음](https://github.com/denoland/deno/blob/main/Releases.md) | TypeScript 포크를 버리고 네이티브 tsc로 타입 검사, `export =` 오류 처리 |
| FastAPI (Python 웹 프레임워크) | 0.168.0 · 0.167.0 · 0.166.0 | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | lifespan 의존성, `dependencies=`의 `Annotated`, 컨텍스트 매니저 의존성 |
| Grafana (메트릭 대시보드) | 13.4.0 · 13.3.3 · 13.2.8 · 13.1.12 · 13.0.15 · 12.4.17 | [있음](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | CVE-2026-88965 등 보안 수정, 새 홈페이지·쿼리 에디터 GA, Jaeger 익스포터 deprecated |
| Grafana Tempo (분산 트레이싱 백엔드) | v3.1.2 · v3.0.6 · v2.10.11 | [있음](https://github.com/grafana/tempo/blob/v3.1.2/CHANGELOG.md) | brotli·go-jose·x/net 등 의존성 CVE 대응, Tempo Operator 커뮤니티 이관 |
| Homebrew (macOS 패키지 매니저) | 7.0.21 (패치 2개) | 없음 | `doctor`가 링크 충돌 이름 표시, `autoremove` 복구 안내, 설치·감사 속도 개선 |
| 🔺 메이저 Omarchy (Arch Linux Hyprland 설정) | v4.6.1 | 없음 | Secure Boot·부팅 순서 보정, ASUS·HP·Snapdragon 노트북 하드웨어 대응 |
| React Native (모바일 앱 프레임워크) | 0.89.0 | [있음](https://github.com/facebook/react-native/blob/main/CHANGELOG.md) | `useAppState()` 훅, Android `Text` 줄바꿈 props, `assets-registry` 등 다수 제거 |
| Vite (프론트엔드 빌드 도구) | 8.4.2 | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | CLI 시작 오류에 플러그인 이름 표시, Svelte `#snippet` 스캔 수정 |
| Angular (JavaScript 프레임워크) | 22.3.3 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | `resource` 재로드 멈춤, 폼 reset 값 동기화, `NgControl` 초기화 수정 |
| ESLint (JavaScript 코드 분석 도구) | 10.17.0 | [있음](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | suppressions 파일로 억제된 규칙은 자동 수정 생략, autofix 안전성 수정 다수 |
| 🔺 메이저 Hono (엣지용 웹 프레임워크) | 5.0.2 (패치 2개) · 4.13.26 | [있음](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md) | 메이저 5: ESM 전용·Node 22.12+, 어댑터 `@hono/*` 분리, 서명 쿠키 형식 변경 |
| Kubernetes (컨테이너 오케스트레이션) | v1.37.4 · v1.36.8 · v1.35.12 | [있음](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) | x/net·x/text CVE 대응, DRA admin access 버그, GC 리다이렉트 차단 |
| React Router (React 라우팅 라이브러리) | 8.5.4 | [있음](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | fetcher 리다이렉트 뒤 `loading` 멈춤, 307/308 재제출, 절대 경로 자식 라우트 오류 |
| Rspack (웹 번들러) | 2.3.7 | 없음 | CSS Modules 스코프 수정, 순수 전역 호출 트리 셰이킹, 성능 개선 |
| Spring Tools (Spring 코딩 환경 도구) | 5.5.0 | [있음](https://github.com/spring-projects/spring-tools/blob/5.5.0.RELEASE/vscode-extensions/vscode-spring-boot/CHANGELOG.md) | 구조 뷰의 git 기준 diff·의존성 요소 표시, `${...}` 플레이스홀더 경고 |
| Argo CD (Kubernetes 배포 도구) | v3.6.6 · v3.5.12 · v3.4.18 | 없음 | 프로젝트 대상의 부정 네임스페이스 적용, 캐시 TTL·Redis 유실 복구 수정 |
| Biome (프론트엔드 툴체인) | 2.6.11 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 6종 추가(`noUnsafeMemberAccess`·`useSetHas` 등) |
| Flutter (네이티브 앱 프레임워크) | 3.50.3 | [있음](https://github.com/flutter/flutter/blob/3.50.3/CHANGELOG.md) | Impeller Android 크래시·빈 이미지, Wayland 배율, 접근성 트리 멈춤 수정 |
| Go (프로그래밍 언어) | go1.27.5 · go1.26.12 | 없음 | MIME·HTTP/2 과다 할당 수정, sum.golang.org ML-DSA 서명 요구, 컴파일러 수정 |
| Gradle (Java 빌드 도구) | 9.9.4 · 8.14.9 | [있음](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/release/notes.md) | Kotlin DSL 플러그인 접근자 코드 주입(Critical 9.3) 등 보안 수정 2건 |
| Lima (Linux 가상 머신) | v2.3.1 | 없음 | 게스트 에이전트 재연결 단축, Podman v6 포트 감지, QEMU 드라이버 경쟁 조건 수정 |
| ollama (로컬 오픈 모델 실행) | v0.40.22 | 없음 | 끊긴 스트림을 불완전으로 보고, MLX 러너 stop 시퀀스·배치 디코딩 개선 |
| Rolldown (JS/TS 번들러) | 1.5.0 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Breaking: dev 모드 pull 방식 HMR·지연 컴파일, source phase import, `inlineChunks` |
| 🔺 메이저 Storybook (UI 컴포넌트 개발 도구) | 11.0.5 (패치 3개) | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | 파일 수정 뒤 dev 서버 멈춤 39초→2.2초, 시작 속도 개선, 자동 마이그레이션 추가 |
| Valkey (키/밸류 스토어) | 9.2.2 · 9.1.5 · 9.0.9 · 8.1.13 · 8.0.14 · 7.2.17 | [있음](https://github.com/valkey-io/valkey/blob/9.2.2/00-RELEASENOTES) | 보안 릴리스: 스크립트 디버거·RESTORE·Sentinel 등 CVE 8건 수정 |
| Vue Router (Vue.js 라우팅 라이브러리) | 5.7.1 · 5.7.0 | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | 실험적 API breaking 변경, 페이지 트리 빌더, Vapor SSR 하이드레이션 |

## 패키지별 변경 내용

### Node.js v26.15.0 · v24.24.0 · v22.24.0

자바스크립트 런타임입니다.

**무엇이 바뀌었나** — LTS(장기 지원) 세 라인이 같은 날 보안 릴리스를 냈습니다. 심각도 High는 네 건으로, HTTP/2에서 읽는 도중 `FileHandle`이 해제되던 문제(CVE-2026-143941), TLS 재협상 때 `authorized` 값이 초기화되지 않던 문제(CVE-2026-143942), 대괄호로 감싼 IPv6 서버 이름 검증 문제(CVE-2026-143943), 공개 PEM을 해석할 때 프롬프트가 뜨던 문제(CVE-2026-143948)입니다. 여기에 TLS 세션 재개·CRL 적용·빈 `ca` 목록 처리, HTTP/2의 GOAWAY 이후 종료 감지와 메모리 유지, 해석할 수 없는 프록시 URL의 자격 증명 가리기, 권한 모델의 힙 스냅숏 저장 위치 검사(CVE-2026-123873, Low) 같은 Medium·Low 수정이 더해져 26 라인 기준 17건입니다(24 라인 16건, 22 라인 15건). OpenSSL 3.5.10, llhttp 9.5.0, undici도 함께 올라갔습니다.

**업그레이드할 때 확인할 점** — TLS나 HTTP/2 서버를 직접 띄우는 서비스라면 쓰는 LTS 라인의 이번 버전으로 바로 올리는 것을 권합니다. TLS 검증이 엄격해진 수정이 많으니, 빈 `ca` 목록이나 PSK·외부 세션을 쓰는 코드가 있다면 연결이 그대로 되는지 확인하세요.

릴리스 공지: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.24.0) · [CHANGELOG_V22.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V22.md#22.24.0)

### astro 7.5.1 · 7.5.0

JavaScript 웹 프레임워크입니다.

**무엇이 바뀌었나** — 7.5.0은 마이너 릴리스입니다. 서버 아일랜드 요청의 경로 접두사를 바꾸는 `serverIslands.routePrefix` 옵션이 생겨, 한 도메인에 여러 Astro 앱을 올렸을 때 요청이 어느 앱 것인지 경로로 구분할 수 있습니다. `astro build`가 만든 서버 코드에 빌드 머신의 절대 경로가 더 이상 들어가지 않아, CI에서 빌드한 `dist/`를 다른 서버나 다른 운영체제로 옮겨 실행할 수 있습니다. 실험 기능으로 컬렉션 이름을 몰라도 컬렉션을 찾는 `experimental.collectionMetadata`와, 빌드 타임 콘텐츠 컬렉션을 SQLite 같은 스토리지 드라이버에 두는 기능이 추가됐습니다. `<ClientRouter />`가 스크롤할 때마다 브라우저 히스토리에 써서 Safari에서 내부 링크가 10초간 먹통이 되던 문제와, `file()` 로더가 해석에 실패한 데이터 파일을 빈 컬렉션으로 넘기던 문제도 고쳐졌습니다. 7.5.1은 `--root`가 상대 경로일 때 `astro dev --background`가 시작되지 않던 문제를 고친 패치입니다.

**업그레이드할 때 확인할 점** — 빌드 결과물을 옮겨 배포할 때는 `dist/` 옆에 `node_modules/`를 함께 둬야 합니다. `file()` 로더의 데이터 파일이 깨져 있으면 이제 `astro build`가 실패하니 빌드 로그를 확인하세요.

릴리스 공지: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.63.7-lts

컬럼형 데이터베이스입니다.

**무엇이 바뀌었나** — 26.8 LTS 라인에 백포트 패치가 매일 나와 일주일 동안 7개가 쌓였습니다. 접근 제어 쪽에서는 URL과 연결 문자열의 자격 증명이 쿼리 로그·서버 로그·오류 메시지·`EXPLAIN`·시스템 테이블에서 같은 방식으로 가려지고, `dictHas`·`dictGetHierarchy` 같은 함수가 `dictGet`처럼 쿼리 분석 단계에서 권한을 검사하며, `KeeperMap`이 `keeper_map_path_prefix` 뒤에 루트 경로를 항상 붙여 임의의 Keeper 노드를 쓰지 못하게 됐습니다. 디스크로 넘치는 `JOIN`, 깊게 중첩된 쿼리, 비활성 파트의 벡터 유사도 인덱스 로딩에서 서버가 죽던 문제와, 키 타입이 다른 `JOIN`에서 `WHERE` 조건이 반대편으로 밀려 잘못된 결과가 나오던 문제도 고쳐졌습니다. 마지막 패치는 distroless Docker 이미지의 기반 이미지를 올려 glibc CVE-2026-136270에 대응했습니다.

**업그레이드할 때 확인할 점** — `enable_block_number_column`·`enable_block_offset_column`은 이제 테이블을 만들 때만 설정할 수 있고, `table_readonly = 1`인 MergeTree 테이블로의 `RESTORE`는 거부됩니다. `output_format_compression_level`이 HTTP 응답 압축 수준을 더 이상 바꾸지 않으니, 이 설정으로 HTTP 압축을 조절하고 있었다면 확인하세요.

릴리스 공지: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.32.0

코드 에디터입니다.

**무엇이 바뀌었나** — 1.32 계열의 첫 안정판입니다. Git 쪽에서는 단독 diff 보기에서 staged 또는 unstaged 변경만 볼 수 있게 됐고, 파일 diff의 탭 재사용과 다중 선택이 다듬어졌으며 Git 패널에 탭 바가 항상 표시됩니다. Linux 샌드박스에 부정 패턴이 추가됐고, 디버거는 디버그 대상이 끝나도 Chrome을 열어 둡니다. 이미지와 애니메이션에서 GPU 스프라이트 아틀라스 메모리가 새던 문제, 언어 서버를 다시 시작하면 인레이 힌트가 중복되던 문제, 워크트리 루트가 옮겨졌을 때 언어 서버에 버퍼를 다시 열지 않던 문제가 고쳐졌습니다. 1.32 브랜치의 커밋 가운데 일부만 골라 정리한 내용입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다.

릴리스 공지: 없음

### pnpm 12.29.0 · 12.28.0

Node.js 패키지 매니저입니다.

**무엇이 바뀌었나** — 12.29.0에서는 `pnpm install --filter ".>eslint"`처럼 직접 의존성을 지목해 그것만 lockfile에서 설치할 수 있어, CI 작업이 필요한 도구만 받을 수 있습니다. `devDependencies`의 `crate:` 항목이 Rust crate의 실행 파일을 빌드해 `node_modules/.bin`에 연결하고, `rustup@tool:*`으로 rustup 자체를 도구로 받을 수 있으며, `dependenciesMeta.<name>.optional`로 어떤 의존성 그룹에서든 선택적 의존성을 표시할 수 있습니다. 12.28.0은 `aqua:`·`gh-release:` 도구의 전역 설치(`pnpm add -g`)를 지원하고, pnpm 13이 읽지 않을 `pnpm-workspace.yaml` 설정(`auditConfig`, `peerDependencyRules`, `updateConfig` 등)을 쓰면 대체 방법과 함께 경고합니다. 보안 쪽에서는 조작된 JSON(예: 악의적인 레지스트리 응답)이 중첩 한도를 우회해 스택 오버플로를 일으키던 문제(RUSTSEC-2026-0650)가 고쳐졌고, 기본 리포터가 프로젝트 경로의 제어 문자를 지워 디렉토리 이름으로 설치 출력을 조작하지 못하게 했습니다. 유지보수 라인 11.29.1과 10.34.10도 같은 주에 나왔지만 변경 내용은 확인하지 못했습니다.

**업그레이드할 때 확인할 점** — 12.28.0으로 올린 뒤 경고가 뜨는 설정은 pnpm 13 전에 옮겨 두세요. `strictPeerDependencies`에서 `ERR_PNPM_PEER_DEP_ISSUES`로 실패한 설치는 이제 `pnpm-lock.yaml`을 저장하지 않습니다.

릴리스 공지: [pnpm@12.29.0](https://github.com/pnpm/pnpm/blob/v12.29.0/.changeset/changelogs/pnpm%4012.29.0.md) · [pnpm@12.28.0](https://github.com/pnpm/pnpm/blob/v12.28.0/.changeset/changelogs/pnpm%4012.28.0.md)

### 🔺 메이저 Electron 45.7.0 · 44.12.2 · 43.9.2

데스크톱 앱 플랫폼입니다.

**무엇이 바뀌었나** — 45.7.0은 ANGLE·Chromium·Dawn·ICU·Skia·V8·WebRTC에서 고른 수정 84건을 반영했고, V8 코드 캐시의 소스 해시에 BoringSSL을 쓰도록 바꿨습니다. 45와 44 라인은 Windows에서 브라우저 프로세스의 Ctrl+C 처리가 동작하지 않던 문제를 되돌려 놓았습니다. 44.12.2의 변경 이력은 이 수정과 내부 패치 정리가 전부였고, 43.9.2는 내부 패치 정리뿐이었습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 45 계열은 기준(44)보다 메이저가 높으니 45.0.0의 변경을 따로 확인하세요.

릴리스 공지: 없음

### Oxlint 1.97.0

JS/TS Linter입니다.

**무엇이 바뀌었나** — JSDoc 규칙 세 개가 추가됐습니다. `require-hyphen-before-param-description`은 매개변수 설명 앞의 하이픈을, `require-asterisk-prefix`는 JSDoc 각 줄의 별표를 강제하고, `no-bad-blocks`는 잘못 여는 JSDoc 주석을 보고합니다. `require-param`은 나머지 매개변수, TypeScript 매개변수 프로퍼티, 다음 줄로 이어진 태그 이름까지 검사하도록 고쳐졌습니다.

**업그레이드할 때 확인할 점** — `require-param`을 켜 두었다면 검사 범위가 넓어져 새 경고가 나올 수 있습니다.

릴리스 공지: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.1

서버렌더링 React 프레임워크입니다.

**무엇이 바뀌었나** — 16.5.0의 실험적 Go 지원을 다듬은 작은 패치입니다. 번들된 Next.js SDK의 Go 모듈 검증이 실패하던 문제, Ubuntu 26.04에서 node-file-trace 의존성 설치가 실패하던 문제가 고쳐졌고 Go 라우트 진단과 프록시 패키징 수정이 백포트됐습니다. 나머지는 문서 백포트입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 변경 범위가 좁아 16.5.0을 쓰고 있다면 부담 없이 올릴 수 있어 보입니다.

릴리스 공지: 없음

### Nuxt UI 4.13.2

UI 라이브러리입니다.

**무엇이 바뀌었나** — 마크다운을 그리는 prose 컴포넌트 수정 두 건이 담긴 패치입니다. Accordion과 Tabs가 신뢰할 수 없는 `items`에 담겨 온 컴포넌트를 무시하도록 바뀌었고, `items` 이외의 속성은 그대로 유지합니다. 커밋 제목으로 보아 외부에서 들어온 콘텐츠가 임의의 컴포넌트를 그리게 하는 것을 막는 성격의 수정입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 사용자가 쓴 마크다운을 prose 컴포넌트로 그리는 서비스라면 올리는 것을 권합니다.

릴리스 공지: 없음

### Deno v2.9.9

TypeScript 런타임입니다.

**무엇이 바뀌었나** — 10월 이후 첫 릴리스로, 타입 검사 방식이 크게 바뀌었습니다. Deno가 유지하던 TypeScript 포크를 버리고 원본 `typescript@6.0.3` 위에서 동작하며, `deno check`는 고정된 버전의 네이티브 TypeScript 컴파일러를 내려받아 기본으로 사용합니다. 원본 TypeScript 설정을 만들어 주는 `deno sync-types` 하위 명령이 unstable로 추가됐고, `deno.json` 스키마에 `deploy.buildTimeout`·`deploy.runtime.memoryLimit`이 들어왔습니다. 소스맵을 디스크에서 읽을 때 읽기 권한을 요구하고, fd 기반 `fstat`·`futimes`에서 경로 권한을 검사하는 등 권한 관련 수정도 여러 건 있습니다.

**업그레이드할 때 확인할 점** — ES 모듈을 대상으로 할 때 `export =`가 이제 타입 오류입니다(BREAKING으로 표시됨). 타입 검사기가 바뀌었으니 올린 뒤 `deno check`를 한 번 돌려 새 진단이 나오는지 확인하세요.

릴리스 공지: [Releases.md](https://github.com/denoland/deno/blob/main/Releases.md)

### FastAPI 0.168.0 · 0.167.0 · 0.166.0

Python 웹 프레임워크입니다.

**무엇이 바뀌었나** — 사흘 동안 의존성 주입 기능 세 가지가 차례로 들어왔습니다. 0.166.0은 앱의 시작·종료 주기에 맞춰 사는 lifespan 의존성을 추가했고, 문서에 이것으로 HTTP 클라이언트 하나를 공유하는 방법이 실렸습니다. 0.167.0은 `dependencies=` 목록에 `Annotated` 의존성을 그대로 넣을 수 있게 했고, 0.168.0은 `@contextmanager`·`@asynccontextmanager`로 만든 함수를 의존성으로 쓸 수 있게 했습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 13.4.0 · 13.3.3 · 13.2.8 · 13.1.12 · 13.0.15 · 12.4.17

메트릭 대시보드입니다.

**무엇이 바뀌었나** — 여섯 라인이 같은 날 보안 수정을 담아 나왔습니다. 13.4.0은 CVE-2026-88965를, 13.3.3·13.2.8은 여기에 CVE-2026-111006을, 12.4.17은 CVE-2026-89048까지 고쳤습니다. CHANGELOG에는 CVE 번호만 적혀 있어 무엇이 위험했는지는 확인하지 못했습니다. 13.4.0은 마이너 릴리스로, 새로 디자인한 홈페이지가 모든 사용자에게 보이고 새 쿼리 에디터(`queryEditorNext`)가 GA(정식 제공)가 됐으며, 즐겨찾기 폴더가 모두에게 켜졌습니다. 시리즈가 너무 많은 Prometheus 쿼리를 실패시키는 `series_limit` 옵션, 플레이리스트의 대시보드별 간격, 로그 패널의 위쪽 무한 스크롤도 들어왔습니다.

**업그레이드할 때 확인할 점** — 13.4.0에서 Jaeger 익스포터와 Jaeger text-map 전파가 deprecated(곧 없어질 예정)로 표시됐고, 로그 상세의 표시 필드 컨트롤도 deprecated됐습니다. `foldersAppPlatformAPI`·`provisioningFolderMetadata` 기능 토글은 제거됐으니 설정에 남아 있다면 정리하세요.

릴리스 공지: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Grafana Tempo v3.1.2 · v3.0.6 · v2.10.11

분산 트레이싱 백엔드입니다.

**무엇이 바뀌었나** — 세 라인에 보안 패치가 나왔습니다. 3.1.2는 조작된 스트림을 풀 때 메모리를 과하게 잡던 brotli(CVE-2026-111497), 조작된 프레임에서 패닉이 나던 klauspost/compress(CVE-2026-116591), go-jose(CVE-2026-116585~116587), OpenTelemetry 로그 SDK의 속성 길이 제한 우회(CVE-2026-128085), `golang.org/x/net`·`x/crypto`를 올렸고 Go 1.27.4로 빌드합니다. 사용자 설정 override를 다시 읽는 중에 상태 엔드포인트를 읽으면 생기던 경쟁 조건도 고쳐졌습니다. 3.0.6과 2.10.11의 CHANGELOG는 따로 읽지 못했습니다.

**업그레이드할 때 확인할 점** — Tempo Operator가 `grafana-community` 조직으로 옮겨져 커뮤니티가 유지보수합니다. Operator로 배포하고 있다면 저장소 주소를 바꿔 두세요.

릴리스 공지: [CHANGELOG.md](https://github.com/grafana/tempo/blob/v3.1.2/CHANGELOG.md)

### Homebrew 7.0.21

macOS 패키지 매니저입니다.

**무엇이 바뀌었나** — 패치 두 개(7.0.20, 7.0.21)에 80여 개 커밋이 들어갔습니다. `brew doctor`가 `brew link`를 막는 충돌의 이름을 알려 주고 formula/cask 중복 경고를 다시 보여 주며, `brew autoremove`는 지운 formula를 되살리는 방법을 안내합니다. cask는 대기 중인 다운로드 뒤에 의존성을 확인하고, macOS cask ZIP을 파일마다 옮기지 않고 풀도록 바뀌었습니다. 링크 없이 쓰이는 의존성을 지우지 않게 됐고, dry run 중에 tap 신뢰 상태가 바뀌지 않으며, `brew bundle`은 Go 모듈 버전 조회를 재사용하고 검사 중 crate를 내려받지 않습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다.

릴리스 공지: 없음

### 🔺 메이저 Omarchy v4.6.1

Arch Linux Hyprland 설정입니다.

**무엇이 바뀌었나** — 4.6.0 뒤의 하드웨어·부팅 보정 패치입니다. Secure Boot가 꺼져 있으면 UEFI 설정으로 재부팅하고, 부팅 순서를 정하기 전에 끊어진 BootOrder 항목을 지우며, Btrfs fstab 마이그레이션이 빈 파일을 쓰지 않도록 막았습니다. ASUS ProArt P16·Zenbook A16·Vivobook S 14, HP OmniBook, Snapdragon X2 기기, T2 Mac 팬 곡선 같은 개별 노트북 대응이 많고, 구형 AMD GPU에서 Chromium이 죽던 문제에 대한 우회가 들어갔습니다. 업데이트 중 인증이 만료되면 sudo를 다시 인증하고, SDDM 자동 로그인 설정을 greetd로 모두 옮깁니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 4 계열은 기준(3.8)보다 메이저가 높습니다.

릴리스 공지: 없음

### React Native 0.89.0

모바일 앱 프레임워크입니다.

**무엇이 바뀌었나** — 앱이 포그라운드인지 백그라운드인지 구독하는 `useAppState()` 훅이 추가됐고, Android 13 이상에서 `Text`에 CSS의 `line-break`·`word-break`에 해당하는 `lineBreak`·`wordBreak` props를 쓸 수 있습니다. Breaking 항목이 많습니다. `react-native/assets-registry`가 제거돼 `react-native`의 `AssetRegistry`를 써야 하고, `react-native/community-cli-plugin`은 자동으로 잡히지 않아 `devDependencies`에 직접 넣어야 하며, Babel 프리셋에서 `plugin-transform-destructuring`이 꺼졌습니다. New Architecture에서는 bridgeless가 항상 켜져 있어 Android의 `DefaultNewArchitectureEntryPoint.bridgelessEnabled`·`fabricEnabled` 등과 iOS의 `bridgelessEnabled` 초기화 메서드가 제거됐고, `unstable_batchedUpdates`는 deprecated로 표시됐습니다. 같은 주에 0.88.2도 나왔지만 CHANGELOG에 항목이 없어 내용은 확인하지 못했습니다.

**업그레이드할 때 확인할 점** — 미리 생성한 JNI codegen을 배포하는 라이브러리는 0.89의 codegen으로 다시 생성하기 전까지 빌드가 실패합니다. iOS에서는 `RCTBridgeModule.h`에 null 가능성 표기가 붙어 Swift의 `constantsToExport` 재정의를 `-> [AnyHashable : Any]`로 고쳐야 하고, `USE_FRAMEWORKS`를 쓰면 `<cxxreact/...>` 헤더 경로를 확인해야 합니다. Community CLI는 21.x가 필요합니다.

릴리스 공지: [CHANGELOG.md](https://github.com/facebook/react-native/blob/main/CHANGELOG.md)

### Vite 8.4.2

프론트엔드 빌드 도구입니다.

**무엇이 바뀌었나** — CLI 시작 중 오류가 나면 어느 플러그인에서 났는지 이름을 보여 주고, `@vitejs/devtools` 0.9를 peer 의존성으로 허용합니다. `#snippet`을 쓰는 Svelte 컴포넌트의 import를 의존성 스캐너가 놓치던 문제가 고쳐졌고, `build.sourcemap`이 꺼져 있으면 네이티브 변환의 소스맵 생성을 건너뛰어 빌드가 조금 빨라집니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.3

JavaScript 프레임워크입니다.

**무엇이 바뀌었나** — 버그 수정 패치입니다. `resource.reload()`가 params 오류에서 idle로 바뀌던 문제와 스트리밍 resource가 reloading 상태에 갇히던 문제가 고쳐졌고, 리액티브 폼을 reset한 뒤 변환된 값이 어긋나던 문제와 `NgControl`의 `valueAccessor`가 늦게 초기화되던 문제가 수정됐습니다. `httpResource`의 동등 비교 함수에 `undefined`가 넘어가던 문제도 고쳐졌고, 하이드레이션을 쓰지 않으면 `TransferState`가 번들에서 빠집니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### ESLint 10.17.0

JavaScript 코드 분석 도구입니다.

**무엇이 바뀌었나** — suppressions 파일로 억제해 둔 규칙은 `--fix`가 자동 수정하지 않도록 바뀌어, 나중에 고치려고 미뤄 둔 위반이 뜻하지 않게 수정되지 않습니다. `no-proto`는 구조 분해 패턴의 `__proto__`도 보고합니다. 자동 수정이 코드를 깨뜨리던 경우가 여럿 고쳐졌습니다. `arrow-body-style`의 ASI(세미콜론 자동 삽입) 문제, `typeof` 비교에 대한 `eqeqeq`의 안전하지 않은 수정, `one-var`가 TypeScript `declare`를 지우던 문제, `logical-assignment-operators`의 세미콜론 누락이 그렇습니다. `--no-inline-config`와 `--quiet`가 캐시 유효성에 반영되고, 설정 병합과 토큰 인덱스 처리도 빨라졌습니다.

**업그레이드할 때 확인할 점** — AST 노드 타입 선택자가 대소문자를 가리지 않고 매칭되도록 바뀌었으니, 커스텀 규칙이나 `no-restricted-syntax`의 선택자가 의도보다 넓게 잡히지 않는지 확인하세요.

릴리스 공지: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### 🔺 메이저 Hono 5.0.2 · 4.13.26

엣지용 웹 프레임워크입니다.

**무엇이 바뀌었나** — 메이저 5.0.0이 나왔습니다. `hono`는 ESM 전용으로 배포되고 CommonJS 빌드가 없어졌으며, Node.js는 22.12 이상이 필요합니다. `hono/<런타임>` 아래에 있던 런타임 어댑터는 `@hono/*` 패키지로 분리됐고 `hono/cloudflare-pages`는 대체 없이 제거됐습니다. 핸들러가 문자열이나 일반 객체를 던지면 `Error`로 감싸 `onError`로 보내고, `c.json(undefined)`는 빈 본문 대신 `TypeError`를 던지며, `c.req.json()`은 `any` 대신 `unknown`을 돌려줍니다. 서명 쿠키는 쿠키 이름까지 함께 서명하도록 바뀌었고, 와일드카드 `*` 매칭 규칙이 모든 라우터에서 같아졌습니다. 5.0.1·5.0.2는 정규식 매개변수와 `__proto__` 매개변수 거부 같은 라우터 수정, AWS Lambda 어댑터 수정을 담았습니다. 5.0.2와 4.13.25에는 비공개 보안 권고에서 병합된 수정으로 보이는 커밋이 있으나 내용과 CVE 번호는 확인하지 못했습니다.

**업그레이드할 때 확인할 점** — v4에서 발급한 서명 쿠키는 v5에서 검증에 실패해 쿠키가 없는 것처럼 처리되니, 로그인 세션 등에 서명 쿠키를 쓰고 있다면 전환 계획이 필요합니다. TypeScript는 `moduleResolution`을 `bundler`·`node16`·`nodenext` 중 하나로 바꿔야 하고, `app.fire()`·`app.mount()`·`req.routePath` 같은 deprecated 기능이 제거됐으니 마이그레이션 가이드를 따라 고치세요. 4 계열에 머문다면 4.13.26으로 올리세요.

릴리스 공지: [docs/MIGRATION.md](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md)

### Kubernetes v1.37.4 · v1.36.8 · v1.35.12

컨테이너 오케스트레이션 도구입니다.

**무엇이 바뀌었나** — 세 라인의 정기 패치입니다. 1.37.4와 1.36.8은 `golang.org/x/net` v0.62.0과 `golang.org/x/text` v0.43.0으로 올려 CVE-2026-78663 등에 대응했습니다(1.37.4는 CVE-2026-78661·CVE-2026-97045도 명시). client-go의 metadata 클라이언트가 경로 조각으로 쓸 수 없는 네임스페이스·이름 값을 거부하고, kube-controller-manager의 가비지 컬렉터가 리다이렉트를 따라가지 않게 됐습니다. DRA(동적 자원 할당)에서 admin access가 있는 ResourceClaim이 같은 파드의 다음 ResourceClaim을 막던 1.34 이후의 버그, 외부 컨트롤러가 등록한 노드에서 파드가 잘못 거부되던 문제, 파싱된 JSONPath 템플릿을 여러 고루틴에서 평가할 때의 안전성 문제가 고쳐졌습니다. 1.35.12에는 손상된 subpath 마운트 지점에서 kubelet이 복구하는 수정이 더 들어갔습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) · [CHANGELOG-1.36.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md) · [CHANGELOG-1.35.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.35.md)

### React Router 8.5.4

React 라우팅 라이브러리입니다.

**무엇이 바뀌었나** — fetcher와 리다이렉트가 얽힌 버그를 고친 패치입니다. fetcher 리다이렉트 뒤 내비게이션이 `Expected fetcher` 오류와 함께 `loading` 상태에 갇히던 문제, `revalidate()` 중 fetcher의 loader가 리다이렉트하면 끝나지 않던 문제가 고쳐졌습니다. 연속 리다이렉트를 거쳐도 `shouldRevalidate`가 fetcher 제출 정보(`formMethod`/`formData`)를 받고, 제출 리다이렉트 뒤 loader가 낸 307/308이 그 제출을 대상에 다시 보내지 않고 `GET`으로 불러옵니다.

**업그레이드할 때 확인할 점** — 부모 경로와 문자열 접두사만 겹치는 절대 경로 자식 라우트(예: `/user` 아래의 `/users`)는 이제 조용히 매칭되지 않고 문서에 적힌 오류를 던집니다. 그런 라우트 정의가 있다면 올리기 전에 고치세요.

릴리스 공지: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.7

웹 번들러입니다.

**무엇이 바뀌었나** — CSS Modules 수정과 성능 개선이 중심인 패치입니다. `!important`, `var(... from ...)`, grid shorthand, `customIdents`·`dashedIdents`의 스코프 처리가 고쳐졌습니다. 알려진 순수 전역 함수 호출과 한 단계짜리 ESM 네임스페이스 멤버 접근을 부작용 없는 것으로 보아 트리 셰이킹이 더 잘 됩니다. 버전을 선언하지 않은 공유 패키지를 Module Federation이 제공하지 못하던 문제가 고쳐졌고, HMR이 꺼져 있을 때 스타일시트 로딩 런타임이 줄었습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. CSS Modules의 클래스 이름 스코프가 달라질 수 있으니 올린 뒤 스타일을 한 번 확인하세요.

릴리스 공지: 없음

### Spring Tools 5.5.0

Spring 코딩 환경 도구입니다.

**무엇이 바뀌었나** — 논리 구조 뷰가 크게 늘었습니다. git 기준점과 비교해 바뀐 요소를 diff로 보여 주고, 프로젝트 의존성의 요소(Modulith 프로젝트 포함)를 함께 표시하며 포함된 의존성 수를 보여 줍니다. 검증 쪽에서는 `application.properties`·`application.yml`과 애노테이션 속성의 풀리지 않는 `${...}` 플레이스홀더에 경고를 내고, `@ModelAttribute` 검증과 네이티브 `@Query` 검증에 쓸 SQL 방언을 고르는 설정이 추가됐습니다. 큰 멀티 루트 워크스페이스에서 파일 저장 후 IDE가 멈추던 문제와, 여러 프로젝트가 한 git 저장소를 나눠 쓸 때 구조 뷰가 메모리를 다 쓰던 문제가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 플레이스홀더 검사가 새로 켜지니 기존 프로젝트에 경고가 늘 수 있습니다. 그 밖에는 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [vscode-spring-boot/CHANGELOG.md](https://github.com/spring-projects/spring-tools/blob/5.5.0.RELEASE/vscode-extensions/vscode-spring-boot/CHANGELOG.md)

### Argo CD v3.6.6 · v3.5.12 · v3.4.18

Kubernetes 배포 도구입니다.

**무엇이 바뀌었나** — 세 라인에 같은 날 패치가 두 번씩 나왔습니다. ApplicationSet의 `maxUpdate`가 음수일 때 애플리케이션 하나만 허용하도록 고쳤고, Helm의 Azure ACR 워크로드 ID 인증이 설정된 프록시를 쓰며, 2단계 캐시가 같은 내용 쓰기를 건너뛸 때 TTL을 갱신하지 않던 문제와 Redis가 데이터를 잃은 뒤 캐시 키를 다시 쓰지 않던 문제가 고쳐졌습니다. HPA 메트릭이 잠깐 실패해도 바로 비정상으로 보지 않도록 유예 구간이 생겼습니다. 3.6.6에는 이름으로 고른 프로젝트 대상에 부정(negated) 네임스페이스가 적용되지 않던 수정이 더 들어갔습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. AppProject에서 부정 네임스페이스로 배포 대상을 제한하고 있다면 3.6 라인은 이번 패치로 올리는 것을 권합니다.

릴리스 공지: 없음

### Biome 2.6.11

프론트엔드 툴체인입니다.

**무엇이 바뀌었나** — nursery(실험 단계) 규칙 여섯 개가 추가됐습니다. `any` 타입 값의 프로퍼티 접근을 보고하는 `noUnsafeMemberAccess`, 함수 안의 `.then()`·`.catch()` 대신 `await`를 권하는 `useAwaitInsteadOfThen`, 반복해서 `includes()`를 부르는 배열을 `Set`으로 바꾸라고 알리는 `useSetHas`, 제네릭 타입 인자를 한쪽에만 쓰게 하는 `useConsistentGenericConstructors`, `new Promise()` 콜백 매개변수 이름을 검사하는 `usePromiseParamNames`, `package.json`의 `os` 필드를 검사하는 `usePackageJsonValidOs`입니다. `biome migrate`가 프로미스를 내보내는 JavaScript 설정 파일도 읽습니다.

**업그레이드할 때 확인할 점** — nursery 규칙은 켜야 동작하니 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Flutter 3.50.3

네이티브 앱 프레임워크입니다.

**무엇이 바뀌었나** — 안정 채널의 핫픽스입니다. Android에서 Impeller OpenGLES로 `toImageSync()`를 쓸 때 앱 생명주기 변화에 따라 간헐적으로 죽던 문제와, Impeller/Vulkan에서 `Picture.toImage` 뒤 `Image.toByteData`가 빈 화면이나 덜 그려진 픽셀을 돌려주던 문제가 고쳐졌습니다. Linux Wayland에서 디스플레이 배율을 쓰면 내용이 창 일부만 채우던 문제, 라우트나 다이얼로그 안의 Material `Slider`가 접근성 트리를 멈추게 하던 문제도 수정됐습니다. Gradle `distributionUrl`에 하이픈이 있으면 Android 빌드 실패를 Java/Gradle 비호환으로 잘못 알리던 문제도 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.3/CHANGELOG.md)

### Go go1.27.5 · go1.26.12

프로그래밍 언어입니다.

**무엇이 바뀌었나** — 두 릴리스 브랜치의 정기 패치입니다. MIME 미디어 타입 해석과 `mime/multipart`의 과다 메모리 할당, HTTP/2 트레일러 중복 제거의 O(N²) 동작, `encoding/json`의 반복적인 오류 할당(1.27)이 고쳐졌는데, 커밋 제목으로 보아 입력으로 자원을 소모시키는 문제에 대한 수정으로 보입니다. CVE 번호는 확인하지 못했습니다. `cmd/go`는 sum.golang.org 응답에 Ed25519와 함께 ML-DSA 서명을 요구하고, `crypto/tls`는 P-384를 두 번째 기본 키 공유로 보내며 `tlskex`·`tlsauth` GODEBUG 설정이 추가됐습니다. 컴파일러의 루프 관련 잘못된 최적화 몇 건과 `net/http`가 프록시 연결에 HTTP/2를 쓰던 문제도 수정됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 외부 입력을 받는 HTTP 서버라면 쓰는 라인의 패치로 올리는 것을 권합니다.

릴리스 공지: 없음

### Gradle 9.9.4 · 8.14.9

Java 빌드 도구입니다.

**무엇이 바뀌었나** — 두 라인 모두 보안 취약점 두 건을 고쳤습니다. Kotlin DSL 플러그인 접근자에서 코드 주입이 가능하던 문제(GHSA-586q-8676-p43g, 9.3 Critical)와, 저장소 콘텐츠 필터 `includeModule`이 정규식으로 매칭되던 문제(GHSA-882j-w269-vr32, 8.9 High)입니다. 알려진 취약점이 있는 번들 의존성도 올렸습니다. Apache Commons Codec 1.23.0(CVE-2026-119078), Apache MINA SSHD 2.20.1(CVE-2026-94002 등 4건), dd-plist 1.31입니다. 8.14.9에는 `GRADLE_USER_HOME`이 ImDisk RAM 디스크에 있으면 시작하지 못하던 문제의 백포트와, 맞지 않는 Java 버전을 쓸 때의 알아보기 어려운 오류 메시지 수정이 함께 들어갔습니다.

**업그레이드할 때 확인할 점** — 심각도가 높은 수정이니 쓰는 라인의 이번 패치로 올리는 것을 권합니다. `includeModule`에 정규식처럼 동작하던 값을 넣어 두었다면 필터 결과가 달라질 수 있습니다.

릴리스 공지: [9.9.4 notes.md](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/release/notes.md) · [8.14.9 notes.md](https://github.com/gradle/gradle/blob/v8.14.9/platforms/documentation/docs/src/docs/release/notes.md)

### Lima v2.3.1

Linux 가상 머신 도구입니다.

**무엇이 바뀌었나** — 2.3.0 뒤의 수정을 모은 패치입니다. 호스트 에이전트가 시작 직후 게스트 에이전트에 더 빨리 다시 연결하고 요구 사항 확인도 더 빨리 재시도합니다. 게스트 에이전트가 바인드만 하고 listen하지 않는 TCP 포트(Podman v6)를 감지하고, 실행 중인 인스턴스의 스냅숏을 복원한 뒤 ssh를 다시 연결합니다. QEMU 드라이버의 경쟁 조건과 닫힌 채널로 보내던 문제, Rosetta에서의 nil 포인터 참조, `Accept`가 계속 실패할 때 CPU를 돌리던 문제가 고쳐졌습니다. 번들 nerdctl은 v2.4.3으로 올라갔습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다.

릴리스 공지: 없음

### ollama v0.40.22

로컬 오픈 모델 실행 도구입니다.

**무엇이 바뀌었나** — 응답 스트림이 중간에 끊겼을 때의 처리가 바뀌었습니다. API와 데스크톱 앱, MLX 러너가 끝까지 오지 않은 chat·generate 스트림을 불완전한 것으로 보고합니다. MLX 러너는 stop 시퀀스를 지키고 배치 디코딩이 빨라졌으며, 쓰지 않는 디스크 캐시를 만료시킵니다. DeepSeek V4.1 Flash가 추가됐고, OpenAI 호환 API는 도구 호출이 있는 응답에서도 어시스턴트 텍스트를 유지합니다. pull·push 핸들러의 패닉을 복구하는 서버 수정도 들어갔습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 스트림이 끊겼을 때 조용히 끝나던 것이 이제 오류로 보고될 수 있으니, 스트리밍 응답을 소비하는 클라이언트의 오류 처리를 확인하세요.

릴리스 공지: 없음

### Rolldown 1.5.0

JS/TS 번들러입니다.

**무엇이 바뀌었나** — dev 모드가 pull 방식 HMR 전달과 지연 컴파일로 바뀌었고, 이 변경이 BREAKING으로 표시됐습니다. 새 기능으로는 source phase import가 `.wasm` 파일과 외부 모듈에 대해 지원되고, resolve 훅과 플러그인 컨텍스트가 source phase를 전달받습니다. 코드 분할 쪽은 `experimentalInlineCommonChunks`가 `inlineChunks`로 이름이 바뀌고 `inlineChunks.maxDuplicatedSize` 기본값이 50 KiB가 됐으며 `experimental.onDemandWrapping`이 노출됐습니다. 동적 import의 네임스페이스 동일성 유지, 이름이 바뀐 바인딩의 `{ __proto__ }` 처리, CJS 기본 import 뒤 `cjs.default.x` 해석 같은 출력 정확성 수정이 많습니다.

**업그레이드할 때 확인할 점** — Rolldown의 dev 모드 API를 직접 쓰는 도구라면 HMR 전달 방식이 바뀌었으니 맞춰 고쳐야 합니다. `experimentalInlineCommonChunks`를 쓰고 있었다면 `inlineChunks`로 옮기세요.

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 메이저 Storybook 11.0.5

UI 컴포넌트 개발 도구입니다.

**무엇이 바뀌었나** — 메이저 11 뒤의 패치 세 개(11.0.3~11.0.5)로, 속도 개선이 눈에 띕니다. 큰 프로젝트에서 파일을 고친 뒤 dev 서버가 멈추는 시간이 39초에서 2.2초로 줄었고, dev 서버가 composed refs 확인과 업데이트 확인을 기다리지 않고 시작하며, docgen 워커의 힙 크기를 머신에 맞춰 잡아 빌드가 95.6초에서 58.2초로 줄었습니다. 매니저 청크 디렉토리 이름을 `sb-manager-chunks`로 바꿔 GitHub Pages에서 404가 나던 문제를 고쳤고, 서버 docgen이 쓸 tsconfig를 고르는 `typescript.docgenTsconfig` 옵션과 제거된 `viewport.defaultViewport` 파라미터의 자동 마이그레이션이 추가됐습니다. 테스트에서 애니메이션을 멈춘 동안 CSS 트랜지션이 즉시 끝나도록 바뀌었습니다.

**업그레이드할 때 확인할 점** — 11.0.x를 쓰고 있다면 그대로 올려도 되는 릴리스입니다. 10에서 올라온다면 직전 글에서 다룬 11.0의 요구 사항(Node.js 22.12+, TypeScript 5.9+)을 먼저 확인하세요.

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.2 · 9.1.5 · 9.0.9 · 8.1.13 · 8.0.14 · 7.2.17

키/밸류 스토어입니다.

**무엇이 바뀌었나** — 여섯 라인이 같은 날 나왔고, 릴리스 노트를 읽은 9.2.2와 9.1.5는 업그레이드 긴급도가 SECURITY로 표시돼 있습니다. CVE 여덟 건이 고쳐졌습니다. `RESTORE`가 만료된 필드가 중복된 해시를 읽을 때의 use-after-free(CVE-2026-125940), `FUNCTION RESTORE`로 닿을 수 있는 4 GiB 초과 인자의 힙 버퍼 오버플로(CVE-2026-125941), 스크립트 디버거의 메모리 오류 두 건(CVE-2026-125939, CVE-2026-125943), Sentinel hello 메시지가 primary 비밀번호를 노출하고 모니터링을 공격자 주소로 돌릴 수 있던 문제(CVE-2026-125944)와 줄바꿈을 이용한 Sentinel 설정 주입(CVE-2026-125945), `HSETEX` 필드 수의 정수 오버플로(CVE-2026-125946), 함수가 `CLUSTER REPLICATE NO ONE`을 부를 때의 use-after-free(CVE-2026-125947)입니다. 복제본과 AOF가 primary와 어긋나던 문제, 클러스터 모드 크래시 등 버그 수정도 많습니다. 9.0.9·8.1.13·8.0.14·7.2.17의 릴리스 노트는 따로 읽지 못했습니다.

**업그레이드할 때 확인할 점** — 쓰는 라인의 이번 패치로 빨리 올리는 것을 권합니다. 특히 Sentinel을 쓰거나 신뢰할 수 없는 클라이언트가 `RESTORE`·`FUNCTION RESTORE`·스크립트 디버거에 닿을 수 있는 환경이 해당됩니다. `nodes.conf`에 replicaof 순환이 있으면 이제 시작을 거부합니다(9.2.2).

릴리스 공지: [9.2.2 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.2/00-RELEASENOTES) · [9.1.5 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.1.5/00-RELEASENOTES)

### Vue Router 5.7.1 · 5.7.0

Vue.js 라우팅 라이브러리입니다.

**무엇이 바뀌었나** — 5.7.0은 실험적 API의 breaking 변경을 담은 마이너입니다. 스크롤 복원의 기본 키가 `to.path + to.hash`에서 히스토리 항목 키를 포함한 값으로 바뀌었고, 기본값 없는 선택적 쿼리 매개변수의 타입에 `null`이 포함되며, `format: 'array'`와 함께 쓰는 파서는 `[]`에 대해 예외를 던지면 안 됩니다. 데이터 로더는 `@pinia/colada@^2.0.2`가 필요하고 colada 로더의 `refetchOnMount` 기본값이 `false`가 됐습니다. 새 기능으로 페이지 트리 빌더, `EditableTree.insertFile()`, 실험적 `createDynamicResolver`·`createNavigationHistory`, Vapor 모드 `RouterView`의 SSR 하이드레이션이 추가됐습니다. 5.7.1은 클래식 Router 타입에서 빠졌던 `RouterHistory`를 되돌리고, 소스맵을 내지 않는 빌드에서 unplugin 변환 소스맵을 건너뜁니다.

**업그레이드할 때 확인할 점** — 실험적 라우터·데이터 로더를 쓰지 않는다면 그대로 올려도 됩니다. 쓰고 있다면 Pinia Colada를 2.0.2 이상으로 올리고, 쿼리 매개변수 타입과 스크롤 복원 동작을 확인하세요. 5.7.0을 건너뛰고 5.7.1로 올리는 것이 좋습니다.

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

pnpm은 12.28.0부터 pnpm 13이 읽지 않을 설정에 경고를 내기 시작했으니, 13이 나오기 전에 `pnpm-workspace.yaml`을 정리해 둘 만합니다. Grafana 13.4.0이 Jaeger 익스포터와 text-map 전파를 deprecated로 표시했으므로, Jaeger 형식으로 트레이스를 내보내고 있다면 대체 방법을 준비해야 합니다.

변경점을 확인하지 못해 본문에서 뺀 릴리스 3건(생략)은 Oxfmt 0.82.0(CHANGELOG에 "No significant changes"), Visual Studio Code 1.150.0(읽을 수 있는 릴리스 노트가 없고 변경 이력이 500개가 넘어 정리하지 못함), vLLM 0.35.0(읽을 수 있는 릴리스 노트가 없고 변경 이력이 1,700개가 넘어 정리하지 못함)입니다.

확인 실패 11개는 세션 네트워크에서 호스트가 막혀(프록시 403) 읽지 못한 공식 사이트 기반 소스입니다. Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu, Xcode입니다.

확인 방식: npm/PyPI/git 태그 기반 (GitHub 릴리스 본문 미접근)
