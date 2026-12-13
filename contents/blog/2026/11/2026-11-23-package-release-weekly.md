---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-11-23
date: 2026-11-23
published: 2026-11-23
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/23/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Gradle·Valkey·pnpm·Argo CD가 한 주에 보안 수정을 내보냈고(Gradle은 High 등급 4건, Valkey는 모든 유지보수 라인에 CVE-2026-130822), pnpm 12.23.0은 플랫폼 variants 기능을 없애는 breaking change(기존 코드를 고쳐야 하는 변경)를 담았습니다.

## 이번 주 한눈에 보기

기간은 2026-11-16 ~ 2026-11-23(KST)입니다. 추적 중인 87개 패키지 가운데 30개의 새 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| astro | 7.4.13 | [있음](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | 서버 번들 크기·i18n fallback·폰트 preload 버그 수정 |
| ClickHouse | v26.8.44.3-lts (패치 7개) · v26.3.69.4-lts (패치 5개) | [있음](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | LTS 라인 백포트: 권한 필터 우회·크래시·`DROP TABLE` 멈춤 수정 |
| Zed | v1.29.3 (패치 3개) | 없음 | Linux Snap 패키지 추가, 프롬프트 캐싱 유지 수정 |
| pnpm | 12.23.0 · 12.22.0 · 11.29.0 · 11.28.13 | [있음](https://github.com/pnpm/pnpm/blob/v12.23.0/.changeset/changelogs/pacquet%4012.23.0.md) | 보안 수정 다수, 플랫폼 variants 제거, `pnpm edit`·`catalog migrate` 추가 |
| 🔺 메이저 Electron | 45.4.1 · 45.3.4 · 44.11.5 (패치 2개) · 43.8.12 (패치 2개) | 없음 | Chromium 계열 수정 대량 반영, 프록시·webRequest 버그 수정 |
| Oxfmt | 0.79.0 | 없음 | 괄호로 감싼 TypeScript 인스턴스화 식 포맷 수정 |
| Oxlint | 1.94.0 | [있음](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | `no-misused-promises`에 `flagUnions` 옵션, `typeCheck` 실험 딱지 제거 |
| Nuxt UI | 4.13.0 · 4.12.2 (패치 2개) | [있음](https://github.com/nuxt/ui/blob/v4/CHANGELOG.md) | `Toggle`·`ToggleGroup`·`ChatAttachment` 컴포넌트, `useToast().promise` 추가 |
| Nx | 23.3.3 | 없음 | pnpm-workspace.yaml overrides를 affected 계산에 반영 |
| FastAPI | 0.165.0 · 0.164.0 · 0.163.2 | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | 요청 본문 크기·폼 파싱 한도 설정 추가 |
| Homebrew | 7.0.15 (패치 2개) | 없음 | 설치 계획에 bottle 크기·소스 빌드 표시, `brew uses` 속도 개선 |
| Angular | 22.3.0 · 22.2.7 | [있음](https://github.com/angular/angular/blob/main/CHANGELOG.md) | `HttpClient.query()`, 라우트 에러 경계, View Transitions 안정화 |
| Hono | 4.13.20 (패치 2개) | 없음 | JWT `typ` 검증 옵션, 쿠키·압축·JSX 버그 수정 |
| React Router | 8.5.2 · 7.18.6 | [있음](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | 스트리밍 `<Suspense>` 하이드레이션, `HEAD` 응답 누수, `redirect()` 수정 |
| Rspack | 2.3.3 | 없음 | 캐시 무효화·트리 셰이킹 수정, HMR·stats 성능 개선 |
| Turborepo | 2.11.13 (패치 2개) | 없음 | 실험적 `turbo trace`, pnpm v13 lockfile 지원 |
| Vitest | 5.1.1 | 없음 | 워커 풀·커버리지·재시도 관련 버그 수정 다수 |
| Argo CD | v3.6.2 · v3.5.8 · v3.4.14 | 없음 | CVE-2026-77299(regexp2 의존성) 대응, AppProject deny 규칙 수정 |
| 🔺 메이저 Bazel | 9.3.3 · 8.9.0 · 7.7.3 | [있음](https://github.com/bazelbuild/bazel/blob/9.3.3/CHANGELOG.md) | 내장 JDK 갱신, 8.9.0은 원격 캐시 개선·`repository_ctx.patch(directory)` |
| Flutter | 3.50.1 | [있음](https://github.com/flutter/flutter/blob/3.50.1/CHANGELOG.md) | 3.50.0의 Android 빌드·에셋 누락·웹 문제 핫픽스 |
| Gradle | 9.9.2 · 8.14.8 | [있음](https://github.com/gradle/gradle/blob/v9.9.2/platforms/documentation/docs/src/docs/release/notes.md) | High 등급 보안 취약점 4건 수정 |
| ollama | v0.40.17 | 없음 | MLX 러너 동시 생성·메모리 기반 병렬 수 결정 |
| Optique | 1.4.0 · 1.3.7 · 1.2.14 · 1.1.14 · 1.0.16 | [있음](https://github.com/dahlia/optique/blob/main/CHANGES.md) | `-n5` 같은 붙여 쓴 값, 도움말에 별칭·환경변수 표시 |
| React Native Skia | v3.11.0 | 없음 | macOS 최소 지원 14.0으로 상향, Android 바이너리 다운로드 방식 변경 |
| Rolldown | 1.3.3 | [있음](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | 플러그인 실행 시간 표, 청크 순서·inline-const 버그 수정 |
| Spring AI | v2.1.0 · v2.0.3 | 없음 | 벡터 스토어 필터 값 이스케이프 강화, 최신 MCP 클라이언트 연결 지원 |
| Spring Modulith | 2.2.0 · 2.1.3 · 2.0.10 | 없음 | 이벤트 발행 완료 처리 기본값 변경(2.2.0), Spring Boot 4.2.0 대응 |
| Storybook | 10.6.8 | [있음](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | 스토리 프리로드 성능 개선 |
| Upyo | 0.6.1 · 0.5.7 | [있음](https://github.com/dahlia/upyo/blob/main/CHANGES.md) | 쉼표가 든 표시 이름이 여러 수신자로 읽히던 문제 수정 |
| Valkey | 9.2.0 · 9.1.4 · 9.0.8 · 8.1.12 · 8.0.13 · 7.2.16 | [있음](https://github.com/valkey-io/valkey/blob/9.2.0/00-RELEASENOTES) | 9.2 첫 안정판, 전 라인 CVE-2026-130822 수정 |

## 패키지별 변경 내용

### astro 7.4.13

JavaScript 웹 프레임워크입니다.

- 서버에서 `render()`를 호출하는 라우트가 없는데도 콘텐츠 컬렉션의 모든 항목이 서버 번들에 들어가던 문제 수정
- `i18n.fallback`이 `i18nNoLocaleFoundInPath` 오류로 실패하던 경우 수정
- `<Font preload>`가 가변 폰트 안의 굵기 범위(`"400 700"`)를 요청했을 때 preload 링크를 내보내지 않던 문제 수정
- 희소 배열(중간이 빈 배열)을 props로 받은 프레임워크 컴포넌트의 하이드레이션 수정
- `fonts`를 설정하지 않은 프로젝트는 모든 `astro` 명령의 시작 시간이 줄어듦

릴리스 공지: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.44.3-lts · v26.3.69.4-lts

컬럼형 데이터베이스입니다.

- **26.8 라인 (v26.8.42.13)**
  - `GRANT WRITE ON S3('https://bucket/allowed/.*')`처럼 경로를 제한한 권한이 `.`·`..`가 든 경로로 필터 밖 위치까지 허용하던 문제 수정
  - `ALTER UPDATE` 등으로 프로젝션을 다시 만든 뒤 경량 `DELETE`로 지운 행이 다시 조회되던 문제 수정
  - 상수 키로 `COMPLEX_KEY_DIRECT` 딕셔너리에 `JOIN`할 때의 서버 크래시 수정
- **26.3 라인 (v26.3.69.4)**
  - materialized CTE를 쓴 쿼리가 실패한 뒤 `DROP TABLE`이 서버 재시작 전까지 멈추던 문제 수정
  - 메모리 한도로 할당이 실패했을 때의 double free 크래시 수정

릴리스 공지: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.29.3

코드 에디터입니다.

- Linux용 공식 Snap 패키지 추가
- OpenAI Responses API를 쓸 때 프롬프트 캐싱이 유지되지 않던 문제 수정
- 대화 도중 바뀐 시스템 프롬프트가 반영되지 않던 문제 수정
- 검색 결과가 없을 때 텍스트 찾기 표시가 지워지지 않던 문제 수정
- 분할 diff가 있는 프로젝트를 새 창으로 옮긴 뒤의 크래시 수정
- 설치 프로그램의 약관 안내 문구 변경

릴리스 공지: 없음

### pnpm 12.23.0 · 12.22.0 · 11.29.0 · 11.28.13

Node.js 패키지 매니저입니다.

- **보안 수정 (네 버전 모두)**
  - `otp`(2단계 인증 일회용 코드)를 더 이상 설정 파일에서 읽지 않음 — 설정 파일에 적어 둔 CI는 `--otp`나 `PNPM_CONFIG_OTP`로 전환 (저장소가 `otp: ${NPM_TOKEN}`을 자체 `registry:`와 함께 적어 두면 `pnpm publish`가 그 환경 변수를 해당 레지스트리로 보내 비밀 값이 샐 수 있었음)
  - 레지스트리 패키지가 `file:`·`link:` 같은 로컬 경로 의존성을 선언하면 `ERR_PNPM_LOCAL_SUBDEP_NOT_ALLOWED`로 거부
  - 레지스트리 자격 증명을 HTTPS나 루프백 HTTP로만 전송
  - `pnpm dlx`·`pnpm create`와 전역 명령(`-g`)이 현재 디렉토리의 `.pnpmfile.cjs`·`.npmrc` 설정을 읽지 않음
  - 레지스트리를 바꾼 뒤 `pnpm install`이 `minimumReleaseAge`·`trustPolicy` 검사를 건너뛸 수 있던 문제 수정 (12.22.0·11.28.13)
- **12.23.0**
  - `pnpm edit` 추가 — 설치된 패키지를 편집기로 엶
  - `pnpm catalog migrate` 추가 — 의존성 버전을 카탈로그로 옮김
  - `pnpm link --hard`, `pnpm update --tag`, `pnpm publish --new-version` 추가
  - 플랫폼 variants 제거 — `publishConfig.variants`, `pnpm pack --variant`, `pnpm publish`의 variant 관련 옵션이 사라져 플랫폼별 빌드는 각각 별도 패키지로 내고 `optionalDependencies`에 나열해야 함
  - variants가 기록된 lockfile의 frozen 설치는 `ERR_PNPM_BROKEN_LOCKFILE`로 실패 — `pnpm install`로 다시 해석해야 함
- **12.22.0**
  - 전역 패키지에만 적용되는 `globalPackagesConfig` 설정 추가
  - `pnpm why --ranges` 추가
- **11.29.0** — TTY가 없는 환경(Docker 빌드 등)에서도 호환되지 않는 `node_modules`를 다시 만들 수 있음
- private이 아닌 패키지가 private 워크스페이스 패키지를 `dependencies`에 두면 `pnpm pack`·`pnpm publish`가 실패

릴리스 공지: [12.23.0](https://github.com/pnpm/pnpm/blob/v12.23.0/.changeset/changelogs/pacquet%4012.23.0.md) · [12.22.0](https://github.com/pnpm/pnpm/blob/v12.22.0/.changeset/changelogs/pacquet%4012.22.0.md) · [11.29.0](https://github.com/pnpm/pnpm/blob/v11.29.0/.changeset/changelogs/pnpm%4011.29.0.md) · [11.28.13](https://github.com/pnpm/pnpm/blob/v11.28.13/.changeset/changelogs/pnpm%4011.28.13.md)

### 🔺 Electron 45.4.1 · 45.3.4 · 44.11.5 · 43.8.12

데스크톱 앱 플랫폼입니다. 기준 버전(v44)보다 메이저가 오른 45 라인이 계속 갱신되고 있습니다.

- 세 라인 모두 Chromium·V8·ANGLE·ffmpeg 등에서 가져온 수정을 80\~100건 가까이 한꺼번에 반영
- **45 · 44 라인**
  - 네트워크 서비스가 다시 시작돼도 `ses.setProxy()` 설정 유지
  - 리다이렉트에서도 webRequest의 헤더 제거 적용
  - Windows에서 탐색기가 재시작된 뒤 트레이 툴팁 복구
- **45 라인**
  - `Extension`에 `dynamicId` 추가
  - `webContents.centerSelection()`이 Windows·Linux에서 동작

릴리스 공지: 없음

### Oxfmt 0.79.0

JS/TS 포매터입니다.

- 괄호로 감싼 `TSInstantiationExpression`(제네릭 인자만 붙인 `fn<string>` 형태의 TypeScript 식)을 포맷할 때의 문제 수정

릴리스 공지: 없음

### Oxlint 1.94.0

JS/TS 린터입니다.

- `typescript/no-misused-promises` 규칙에 `flagUnions` 옵션 추가
- 문서에서 `typeCheck`(타입 정보를 쓰는 린트)의 실험적 표시 제거

릴리스 공지: [CHANGELOG](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Nuxt UI 4.13.0 · 4.12.2

Nuxt·Vue용 UI 라이브러리입니다.

- **4.13.0**
  - `Toggle`·`ToggleGroup`·`ChatAttachment` 컴포넌트 추가
  - `useToast`에 `promise` 메서드 추가
  - `ChatPrompt`에 `v-model:queue` 추가
  - 모듈에 `@nuxt/ui/eslint` 설정 추가
  - 세르비아어 로케일 추가
  - 성능 개선 — 테마 계산 결과를 컴포넌트끼리 공유, 파일이 바뀔 때마다 템플릿을 다시 컴파일하지 않음
  - `Table`·`Calendar`·`SelectMenu`의 접근성·포커스 버그 수정
- **4.12.1 · 4.12.2**
  - 템플릿 문자열로 컴파일된 컴포넌트 처리 수정
  - `ContentSearch` 결과 텍스트가 두 번 이스케이프되던 문제 수정
- `compare` 유틸이 `null`을 `null`하고만 같다고 보도록 변경 — 선택 컴포넌트에서 `null`·`undefined`를 섞어 쓰는 곳은 확인 필요

릴리스 공지: [CHANGELOG](https://github.com/nuxt/ui/blob/v4/CHANGELOG.md)

### Nx 23.3.3

모노레포 빌드 시스템입니다.

- affected(변경 영향 범위) 계산이 `pnpm-workspace.yaml`의 overrides를 읽도록 수정
- Angular 플러그인이 architect의 node host를 공개된 하위 경로로 불러오도록 수정

릴리스 공지: 없음

### FastAPI 0.165.0 · 0.164.0 · 0.163.2

Python 웹 프레임워크입니다.

- **0.165.0** — 폼 파싱 한도 설정 추가
- **0.164.0** — 요청 본문 크기 한도 설정 추가
- **0.163.2** — 쿼리·헤더·폼 파라미터 추출 코드 리팩터링

릴리스 공지: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.15

macOS·Linux 패키지 매니저입니다.

- `brew install`이 설치 계획에 bottle(미리 빌드된 바이너리) 크기와 소스 빌드 여부를 표시
- `brew uses`가 불러오는 formula 수를 줄여 빨라짐
- 별칭이나 옛 이름으로 설치한 패키지도 pin이 걸림
- Sigstore 번들 검증이 번들된 gem 없이 동작하도록 변경
- `brew fetch --all-platforms`가 플랫폼 전용 cask에서 실패하던 문제 수정

릴리스 공지: 없음

### Angular 22.3.0 · 22.2.7

JavaScript 프레임워크입니다.

- **22.3.0**
  - HTTP QUERY 요청을 보내는 `HttpClient.query()` 추가
  - 라우터에 라우트 에러 경계와 리다이렉트 처리 추가
  - 라우트 리소스가 반응형이 되어 서로 의존하는 리소스를 병렬로 불러옴
  - `RouterLink`에 `scroll` 입력, 내비게이션 옵션에 `focusReset` 추가
  - View Transitions가 안정 기능이 됨
  - `@defer` 뷰포트 옵션에 `scrollMargin` 추가
  - 템플릿 식에서 증감 연산자(`++`, `--`) 사용 가능
  - 컴파일러가 단위가 필요한 숫자형 CSS 속성과 `ng-template`의 알 수 없는 속성 바인딩을 진단
  - compiler-cli 수정 180건 가까이 포함, 진단 증가 — 빌드에서 새 경고·오류(특히 CSS 단위, `@for`에 반복할 수 없는 값을 넘긴 경우) 확인 필요
- **22.2.7** — 하이드레이션 주석·텍스트 노드가 없을 때 TypeError 대신 NG0502·NG0512 오류를 내도록 수정

릴리스 공지: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Hono 4.13.20

엣지 환경용 웹 프레임워크입니다.

- **4.13.20**
  - 큰따옴표 하나만 있는 값을 쿠키 값으로 받아들이던 문제 수정
  - `HEAD` 요청에 압축 응답 헤더를 보내지 않던 문제 수정
  - 비동기 Provider의 값이 서로 섞이던 JSX 문제 수정
  - `JSONParsed` 타입에서 optional 속성이 유지되지 않던 문제 수정
- **4.13.19**
  - JWT 미들웨어에 토큰 헤더의 `typ`을 검증하는 옵션 추가
  - secure-headers에 `overwrite` 옵션 추가
- AWS Lambda 어댑터가 텍스트 본문 앞의 UTF-8 BOM을 지우지 않음

릴리스 공지: 없음

### React Router 8.5.2 · 7.18.6

React 라우팅 라이브러리입니다.

- **8.5.2**
  - 개발 모드에서 스트리밍된 `<Suspense>` 경계가 하이드레이션 중에 버려지고 클라이언트에서 다시 그려지던 문제 수정
  - `HEAD` 요청에서 버려지는 응답 본문을 취소 — 파일을 스트리밍하는 리소스 라우트가 파일 디스크립터를 흘리지 않음
  - `redirect()`·`replace()`가 넘겨받은 `ResponseInit`에 `status: 302`를 써 넣던 동작 제거
  - `basename`이 설정된 상태에서 검색 파라미터가 있는 루트 폼 액션 제출 수정
  - `sessionStorage`를 쓸 수 없을 때 `<ScrollRestoration>`이 던지던 오류 수정
  - `<Activity>`로 숨겼다 보인 뒤 남아 있던 `useBlocker` 수정
- **7.18.6** — 같은 종류의 하이드레이션·`HEAD` 처리 수정을 7 라인에 반영
- `href()`가 필수 파라미터에 `null`을 받으면 오류를 던짐 (`undefined`와 같은 동작)

릴리스 공지: [CHANGELOG](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.3

웹 번들러입니다.

- **캐시**
  - 설정한 빌드 의존성이 바뀌면 캐시 무효화
  - 로더 설정과 버전을 캐시 키에 포함
  - 모듈을 찾지 못한 해석 결과도 캐시
- CommonJS 기본 재내보내기의 트리 셰이킹 수정
- 식별자 치환 시 축약 속성 키가 사라지던 문제 수정
- CSS에 포함된 소스맵이 `devtool` 설정을 따르지 않던 문제 수정
- HMR 청크 해석과 stats 출력 성능 개선
- HTTP 모듈(URL로 가져오는 모듈)의 lockfile 형식을 webpack과 맞춤 (`fix!`로 표시된 커밋) — 이 기능을 쓰고 있다면 lockfile이 다시 만들어지는지 확인 필요

릴리스 공지: 없음

### Turborepo 2.11.13

JS/TS 빌드 시스템입니다.

- 실험적 명령 `turbo trace` 추가
- pnpm v13 lockfile 지원
- `turbo setup`이 의존성 설치를 병렬로 실행, `--verbose` 옵션 추가
- 파일 감시가 다시 스캔된 뒤 모든 watch 태스크가 재실행되던 문제 수정
- `--no-color`·`NO_COLOR`에서도 태스크 출력에 색이 남던 문제 수정
- affected 판정에서 lockfile 변경 범위와 `globalDependencies` 확인 순서 수정

릴리스 공지: 없음

### Vitest 5.1.1

Vite 기반 유닛 테스트 프레임워크입니다.

- 타임아웃이 일반 `Error` 대신 전용 오류 클래스로 던져짐
- 재시도마다 새 `signal`이 주어짐
- 워커 풀이 시작에 실패한 워커를 `isolate: false`에서 재사용하지 않고, 멈춘 forks 워커를 종료
- `--bail`·`--shard` 처리 수정
- 크래시한 테스트 파일이 JSON 리포터에서 실패로 표시되지 않던 문제 수정
- v8 커버리지의 하위 프로세스 처리 수정
- 브라우저 모드에서 캐시된 모듈을 재사용해 실행이 빨라짐

릴리스 공지: 없음

### Argo CD v3.6.2 · v3.5.8 · v3.4.14

Kubernetes 배포 도구입니다.

- 세 라인 모두 CVE-2026-77299에 대응해 `dlclark/regexp2` 의존성을 v2.13.0으로 올림
- AppProject의 destination 거부 규칙(`!name`, `!server`)이 일치하면 확실히 거부하도록 수정
- 클러스터마다 디코딩된 OpenAPI 문서를 붙잡고 있던 메모리 사용 감소
- **v3.6.2 · v3.5.8** — ApplicationSet을 새로 고칠 때 전체를 다시 쓰지 않고 refresh 애너테이션만 패치

릴리스 공지: 없음

### 🔺 Bazel 9.3.3 · 8.9.0 · 7.7.3

빌드 도구입니다. 기준 버전(v8.7.0)보다 메이저가 오른 9 라인이 포함됩니다.

- **9.3.3** — 내장 JDK를 25.0.5.1로 올림
- **8.9.0**
  - `repository_ctx.patch(directory)` 추가
  - 원격 캐시 청크 함수로 RepMaxCDC 선택 가능
  - `module()`에서 레지스트리 모듈의 버전을 생략하면 추론
  - 디스크 캐시 항목이 없을 때 캐시 미스로 처리
  - 빌드 취소 시 액션 출력 핸들이 새던 문제 수정
  - Windows에서 테스트 출력 끝이 잘리던 문제 수정
- **7.7.3** — 내장 JDK를 21.0.13.1로 올림

릴리스 공지: [CHANGELOG](https://github.com/bazelbuild/bazel/blob/9.3.3/CHANGELOG.md)

### Flutter 3.50.1

네이티브 앱 프레임워크입니다.

- 플러그인과 사용자 정의 `buildType`을 함께 쓰는 Android 앱의 Gradle 설정 실패 수정
- 이름이 점으로 시작하는 에셋(`.env` 등)이나 밑줄 폴더가 APK·AAB에서 조용히 빠져 실행 중 오류가 나던 문제 수정 — 3.50.0으로 만든 Android 릴리스는 에셋이 빠졌을 수 있어 3.50.1로 다시 빌드 필요
- `--split-per-abi` 빌드에서 모든 분할 APK가 같은 `versionCode`를 갖던 문제 수정
- 웹에서 `--wasm`과 cross-origin isolation을 함께 쓸 때 동적 텍스트 렌더링에서 앱이 멈추던 문제 수정
- 웹에서 `--web-content-hash` 빌드 뒤 일반 빌드를 하면 `build/web/index.html`이 지워지던 문제 수정

릴리스 공지: [CHANGELOG](https://github.com/flutter/flutter/blob/3.50.1/CHANGELOG.md)

### Gradle 9.9.2 · 8.14.8

Java 빌드 도구입니다.

- **보안 취약점 4건 수정 (두 버전 모두)**
  - SFTP 저장소가 호스트 키를 검증하지 않던 문제 (8.9 High) — 호스트 키 검증이 켜지므로 SFTP 저장소의 호스트 키 등록 확인 필요
  - 전이 스냅샷 의존성이 의존성 검증을 건너뛰던 문제 (8.8 High)
  - TestKit이 시스템 임시 디렉토리에 예측 가능한 경로를 쓰던 문제 (7.0 High)
  - 데몬 레지스트리가 만들어질 때 잠깐 다른 로컬 사용자에게 읽히던 문제 (7.0 High)
- **9.9.2**
  - 9.8.0부터 포함 빌드에서 누락 의존성 검사가 느려진 회귀 수정
  - 저장소가 플러그인 마커 jar 요청에 401로 답하면(GitLab 그룹 레지스트리) 플러그인 해석이 실패하던 9.9.0의 문제 수정

릴리스 공지: [9.9.2 notes](https://github.com/gradle/gradle/blob/v9.9.2/platforms/documentation/docs/src/docs/release/notes.md) · [8.14.8 notes](https://github.com/gradle/gradle/blob/v8.14.8/platforms/documentation/docs/src/docs/release/notes.md)

### ollama v0.40.17

로컬에서 오픈 모델을 실행하는 도구입니다.

- **MLX 러너 (Apple 실리콘용 실행기)**
  - 동시 생성 지원
  - 사용 가능한 메모리를 보고 기본 병렬 수를 결정
  - 메모리 압박에 맞춰 저장된 대화 이력을 조정
- Windows 내장 GPU에서 가중치를 고정(pinned) 메모리에 두지 않도록 변경
- API가 모델링하지 않은 도구 스키마 키워드를 보존
- 설치 스크립트가 preview 채널 지원

릴리스 공지: 없음

### Optique 1.4.0 · 1.3.7 · 1.2.14 · 1.1.14 · 1.0.16

TypeScript용 타입 안전 CLI 파서입니다.

- **1.4.0**
  - 짧은 옵션에 값을 붙여 쓰는 형태 지원 — `-n5`, `-xn5`가 `-n 5`, `-x -n 5`처럼 동작, 셸 자동완성도 따라감
  - `-name`처럼 대시 하나짜리 옵션을 선언했다면 붙여 쓴 값 해석보다 그 옵션이 우선
  - `showAliases: true`로 도움말에 명령 별칭 표시
  - `showEnvironment`로 옵션에 연결된 환경 변수 표시
  - `choice()`의 `key` 옵션 추가
  - 값 파서의 `normalizeInput()` 추가
  - `errorUsage: "command"` 추가 — 파싱 오류 위에 해당 명령의 사용법 표시
  - `collectDocPages()` 추가 — 런타임 콜백을 실행하지 않고 명령 문서를 모음
- **1.3.7과 이전 라인 패치**
  - fish 자동완성 스크립트의 백슬래시 처리 수정
  - 숨긴 명령이 자기 도움말에서 사라지던 문제 수정
  - `map()`이 `bindEnv()`·`bindConfig()` 대체값을 잃던 문제 수정
- 문서 객체를 그대로 스냅샷하거나 키를 정확히 비교하는 테스트는 새 필드 때문에 갱신이 필요할 수 있음

릴리스 공지: [CHANGES](https://github.com/dahlia/optique/blob/main/CHANGES.md)

### React Native Skia v3.11.0

React Native용 2D 그래픽 라이브러리입니다.

- 지원하는 최소 macOS 버전을 14.0으로 올림
- macOS 14 이상의 ProMotion 기기에서 화면을 최대 주사율로 그림
- Android 바이너리를 GitHub 릴리스에서 내려받는 방식으로 변경 — 외부 접근이 막힌 CI에서는 설치 단계가 실패할 수 있음
- 원근 행렬 아래에서 `drawAtlas`로 아틀라스를 그릴 때의 문제 수정

릴리스 공지: 없음

### Rolldown 1.3.3

JS/TS 번들러입니다.

- 플러그인별 실행 시간을 표로 표시
- `rolldown_plugin_chunk_import_map`에 `include` 옵션 추가
- `import()`로도 불리는 공통 청크를 인라인할 수 있음
- **버그 수정 (30건 넘음)**
  - 엔트리 청크와 외부 import의 순서가 소스 순서를 따르도록 한 수정
  - import 순환이나 함수 안에서 일찍 읽히는 `var`를 잘못 인라인하던 문제
  - CommonJS 엔트리의 `module.exports`가 CJS 출력에서 사라지던 문제
- `onLog` 훅에서 난 오류가 빌드를 실패시킴
- 알 수 없는 `output.esModule` 문자열과 `buildStart` 안의 `this.load()` 호출을 거부

릴리스 공지: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Spring AI v2.1.0 · v2.0.3

Spring용 AI 애플리케이션 프레임워크입니다.

- **입력 값 처리 강화 (두 버전 모두)**
  - Redis·Typesense·Coherence 벡터 스토어의 필터 식 값 이스케이프
  - 필터 파서의 식 깊이 제한
  - Bedrock Converse의 미디어 URL에 대한 SSRF(서버가 의도하지 않은 주소로 요청을 보내게 하는 공격) 보호 강화
  - 시맨틱 캐시 항목의 범위별 분리
- **v2.1.0**
  - 최신 MCP 클라이언트 연결과 비동기 클라이언트 타입 추가
  - 제공자와 무관하게 종료 사유를 정규화하는 `FinishReasonCategory` 추가
  - `JdbcSessionRepository`의 SQL Server 방언 추가
  - MongoDB Atlas 벡터 스토어의 선택적 대량 upsert 추가
  - OpenAI용 `ConnectionDetails` 추가
- **v2.0.3** — Spring Boot 4.1.3 기준

릴리스 공지: 없음

### Spring Modulith 2.2.0 · 2.1.3 · 2.0.10

모듈형 Spring Boot 애플리케이션 도구입니다.

- **2.2.0**
  - Spring Boot 4.2.0에 맞춤
  - 이벤트 발행 완료 처리를 기본으로 트랜잭션 안에서 하도록 변경
- **세 버전 공통**
  - `WeekHasPassed.getStartDate()`가 로케일별 주의 첫 요일을 따름
  - TimeMachine이 켜져 있으면 자동 스케줄링 활성화를 끔
  - PlantUML 다이어그램의 관계가 항상 같은 순서로 쓰임
- **2.1.3** — Spring Boot 4.1.3 기준
- **2.0.10** — Spring Boot 4.0.10 기준

릴리스 공지: 없음

### Storybook 10.6.8

UI 컴포넌트 개발 도구입니다.

- 매니저의 스토리 프리로드 성능 개선
- Vite 빌더가 번들러 그래프 전체를 `preview-stats.json`에 기록

릴리스 공지: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Upyo 0.6.1 · 0.5.7

Node.js·Deno·Bun용 이메일 라이브러리입니다.

- `Doe, John`처럼 쉼표나 마침표가 든 표시 이름이 주소 헤더에서 따옴표 없이 쓰여 여러 수신자로 읽히던 문제 수정
- `formatAddress()`가 이런 이름을 따옴표로 감싸고 따옴표·백슬래시를 이스케이프
- `parseAddress()`가 따옴표 안의 꺾쇠를 주소 구분자로 착각하지 않음

릴리스 공지: [CHANGES](https://github.com/dahlia/upyo/blob/main/CHANGES.md)

### Valkey 9.2.0 · 9.1.4 · 9.0.8 · 8.1.12 · 8.0.13 · 7.2.16

키/밸류 스토어입니다.

- **9.1.4부터 7.2.16까지 다섯 유지보수 라인**
  - CVE-2026-130822 수정 — `maxmemory-clients`를 켠 상태에서 클라이언트 축출 중 해제된 메모리를 다시 쓰는(use-after-free) 크래시
  - 키 이름이 2GiB 이상일 때의 크래시 수정
  - Lua 스크립트 관련 서버 패닉 수정
- **9.2.0 (9.2의 첫 안정판)**
  - `DELEX` 추가 — 값이 일치할 때만 지움
  - `INCREX` 추가 — 증가와 만료 설정을 한 번에 함
  - 스트림용 `XACKDEL`·`XDELEX` 추가
  - 이름 붙여 재사용하는 ACL 역할(`ACL SETROLE`) 추가
  - 기수 트리 기반의 새 자료형 Path Hash(`PH*` 명령) 추가
  - 서버 측 핫 키 탐지(`HOTKEYS`) 추가
  - fork 없이 하는 RDB 스냅샷과 전체 동기화 추가
  - RDB의 Zstd·LZ4 스트림 압축 추가
  - 보조 TLS 인증서 설정 추가
- **9.2.0 동작 변경**
  - `ZRANGEBYSCORE`·`ZCOUNT` 등이 `(`만 있거나 빈 문자열인 점수 경계를 0으로 보지 않고 거부
  - 키와 해시 필드의 능동 만료가 dirty 카운터를 올려 `BGSAVE`가 더 자주 일어날 수 있음
  - 큰 sorted set의 `OBJECT ENCODING`이 `skiplist` 대신 `btree`로 나옴

릴리스 공지: [9.2.0 RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.0/00-RELEASENOTES) · [9.1.4](https://github.com/valkey-io/valkey/blob/9.1.4/00-RELEASENOTES) · [8.1.12](https://github.com/valkey-io/valkey/blob/8.1.12/00-RELEASENOTES)
