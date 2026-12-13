---
layout: post
title: 이번 주 패키지 릴리스 정리 — 2026-11-16
date: 2026-11-16
published: 2026-11-16
updated: 2026-12-13
category: 주간 릴리스
tags: []
comments: true
thumbnail: './assets/16/thumbnail.png'
github: ''
---

## ✍️ 한 줄 요약

Grafana 12.4.15가 이전 유지보수 라인에 CVE 8건 보안 수정을 내보냈고, FastAPI 0.163.0은 의존성마다 동시 실행 수를 제한하는 `Depends(max_concurrency=...)`를 추가했습니다.

## 이번 주 한눈에 보기

기간은 2026-11-09 ~ 2026-11-16(KST)입니다. 추적 중인 87개 패키지 가운데 4개의 새 변경점을 확인했습니다.

| 패키지 | 버전 | 릴리스 공지 | 변경점 |
|---|---|---|---|
| FastAPI | 0.163.1 · 0.163.0 | [있음](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | `Depends(max_concurrency=...)` 추가, OpenAPI 계산 필드 수정 |
| Grafana | 12.4.15 | [있음](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 12.4 라인 보안 수정 CVE 8건 |
| Biome | v2.6.8 | [있음](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | nursery 규칙 대거 추가, 타입 추론·린트 성능 개선 |
| React Native Skia | v3.10.2 · v2.15.5 · v2.15.4 · v2.15.3 | 없음 | 프레임 페이싱·`<Text>` 렌더 개선, 2.x 백포트 |

## 패키지별 변경 내용

### FastAPI 0.163.1 · 0.163.0

Python 웹 프레임워크입니다.

- **0.163.0** — `Depends(max_concurrency=...)` 추가, 특정 의존성이 동시에 몇 개까지 실행될 수 있는지 제한 (별도 세마포어 코드 불필요)
- **0.163.1** — 응답 모델 안에 중첩된 계산 필드(computed field)가 있을 때 OpenAPI 문서가 잘못 만들어지던 문제 수정

릴리스 공지: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 12.4.15

메트릭 대시보드입니다.

- 12.4 유지보수 라인의 보안 수정 8건 — CVE-2026-102589, CVE-2026-106472, CVE-2026-106475, CVE-2026-107365, CVE-2026-107509, CVE-2026-111000, CVE-2026-81843, CVE-2026-82014
- 2026년 시간대 변경을 반영하도록 moment-timezone을 올림

릴리스 공지: [CHANGELOG](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Biome v2.6.8

프론트엔드 툴체인(포매터·린터)입니다.

- nursery(실험 단계) 규칙 대거 추가 — `noBufferConstructor`, `noDynamicRequire`, `noMisusedSpread`, `useSpyOn`, `noTailwindRestrictedClasses`와 Vue·YAML용 규칙 등
- 타입 추론이 `typeof`·동등 비교 뒤의 타입 좁히기와 `T extends U ? X : Y` 같은 조건부 타입을 계산 — 타입 정보를 쓰는 규칙의 오탐 감소
- 억제 주석이 없는 파일의 린트가 최대 61% 빨라짐
- HTML 포매터가 주석을 두 번 찍거나 Svelte 블록 뒤 주석을 지우던 문제 등 여러 버그 수정
- GritQL 플러그인 파일 이름에 쓸 수 없는 문자가 있으면 오류 발생

릴리스 공지: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### React Native Skia v3.10.2 · v2.15.5 · v2.15.4 · v2.15.3

React Native용 2D 그래픽 라이브러리입니다.

- **v3.10.2**
  - 캔버스의 프레임을 하나의 스케줄러로 맞춰 그림
  - Android에서 GPU용 화면 표시를 붙잡아 두도록 수정
  - `<Text>`를 캐시된 텍스트 블롭으로 그림
  - iOS의 CAMetalLayer 색 공간 지정을 메인 스레드로 옮김
- **2.x 라인 (v2.15.3\~v2.15.5)** — 3.x의 수정 사항 백포트: 웹 개선, iOS 캔버스 크기 반올림, Android TextureView 버퍼 처리, 폐기된 캔버스의 프레임 유지 등

릴리스 공지: 없음
