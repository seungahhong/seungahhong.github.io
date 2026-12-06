import '@testing-library/jest-dom/vitest';

// 스위트 태그 이름을 타입으로 고정한다 — `{ tags: ['regresion'] }` 같은 오타를 tsc가 잡는다.
// 실행 시점 검사는 vitest.config.mts의 `tags` 정의가 맡는다(둘을 함께 고친다).
declare module 'vitest' {
  interface TestTags {
    suite: 'smoke' | 'regression' | 'nightly';
  }
}
