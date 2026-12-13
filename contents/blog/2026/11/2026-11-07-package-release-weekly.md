---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-11-07
date: 2026-11-07
published: 2026-11-07
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/07/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Next.js(16.4.5·15.5.29)가 엣지 응답의 내부 쿠키 헤더 제거 등 보안성 수정을 낸 데 이어, Nuxt 4.6.4는 개발 서버 Host 헤더 검증과 `x-forwarded-proto` 신뢰 범위 제한을, Hono 4.13.16은 JWT 서명 검증 강화와 라우터·`mount` 경로 처리 수정을 냈습니다. Rolldown 1.3.0은 CLI에서 `--input`과 위치 인자를 같이 쓰면 거부하는 breaking change(기존 코드를 고쳐야 하는 변경)가 있고, Omarchy는 4.5.0(🔺 메이저 라인)이 나왔습니다.

## 이번 주 한눈에 보기

기간은 2026-10-31 ~ 2026-11-07(KST)이며, 추적 중인 87개 패키지 가운데 28개의 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| astro | 7.4.7 (패치 3개) | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | 이미지 엔드포인트 경로 검사, `astro check`, i18n fallback 버그 수정 |
| pnpm | v12.18.0 · v11.28.11 (패치 1개) | 없음 | 플랫폼별 변형 패키지 게시·설치, peer 경로 해석 수정 |
| Electron | v45.2.3 (패치 3개) · v44.10.2 (패치 2개) · v43.8.7 (패치 3개) | 없음 | Chromium 변경 반영, `removeInsertedCSS()` 수정 |
| Oxfmt | v0.76.0 · v0.77.0 | 없음 | Vue 템플릿 포맷 지원 확대 (`parser:vue` 처리 변경) |
| Oxlint | v1.91.0 · v1.92.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | 규칙 옵션 추가 |
| Next.js | v16.4.5 · v16.4.4 · v15.5.29 | 없음 | 내부 쿠키 헤더 제거, `'use cache'` 키 수정 등 |
| Nx | 24.0.5 (패치 3개) | 없음 | 보안 하드닝과 캐시·데몬 수정 다수 |
| Homebrew | 7.0.12 | 없음 | `info`·attestation 조회 개선 |
| 🔺 메이저 Omarchy | v4.5.0 | 없음 | 클립보드·이모지 패널, Notion 설치 항목 |
| Vite | v8.3.6 | [있음](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | 번들 dev 모드·CSS 의존성 수집 버그 수정 |
| Angular | 22.2.5 · 21.2.26 · 20.3.35 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | `rxResource` `debugName`, forms·router 수정 |
| Hono | v4.13.16 (패치 2개) | 없음 | JWT 서명 검증 강화, 라우터·`mount` 경로 수정 |
| Istio | 1.31.4 · 1.30.8 | 없음 | istiod 크래시·인증 정책 매칭 수정 |
| Nuxt | v4.6.4 | 없음 | 개발 서버 Host 검증, 라우트 규칙 수정 |
| Rspack | v2.3.1 | 없음 | HMR·CSS·source map 수정 |
| Visual Studio Code | 1.145.0 · 1.145.1 · 1.145.2 | 없음 | 에이전트 호스트·채팅 관련 수정 |
| Vitest | v5.1.0 | 없음 | 실패 스냅샷 대화형 검토, `vi.waitFor` 옵션 |
| Argo CD | v3.6.0 · v3.6.1 · v3.5.7 · v3.4.13 · v3.3.19 | 없음 | 3.6 라인 UI·컨트롤러 수정 |
| Bazel | 9.3.2 | [있음](https://github.com/bazelbuild/bazel/blob/9.3.2/CHANGELOG.md) | linux-sandbox 조기 종료 수정 |
| Biome | v2.6.5 · v2.6.6 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 대거 추가 |
| Gradle | 9.9.0 | [있음](https://github.com/gradle/gradle/blob/v9.9.0/platforms/documentation/docs/src/docs/release/notes.md) | Kotlin DSL 증분 컴파일, `--tests` 필터 확대 |
| Lima | v2.3.0 | 없음 | WSL2 마운트 지원, sudoers 매칭 수정 |
| ollama | v0.40.15 (패치 2개) | 없음 | 모델 런처·MLX 지원 확대 |
| React Native Skia | v3.9.1 · v3.9.0 | 없음 | iOS·Android 렌더링 스레드 수정 |
| Rolldown | v1.3.0 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | CLI breaking change, import attributes 지원 |
| Rstest | v0.12.6 | 없음 | `sequence.setupFiles`, 병렬 라이프사이클 훅 |
| Storybook | v10.6.6 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | StackBlitz embed 복구 |
| Tailwind CSS | v4.3.5 · v4.3.4 | [있음](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md) | Turbopack 로더 추가, `@scope`·`color-mix()` 수정 |

## 패키지별 변경 내용

### astro 7.4.7

JavaScript 웹 프레임워크입니다.

- **7.4.7** — 이미지 엔드포인트가 대소문자만 다른 디렉토리를 빌드 폴더 안에 있는 것으로 잘못 취급하던 문제 수정
- **7.4.6**
  - `astro check`가 오류가 있어도 종료 코드 0을 반환하던 문제 수정 — CI에서 이전에는 통과하던 오류가 실패로 잡힐 수 있음
  - `glob()` 로더의 파일 처리 수정
  - 첫 로드 때 불필요한 페이지 새로고침 수정
  - 온디맨드 렌더링 페이지의 i18n fallback 수정
- **7.4.5** — 다음 부분 변경
  - `astro dev status` 같은 백그라운드 명령
  - `import.meta.env` 값 처리
  - 잘못된 퍼센트 인코딩 경로 요청

릴리스 공지: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### pnpm v12.18.0 · v11.28.11

Node.js 패키지 매니저입니다.

- **v12.18.0** — 패키지를 플랫폼별 변형(variants)과 함께 게시·설치 (여러 머신에서 올린 변형을 한 버전으로 묶어 게시, 변형만 있는 버전도 설치 가능)
- `supportedArchitectures`가 플랫폼 태그로 읽힘
- `pack --json`에 아카이브별 무결성 값과 크기 출력
- 정의되지 않은 필수 peer 제공자에 대한 경고 추가
- 상대 경로 `file:` peer·루트 override·catalog 경로 해석 버그 수정

릴리스 공지: 없음

### Electron v45.2.3 · v44.10.2 · v43.8.7

웹 기술로 데스크톱 앱을 만드는 플랫폼입니다.

- **v45.2.3** — angle·chromium·dawn·ffmpeg·pdfium·skia·v8에서 120개 변경 반영
- `removeInsertedCSS()`가 사용자 출처 스타일시트까지 지우던 문제 수정
- **44.x · 43.x** — 같은 계열의 Chromium 패치 반영
- 문서에서 deprecated된 BrowserView API의 Experimental 표기 제거

릴리스 공지: 없음

### Oxfmt v0.76.0 · v0.77.0

JS/TS 포매터입니다.

- **v0.77.0**
  - `parser:vue` 파일을 새 HTML 계열 포매터로 처리하도록 변경(호환성 깨짐 표시 `!`) — Vue 파일은 올린 뒤 포맷 diff가 생길 수 있음
  - Vue 템플릿의 식과 핸들러를 JS로 포맷하는 기능 추가
  - 임베디드 `doctype` 대소문자 보존
  - Vite+ 설정 루트 해석 수정

릴리스 공지: 없음

### Oxlint v1.91.0 · v1.92.0

JS/TS Linter입니다.

- **v1.91.0** — `react/capitalized-calls`에 예외를 주는 `allow`·`allowPattern` 옵션 추가
- **v1.92.0** — `eslint/no-redeclare`에 예외를 주는 `ignoreDeclarationMerge` 옵션 추가

릴리스 공지: [CHANGELOG](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js v16.4.5 · v16.4.4 · v15.5.29

서버 렌더링 React 프레임워크입니다.

- **v16.4.5**
  - 엣지 응답에서 내부 미들웨어 쿠키 헤더 제거
  - 프록시로 전달한 fetch 응답의 압축 프레임 문제 수정
  - 요청이 보낸 placeholder 파라미터로 공유 셸이 오염되는 문제 수정
  - `'use cache'`에 바이너리 인자를 쓸 때의 캐시 키 문제 수정
  - 루트 파라미터가 다를 때 캐시가 재사용되는 문제 수정
  - `next/image`가 AVIF/HEIC를 잘못 판별하던 문제 수정
- **v16.4.4** — `jsonwebtoken` 대신 `fast-jwt`를 쓰도록 변경
- **v15.5.29** — 같은 수정 중 쿠키 헤더·fetch 프레임·이미지 판별 반영

릴리스 공지: 없음

### Nx 24.0.5 (패치 3개)

모노레포 빌드 시스템입니다.

- 그래프 서버가 같은 출처의 로컬 요청에만 응답
- Nx Cloud 자격 증명과 태스크 인자가 분석 데이터·URL에 들어가지 않게 함
- `nx import`의 git 처리 강화
- `nx release`에서 git·커밋 입력을 데이터로만 다루도록 강화
- 캐시 복원이 태스크 출력 안에만 머물게 함
- 연속 태스크(예: 서버 실행)가 0이 아닌 코드로 끝나면 실행을 실패시킴
- `nx migrate`가 받은 메타데이터를 검증

릴리스 공지: 없음

### Homebrew 7.0.12

macOS 패키지 매니저입니다.

- `brew info`가 의존성 없이도 빠진 라이브러리를 표시
- `brew info`가 최신 런타임 의존성을 먼저 확인
- 속도 제한에 걸린 attestation(출처 증명) 조회를 재시도하지 않음
- 변경 없는 생성 파일을 오류로 보고하지 않음

릴리스 공지: 없음

### 🔺 메이저 Omarchy v4.5.0

Arch Linux에 Hyprland 설정을 입힌 배포용 구성입니다. 이번 정리의 기준 버전(v3.8.0)보다 메이저 숫자가 커서 표시했습니다.

- 설치 메뉴에 Notion 추가
- 에이전트·지문 인식 설정 안내가 첫 업데이트 뒤가 아니라 온라인이 된 뒤에 표시
- 클립보드 패널과 이모지 선택기의 빈 결과·긴 메시지 표시 수정
- 업데이트가 교체한 Hyprland가 새 설정을 다시 읽지 못하던 문제 수정
- 2017년형 iMac 5K 지원 추가
- 업데이트 중 마이그레이션이 실행됨

릴리스 공지: 없음

### Vite v8.3.6

프론트엔드 빌드 도구입니다.

- 플러그인 컨테이너 종료가 겹쳐 호출될 때의 처리 수정
- 쿼리가 붙은 동적 import의 CSS 의존성 수집 수정
- 청크 import map 해시의 안정성 수정
- **실험적 bundled-dev 모드**
  - Node 내장 모듈의 named import 허용
  - 엔트리를 다시 실행하지 못할 때 리로드

릴리스 공지: [CHANGELOG](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.2.5 · 21.2.26 · 20.3.35

JavaScript 프레임워크입니다.

- **22.2.5**
  - `rxResource`에 `debugName` 옵션 추가
  - img/video의 `src`가 null이면 속성 제거
  - 주석 표시 문자 이스케이프
  - forms: 호환 필드에서 required 검증 반영
  - forms: `FormValueControl`의 `updateOn` blur·submit 지원
  - router: navigation extras의 `focusReset`을 읽음
- **21.x · 20.x** — 다운그레이드된 컴포넌트의 템플릿 내용만 컴파일하는 수정 하나

릴리스 공지: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Hono v4.13.16 (패치 2개)

엣지 환경용 웹 프레임워크입니다.

- JWT 서명 구간이 base64url 문자 범위를 벗어나거나 헤더에 `crit`가 있으면 거부
- **비공개 보안 권고에서 병합된 것으로 보이는 수정**
  - `mount`가 전달 경로를 만드는 방식 변경
  - RegExpRouter의 줄바꿈 처리 변경
  - RegExpRouter의 와일드카드 미들웨어 범위 변경
  - CSS 헬퍼의 닫는 태그 이스케이프 변경

릴리스 공지: 없음

### Istio 1.31.4 · 1.30.8

서비스 메시입니다.

- **1.31.4**
  - 잘못된 형식의 디버그 리소스 이름 때문에 istiod가 죽던 문제 수정
  - ambient 인증 정책의 nil to/from 항목 때문에 istiod가 죽던 문제 수정
  - 인증 정책의 authority와 Host 헤더 매칭을 대소문자 구분 없이 변경
  - xDS 프록시 cluster ID를 인증된 클러스터에 묶음
  - HBONE 내부 리스너의 소스 IP 매칭 수정

릴리스 공지: 없음

### Nuxt v4.6.4

서버 렌더링 Vue.js 프레임워크입니다.

- 개발 서버가 예상치 못한 Host 헤더를 거부
- `devServer.allowedHosts` 설정 추가 — 개발 서버를 별도 도메인이나 터널로 열어 쓴다면 설정이 필요할 수 있음
- `x-forwarded-proto`는 허용하도록 설정한 경우에만 신뢰
- 신뢰할 수 없는 오류의 세부 정보를 노출하지 않음
- 대소문자를 구분하지 않는 라우트 규칙의 와일드카드 꼬리 수정
- 인코딩된 슬래시 경로 수정
- 섬(island) 해시 인코딩 수정

릴리스 공지: 없음

### Rspack v2.3.1

Rust 기반 웹 번들러입니다.

- Module Federation 런타임의 비동기 시작 핸들러 수정
- HMR 청크 버전 검증 수정
- CSS 런타임에 공유 초기 청크가 포함되도록 수정
- source map에서 매핑되지 않은 소스 내용을 `null`로 보존하도록 수정
- `split-chunks`가 타입·레이어 필터를 네이티브 경로에 유지해 성능 개선

릴리스 공지: 없음

### Visual Studio Code 1.145.0 · 1.145.1 · 1.145.2

에디터입니다.

- **1.145.2** — 다음 부분 변경
  - 에이전트 호스트 (파일 승인 범위, 엔진 스냅샷, 로그인 전 에이전트 창 시작)
  - 채팅 성능
  - 검색에서 서러게이트 페어를 쪼개던 문제

릴리스 공지: 없음

### Vitest v5.1.0

Vite 기반 유닛 테스트 프레임워크입니다.

- 실패한 스냅샷을 대화형으로 검토하며 갱신하는 기능 추가
- **실험 기능**
  - `vi.waitFor`·`vi.waitUntil`의 `message` 옵션 추가
  - Node 테스트의 트레이스 타임라인 추가
- 프로젝트 경로에서 `rootDir` 보존
- 브라우저 모드에서 테스터가 연결하지 못하면 실행을 실패시킴 — 이전에는 조용히 넘어가던 연결 실패

릴리스 공지: 없음

### Argo CD v3.6.0 · v3.6.1 · v3.5.7 · v3.4.13 · v3.3.19

Kubernetes 배포 도구입니다.

- **v3.6.1**
  - 서버 측 diff 적용이 실패할 때 컨트롤러가 패닉하던 문제 수정
  - Rollout에 status가 없을 때 액션 목록이 비던 문제 수정
  - `--rootpath/--basehref`가 동작하지 않던 UI 문제 수정
- CronJob의 마지막 예약·성공 시각이 요약 패널에 표시

릴리스 공지: 없음

### Bazel 9.3.2

빌드 도구입니다.

- linux-sandbox 액션이 중간에 종료되던 문제 수정
- 원격 실행 액션 salt에서 원격 엔드포인트·인스턴스 플래그 제거 — 첫 빌드에서 캐시가 한 번 새로 채워질 수 있음
- Java 규칙의 서버 JAR 재압축 복원

릴리스 공지: [CHANGELOG](https://github.com/bazelbuild/bazel/blob/9.3.2/CHANGELOG.md)

### Biome v2.6.5 · v2.6.6

프론트엔드 툴체인입니다.

- **v2.6.5** — 배열 `forEach` 사용이나 `Promise.all` 안의 `await` 같은 패턴을 잡는 규칙 등 nursery(실험 단계) 린트 규칙 대거 추가
- **v2.6.6** — `noArrayMethodsOnArguments`, `noConstantComparisons`, `noErasingOperation`, `noNegatedArrayPredicate`, `noNumberArgumentOutOfRange`, `noSharedBranchCode` 등 nursery(실험 단계) 린트 규칙 대거 추가

릴리스 공지: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Gradle 9.9.0

Java 빌드 도구입니다.

- Kotlin DSL 스크립트를 Kotlin Build Tools API로 컴파일 — `buildSrc`나 included build를 바꾼 뒤 재컴파일이 큰 멀티 프로젝트 빌드에서 최대 65% 빨라짐
- `--tests` 필터가 ArchUnit 규칙 같은 메서드가 아닌 JUnit Platform 테스트에도 적용
- wrapper 태스크가 사용자가 바꾼 속성을 업그레이드 뒤에도 유지
- Problems API가 문제를 영역별로 묶음
- Windows Terminal 작업표시줄에 빌드 진행률 표시
- 사용자 매뉴얼을 Markdown으로 제공
- 사용자 매뉴얼에 빌드 보안 장 추가

릴리스 공지: [릴리스 노트](https://github.com/gradle/gradle/blob/v9.9.0/platforms/documentation/docs/src/docs/release/notes.md)

### Lima v2.3.0

리눅스 가상 머신을 쉽게 띄우는 도구입니다.

- WSL2 네이티브 마운트를 경로 변환과 부팅 시 bind mount로 지원
- sudoers 항목이 합쳐진 인자로 만족되던 문제 차단
- QEMU를 현재 디렉토리가 아니라 인스턴스 디렉토리에서 실행
- 기존 인스턴스의 VM 유형을 바꾸면 경고
- 겹치는 마운트는 지원하지 않는다는 점을 문서에 명시

릴리스 공지: 없음

### ollama v0.40.15 (패치 2개)

로컬에서 오픈 모델을 실행하는 도구입니다.

- `ollama launch`에 Kimi Code CLI 지원 추가
- Claude Desktop 모델 선택기에 게이트웨이 모델 이름 표시
- MLX 러너가 Qwen3 계열 YaRN 스케일링 지원
- MLX 러너가 지원하지 않는 CUDA 장치를 거부
- llama-server가 순환 구조·비전 모델의 병렬 요청 허용
- 클라우드 웹 검색 응답 디코딩 수정
- OpenAI 호환 API가 모델 기본 샘플러 값을 덮어쓰던 문제 수정 — 샘플링 파라미터를 지정하지 않으면 모델 기본값이 쓰임

릴리스 공지: 없음

### React Native Skia v3.9.1 · v3.9.0

React Native용 2D 그래픽 라이브러리입니다.

- **v3.9.1**
  - iOS에서 뷰의 네이티브 뷰가 상위 뷰 밖으로 새지 않도록 수정
  - 앱이 백그라운드일 때 GPU 작업을 멈추도록 수정
  - vsync마다 기록 하나만 표시하도록 수정
  - Android: 메인 스레드 작업 전달에서 Java 호출 감소
  - Android: Imagination GPU에서 TransientAttachments를 요청하지 않음

릴리스 공지: 없음

### Rolldown v1.3.0

Rust 기반 JS/TS 번들러입니다.

- CLI가 `--input`과 위치 인자 엔트리를 함께 쓰면 Rollup처럼 거부
- 플러그인 훅(`resolveId`, `load`, `transform` 등)에 import attributes를 전달하는 실험 기능 추가
- `notify` API 노출
- `NO_COLOR` 존중
- `output.cleanDir`이 출력 디렉토리 심볼릭 링크를 따르지 않음
- 트리 셰이킹 수정

릴리스 공지: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rstest v0.12.6

Rspack 기반 테스트 프레임워크입니다.

- `sequence.setupFiles` 옵션 지원
- 병렬 라이프사이클 훅 지원
- `passWithNoTests` 출력을 간결하게 변경
- 테스트 파일 스케줄링에 모듈 로딩 시간 포함
- V8 커버리지의 CJS 래퍼 오프셋 보정

릴리스 공지: 없음

### Storybook v10.6.6

UI 컴포넌트 개발 도구입니다.

- StackBlitz가 dev 서버를 다시 embed할 수 있도록 수정
- 텔레메트리에 VRT 패키지 추가

릴리스 공지: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Tailwind CSS v4.3.5 · v4.3.4

CSS 프레임워크입니다.

- **v4.3.4**
  - Next.js용 Turbopack 로더 `@tailwindcss/turbopack` 추가
  - `@scope` variant가 유틸리티를 감싸도록 수정
  - Vite `bundledDev`에서 편집 때마다 죽던 문제 수정
  - 네이티브 바인딩이 없는 플랫폼에서 WASM으로 폴백하는 문제 수정
- **v4.3.5**
  - 많은 variant 값에서 canonicalization 성능 개선
  - 보간 방식이 없는 `color-mix()` 크래시 수정

릴리스 공지: [CHANGELOG](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md)
