---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-12-27
date: 2026-12-27
published: 2026-12-27
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/27/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Prisma 8과 Rstest 1.0이 첫 정식 버전으로 나왔고, Grafana는 여섯 라인 전체에 CVE 수정을, Hono·pnpm·ClickHouse도 보안 수정을 냈습니다.

## 이번 주 한눈에 보기

기간은 2026-12-20 ~ 2026-12-27(KST)입니다. 추적 중인 87개 패키지 가운데 26개의 새 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| astro (JavaScript 웹 프레임워크) | 7.5.3 | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | 누락·중복 CSS, 배포 간 청크 캐시, CSP 해시 수정, 증분 빌드 확장 |
| ClickHouse (컬럼형 데이터베이스) | v26.12.9.19-stable (패치 8개) · v26.8.78.4-lts (패치 8개) · v26.3.85.2-lts (패치 5개) | [있음](https://github.com/ClickHouse/ClickHouse/blob/master/CHANGELOG.md) | 26.12의 Docker 이미지·네트워크 기본값 변경, LTS의 권한 우회·크래시 수정 |
| Zed (코드 에디터) | v1.34.0 | 없음 | 워크트리 신뢰 확인 확대, 원격 실행·협업 보안 강화, Inline Assistant 제거 |
| pnpm (Node.js 패키지 매니저) | 12.31.0 | [있음](https://github.com/pnpm/pnpm/blob/v12.31.0/.changeset/changelogs/pnpm%4012.31.0.md) | lockfile만으로 `fetch --filter`, `permissions check`, HTTP 자격 증명 전송 차단 |
| Oxfmt (JS/TS 포매터) | 0.84.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | Breaking: `.svelte` 파일을 자체 포매팅 |
| 🔺 메이저 Nx (모노레포 빌드 시스템) | 24.2.1 (패치 2개) | 없음 | Angular 20·Storybook 8 지원 종료, Storybook 11·TypeScript 7.1 대응 |
| Deno (TypeScript 런타임) | v2.9.10 | [있음](https://github.com/denoland/deno/blob/v2.9.10/Releases.md) | `deno publish`·`deno pack`이 jsr CLI로 실행, EC 공개 키 검증, HTTP 파서 수정 |
| FastAPI (Python 웹 프레임워크) | 0.168.5 (패치 2개) | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | 라우트가 많은 앱의 요청 처리 2\~9배 단축(라우트 600개 벤치마크) |
| Git (분산 형상관리 도구) | v2.98.0 | [있음](https://github.com/git/git/blob/v2.98.0/Documentation/RelNotes/2.98.0.adoc) | `git history squash`, `.git-blame-ignore-revs` 자동 적용, HTTP 재시도 강화 |
| Grafana (메트릭 대시보드) | 13.4.1 · 13.3.4 · 13.2.9 · 13.1.13 · 13.0.16 · 12.4.18 | [있음](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 전 라인에 CVE 수정(CVE-2026-110329 등), 공개 대시보드 렌더링 수정 |
| Homebrew (macOS 패키지 매니저) | 7.0.22 | 없음 | cask 충돌 표시·재확인, 신뢰하지 않는 tap 제외, 내려받지 않고 bottle 검증 |
| 🔺 메이저 Omarchy (Arch Linux Hyprland 설정) | v4.6.3 (패치 2개) | 없음 | 키링 자동 복구, Surface·Zenbook 하드웨어 대응, 캡티브 포털 처리 |
| Vite (프론트엔드 빌드 도구) | 8.4.6 (패치 2개) | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | lightningcss `es2026` 타깃 지원, 표준 데코레이터 변환, 에셋 인라인 판정 수정 |
| 🔺 메이저 Hono (엣지용 웹 프레임워크) | 5.0.6 (패치 3개) · 4.13.28 | 없음 | JSX 이스케이프, `Content-Type` 처리 지연, HEAD 스트림 누수 등 보안 수정 |
| 🔺 메이저 Prisma (TS/Node.js 데이터베이스 툴킷) | 8.0.1 | [있음](https://github.com/prisma/prisma/blob/v8.0.1/CHANGELOG.md) | Prisma 8 첫 정식 릴리스, PostgreSQL은 GA·나머지 DB는 Early Access |
| vLLM (LLM 서빙) | 0.36.0 | 없음 | Qwen4 MoE·Molmo3 등 모델 추가, Rust 프런트엔드 확장, GPTQ 커널 제거 |
| Biome (프론트엔드 툴체인) | 2.6.12 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 16개 추가, `noArrayForEach` 제거, Svelte 지원 개선 |
| Jotai (React 상태 관리) | 3.1.1 | 없음 | 언마운트 때 불필요한 의존성 검사 생략 |
| Lima (Linux 가상 머신) | v2.3.2 | 없음 | 읽기 전용 마운트에 `virtiofsd --readonly` 적용, `ssh.config` 원자적 쓰기 |
| ollama (로컬 오픈 모델 실행) | v0.40.26 | 없음 | `ollama run -x`에 에이전트 런타임 추가, macOS 14 GGUF 로딩 수정 |
| React Native Skia (RN용 Skia) | v3.15.1 · v3.15.0 | 없음 | GPU 진단 API 추가, `drawSvg`→`drawSVG` 등 이름 변경, 렌더링 성능 개선 |
| Rolldown (JS/TS 번들러) | 1.6.0 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Breaking: 외부 모듈 `export *` 유지, workerd·웹 페이지 실행, `renderBundle` 훅 |
| 🔺 메이저 Rstest (Rspack 기반 테스팅 프레임워크) | 1.0.0 | [있음](https://github.com/web-infra-dev/rstest/blob/v1.0.0/website/docs/en/blog/announcing-1-0.mdx) | 첫 정식 버전, API 안정화, 0.12.6 대비 5\~16% 빠르고 메모리 절감 |
| Rust (프로그래밍 언어) | 1.101.0 | [있음](https://github.com/rust-lang/rust/blob/1.101.0/RELEASES.md) | `#[optimize]`·`profile.trim-paths` 안정화, Cargo가 `git` CLI로 가져오기 |
| 🔺 메이저 Storybook (UI 컴포넌트 개발 도구) | 11.1.0 · 11.0.8 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | TypeScript 7.1 docgen, 대형 프로젝트 사이드바 속도·유휴 메모리 개선 |
| Vue Router (Vue.js 라우팅 라이브러리) | 5.7.7 | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | 실험적 라우터에 쿼리 파서 추가, 파서 선언 경고 개선 |

## 패키지별 변경 내용

### astro 7.5.3

JavaScript 웹 프레임워크입니다.

- **CSS**
  - `client:only` 컴포넌트를 콘텐츠 컬렉션 항목에서도 import할 때 프로덕션 CSS가 빠지던 문제 수정
  - 아일랜드가 이미 불러온 스타일을 한 번 더 받던 문제 수정
  - 심볼릭 링크나 대소문자가 다른 경로에서 빌드하면 CSS가 빠지던 문제 수정
- **배포·캐시**
  - `assetQueryParams`(Vercel의 `?dpl=` 등)가 바뀌면 다른 청크를 import하는 청크의 파일 이름도 바뀌도록 수정 — 이전 배포의 캐시가 섞이지 않음
  - 지연 `import()` 청크를 두 번 내려받던 문제 수정
- **CSP**
  - `style-src`에 페이지가 실제로 쓰는 인라인 스타일의 해시만 기록
  - 미들웨어에서 `next()` 전에 부른 `context.csp` 메서드가 무시되던 문제 수정
- **`experimental.incrementalBuild`**
  - 사전 렌더링하는 페이지·엔드포인트에서 `getCacheKey()` export 지원
  - 바뀌지 않은 MDX 등 지연 콘텐츠 모듈의 컴파일 생략
- 파일 이름이 아주 긴 이미지를 최적화할 때 나던 `ENAMETOOLONG` 오류 수정
- 개발 서버 실행 중 `astro sync`·`astro build`를 돌리면 `UnknownContentCollectionError`가 나던 문제 수정

릴리스 공지: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.12.9.19-stable · v26.8.78.4-lts · v26.3.85.2-lts

컬럼형 데이터베이스입니다.

- **26.12 breaking change(기존 설정이나 코드를 고쳐야 하는 변경)**
  - 기본 서버 Docker 이미지가 셸·패키지 매니저 없는 `FROM scratch` 이미지로 바뀜 — 기존 Ubuntu 기반은 `-ubuntu` 태그 사용, `*.sh` 초기화 스크립트에는 정적 링크된 셸 마운트 필요
  - 비밀번호를 설정하지 않은 Docker 서버는 컨테이너 안 루프백에서만 수신 — 외부 접속에는 `CLICKHOUSE_PASSWORD` 등 설정 필요
  - 이름 있는 컬렉션을 쓰는 모든 경로에 `NAMED COLLECTION` 권한 필요 — 업그레이드 전에 권한 부여
  - SQL로 디스크를 정의할 때 해당 스토리지의 `SOURCES` 권한 필요
  - 동시 `BACKUP`·`RESTORE`가 기본으로 거부됨
  - `clickhouse-client`·`clickhouse-local`이 명령줄의 폐기된 설정을 거부
- **26.12 새 기능**
  - `Iceberg`·`Unity`·`Glue` 카탈로그 GA, 기본 켜짐
  - 쿼리 결과를 그래프로 그리는 `Chart` 출력 형식, `XLSX` 입출력 형식 추가
  - `Int512`·`UInt512`·`Decimal512` 타입 추가
- **LTS 보안·권한 수정**
  - (26.8) `ALTER`·`UPDATE`·`DELETE`·`TTL` 식이 읽는 열에 `SELECT` 권한을 요구 — 볼 수 없는 열을 드러내는 데 쓸 수 없음
  - `INSERT` 권한만 있는 사용자가 `additional_result_filter` 설정으로 다른 테이블을 읽을 수 있던 문제 수정
  - 다른 세션의 임시 테이블에 접근할 수 있던 문제 수정
  - (26.3) 중첩 열에 대한 `REVOKE SELECT`가 적용되지 않던 문제 수정
- **LTS 안정성 수정**
  - `DROP TABLE IF EMPTY`가 비어 있지 않은 임시 테이블을 지우던 문제 수정
  - 깊게 중첩된 `Array`를 Parquet·Avro 등으로 쓸 때 나던 서버 크래시 수정
  - (26.3) 프로젝션 이름에 NUL 바이트가 있으면 다음 `INSERT`에서 데이터 파트가 모두 지워지던 문제 수정

릴리스 공지: [CHANGELOG.md](https://github.com/ClickHouse/ClickHouse/blob/master/CHANGELOG.md) · [v26.8.77.10-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.77.10-lts.md) · [v26.3.83.10-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.3.83.10-lts.md)

### Zed v1.34.0

코드 에디터입니다.

- **보안**
  - dev container를 열거나 Markdown 미리보기의 링크를 열기 전에 워크트리 신뢰 확인
  - 대시로 시작하는 Git 브랜치 이름·리비전·커밋 참조 거부
  - 협업 게스트가 호스트의 휴지통 파일을 복원하던 요청 거부
  - RPC 메시지의 압축 해제 크기 제한
- Inline Assistant 제거
- 은퇴한 GPT-4·GPT-5·GPT-5 Mini·GPT-5 Nano·o3 모델 제거
- 외부 에이전트 스레드를 ACP 세션 포크로 복제
- 에이전트의 프로젝트 전체 검색이 심볼릭 링크를 건너뛰어 중복 결과 감소
- 워크트리를 열 때 UI가 멈추던 문제, 증분 JSON 파싱과 Copilot 편집 예측의 크래시 수정

릴리스 공지: 없음

### pnpm 12.31.0

Node.js 패키지 매니저입니다.

- **새 기능**
  - `pnpm fetch --filter`가 `pnpm-lock.yaml`만으로 동작 — Docker 빌드에서 lockfile만 복사해도 됨
  - `pnpm permissions check` 추가 — 승인 대기 중인 권한이 있으면 실패해 CI에서 감지 가능
  - `patchedDependencies.unused`·`permissions.unused`에 `prune` 값 추가 — 쓰지 않는 패치와 권한 항목을 자동 제거
  - `pnpm outdated --long`에 최신 버전이 배포된 지 얼마나 됐는지 표시
- **보안 수정**
  - 레지스트리 URL에 든 자격 증명을 다른 기기의 평문 HTTP 레지스트리로 보내지 않음
  - 셸이 해석할 수 있는 문자가 든 shebang을 `node_modules/.bin` shim에 복사하지 않음
  - 게시 시각이 빠진 버전이 하나 있으면 패키지 전체의 `minimumReleaseAge` 검사가 꺼지던 문제 수정
- **동작 변경**
  - 이름과 버전이 같은 워크스페이스 프로젝트가 둘이면 `pnpm install` 실패
  - `pnpm deploy --frozen-lockfile`이 lockfile이 없거나 맞지 않으면 실패
  - `ignoreScripts: true`이면 `pnpm run`이 `pre`·`post` 스크립트를 건너뜀
- **deprecation** — 전역 `config.yaml`의 `_auth`에서 추론한 레지스트리 경로 사용 시 경고
- `pnpm install`의 최대 메모리 사용량 감소

릴리스 공지: [pnpm@12.31.0.md](https://github.com/pnpm/pnpm/blob/v12.31.0/.changeset/changelogs/pnpm%4012.31.0.md)

### Oxfmt 0.84.0

JS/TS 포매터입니다.

- `.svelte` 파일을 자체적으로 포매팅 — breaking change로 분류되어 포매팅 결과가 달라질 수 있음

릴리스 공지: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### 🔺 메이저 Nx 24.2.1 · 24.2.0

모노레포 빌드 시스템입니다.

- **breaking change**
  - Angular 20 지원 종료
  - Storybook 8 지원 종료
- **새 기능**
  - Storybook 11, Angular 22.3, webpack-dev-server 6 지원
  - TypeScript 7.1 API에 맞게 내부 호출 변경
  - Playwright 브라우저·Cypress 바이너리 설치 태스크를 자동 추론
  - `nx watch`에 `--exclude-files`·`--include-files` 추가
  - `NX_NATIVE_EXPERIMENT`로 켜는 Rust 태스크 오케스트레이터·데몬 클라이언트 추가(실험)
- **deprecation** — `tsgo` 컴파일러 옵션
- 프로젝트 패턴과 맞는 프로젝트가 없으면 `run-many`가 실패하도록 변경
- `brace-expansion`(GHSA-6jwq-xf8q-xcwh)·`happy-dom`·Next.js 등 보안 권고가 나온 의존성 갱신
- **24.2.1** — `create-nx-workspace`에서 Nx Cloud CI 선택지 제공

릴리스 공지: 없음

### Deno v2.9.10

TypeScript 런타임입니다.

- `deno publish`·`deno pack`이 jsr CLI를 실행하도록 변경
- WebCrypto가 가져오는 raw EC 공개 키를 검증
- 해제된 HTTP 파서가 파이프라인 요청을 계속 전달하던 문제 수정
- `node:vm`에서 사용자가 넘긴 `cachedData` 무시
- 캐시·lockfile 키가 `url` 라이브러리 2.5.9에서도 그대로 유지되도록 수정

릴리스 공지: [Releases.md](https://github.com/denoland/deno/blob/v2.9.10/Releases.md)

### FastAPI 0.168.5 · 0.168.4

Python 웹 프레임워크입니다.

- **0.168.5** — 라우팅 성능 개선, 코드 수정 불필요
  - 라우트 600개 로컬 벤치마크에서 요청 처리 속도 2\~9배, 앱 생성 뒤 첫 요청은 최대 100배
  - 요청 경로와 접두사가 맞지 않는 라우터를 건너뜀
  - 포함된 라우트의 핸들러를 필요할 때 생성
- **0.168.4** — 포함된 라우터의 `repr()`과 동등 비교에서 라우트 캐시 제외

릴리스 공지: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Git v2.98.0

분산 형상관리 도구입니다.

- **새 기능**
  - 실험적 `git history`에 여러 커밋을 하나로 합치는 `squash` 하위 명령 추가, 커밋 서명 옵션 지원
  - `git blame`이 저장소의 `.git-blame-ignore-revs`를 기본 무시 목록으로 자동 사용
  - `@{push}`의 줄임 표기 `@{p}` 추가
  - `includeIf`로 호스트 이름에 따라 설정을 나눠 불러오기
  - `git ls-remote --show-object-format` 추가
  - `hook.<event>.enabled`로 기존 훅 디렉토리의 훅도 끄기 가능
- **이름·기본값 변경**
  - `credentialStore.lockTimeoutMS`가 `credentialStore.lockTimeout`으로 바뀜
  - `git repo info`의 키가 `references.format`에서 `references.storageFormat`으로 바뀜
  - `http.retryAfter` 기본값이 10초로 바뀌고, 재시도 간격이 점점 늘어남
- **성능**
  - `git status`가 인덱스를 쓸 때만 잠금 획득
  - `fetch.writeCommitGraph`가 새로 받은 커밋만으로 커밋 그래프 갱신
- **수정**
  - 도달 가능·불가능 reflog의 기본 만료 기간이 서로 바뀌어 있던 회귀 수정
  - 닫은 packfile의 캐시가 남아 데이터가 손상될 수 있던 문제 수정
  - `git repack --drop-filtered --dry-run`이 실제로 pack을 다시 만들고 지우던 문제 수정
- Git이 보장하는 보안 경계를 설명하는 `gitsecurityboundary(7)` 문서 추가

릴리스 공지: [2.98.0.adoc](https://github.com/git/git/blob/v2.98.0/Documentation/RelNotes/2.98.0.adoc)

### Grafana 13.4.1 · 13.3.4 · 13.2.9 · 13.1.13 · 13.0.16 · 12.4.18

메트릭 대시보드입니다.

- **보안 수정**
  - 여섯 라인 공통 — CVE-2026-110329, CVE-2026-130388, CVE-2026-130389, CVE-2026-142621
  - 13.x 다섯 라인 — CVE-2026-119063, CVE-2026-130404
  - 13.3.4·13.2.9·13.1.13·13.0.16 — CVE-2026-111023
  - 13.1.13·13.0.16·12.4.18 — CVE-2026-111019
  - 13.4.1 — CVE-2026-111006
- 다른 조직의 공개 대시보드가 렌더링되지 않던 문제 수정(13.4.1·13.3.4·13.2.9)
- **13.4.1**
  - 상수 변수가 자기 자신을 참조하면 나던 크래시 수정
  - v0·v1 대시보드 갱신에서 v2 스펙 거부
  - Git Sync가 파일의 사용자 어노테이션을 유지하고, 무시한 어노테이션을 보고
- **13.3.4** — 정의되지 않은 플래그를 조회하면 OpenFeature 엔드포인트가 404 반환
- **13.2.9** — Azure Monitor에서 네임스페이스를 고른 뒤 Batch API를 건너뛰던 문제 수정

릴리스 공지: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.22

macOS 패키지 매니저입니다.

- **cask**
  - `brew info`에 cask 충돌과 서드파티 tap 표시
  - 설치 직전에 충돌을 다시 확인하고, 삭제 전에 의존하는 cask를 확인
  - 업그레이드 롤백 시 명령 래퍼 복원
- **신뢰·검증**
  - 검색의 유사 이름 후보에서 신뢰하지 않는 항목 제외
  - bottle을 내려받지 않고도, 캐시된 bottle은 오프라인에서도 검증
  - `gist-logs`가 실제 로그 파일만 업로드
- 병렬 다운로드 중 Ctrl-C를 누르면 중단
- 서비스 정의를 설치된 버전 기준으로 사용
- Linux에서 컴파일 시 immediate binding 활성화

릴리스 공지: 없음

### 🔺 메이저 Omarchy v4.6.3 · v4.6.2

Arch Linux Hyprland 설정입니다.

- **v4.6.2**
  - 깨진 Omarchy·Arch 키링을 업데이트 중에 복구
  - Surface Pro 12·Surface Laptop 8·ASUS Zenbook A14·Radxa Orion O6 등 하드웨어 지원 추가
  - 캡티브 포털 로그인 브라우저를 격리하고 그동안 Tailscale DNS 일시 중지
  - AUR 업데이트를 로컬에서 빌드한 외부 패키지로 제한
  - 메모리 부족 시 유휴 브라우저 대신 폭주한 앱을 종료
  - Apple Silicon에서 `ollama-vulkan` 선택
  - `omarchy` 명령들이 잘못된 인자를 거부하고 `--help` 사용법 출력
- **v4.6.3**
  - Hermes를 1.x 릴리스의 설치 프로그램으로 설정
  - Intel BE211·Qualcomm QCC2072에서 Wi-Fi 절전 끔

릴리스 공지: 없음

### Vite 8.4.6 · 8.4.5

프론트엔드 빌드 도구입니다.

- **8.4.6**
  - 개발 서버에서 표준 데코레이터를 기본으로 변환
  - import·export가 없는 파일에 `require()`를 주입하지 않도록 수정
  - 설정 병합 시 `preview.allowedHosts`의 `true` 유지
  - 에셋 인라인 판정과 빌드 URL 캐시 수정
  - bundled dev에서 갱신 뒤 접속한 페이지가 변경을 놓치던 문제 수정
- **8.4.5**
  - lightningcss에 `es2026` 빌드 타깃 지원
  - watch 모드 오류 시 빌드 결과를 닫도록 수정
  - 개발 모드에서 동적 import 변수 변환의 소스맵 활성화
  - HTML 빌드의 엔트리 청크 탐색 속도 개선

릴리스 공지: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### 🔺 메이저 Hono 5.0.6 · 5.0.5 · 5.0.4 · 4.13.28

엣지용 웹 프레임워크입니다.

- **보안 수정(5.0.5·4.13.28)**
  - `hono/jsx/dom/server`의 `renderToReadableStream`에 Promise를 루트로 넘기면 문자열이 이스케이프되지 않던 문제 수정
  - 닫히지 않은 따옴표가 긴 `Content-Type`을 검증할 때 처리가 오래 걸리던 문제 수정
  - HEAD 요청에서 GET 응답의 스트림을 취소하지 않던 문제 수정
- **5.0.5**
  - `Suspense`·`ErrorBoundary` 스크립트의 `scriptNonce` 이스케이프
  - SSG가 출력 디렉토리 밖을 가리키는 파일 심볼릭 링크로 쓰지 않도록 수정
  - 서명된 쿠키가 표준 형식의 base64 서명만 허용
  - method-override가 HEAD·OPTIONS 요청을 바꾸지 않음
- **5.0.6**
  - 끝의 슬래시 여러 개를 리다이렉트 한 번에 제거
  - `etag` 미들웨어가 서버 전송 이벤트의 종료를 기다리지 않음
  - SSG가 정규식 파라미터 라우트의 파일을 생성
  - AWS Lambda에서 반복된 ALB 요청 헤더를 쉼표로 합침
- **5.0.4** — 프록시가 최종 요청에서 `Expect`·`Connection` 헤더 제거, 목록 갱신 시 포커스 유지

릴리스 공지: 없음

### 🔺 메이저 Prisma 8.0.1

TS/Node.js 데이터베이스 툴킷입니다.

- Prisma 8의 첫 정식 릴리스 — `8.0.0`은 없고, 코드는 `8.0.0-rc.30`과 같음
- **지원 수준**
  - GA(정식 지원): PostgreSQL과 pgvector·PostGIS 등 대부분의 확장
  - Early Access(버전마다 바뀔 수 있음): MongoDB·MySQL·MariaDB·SQLite·Supabase, 버전은 `8.0.1-ea.0`
- **설치·업그레이드**
  - 새 프로젝트는 `prisma orm init`으로 시작
  - Prisma 7에서 올릴 때는 별도 마이그레이션 가이드 적용
  - `rc.29` 이하에서는 `rc.30`을 거쳐 순서대로 업그레이드하고, `package.json` 항목은 직접 수정
  - ParadeDB 사용자는 이 릴리스용 확장이 나올 때까지 `8.0.0-rc.29` 유지
- **`rc.30`에서 들어온 주요 변경**
  - 필터 값이 `undefined`이거나 조건 없는 쓰기를 거부 — 값이 빠져 전체 행이 삭제·수정되던 일을 차단
  - PostgreSQL 확장은 확장 패키지가 아니라 애플리케이션이 선언
  - `lints()`·`budgets()` 미들웨어, `.defaultSql()` 제거
  - pgvector HNSW·IVFFlat 인덱스, `pg_trgm` 유사도 검색, `ltree` 지원 추가
- Prisma 7은 이번 릴리스부터 18개월 동안 수정 제공

릴리스 공지: [CHANGELOG.md](https://github.com/prisma/prisma/blob/v8.0.1/CHANGELOG.md)

### vLLM 0.36.0

LLM 서빙 엔진입니다.

- **모델** — Qwen4 MoE, Molmo3, Ergo, OmniEVIE-4B, Cohere Transcribe 2.0, Alpamayo 2 Edge 지원 추가
- **Rust 프런트엔드**
  - `/v1/messages`, 빔 서치, `/v1/responses`의 클라이언트 실행 도구 검색 지원
  - gRPC의 Render 서비스 제거
- **보안** — 외부에서 디코딩한 멀티모달 피처 검증, 중첩 체크포인트 이름 매칭에 상한 추가
- **KV 캐시** — 디코드 쪽에서 읽어 가는 `MooncakePullConnector` 추가, 계층별 전송 선택 지원
- `--release-weight-page-cache` 추가 — 로딩이 끝난 체크포인트의 페이지 캐시 해제
- `gptq_gemm`·`ExllamaLinearKernel` 커널 제거
- **deprecation** — `LLM(chat_template=...)` 대신 `ChatTemplateConfig` 사용

릴리스 공지: 없음

### Biome 2.6.12

프론트엔드 툴체인입니다.

- **nursery(실험 단계) 규칙 추가**
  - JavaScript: `noArrayReverse`, `noDeclarationsBeforeEarlyExit`, `noDuplicateLogicalOperands`, `noExcessiveNestedCalls`, `noMisleadingLineBreaks`, `noMismatchedAccessorTypes`, `noMismatchedArraySpreadFallback`, `useAsyncPromiseFunction`
  - 프레임워크·HTML·테스트: `useVueExpose`, `noSolidEarlyReturn`, `useSvgViewBox`, `useFormMethod`, `usePlaywrightWebFirstAssertions`
  - GitHub Actions: 워크플로·job·step에 이름을 요구하는 규칙 3개
- nursery 규칙 `noArrayForEach` 제거 — `biome migrate --write`로 `noForEach`로 교체
- `useShorthandFunctionType`의 자동 수정을 unsafe로 변경 — 선언 병합이 깨질 수 있음
- Svelte 블록·속성 포매팅과 이름 해석 개선, Vue·Svelte·Astro 규칙의 오탐 수정
- 진단을 출력할 때의 메모리 사용량 감소

릴리스 공지: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Jotai 3.1.1

React 상태 관리 라이브러리입니다.

- 무효화되지 않은 atom을 언마운트할 때 대기 의존성 검사를 생략해 성능 개선

릴리스 공지: 없음

### Lima v2.3.2

Linux 가상 머신 도구입니다.

- QEMU에서 쓰기 불가 마운트의 `virtiofsd`를 `--readonly`로 실행
- `ssh.config`를 원자적으로 쓰고 동적 SSH 주소를 기록
- 인스턴스를 복제하거나 이름을 바꿀 때 디렉토리 권한 유지
- Alpine 3.25 템플릿 추가, k8s 템플릿의 Kubernetes를 1.38로 고정
- nerdctl 2.4.5로 갱신

릴리스 공지: 없음

### ollama v0.40.26

로컬 오픈 모델 실행 도구입니다.

- **`ollama run -x`(실험)**
  - 도구를 쓰는 에이전트 런타임 추가 — 셸 명령은 승인 필요
  - 채팅을 JSON으로 저장하고 불러오기
  - `--x-auto-verify`로 도구 호출 뒤 같은 모델이 결과를 점검
- macOS 14에서 GGUF 모델이 로드되지 않던 문제 수정
- Muse Glimmer 도구 호출 파서 개선
- OpenAI 호환 API가 빈 도구 호출 인자를 허용
- 보이는 GPU가 없으면 MLX 러너의 CUDA 시작을 거부

릴리스 공지: 없음

### React Native Skia v3.15.1 · v3.15.0

React Native용 Skia 그래픽 라이브러리입니다.

- **v3.15.0 새 기능**
  - `CanvasRef.getStats()`로 프레임 시간·서피스 메모리 확인
  - `Skia.getGpuCapabilities()`·`Skia.getGpuErrors()`·`Skia.gpu.isFallbackAdapter` 추가
- **v3.15.0 이름 변경**
  - `SkCanvas.drawSvg`가 `drawSVG`로 바뀜
  - 변환 헬퍼의 `2D`·`3D`, API 이름의 `GPU`·`ID`·`JSI` 표기를 대문자로 통일
- **v3.15.0 수정**
  - `Symbol.dispose`로 네이티브 객체 해제
  - `Float32Array` uniform·typed array 뷰·소수 인자를 네이티브가 잘못 읽던 문제 수정
  - `useImage`·`useFont`가 이전 소스의 로드 결과를 무시하도록 수정
- **v3.15.1**
  - 커밋이 바꾼 노드만 기록하고 프로퍼티를 내용으로 비교해 성능 개선
  - Android TextureView에서 가장 높은 화면 주사율 요청

릴리스 공지: 없음

### Rolldown 1.6.0

JS/TS 번들러입니다.

- **breaking change** — CJS·IIFE·UMD 출력에서 엔트리의 `export * from '<외부 모듈>'`을 유지
- **새 기능**
  - workerd와 웹 페이지에서 Rolldown 실행 지원
  - `renderBundle` 훅 추가
  - 경고·로그·빌드 요약을 끄는 CLI `--silent` 옵션 추가
- **수정**
  - CommonJS의 `.default`·`this` 접근과 트리 셰이킹 판정 수정 다수
  - 상속한 tsconfig가 바뀌면 다시 빌드
  - 내용이 다른 파일이 같은 `fileName`으로 출력되면 경고
  - 빌드가 실패해도 경고를 보고
- 소스맵·모듈 AST 처리의 복사를 줄여 메모리 사용 개선

릴리스 공지: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 메이저 Rstest 1.0.0

Rspack 기반 테스팅 프레임워크입니다.

- **안정화** — 핵심 테스트 기능, JavaScript API, Reporter API가 정식 지원으로 전환
- **성능(0.12.6 대비)**
  - 대표 벤치마크에서 실행 시간 5\~16% 감소
  - jsdom 테스트의 최대 메모리 30% 이상 감소
- **브라우저 모드**
  - 헤드리스·헤드 모드 기본 뷰포트를 1280x720으로 통일
  - `frameLocator`·`contentFrame`, 사용자 정의 브라우저 명령 지원
  - AI 에이전트 환경과 디스플레이 없는 Linux에서 `browser.headless` 기본값이 true
- **breaking change**
  - Rspack 런타임 모드를 기본으로 사용
  - `browser.browser`·`--browser.name` 옵션 제거
  - `setTickMode`가 `setTimerTickMode`로 바뀜
- 에이전트 환경에서 Markdown 리포터를 자동 사용
- `.only`를 거부하는 `allowOnly` 옵션, `--color`·`--no-color` 플래그 추가

릴리스 공지: [announcing-1-0.mdx](https://github.com/web-infra-dev/rstest/blob/v1.0.0/website/docs/en/blog/announcing-1-0.mdx)

### Rust 1.101.0

프로그래밍 언어입니다.

- **언어·컴파일러**
  - `#[optimize]` 속성 안정화 — 함수별로 `size`·`speed`·`none` 최적화 지정
  - `#[inline(always)]`와 `#[target_feature]`를 함께 사용 가능
  - WebAssembly `wide-arithmetic` 타깃 기능 안정화
  - `let _ = ...`로 `DropGuard`를 버리는 코드를 잡는 `let_underscore_drop_guard` lint 추가
- **안정화된 API** — `String::into_chars`, `Vec::try_remove`, 슬라이스의 `split_once`·`rsplit_once`, `sync::SyncView` 등
- **Cargo**
  - `profile.trim-paths` 안정화 — 빌드 결과물에 든 절대 경로를 정리
  - `build.profile`·`install.profile` 설정 추가 — 기본 프로필 지정
  - `git`이 설치돼 있으면 기본으로 `git` CLI를 써서 가져옴
- **호환성**
  - 제거하면 문법이 깨지는 식에 붙은 `#[cfg]`를 거부
  - `cargo run`에 `OUT_DIR` 환경 변수가 새지 않음 — 이 값에 기대던 코드는 수정 필요
  - 외부 LLVM 최소 버전이 22로 올라감
  - `std::vec::from_elem` deprecated — `vec![x; n]` 사용

릴리스 공지: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.101.0/RELEASES.md)

### 🔺 메이저 Storybook 11.1.0 · 11.0.8

UI 컴포넌트 개발 도구입니다.

- **11.1.0**
  - React·Svelte docgen이 TypeScript 7.1 지원 — `init`·`upgrade`가 설정
  - 접힌 폴더의 사이드바 행을 만들지 않아 항목 2만 개 기준 첫 표시 3.2초→1.3초
  - 유휴 상태의 Vitest 러너를 종료하고 개발 서버 메모리 사용량 감소
  - Angular 22에서 비동기 스토리 갱신이 다시 렌더링되도록 수정
  - Web Components 코드 스니펫 형식 설정 추가
  - `upgrade` 명령이 `dryRun` 옵션을 따르도록 수정
- **11.0.8**
  - docgen이 빌드의 컴포넌트를 한 번에 추출하고 tsconfig의 `customConditions`를 따름 — 실험적 docgen 제공자를 구현한 프레임워크는 마이그레이션 필요
  - TanStack의 Link·Navigation 목 제거

릴리스 공지: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.7.7

Vue.js 라우팅 라이브러리입니다.

- **실험적 라우터**
  - 쿼리 파서 추가, `addParams`·`compileQueryMatcher`에서도 지원
  - 그룹을 넘어 index 링크의 활성 상태 유지
  - `$parsers` 밖에 선언한 쿼리 파서에 경고
- **unplugin** — 알 수 없는 쿼리 파서에 경고하고, 없는 파서는 선언한 라우트에서 한 번만 보고
- Vapor `RouterView`에 `class`·`style`·`key` 타입 허용

릴리스 공지: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## 마무리

Git 2.98은 Git 3.0을 준비하는 릴리스 가운데 끝에서 세 번째로 예정된 버전입니다. Rust는 `std::vec::from_elem`을 이후 릴리스에서 제거할 계획이고, Cargo의 내장 Git 지원도 앞으로 완전히 없앨 수 있다고 예고했습니다. Rstest는 대형 프로젝트의 속도와 메모리를 계속 개선하면서 번들 방식과 동적 로딩의 결합을 살펴볼 계획입니다.
