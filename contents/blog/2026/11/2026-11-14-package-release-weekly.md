---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-11-14
date: 2026-11-14
published: 2026-11-14
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/14/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Node.js가 26·24·22 세 LTS 라인에 HTTP/2·TLS 관련 High 등급 CVE 여러 건을 고친 보안 릴리스를 냈고, Grafana(CVE 6건)·Gradle(Critical 등급 포함 보안 권고 3건)·Podman(CVE 3건)도 보안 수정을 냈습니다. Rust 1.100.0은 never 타입(`!`)과 커스텀 할당자(allocator) API를 안정화했고, Kyverno 1.20.0은 레거시 `kyverno.io` 정책 엔진을 제거했습니다.

## 이번 주 한눈에 보기

기간은 2026-11-07 ~ 2026-11-14(KST)이며, 추적 중인 87개 패키지 가운데 35개의 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| Node.js | v26.13.1 · v24.22.3 · v22.23.5 (모두 LTS) | [있음](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md) | HTTP/2·TLS 보안 수정(CVE 다수, High 포함) |
| astro | 7.4.12 (패치 5개) | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | `security.allowedDomains` 헤더 검증 강화, 빌드 메모리 절감 |
| Zed | v1.28.1 · v1.28.0 | 없음 | 에이전트 압축 과금 수정, 워크트리 선택기 브랜치 검색 |
| pnpm | v12.21.0 · v12.20.0 · v12.19.0 · v11.28.12 | 없음 | peer 해석 수정 다수, 위험한 `PNPM_HOME` 거부 |
| 🔺 메이저 Electron | v45.3.2 (패치 3개) · v44.11.3 (패치 4개) · v43.8.10 (패치 3개) | 없음 | 폐지된 eMudhra 중간 인증서 차단, 종료 전 쿠키 저장 |
| Oxfmt | v0.78.0 | 없음 | Less 출력 수정, Astro 안 TS를 TSX로 포맷 |
| Oxlint | v1.93.0 | 없음 | `--fix`로 쓰지 않는 `oxlint-disable` 제거 |
| 🔺 메이저 TinyBase | v10.1.0 | [있음](https://github.com/tinyplex/tinybase/blob/main/site/guides/20_releases.md) | WsServer 클라이언트 권한 부여, 동기화 데이터 절감 |
| Next.js | v16.4.6 | 없음 | 라우트 핸들러 응답 자동 압축, Turbopack GC 수정 |
| 🔺 메이저 Nx | 24.0.6 · 23.3.2 | 없음 | 임시·캐시 디렉토리 권한 축소, 태스크 출력 유실 수정 |
| FastAPI | 0.162.7 (패치 7개) | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | Python 3.10 지원 중단(breaking), 취소 시 의존성 정리 수정 |
| Grafana | 13.3.1 · 13.2.6 · 13.1.10 · 13.0.13 | [있음](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 보안 수정 CVE 6건 |
| Homebrew | 7.0.13 | 없음 | `uninstall` dry-run 옵션 추가 |
| Vite | v8.3.8 (패치 2개) · v8.2.6 · v8.1.7 · v7.3.8 · v6.4.6 | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | 가상 모듈 id 이스케이프, CSS·Windows 수정 |
| Angular | 22.2.6 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | 메모리 누수·hydration·forms·router 수정 |
| ESLint | v10.15.0 | [있음](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | 규칙 검사 범위 확대, `minimatch` CVE 회피 |
| Hono | v4.13.18 (패치 2개) | 없음 | JSX 속성값 이스케이프, 쿠키 접두사 검사 수정 |
| Kyverno | v1.20.0 | 없음 | 레거시 정책 엔진 제거, OCI CLI 명령 추가 |
| Prettier | 3.10.0 · 3.10.1 | [있음](https://github.com/prettier/prettier/blob/main/website/blog/2026-11-11-3.10.0.md) | 공식 플러그인 `@prettier/plugin-yuku`, Flow 신문법 |
| Rspack | v2.3.2 | 없음 | 사용하지 않는 export의 동적 import 제거, 메모리 절감 |
| Turborepo | v2.11.11 | 없음 | `turbo query`에 태스크 해시·로그 노출, `NO_PROXY` 존중 |
| Visual Studio Code | 1.146.0 · 1.145.3 | 없음 | MCP·워크스페이스 신뢰 보안 강화, `/automate` 스킬 |
| Biome | v2.6.7 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 대거 추가, 플러그인 `semantic()` 제거 |
| Dragonfly | v2.5.4 | 없음 | 매니저 JWT 쿠키 HttpOnly, 프리히트 요청 검증 강화 |
| Go | go1.27.4 · go1.26.11 | 없음 | cgo·링커 플래그 검증 강화, HTTP/1 서버 크래시 수정 |
| Gradle | 9.9.1 · 8.14.7 | [있음](https://github.com/gradle/gradle/blob/v9.9.1/platforms/documentation/docs/src/docs/release/notes.md) | 보안 권고 3건(Critical 9.3 포함) |
| Jotai | v3.0.2 | 없음 | 의존성 제거 시 언마운트, `freezeAtom` 순환 참조 처리 |
| ollama | v0.40.16 | 없음 | Claude Code 연동 수정, Windows ARM64 CUDA 13.5 |
| Podman | v6.2.0 · v5.8.10 | [있음](https://github.com/podman-container-tools/podman/blob/v6.2.0/RELEASE_NOTES.md) | CVE 3건, `push --platform`, WSL systemd |
| React Native Skia | v3.10.1 · v3.10.0 · v3.9.2 | 없음 | Skia m158, `drawShapes` 추가, 렌더 스레드 수정 |
| Rolldown | v1.3.2 (패치 2개) · v1.2.19 · v1.1.8 · v1.0.5 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | 오류 스텁 이스케이프, CJS `__dirname` 제공 |
| Rust | 1.100.0 | [있음](https://github.com/rust-lang/rust/blob/1.100.0/RELEASES.md) | never 타입·커스텀 할당자 안정화 |
| Storybook | v10.6.7 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | 프리릴리스 커뮤니티 프레임워크 init 지원 |
| Terraform | v1.17.2 | [있음](https://github.com/hashicorp/terraform/blob/v1.17.2/CHANGELOG.md) | `destroy=false` 순환 참조 수정 |
| Vue Router | 5.5.1 · 5.5.0 · 4.6.5 | [있음](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | 스크롤 위치를 sessionStorage에 저장, 실험 API breaking |

## 패키지별 변경 내용

### Node.js v26.13.1 · v24.22.3 · v22.23.5

자바스크립트 런타임입니다.

- **High 등급 보안 수정**
  - HTTP/2 스트림을 정리할 때 헤더·버퍼를 놓치거나 nghttp2가 버린 스트림을 감지하지 못하던 문제
  - 빈 쓰기로 HTTP 파서가 중첩 실행되던 문제
  - TLS 세션 재개·재협상으로 SNI가 바뀌거나 mTLS에서 재개가 허용되던 문제
  - 원격에서 TLS 서버를 죽일 수 있던 문제 (26·24 라인)
- **Medium·Low 등급 보안 수정**
  - ALTSVC 버퍼 오버플로
  - 잘못된 프록시 URL 오류 메시지에 자격 증명이 노출되던 문제
  - 권한 모델에서 재귀 `fs.watch`가 거부된 하위 경로를 드러내던 문제
- v26.13.1은 'Lithium' LTS 라인으로 표기

릴리스 공지: [CHANGELOG_V26](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md)

### astro 7.4.12

JavaScript 웹 프레임워크입니다.

- **7.4.12** — 빌드 중 콘텐츠 컬렉션 메모리 사용 감소
- **7.4.11**
  - `security.allowedDomains`가 `X-Forwarded-Proto`·`X-Forwarded-Host`·`X-Forwarded-Port`를 따로 검사하지 않고 한 항목 안에서 함께 검사 — 항목에 포트·프로토콜이 명시돼 있지 않으면 전달 헤더 값이 적용되지 않을 수 있음
  - `ftp`·`ws` 같은 HTTP(S)가 아닌 프로토콜 값을 받아들이던 문제 수정
  - `astro build`가 Vite `build.license` 파일을 지우던 문제 수정
  - 잘못된 퍼센트 인코딩 경로가 500 대신 400을 반환하도록 수정
- **7.4.9** — `strictDynamic` CSP에서 번들 스크립트가 막히던 문제 수정

릴리스 공지: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### Zed v1.28.1 · v1.28.0

Rust로 만든 빠른 코드 에디터입니다.

- 에이전트의 대화 압축(compaction)이 캐시되지 않은 입력 토큰으로 과금되던 문제 수정
- ACP v2에서 백그라운드 작업 지원
- 워크트리 선택기가 브랜치 이름으로도 검색
- 하위 메뉴·팝오버가 공간이 있는 쪽으로 열림
- 기본 셸이 Nushell인 Windows SSH 원격 문제 수정
- Vim visual-block 멈춤 수정
- 문서 색상 인레이 중복 문제 수정

릴리스 공지: 없음

### pnpm v12.21.0 · v12.20.0 · v12.19.0 · v11.28.12

Node.js 패키지 매니저입니다.

- **peer 의존성 해석 수정**
  - 반복 install에서 필요한 peer 고정값이 흔들리던 문제
  - 의존성 순환·다이아몬드 구조에서 peer 제공자를 잃던 문제
  - 동일하게 해석된 peer 중복 문제
- 안전하지 않은 `PNPM_HOME` 값 거부
- Linux·macOS에서 PowerShell을 셸로 쓰는 setup 지원
- 레지스트리 서버 `pnpr` 쪽 기능 확대 (토큰 수명, 감사 기록 등)

릴리스 공지: 없음

### 🔺 메이저 Electron v45.3.2 · v44.11.3 · v43.8.10

웹 기술로 데스크톱 앱을 만드는 플랫폼입니다.

- **세 라인 공통**
  - 폐지된 eMudhra RSA 중간 인증서 차단
  - 로더 재시작 사이 webRequest 리다이렉트를 제한해 크래시 방지
- **45.x**
  - 종료 전 쿠키 저장소를 디스크에 기록
  - 확장 프로그램에서 `chrome.storage.managed` 지원
  - 업로드 본문 스트림 오류 시 `net.fetch`를 reject
- **44.x** — Windows용 `Menu.setHighlightColors()` 추가

릴리스 공지: 없음

### Oxfmt v0.78.0

Rust로 만든 JS/TS 포매터입니다.

- Astro 파일 안의 TypeScript를 TSX로 포맷
- Less의 `~` 이스케이프·`%` 선택자 출력 수정
- JSDoc 기본값의 `*` 접두사와 줄 끝 처리 수정
- 공백뿐인 TOML·빈 GraphQL 문서 처리 수정
- Less·Astro 파일 포맷 결과가 달라질 수 있음

릴리스 공지: 없음

### Oxlint v1.93.0

Rust로 만든 JS/TS Linter입니다.

- `--fix`가 쓰이지 않는 `oxlint-disable` 주석을 제거
- `react/exhaustive-deps`가 불필요한 의존성 제거를 제안
- `promise/prefer-catch`에 제안 수정 추가
- `unicorn/no-useless-undefined`·`eslint/no-lone-blocks` 등 여러 규칙의 오탐·패닉 수정

릴리스 공지: 없음

### 🔺 메이저 TinyBase v10.1.0

로컬 우선 앱용 리액티브 데이터 스토어입니다.

- `createWsServer`에 `authorize`·`canWriteCell`·`canWriteValue` 함수를 넘길 수 있음 — 어떤 클라이언트가 어떤 경로를 쓰고 무엇을 쓸 수 있는지 서버가 결정
- 동기화가 보내는 데이터 양이 크게 감소
- 재접속 후 수렴·저장 중 로드 등 안정성 수정 다수
- `persister-postgres`는 Postgres.js v4 이상, `schematizer-effect`는 Effect v4 이상 필요 — 두 라이브러리 자체에도 API 변경이 있음 (`sql.array()` 제거, `Schema.Union` 인자 형태 등)

릴리스 공지: [Releases 가이드](https://github.com/tinyplex/tinybase/blob/main/site/guides/20_releases.md)

### Next.js v16.4.6

서버렌더링 React 프레임워크입니다.

- 이미 압축되지 않은 라우트 핸들러 응답을 자동으로 압축
- Turbopack GC 관련 수정
- `create-next-app`의 Tailwind 버전을 4.3.3으로 고정

릴리스 공지: 없음

### 🔺 메이저 Nx 24.0.6 · 23.3.2

모노레포 빌드 시스템입니다.

- 임시 설치·캐시·데이터 디렉토리를 현재 사용자만 접근할 수 있게 변경
- 명령 종료 직전에 쓴 run-commands 출력이 사라지던 문제 수정 (23.3.2도 태스크 출력 flush 수정)
- 타깃이 자체 입력을 지정할 때 package.json 스크립트 본문을 해시에 포함 — 해시 계산이 바뀌어 첫 실행에서 캐시가 무효화될 수 있음
- `bun`·`bun:` import를 내장 모듈로 취급
- stories·Storybook 설정이 바뀌면 `build-storybook`을 다시 빌드

릴리스 공지: 없음

### FastAPI 0.162.7

Python 웹 프레임워크입니다.

- **0.162.7 · 0.162.5** — 요청이 취소됐을 때 동기·비동기 `yield` 의존성의 정리 코드가 제대로 실행되지 않던 문제 수정
- **0.162.6** — Python 3.10 지원 중단 (breaking change)
- **0.162.4** — 런타임에 AnyIO 4.1.0 이상 필요
- **0.162.3** — Python 3.15 지원 추가

릴리스 공지: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 13.3.1 · 13.2.6 · 13.1.10 · 13.0.13

메트릭 대시보드입니다.

- **보안 수정 (네 라인 공통)** — CVE-2026-102589, CVE-2026-107509, CVE-2026-110992, CVE-2026-111024, CVE-2026-13721, CVE-2026-14242
- **13.3.1**
  - 2026년 시간대 변경 반영
  - Provisioning 저장소 URL 변경 허용

릴리스 공지: [CHANGELOG](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.13

macOS 패키지 매니저입니다.

- `brew uninstall`에 dry-run 옵션 추가 — 지우기 전에 unlink·autoremove 대상을 미리 확인
- outdated 보고에서 비활성화된 패키지를 건너뜀
- `bundle`이 탭을 명시한 formula·cask를 존중
- 잘못된 alias 영수증 처리

릴리스 공지: 없음

### Vite v8.3.8 · v8.2.6 · v8.1.7 · v7.3.8 · v6.4.6

프론트엔드 빌드 도구입니다.

- **v8.3.8**
  - `build.cssCodeSplit: false`일 때 CSS 엔트리를 거부
  - inline worker가 참조한 자산을 번들 dev 모드에서 내보냄
  - sass를 파일마다가 아니라 한 번만 import해 속도 개선
- **8.x 라인** — 11월 9일에 나온 Rolldown 패치 반영
- **v7.3.8 · v6.4.6** — 가상 모듈을 해석할 때 id를 이스케이프하도록 수정

릴리스 공지: [CHANGELOG](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.2.6

JavaScript 프레임워크입니다.

- animations 렌더러의 메모리 누수 수정
- core의 클로저·참조 유지 누수 수정
- hydration 중 맵 접근과 이벤트 재생 후 리스너 정리 보강
- forms가 필드가 touched될 때 debounce된 값을 flush
- forms의 중복 `valueChanges` 방지
- router가 Navigation API에서 URL 복원 시 페이지를 새로고침하지 않음
- `HttpParams`에서 빈 배열 제외
- `httpResource` 관련 트리 셰이킹 개선

릴리스 공지: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### ESLint v10.15.0

JavaScript 코드 분석 도구입니다.

- `func-names`가 `__proto__`와 할당 대상까지 검사
- `accessor-pairs`·`no-invalid-this`·`no-shadow`가 더 많은 구문을 인식
- `no-useless-rename`·`no-unneeded-ternary` 자동 수정이 타입 수식어와 괄호를 보존하도록 수정
- CVE-2026-118764를 피하려 `minimatch@11.0.1` 이상 요구
- 규칙 검사 범위가 넓어져 새 경고가 나올 수 있음

릴리스 공지: [CHANGELOG](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### Hono v4.13.18

엣지용 웹 프레임워크입니다.

- JSX가 요소·객체 속성값을 이스케이프하도록 수정
- JSX가 ref 객체를 속성으로 렌더하지 않도록 수정
- ErrorBoundary가 만드는 모든 스크립트에 CSP nonce 추가
- 쿠키의 `__Secure-`·`__Host-` 접두사를 대소문자 구분 없이 검사
- AWS Lambda API Gateway v2 이벤트의 비 ASCII 헤더 값 정리
- ETag·Server-Timing·Accept 처리 수정

릴리스 공지: 없음

### Kyverno v1.20.0

Kubernetes 정책 엔진입니다.

- 레거시 `kyverno.io` 정책 엔진과 Go API 삭제 — 레거시 ClusterPolicy·Policy를 쓰고 있다면 올리기 전에 공식 마이그레이션 안내 확인 필요
- admission·background·reports 컨트롤러에서 레거시 정책 실행 제거
- CLI에 `kyverno oci inspect`·`resolve`·`validate`와 `apply`의 출력 파일 옵션 추가
- MutatingPolicy가 JSON 문서 변경 지원
- globalContext의 jmesPath 프로젝션 deprecated, CEL 표현식 필드 추가

릴리스 공지: 없음

### Prettier 3.10.0 · 3.10.1

코드 포매터입니다.

- Zig로 만든 Yuku 툴체인 기반의 공식 플러그인 `@prettier/plugin-yuku` 추가
- Flow 새 문법과 Structs·Import Sync·Deferred re-exports 제안 문법 지원
- 주석 위치가 매번 바뀌던 문제 수정
- `TSInstantiationExpression` 괄호 누락 수정
- 긴 이항식의 스택 오버플로 수정
- 주석이 많은 파일의 성능 개선
- **3.10.1** — 주석만 있는 빈 GraphQL 선택 집합에서 나던 오류 수정
- 포맷 결과가 조금씩 달라질 수 있음

릴리스 공지: [3.10.0 릴리스 글](https://github.com/prettier/prettier/blob/main/website/blog/2026-11-11-3.10.0.md)

### Rspack v2.3.2

Rust로 만든 웹 번들러입니다.

- 사용하지 않는 export 안의 동적 import를 트리 셰이킹으로 제거
- 부수효과 없는 `export *` 중계 모듈을 건너뜀
- 자산 생성·해시 계산의 source map 메모리 감소
- 재빌드 때 이전 컴파일 자산 해제
- 순환 tsconfig `extends`에서 크래시 대신 오류 보고
- UTF-8 BOM tsconfig, HMR 비동기 그룹, CSS counter style 범위 수정

릴리스 공지: 없음

### Turborepo v2.11.11

JS/TS 빌드 시스템입니다.

- `turbo query`에서 태스크 해시와 로그 파일 조회 가능
- 예제 다운로드가 `NO_PROXY`를 존중
- 입력 해싱이 저장소 밖 심볼릭 링크를 따라가지 않음
- strict 환경 모드에서 `TMPDIR` 보존
- `turbo.lock` 생성이 약 10배 빨라짐
- `turbo gen` 종료 코드 전달 수정
- 의존성의 태스크 제외 규칙 수정

릴리스 공지: 없음

### Visual Studio Code 1.146.0 · 1.145.3

코드 에디터입니다.

- **1.146.0 (월간 릴리스)**
  - 내장 `/automate` 스킬 추가
  - 창 사이 채팅 고정 상태 공유
  - `markdownImages.allowedOrigins` 편집기 옵션 추가
- **1.145.3 (보안 강화 패치)**
  - MCP 설치 링크 입력과 SSE 엔드포인트 검증
  - 점으로 이어진 설정 키 확장에서 `__proto__` 세그먼트 차단
  - 노트북 글꼴 크기를 통한 주입 수정
  - 네트워크 워크스페이스에 신뢰 요구 — 네트워크 경로의 워크스페이스를 열면 신뢰 확인 창이 새로 뜰 수 있음

릴리스 공지: 없음

### Biome v2.6.7

프론트엔드 툴체인(포매터·린터)입니다.

- nursery 규칙 20개 넘게 추가 (`noInvalidFetchOptions`, `useGlobalRegexInMatchAll`, `noDisabledAttribute`, `useConsistentBooleanName` 등)
- JavaScript 플러그인에 `grit()` 쿼리 추가 — GritQL 패턴으로 노드 선택
- `semantic()` 쿼리 함수 제거 — `ast(..., { semantic: true })`로 변경 필요
- Markdown 포매터의 인용·표·작업 목록 처리 수정
- 여러 규칙의 오탐 수정
- 설정한 플러그인을 쓸 수 없으면 조용히 건너뛰지 않고 오류를 냄

릴리스 공지: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Dragonfly v2.5.4

P2P 파일 배포·이미지 가속 도구입니다.

- 매니저 JWT 인증 쿠키에 HttpOnly 설정
- OCI 매니페스트 URL 파싱과 프리히트 요청 처리 강화
- 프리히트 요청마다 레지스트리 인증을 새로 받음
- 멀티 플랫폼 이미지 프리히트의 중복 제거 개선
- Redis 자격 증명을 URL userinfo로 인코딩

릴리스 공지: 없음

### Go go1.27.4 · go1.26.11

프로그래밍 언어입니다.

- **go1.27.4**
  - `cmd/go`·링커의 cgo 플래그 검증 대폭 강화 — cgo에서 특이한 링커 플래그를 쓰는 빌드는 거부될 수 있음
  - `--sysroot`·`-target` 같은 플래그 차단
  - pkg-config 로컬 `.pc` 경로 차단
  - `.syso`·링커 입력 파일 검증
  - `MaxBytesReader` 헤더 경합으로 HTTP/1 서버가 죽던 문제 수정

릴리스 공지: 없음

### Gradle 9.9.1 · 8.14.7

Java 빌드 도구입니다.

- **보안 권고 3건 수정 (두 라인 공통)**
  - 버전 카탈로그 값이 생성된 접근자에서 코드로 실행되던 문제 (Critical 9.3)
  - Gradle 클라이언트가 데몬 레지스트리 내용을 그대로 믿던 문제 (High 8.6)
  - 오래된 레지스트리 항목을 믿어 포트를 가로챌 수 있던 문제 (High 7.0)
- **9.9.1** — KGP 2.4.21에서도 뜨던 잘못된 deprecation 경고 수정

릴리스 공지: [9.9.1 릴리스 노트](https://github.com/gradle/gradle/blob/v9.9.1/platforms/documentation/docs/src/docs/release/notes.md)

### Jotai v3.0.2

React 상태 관리 라이브러리입니다.

- atom의 마지막 의존성이 제거되면 그 의존성을 언마운트하도록 수정
- `freezeAtom`이 순환 참조와 typed array를 처리

릴리스 공지: 없음

### ollama v0.40.16

로컬에서 오픈 모델을 실행하는 도구입니다.

- `launch`의 Claude Code 연결과 은퇴한 모델 오류 처리 수정
- Windows ARM64에 CUDA 13.5 추가
- MLX 러너의 ripple preview와 일부 모델의 메모리 효율 개선
- OpenAI 호환 `/v1/models`가 설치된 모델이 없을 때 빈 배열을 반환
- responses 요청의 truncation 옵션 전달

릴리스 공지: 없음

### Podman v6.2.0 · v5.8.10

컨테이너 엔진입니다.

- **CVE 3건 수정 (두 라인 공통)**
  - 신뢰할 수 없는 이미지 라벨로 `podman auto-update`가 엉뚱한 systemd 유닛을 재시작하게 만들 수 있던 문제 (CVE-2026-121885)
  - 악성 이미지가 digest·서명 검증을 우회할 수 있던 문제 (CVE-2026-111361)
  - 기본 seccomp 프로필의 소켓 차단 규칙을 우회할 수 있던 문제 (CVE-2026-123876)
- **v6.2.0**
  - `podman push --platform` 추가
  - `kube play`에 `--validate`·`--label`·`--multiple-pods` 추가
  - Quadlet `Umask` 키 추가
  - WSL 네이티브 systemd 지원 추가
- 빌드에 Go 1.26 이상 필요
- WSL은 2.5.1 이상 필요
- `kube play`의 어노테이션 기반 seccomp 설정 deprecated — Podman 7.0에서 제거 예정

릴리스 공지: [RELEASE_NOTES](https://github.com/podman-container-tools/podman/blob/v6.2.0/RELEASE_NOTES.md)

### React Native Skia v3.10.1 · v3.10.0 · v3.9.2

React Native용 2D 그래픽 라이브러리입니다.

- Skia를 m158로 올림
- `SkShapeBlob`과 `canvas.drawShapes` 추가
- 렌더 스레드 경합 조건과 프레임 페이싱 수정
- Android의 화면 밀도 변경 추적과 TextureView 버퍼 처리 수정
- 폐기된 캔버스의 프레임 유지 수정
- 녹화 명령 재생의 복사·할당 감소

릴리스 공지: 없음

### Rolldown v1.3.2 · v1.2.19 · v1.1.8 · v1.0.5

Rust 기반 JS/TS 번들러입니다.

- **모든 유지보수 라인 (11월 9일)** — Vite resolve 플러그인이 만드는 오류 스텁에서 모듈 이름을 이스케이프하도록 수정
- **v1.3.2**
  - Node ESM 출력의 CommonJS 모듈에 `__dirname`·`__filename` 제공
  - magic-string `hires` 옵션 추가
  - 모듈 태스크가 패닉하면 멈추지 않고 빌드를 실패 처리
- **v1.3.1** — sticky 정규식 매칭과 상수 인라인 시 부수효과 유지 등 번들 결과 관련 버그 수정

릴리스 공지: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rust 1.100.0

프로그래밍 언어입니다.

- never 타입(`!`) 안정화
- `Infallible`이 `!`의 별칭이 됨
- 모든 에디션에서 never 타입 fallback이 `!`로 변경
- `std::alloc::Allocator`와 `Box::new_in`·`Vec::new_in` 등 커스텀 할당자 API 안정화
- `bool::toggle`, `Box::map`·`Arc::map`, `core::mem::DropGuard` 사용 가능
- `extern "custom"`과 `-Cprofile-sample-use` 안정화
- `wasm32-wasip3`가 Tier 2가 됨
- `if let` 클로저 캡처 변경으로 새 오류가 날 수 있음
- `box` 패턴 문법 제거

릴리스 공지: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.100.0/RELEASES.md)

### Storybook v10.6.7

UI 컴포넌트 개발 도구입니다.

- `init`이 프리릴리스 버전의 커뮤니티 프레임워크를 지원
- MCP가 호스팅된 Storybook이 실제로 제공하는 composition 스키마를 게시

릴리스 공지: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Terraform v1.17.2

Infrastructure as Code 도구입니다.

- 큰 HCP Terraform 쿼리에서 설정을 생성할 때의 성능과 할당 개선
- `destroy=false`인 관리 리소스를 참조하는 provider가 순환 참조를 일으키던 문제 수정
- `init` 로그에 사용할 수 없는 provider 스키마 경고가 반복되던 문제 수정

릴리스 공지: [CHANGELOG](https://github.com/hashicorp/terraform/blob/v1.17.2/CHANGELOG.md)

### Vue Router 5.5.1 · 5.5.0 · 4.6.5

Vue.js 라우팅 라이브러리입니다.

- **5.5.0**
  - 스크롤 위치를 `history.state` 대신 sessionStorage에 저장 (실패하면 메모리에 보관)
  - 스크롤 복원 트리거 설정 가능
  - `.*` 반복 파라미터의 지수적 백트래킹 차단
  - unplugin의 `definePage`가 webpack·rspack에서 동작
  - `props: true`일 때 `defineProps()`에 라우트 파라미터 타입이 붙음
- **5.5.1 (`vue-router/experimental` breaking change)**
  - 매처가 일치하지 않으면 throw 대신 `null` 반환
  - `MatchMiss`가 더 이상 `Error`를 상속하지 않음
  - 커스텀 매처와 `instanceof Error`·`error.name` 검사 코드 수정 필요

릴리스 공지: [CHANGELOG](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)
