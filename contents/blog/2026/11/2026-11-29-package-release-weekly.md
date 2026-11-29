---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-11-29
date: 2026-11-29
published: 2026-11-29
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/29/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Grafana가 유지보수 중인 다섯 라인 모두에 CVE 수정을 내보냈고 Argo CD는 보안 권고 7건, LogTape는 보안 권고 2건을 고쳤으며, 기능 쪽에서는 Vite 8.4.0·Nuxt 4.7.0·pnpm 12.24.0이 각각 큰 마이너 릴리스를 냈습니다.

## 이번 주 한눈에 보기

기간은 2026-11-22 ~ 2026-11-29(KST)입니다. 직전 글(2026-11-23)에서 이미 다룬 버전(pnpm 12.23.0·11.29.0, Hono 4.13.20, ClickHouse v26.8.44.3-lts·v26.3.69.4-lts 등)은 다시 넣지 않았습니다. 추적 중인 87개 패키지 가운데 32개의 새 변경점을 확인했습니다. ClickHouse는 직전 글과 같이 LTS 라인만 다뤘습니다.

이번 주도 GitHub 릴리스 페이지를 읽을 수 없어, CHANGELOG나 저장소 안 릴리스 노트가 있는 패키지는 그 파일을 읽었습니다. Zed, Electron, Nuxt UI, Nx, Homebrew, Hono, Nuxt, Rspack, Vitest, Argo CD, Crossplane, ollama, React Native Skia는 읽을 수 있는 릴리스 노트가 없어 새 태그까지의 변경 이력(커밋 제목)을 읽고 정리했습니다. 이 패키지들은 `릴리스 공지`를 `없음`으로 표시했고, 변경 이력만 읽은 정리라 breaking change(기존 코드를 고쳐야 하는 변경) 여부는 확인하지 못했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| ClickHouse (컬럼형 데이터베이스) | v26.8.50.9-lts (패치 6개) · v26.3.74.3-lts (패치 5개) | [있음](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | 프로젝션 조회 시 행 누락, `SET DEFAULT ROLE` readonly 우회, `REVOKE GRANT OPTION` 누락 수정 |
| Zed (코드 에디터) | v1.30.2 | 없음 | 1.30 첫 안정판: 커밋 메시지 모델 선택, 제목 표시줄 숨김 설정 |
| pnpm (Node.js 패키지 매니저) | 12.24.0 | [있음](https://github.com/pnpm/pnpm/blob/v12.24.0/.changeset/changelogs/pnpm%4012.24.0.md) | `pnpm audit deprecations`·`audit engines`, 설치 결과 점검 요약, tarball 해석 보안 강화 |
| 🔺 메이저 Electron (데스크톱 앱 플랫폼) | 45.5.0 · 44.11.6 · 43.8.13 | 없음 | 맞춤법 검사 크래시·`prefers-contrast` 반영 수정, Chromium 수정 반영 |
| Oxfmt (JS/TS 포매터) | 0.80.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | import 정렬에서 같은 경로의 순서를 하위 그룹으로 결정 |
| Oxlint (JS/TS Linter) | 1.95.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | `no-unsafe-class-instance-assignment` 규칙 추가 |
| Nuxt UI (UI 라이브러리) | 4.13.1 | 없음 | 접근성 속성 보강, `useToast().promise` 로딩 상태 초기화 등 버그 수정 |
| 🔺 메이저 Nx (모노레포 빌드 시스템) | 24.1.0 · 24.0.7 | 없음 | ESLint v10 기본값·마이그레이션, Bun용 `bun.lock` 생성, `classproperties` 옵션 제거 |
| Grafana (메트릭 대시보드) | 13.3.2 · 13.2.7 · 13.1.11 · 13.0.14 · 12.4.16 | [있음](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 전 라인에 CVE 수정(CVE-2026-107561 등) |
| Homebrew (macOS 패키지 매니저) | 7.0.17 (패치 2개) | 없음 | 다운로드 자격 증명 범위 제한, 옵션처럼 보이는 다운로드 도메인 거부 |
| LogTape (JavaScript 로깅 라이브러리) | 2.4.3 · 2.3.14 · 2.2.17 · 2.1.21 · 2.0.30 | [있음](https://github.com/dahlia/logtape/blob/main/CHANGES.md) | 마스킹·syslog 보안 권고 2건, 회전 파일 싱크 멈춤 수정 |
| Vite (프론트엔드 빌드 도구) | 8.4.0 | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `server.fs.strict: 'extended'`, SSR 번들 dev 모드, `--configLoader=runner` 지원 중단 예고 |
| ESLint (JavaScript 코드 분석 도구) | 10.16.0 | [있음](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | `eqeqeq`·`no-eq-null` 등에 제안(suggestion) 추가, TS 관련 오탐 수정 |
| Hono (엣지용 웹 프레임워크) | 4.13.23 (패치 3개) | 없음 | `parseBody()`·JWT 서명·SSE `retry` 등 입력 검증 강화 |
| Kubernetes (컨테이너 오케스트레이션) | v1.37.3 · v1.36.7 | [있음](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) | Go 1.26.11 빌드, 스케줄러 크래시·kubeadm etcd 롤백 수정 |
| Nuxt (서버렌더링 Vue.js 프레임워크) | 4.7.0 | 없음 | 실험적 `webmcp`, Nitro v3 서버 빌더, 클라이언트·서버 동시 빌드 |
| OpenSearch (분산 검색 엔진) | 3.10.1 · 2.19.8 | [있음](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/release-notes/opensearch.release-notes-3.10.1.md) | 번들 JDK 갱신, 2.19.8은 ptrace 차단·의존성 CVE 대응 |
| React Router (React 라우팅 라이브러리) | 8.5.3 · 7.18.7 | [있음](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | 내비게이션 옵션 전달·`useBlocker`·`session.unset()` 등 수정, 선택적 경로 조합 제한 |
| Rspack (웹 번들러) | 2.3.4 | 없음 | Lightning CSS 옵션 추가, 캐시·RSC·트리 셰이킹 수정 |
| Vitest (Vite 유닛 테스트 프레임워크) | 5.1.2 | 없음 | 브라우저 모드 목킹·재시도 스냅샷·global setup 오류 보고 수정 |
| Argo CD (Kubernetes 배포 도구) | v3.6.3 · v3.5.9 | 없음 | 보안 권고 7건 수정, GitHub App 설치 조회 개선 |
| Biome (프론트엔드 툴체인) | 2.6.9 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 대량 추가(테스트·Tailwind·TanStack Query), Astro 분석 개선 |
| Crossplane (인프라 관리용 Kubernetes 애드온) | v2.5.0 · v2.4.4 · v2.3.8 · v1.20.15 | 없음 | Composition 삭제 정책·revision 정리, 패치 라인은 RBAC 권한 검증 강화 |
| Gradle (Java 빌드 도구) | 9.9.3 | [있음](https://github.com/gradle/gradle/blob/v9.9.3/platforms/documentation/docs/src/docs/release/notes.md) | 9.9.2가 RAM 디스크의 `GRADLE_USER_HOME`에서 시작되지 않던 문제 수정 |
| ollama (로컬 오픈 모델 실행) | v0.40.19 (패치 2개) | 없음 | MLX 러너·Metal 디코드 성능 개선 |
| podman (컨테이너 엔진) | v6.2.1 · v5.8.11 | [있음](https://github.com/podman-container-tools/podman/blob/v6.2.1/RELEASE_NOTES.md) | `kube play`·읽기 전용 컨테이너 secret·rootless `exec` 버그 수정 |
| React Native Skia (RN용 Skia) | v3.13.1 · v3.12.0 · v3.11.1 · v2.15.7 (패치 2개) | 없음 | `Surface.flushAsync()`·`Skia.purgeGpuResources()` 추가, App Store ITMS-91063 대응 |
| Rolldown (JS/TS 번들러) | 1.3.4 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | 내장 `injectPlugin`, `maxDuplicatedSize`, 코드 분할·CJS 버그 다수 수정 |
| Rust (프로그래밍 언어) | 1.100.1 | [있음](https://github.com/rust-lang/rust/blob/1.100.1/RELEASES.md) | 1.100.0의 `Iterator` 구현 인식 회귀 수정 |
| Storybook (UI 컴포넌트 개발 도구) | 10.6.9 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | 텔레메트리의 React Native·Astro 렌더러 감지 |
| Valkey (키/밸류 스토어) | 9.2.1 | [있음](https://github.com/valkey-io/valkey/blob/9.2.1/00-RELEASENOTES) | 만료된 인증서로 TLS가 시작되지 않던 9.2 회귀 등 크래시 수정 |
| Vue Router (Vue.js 라우팅 라이브러리) | 5.5.3 · 5.5.2 | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Node ESM의 `__VUE_OPTIONS_API__` 기본값 수정, 실험 API 정리 |

## 패키지별 변경 내용

### ClickHouse v26.8.50.9-lts · v26.3.74.3-lts

컬럼형 데이터베이스입니다.

**무엇이 바뀌었나** — LTS(장기 지원) 두 라인에 백포트 패치가 매일 나왔습니다. 26.8 라인에서는 프로젝션이 있는 `MergeTree` 테이블을 `NOT` 아래의 `AND` 같은 조건으로 조회할 때 행이 조용히 빠지던 문제, `REVOKE GRANT OPTION FOR`가 받아들여지고도 `SHOW GRANTS`와 저장된 권한 정보에서 빠지던 문제, 정수 확장 캐스트를 감싼 기본 키 조건에서 인덱스 분석이 맞는 행을 놓치던 문제가 고쳐졌습니다. 두 라인 모두 `readonly_restricts_set_role`을 켰을 때 readonly 세션이 `SET DEFAULT ROLE`로 기본 역할을 바꿀 수 있던 문제, keyed SipHash 함수의 비밀 키가 `system.query_log`에 그대로 남던 문제, 다른 `S3Queue`/`AzureQueue`의 `keeper_path`를 쓴 테이블이 남의 원본 파일을 지우거나 옮기던 문제가 수정됐습니다. Alpine 기반 이미지는 빌드 때 `apk upgrade`를 돌려 OpenSSL 같은 기본 패키지의 보안 수정을 받게 됐습니다.

**업그레이드할 때 확인할 점** — 권한 관리와 프로젝션을 쓰는 환경이라면 같은 LTS 라인의 최신 패치로 올리는 것을 권합니다. `S3Queue`/`AzureQueue`에서 원본 파일을 지우거나 옮기는 동작에는 이제 원본 일치와 `WRITE` 권한이 필요하니, 해당 설정을 쓰고 있다면 권한을 확인하세요.

릴리스 공지: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.30.2

코드 에디터입니다.

**무엇이 바뀌었나** — 1.30 계열의 첫 안정판입니다. Git 패널에서 커밋 메시지를 만들 모델을 고를 수 있게 됐고, 현재 줄의 들여쓰기 기준으로 문서를 접는 동작과 제목 표시줄을 숨기는 설정이 추가됐습니다. 에이전트는 프로젝트 안 파일을 고칠 때도 `always_confirm` 패턴에 맞으면 확인을 묻고, 대화 저장을 zstd 압축으로 스트리밍합니다. 1.30.2에서는 두 클라이언트가 하나의 원격 서버를 두고 충돌하던 문제가 고쳐졌습니다. 1.30 브랜치의 114개 커밋 가운데 일부만 골라 정리한 내용입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 에이전트에 `always_confirm` 패턴을 설정해 두었다면 프로젝트 안 파일 편집에서도 확인 창이 뜰 수 있습니다.

릴리스 공지: 없음

### pnpm 12.24.0

Node.js 패키지 매니저입니다.

**무엇이 바뀌었나** — 설치된 패키지 가운데 레지스트리가 deprecated로 표시한 것을 찾아주는 `pnpm audit deprecations`와, 현재 Node.js 버전·플랫폼을 지원하지 않는 패키지를 찾아주는 `pnpm audit engines`가 추가됐습니다. 둘 다 해당 패키지가 있으면 종료 코드 1을 돌려주므로 CI 검사에 바로 쓸 수 있습니다. 설치가 끝나면 deprecated 패키지·peer 의존성 문제·실행된 lifecycle 스크립트·lockfile 공급망 판정을 모은 점검 요약이 표시되고, 갱신된 의존성은 `↑ lodash 4.17.20 → 4.18.1`처럼 한 줄로 나옵니다. 보안 쪽에서는 npm과 다르게 읽힐 수 있는 tarball 헤더(잘못된 PAX 헤더 등)를 거부하도록 바뀌었고, 요청이 없는 패키지에 `pnpm approve`가 빌드 스크립트 권한을 주던 동작이 고쳐졌습니다.

**업그레이드할 때 확인할 점** — CI처럼 대화형 터미널이 없는 환경에서 `pnpm approve <pkg>`에 기대고 있었다면 `permissions` 설정이나 `pnpm approve-builds`로 미리 권한을 주는 방식으로 바꿔야 합니다. 설치 출력 형식이 꽤 바뀌었으니 로그를 파싱하는 스크립트가 있다면 확인하세요.

릴리스 공지: [pnpm@12.24.0 changelog](https://github.com/pnpm/pnpm/blob/v12.24.0/.changeset/changelogs/pnpm%4012.24.0.md)

### 🔺 메이저 Electron 45.5.0 · 44.11.6 · 43.8.13

웹 기술로 데스크톱 앱을 만드는 플랫폼입니다.

**무엇이 바뀌었나** — 45.5.0에서는 `getAnimationSettings()`가 `prefersAnimatedImagesStartPaused` 값을 돌려주도록 추가됐습니다. 45.5.0과 44.11.6에는 맞춤법 검사 제공자가 이미 대체된 요청에 응답할 때의 크래시, 시스템의 대비 설정이 `prefers-contrast` 미디어 쿼리에 반영되지 않던 문제, 이미 중단된 signal로 `showMessageBox`를 호출했을 때의 응답 문제가 고쳐졌고 Chromium 수정이 반영됐습니다. 44.11.6은 Windows·Linux에서 `webContents.centerSelection()`이 동작하지 않던 문제도 고쳤고, 43.8.13은 내장 Node.js를 v24.22.3으로 올렸습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 기준 버전(44)보다 메이저가 오른 45 계열을 쓰려면 45.0.0의 변경 사항을 따로 확인해야 합니다.

릴리스 공지: 없음

### Oxfmt 0.80.0

JavaScript/TypeScript 포매터입니다.

**무엇이 바뀌었나** — import 정렬에서 같은 경로를 가져오는 import가 여럿일 때 하위 그룹 기준으로 순서를 정하도록 바뀌었습니다. 이전 버전에서 같은 경로 import의 순서가 실행마다 흔들렸다면 이번 버전에서 고정됩니다.

**업그레이드할 때 확인할 점** — 올린 직후 포맷을 다시 돌리면 같은 경로 import의 순서가 바뀌는 diff가 생길 수 있습니다.

릴리스 공지: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### Oxlint 1.95.0

JavaScript/TypeScript Linter입니다.

**무엇이 바뀌었나** — TypeScript 규칙 `no-unsafe-class-instance-assignment`가 추가됐습니다. 이번 버전의 변경 기록은 이 규칙 하나입니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Nuxt UI 4.13.1

Nuxt용 UI 라이브러리입니다.

**무엇이 바뀌었나** — 접근성 관련 수정이 많습니다. 메뉴·사이드바 토글에 `aria-expanded`가, `EditorToolbar`의 서식 버튼에 눌림 상태가 붙었고, `Carousel`의 점 버튼 클릭 영역이 24px로 넓어졌습니다. `useToast()`의 promise가 끝나면 로딩 상태가 초기화되고, `ChatPrompt`는 입력란에 글자가 있을 때 중지 대신 큐에 넣도록 바뀌었으며, Windows에서 ESLint 설정을 불러오지 못하던 문제도 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 저장소의 CHANGELOG는 4.12.2 이후를 GitHub 릴리스 페이지로 옮겨 이번 버전 내용이 없습니다.

릴리스 공지: 없음

### 🔺 메이저 Nx 24.1.0 · 24.0.7

모노레포 빌드 시스템입니다.

**무엇이 바뀌었나** — 24.1.0에서는 ESLint v10이 기본값이 되고 기존 워크스페이스를 옮겨주는 마이그레이션이 들어갔습니다. 추론된 ESLint·Vitest 타깃을 워크스페이스 루트에서 실행할 수 있게 됐고, Bun 배포 출력용으로 정리된 `bun.lock`을 만들며, 에이전트 방식 `nx migrate`가 GitHub Copilot CLI를 지원합니다. 프리셋 생성기가 더는 `apps`·`libs` 폴더를 만들지 않고, deprecated였던 `classproperties` babel 프리셋 옵션이 제거됐습니다. 24.0.7은 `dependsOn`의 `project:target`이 아무것도 가리키지 않을 때 경고하고, 같은 편집으로 프로젝트 그래프를 두 번 다시 만들던 문제 등을 고친 패치입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 모두 확인하지 못했습니다. 24.1.0은 ESLint v10 마이그레이션과 `classproperties` 옵션 제거가 있으니 `nx migrate`로 올리고 린트 설정 변경을 검토하세요.

릴리스 공지: 없음

### Grafana 13.3.2 · 13.2.7 · 13.1.11 · 13.0.14 · 12.4.16

메트릭 대시보드입니다.

**무엇이 바뀌었나** — 유지보수 중인 다섯 라인에 동시에 보안 릴리스가 나왔습니다. 13.3.2에는 CVE-2026-107561과 CVE-2026-88960 수정이, 나머지 라인에는 여기에 CVE-2026-88943까지 세 건의 수정이 들어갔습니다. CHANGELOG에는 CVE 번호만 있고 무엇이 위험했는지는 적혀 있지 않습니다. 13.3.2는 프로비저닝으로 하위 폴더를 만들 때 기존 폴더의 식별자를 유지하도록 바뀌었습니다.

**업그레이드할 때 확인할 점** — 쓰고 있는 라인의 최신 패치로 올리는 것을 권합니다. 같은 라인 안의 보안 패치라 설정 변경은 필요 없습니다.

릴리스 공지: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.17 (패치 2개)

macOS 패키지 매니저입니다.

**무엇이 바뀌었나** — 7.0.16과 7.0.17에 보안 성격의 수정이 여럿 들어갔습니다. 다운로드 자격 증명이 원본 출처에만 쓰이도록 범위가 좁혀졌고, 명령 옵션처럼 보이는 다운로드 도메인을 거부하며, 업데이트 리비전을 검증합니다. 사용자 쪽에서는 스스로 업데이트하는 cask를 불필요하게 다시 업그레이드하지 않고, 실패한 cask 업그레이드를 다시 시도할 수 있게 됐으며, `brew fetch`를 verbose로 돌리면 다운로드 위치가 표시됩니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. `brew update`로 자동으로 올라옵니다.

릴리스 공지: 없음

### LogTape 2.4.3 · 2.3.14 · 2.2.17 · 2.1.21 · 2.0.30

JavaScript 로깅 라이브러리입니다.

**무엇이 바뀌었나** — 다섯 유지보수 라인에 같은 수정이 함께 나왔습니다. `@logtape/redaction`이 `Error`·`Map`·`Set` 안의 민감한 값을 가리지 못하던 문제(GHSA-f9j8-mv7v-85gr)와, `@logtape/syslog`가 잘못된 헤더 필드나 structured data ID를 그대로 내보내던 문제(GHSA-2qxc-5xj9-7342)가 보안 권고로 수정됐습니다. `@logtape/file`의 `getRotatingFileSink()`가 현재 로그 파일이 지워진 뒤 기록을 멈추던 문제도 고쳐졌고, `@logtape/otel`은 GHSA-8988-4f7v-96qf에 해당하는 OpenTelemetry 의존성 버전을 더는 끌어오지 않습니다. CVE 번호는 확인하지 못했습니다.

**업그레이드할 때 확인할 점** — 로그에서 민감 정보를 가리는 데 `@logtape/redaction`을 쓰고 있다면 바로 올리는 것을 권합니다. 쓰고 있는 라인의 최신 패치로 올리면 되고 API 변경은 없습니다.

릴리스 공지: [CHANGES.md](https://github.com/dahlia/logtape/blob/main/CHANGES.md)

### Vite 8.4.0

프론트엔드 빌드 도구입니다.

**무엇이 바뀌었나** — 개발 서버가 접근을 허용하는 파일을 더 좁게 제한하는 `server.fs.strict: 'extended'`와 `environment.addSafeModule`이 추가됐습니다. SSR에서도 bundled dev 모드를 쓸 수 있고, 빌드 manifest에 워커 청크가 포함되며, 실패한 CSS preload를 다시 시도하고, 플러그인 훅에서 난 오류에 플러그인 이름이 붙습니다. `--configLoader` 옵션이 안정화되면서 `--configLoader=runner`는 deprecated(지원 중단 예고)가 됐고, `css.devSourcemap`은 `dev.sourcemap.css`로 옮겨졌습니다. 이 밖에 import 지정자 이스케이프, 빈 CSS 파일 생략 등 버그 수정과 빌드 성능 개선이 들어갔습니다.

**업그레이드할 때 확인할 점** — `--configLoader=runner`나 `css.devSourcemap`을 쓰고 있다면 새 옵션으로 옮길 준비를 하세요. 빈 CSS 파일을 더 내보내지 않으니 빌드 결과물의 파일 목록에 기대는 스크립트가 있다면 확인이 필요합니다.

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### ESLint 10.16.0

JavaScript 코드 분석 도구입니다.

**무엇이 바뀌었나** — `eqeqeq`에 `null`·`undefined`를 함께 비교하라는 제안(suggestion, 에디터에서 골라 적용하는 수정안)이, `no-eq-null`·`no-new-native-nonconstructor`에도 제안이 추가됐습니다. `no-shadow`가 TypeScript의 `import =` 타입 import를 처리하고, `no-use-before-define`·`no-invalid-this`의 TypeScript 관련 오탐이 고쳐졌으며, `calculateConfigForFile()`의 반환 타입으로 `ESLint.CalculatedConfig`가 추가됐습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### Hono 4.13.23 (패치 3개)

엣지 환경용 웹 프레임워크입니다.

**무엇이 바뀌었나** — 4.13.21~4.13.23에 입력을 더 엄격하게 검사하는 수정이 이어졌습니다. `parseBody()`가 `constructor.prototype`이 든 키를 건너뛰고, JWT는 서명의 표준 인코딩만 받아들이며, SSE의 `retry` 값에 줄바꿈이 있으면 거부하고, basic auth는 사용자 이름이나 비밀번호가 문자열이 아니면 오류를 냅니다. 클라이언트에서는 경로 파라미터로 호스트가 바뀌던 문제가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 비표준 인코딩의 JWT 서명을 받고 있었다면 이번 버전부터 거부될 수 있습니다.

릴리스 공지: 없음

### Kubernetes v1.37.3 · v1.36.7

컨테이너 오케스트레이션 플랫폼입니다.

**무엇이 바뀌었나** — 두 라인 모두 Go 1.26.11로 빌드됐습니다. 같은 이름·네임스페이스로 Pod를 빠르게 지웠다 다시 만들 때의 스케줄러 크래시, 같은 이름으로 노드를 다시 만들 때 kubelet이 CSINode를 등록하지 못해 CSI 볼륨이 붙지 않던 문제, etcd 업그레이드 실패 후 kubeadm의 자동 롤백이 엉뚱한 디렉토리에 복원하던 문제가 고쳐졌습니다. v1.37.3은 `NativeHistograms`를 켰을 때 기본 히스토그램 버킷이 빠지던 회귀를, v1.36.7은 Pod가 종료 중일 때 exec readiness probe가 멈추던 1.35 이후의 회귀를 고쳤습니다.

**업그레이드할 때 확인할 점** — 같은 마이너 안의 버그 수정이라 그대로 올려도 됩니다. kubeadm으로 etcd를 업그레이드하는 클러스터라면 이 버전으로 먼저 올린 뒤 진행하는 것이 안전합니다.

릴리스 공지: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md)

### Nuxt 4.7.0

Vue.js 기반 서버렌더링 프레임워크입니다.

**무엇이 바뀌었나** — 에이전트 도구용 실험 기능 `webmcp`와 Nitro v3 서버 빌더가 추가됐고, 클라이언트와 서버를 동시에 빌드하는 등 빌드 성능 개선이 많이 들어갔습니다. `<NuxtErrorBoundary>`가 서버 쪽 오류도 잡고 `clearBoundaryError`를 내보내며, `addRouteMiddleware`가 등록 해제 함수를 돌려주고, `navigateTo`의 `open`에 `noopener`가 기본으로 붙습니다. 개발 서버가 Nitro 서버 출력물에 접근하지 못하게 막고, 슬래시가 반복된 경로와 payload URL에도 route rules를 적용하는 수정이 들어갔습니다. 4.6.4 이후 352개 커밋 가운데 기능·성능 항목 위주로 정리한 내용입니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. `navigateTo`의 `open`으로 연 창에서 `window.opener`를 쓰고 있었다면 `noopener` 기본값 때문에 동작이 달라질 수 있습니다.

릴리스 공지: 없음

### OpenSearch 3.10.1 · 2.19.8

분산 검색 엔진입니다.

**무엇이 바뀌었나** — 3.10.1은 Java agent가 파일 열기를 막아 compound 세그먼트에서 스크립트 source 읽기가 실패하던 문제를 고치고, 번들 JDK를 25.0.5.1로 올렸습니다. 2.19.8은 시스템 콜 필터에서 ptrace와 프로세스 메모리 접근을 막고, `min_hash` 필터 파라미터에 한도를 둬 OOM을 막았으며, 여러 CVE에 대응해 Jackson·zstd-jni·Netty를 올렸습니다. CVE 번호는 확인하지 못했습니다.

**업그레이드할 때 확인할 점** — 2.x 라인을 쓰고 있다면 의존성 보안 갱신이 들어간 2.19.8로 올리는 것을 권합니다. 둘 다 패치라 그대로 올릴 수 있습니다.

릴리스 공지: [3.10.1 release notes](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/release-notes/opensearch.release-notes-3.10.1.md)

### React Router 8.5.3 · 7.18.7

React 라우팅 라이브러리입니다.

**무엇이 바뀌었나** — 8.5.3에서는 `<RouterProvider>`의 `navigator.push()`·`replace()`가 `mask`·`flushSync`·`viewTransition` 같은 옵션을 빠뜨리지 않고 넘기도록 고쳐졌습니다. `useBlocker`가 두 번 막던 문제, 다른 라우트로 제출하는 동안 현재 `actionData`가 사라지던 문제, `session.unset()`이 flash 값을 지우지 않던 문제도 수정됐고, `download` 속성이 있는 링크 클릭은 브라우저에 맡깁니다. 두 버전 모두 `matchPath`가 선택적(`?`) 표시를 패턴당 12개까지만 받아들이도록 제한했고, 7.18.7은 `@types/react`를 선택적 peer 의존성으로 선언했습니다.

**업그레이드할 때 확인할 점** — 선택적 경로 세그먼트를 12개 넘게 쓰는 라우트 패턴이 있다면 거부되니 확인하세요. 그 밖에는 그대로 올려도 됩니다.

릴리스 공지: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.4

Rust로 만든 웹 번들러입니다.

**무엇이 바뀌었나** — Lightning CSS에 `lightDark`와 `drafts.scrollNavigationControls` 옵션이 추가됐습니다. 캐시에서 모듈을 복원할 때 `force_build`를 무시하던 문제, 추출된 CSS 모듈에 불필요한 의존성이 생기던 문제, 서버 액션이 돌려준 클라이언트 참조가 RSC 결과에서 빠지던 문제가 고쳐졌고, 트리 셰이킹과 외부 CSS `@import` 처리도 수정됐습니다. React Compiler의 source map을 유지하려고 `swc_core`를 85.0.0으로 올렸고 HMR 성능이 개선됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 영구 캐시를 쓰고 있다면 올린 뒤 한 번 캐시를 비우고 빌드해 보는 것이 안전합니다.

릴리스 공지: 없음

### Vitest 5.1.2

Vite 기반 유닛 테스트 프레임워크입니다.

**무엇이 바뀌었나** — 브라우저 모드에서 에셋과 계산된 동적 import를 목킹하지 못하던 문제, 실패 스크린숏이 인스턴스별로 저장되지 않던 문제가 고쳐졌습니다. 재시도에서 실패한 실행이 새 스냅샷을 남기던 문제, global setup 오류가 "테스트 파일 없음"으로 보고되던 문제, source map 차이로 커버리지 지표가 중복되던 문제도 수정됐습니다. `vitest related`에서는 `--changed`를 쓸 수 없게 됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. `vitest related --changed`를 쓰는 스크립트가 있다면 이번 버전부터 거부됩니다.

릴리스 공지: 없음

### Argo CD v3.6.3 · v3.5.9

Kubernetes용 GitOps 배포 도구입니다.

**무엇이 바뀌었나** — 두 라인 모두 보안 권고 7건에 대한 수정이 한 커밋으로 들어갔습니다. 권고 번호와 내용은 커밋에 적혀 있지 않아 확인하지 못했습니다. 이 밖에 Helm 저장소 추가 뒤 임시 인증서·키 파일을 지우고, API 응답에 no-cache 헤더를 붙이며, GitHub App 설치 조회를 조직 단위로 바꾸고 타임아웃을 설정할 수 있게 했습니다. 관리 중인 CRD가 바뀌면 앱을 새로 고치고, 오래된 작업 상태가 종료 요청을 덮어쓰던 문제와 Kyverno 정책의 헬스 체크도 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 보안 수정이 들어 있으니 쓰고 있는 라인의 최신 패치로 올리는 것을 권합니다. 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다.

릴리스 공지: 없음

### Biome 2.6.9

포매터와 린터를 묶은 프론트엔드 툴체인입니다.

**무엇이 바뀌었나** — 패치 버전이지만 nursery(실험 단계) 규칙이 대량으로 추가됐습니다. 테스트 코드용 규칙(`noTestGlobals`, `useTopLevelDescribe`, `useExpectToHaveLength` 등), Tailwind CSS 클래스 충돌을 잡는 `noTailwindConflictingClasses`, TanStack Query의 `queryKey` 의존성을 검사하는 `useTanstackQueryExhaustiveDependencies`, SQLite 쿼리에 값을 끼워 넣는 코드를 잡는 `noUnsafeSqliteInterpolation` 등이 들어갔습니다. Astro 파일의 스코프 분석이 좋아졌고, Markdown 파서가 `>` 뒤에 공백만 있는 줄에서 멈추던 문제와 여러 파서 패닉이 고쳐졌습니다.

**업그레이드할 때 확인할 점** — nursery 규칙은 켜야만 동작하니 그대로 올려도 됩니다. 다만 HTML·Markdown 포맷 결과가 일부 달라질 수 있어 올린 뒤 포맷 diff를 한 번 확인하세요.

릴리스 공지: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Crossplane v2.5.0 · v2.4.4 · v2.3.8 · v1.20.15

Kubernetes로 인프라를 관리하는 애드온입니다.

**무엇이 바뀌었나** — v2.5.0에서는 Composition에 삭제 정책을 둘 수 있게 됐고, 함수가 composed 리소스 삭제를 제어하는 기능이 `--enable-function-controlled-deletion` 플래그로 들어갔습니다. Composition의 `revisionHistoryLimit`으로 오래된 CompositionRevision을 정리하고, composition 함수에 선택적 자격 증명을 줄 수 있습니다. 패치 라인(v2.4.4·v2.3.8·v1.20.15)에서는 RBAC 권한 부여가 정확한 MRD 소유권을 요구하고, 권한 이름을 검증하며, 거부된 권한 요청의 규칙을 회수하도록 바뀌었습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. 패치 라인의 RBAC 변경으로 이전에는 통과하던 권한 요청이 거부될 수 있으니 올린 뒤 provider 권한을 확인하세요.

릴리스 공지: 없음

### Gradle 9.9.3

Java 빌드 도구입니다.

**무엇이 바뀌었나** — 9.9.2가 ImDisk RAM 디스크에 있는 `GRADLE_USER_HOME`에서 시작되지 않던 문제 하나를 고친 패치입니다. 9.9.1·9.9.2에서 고친 보안 취약점 수정은 그대로 포함돼 있습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [release notes](https://github.com/gradle/gradle/blob/v9.9.3/platforms/documentation/docs/src/docs/release/notes.md)

### ollama v0.40.19 (패치 2개)

로컬에서 오픈 모델을 실행하는 도구입니다.

**무엇이 바뀌었나** — v0.40.18·v0.40.19는 MLX 러너 쪽 개선이 중심입니다. Metal에서의 디코드·prefill 속도가 빨라졌고, 짧은 대화 기록 처리가 빨라졌으며, 여러 아키텍처가 텐서 도우미와 모델 설정을 공유하도록 정리됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. Apple Silicon에서 MLX 러너를 쓰는 경우에 해당하는 변경입니다.

릴리스 공지: 없음

### podman v6.2.1 · v5.8.11

컨테이너 엔진입니다.

**무엇이 바뀌었나** — v6.2.1은 `podman kube play`로 실행 권한을 주고 마운트한 ConfigMap·Secret을 Pod 시작 직후 실행하지 못하던 문제, Docker 호환 API에서 이미지 author가 비어 나오고 게이트웨이 없는 네트워크 조회가 실패하던 문제를 고쳤습니다. 두 버전 모두 secret을 쓰는 읽기 전용 컨테이너가 시작되지 않던 문제와 rootless에서 `podman exec`가 `oom_score_adj` 설정에 실패하던 문제를 수정했습니다. v5.8.11은 Windows에서 호스트가 꺼진 뒤 VM에 접속할 수 없던 문제도 고쳤습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [RELEASE_NOTES.md](https://github.com/podman-container-tools/podman/blob/v6.2.1/RELEASE_NOTES.md)

### React Native Skia v3.13.1 · v3.12.0 · v3.11.1 · v2.15.7

React Native에서 Skia 그래픽 엔진을 쓰게 해주는 라이브러리입니다.

**무엇이 바뀌었나** — 3.x에서는 `Surface.flushAsync()`와 GPU 리소스를 비우는 `Skia.purgeGpuResources()`가 추가됐고, 오프스크린 surface마다 recorder를 따로 쓰도록 바뀌었습니다. Apple 바이너리를 CocoaPods·SPM에서 GitHub 릴리스로 내려받게 됐고, 빌드 스탬프 파일 이름 때문에 App Store 제출 시 ITMS-91063 경고가 나던 문제가 v3.13.1에서 고쳐졌습니다. 2.x(v2.15.6·v2.15.7)에는 웹에서 그릴 surface가 없을 때 `SkiaSurfaceUnavailableError`를 던지고, `FontMgr` 자리에 `TypefaceFontProvider`를 받아들이는 수정이 백포트됐습니다.

**업그레이드할 때 확인할 점** — 변경 이력만 읽은 정리라 breaking change 여부는 확인하지 못했습니다. iOS 빌드에서 바이너리를 받는 위치가 바뀌었으니 사내 네트워크에서 GitHub 다운로드가 막혀 있다면 확인하세요.

릴리스 공지: 없음

### Rolldown 1.3.4

Rust로 만든 JS/TS 번들러입니다.

**무엇이 바뀌었나** — `include`/`exclude`를 받는 내장 `injectPlugin`이 추가됐고, 여러 곳에 복사되는 청크를 파일로 남기는 `maxDuplicatedSize`, 플러그인이 모듈의 실제 크기를 알려주는 `declaredModuleSize`가 들어갔습니다. `build()`에 `watch` 옵션을 넘기면 경고합니다. 코드 분할에서 JSON 모듈을 0바이트로 세던 문제, CommonJS 진입점의 `module.exports`를 덮어쓰던 문제, `resolveId`가 `this.load()`를 기다릴 때 멈추던 문제 등 버그 수정이 많습니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다. 코드 분할 수정으로 청크 구성이 조금 달라질 수 있으니 번들 결과를 비교해 보세요.

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rust 1.100.1

시스템 프로그래밍 언어입니다.

**무엇이 바뀌었나** — 1.100.0에서 불안정 기능인 `const` 버전 `Iterator` 관련 변경 때문에, 올바른 구현이 있는데도 일부 타입이 `Iterator`를 구현하지 않은 것으로 판단되던 회귀가 고쳐졌습니다.

**업그레이드할 때 확인할 점** — 1.100.0으로 올린 뒤 `Iterator` 관련 컴파일 오류가 났다면 이 버전으로 해결됩니다. 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.100.1/RELEASES.md)

### Storybook 10.6.9

UI 컴포넌트 개발 도구입니다.

**무엇이 바뀌었나** — 텔레메트리가 React Native·Astro와 목록에 없는 프레임워크의 렌더러를 감지하도록 바뀌었습니다. 이번 버전의 변경 기록은 이 하나입니다.

**업그레이드할 때 확인할 점** — 그대로 올려도 되는 릴리스입니다.

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.1

키/밸류 스토어입니다.

**무엇이 바뀌었나** — 9.2.0에서 바뀐 TLS 로딩 방식 때문에, `tls-ca-cert-file`에 만료된 루트 인증서가 남아 있으면 서버가 시작되지 않거나 TLS 설정을 적용하지 못하던 문제가 이전 방식으로 되돌려 고쳐졌습니다. forkless 저장 중 `PHGET` 크래시, IO 스레드 수를 줄일 때의 이중 unlock, 클러스터 버스 메시지 처리 중 use-after-free 같은 크래시 수정도 들어갔습니다. 업그레이드 긴급도는 MODERATE입니다.

**업그레이드할 때 확인할 점** — 9.2.0으로 올린 뒤 TLS 때문에 서버가 뜨지 않았다면 이 버전으로 해결됩니다. 같은 마이너 안의 패치라 그대로 올릴 수 있습니다.

릴리스 공지: [00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.1/00-RELEASENOTES)

### Vue Router 5.5.3 · 5.5.2

Vue.js 공식 라우팅 라이브러리입니다.

**무엇이 바뀌었나** — 5.5.3은 Node ESM 진입점에서 `__VUE_OPTIONS_API__`의 기본값을 true로 두도록 고쳤고, 실험 라우터에 `caseSensitive` 옵션을 추가했습니다. 5.5.2는 실험 API의 옛 `NavigationResult`를 제거하고, SSR 요청 사이에 data loader 컨텍스트가 섞이던 문제와 vapor 컴포넌트의 스크롤 복원 등 실험 기능 쪽 버그를 고쳤습니다.

**업그레이드할 때 확인할 점** — 실험 API의 `NavigationResult`를 쓰고 있었다면 5.5.2에서 제거됐으니 코드를 고쳐야 합니다. 정식 API만 쓴다면 그대로 올려도 됩니다.

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

변경점을 읽지 못해 본문에서 뺀 릴리스 1건(생략)은 Visual Studio Code 1.148.0입니다. 저장소 안에 읽을 수 있는 릴리스 노트가 없고 변경 이력이 500건이 넘어 정리할 수 없었습니다.

확인 실패 11개는 세션 네트워크에서 호스트가 막혀 읽지 못한 공식 사이트 기반 소스입니다. Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu, Xcode입니다.

확인 방식: npm/PyPI/git 태그 기반 (GitHub 릴리스 본문 미접근)
