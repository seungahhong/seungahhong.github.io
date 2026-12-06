import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}', 'scripts/**/*.{test,spec}.mjs'],
    exclude: ['node_modules', 'e2e', 'out', '.next'],
    // 스위트 태그. 테스트마다 `{ tags: [...] }`로 달고 `vitest run --tags-filter <태그>`로 고른다.
    // 포함 관계 nightly ⊇ regression ⊇ smoke는 태그로 실체화한다 — smoke 테스트는 세 태그를,
    // regression 테스트는 regression·nightly를 함께 단다. 여기 없는 태그는 실행 시 에러다(strictTags).
    // 타입(오타를 tsc에서 잡는 TestTags 확장)은 vitest.setup.ts에 있다.
    tags: [
      {
        name: 'smoke',
        description: '넓고 얕은 핵심 경로 (PR sanity 범위 안 게이트)',
      },
      {
        name: 'regression',
        description: '기존 기능 비회귀 (PR sanity·머지 배포)',
      },
      {
        name: 'nightly',
        description: 'regression 전체 + 느린 전수 스윕 (매일 02:00 KST)',
      },
    ],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
