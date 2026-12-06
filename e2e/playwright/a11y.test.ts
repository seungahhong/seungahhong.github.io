import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * AC-12.4 / AC-12.5 — 자동 접근성 검사(axe, WCAG 2 A/AA + 2.1).
 *
 * 판정 범위를 문서와 일치시킨다: serious·critical만 합·불 대상이고
 * moderate·minor는 아니다. 또한 axe는 **hover 전용 상호작용을 잡지 못한다** —
 * heading 앵커(AC-2.5)와 진행률 막대(AC-7.10)가 그 사각지대이며,
 * 그래서 이 게이트 통과가 UG4(키보드만으로 이용) 충족을 뜻하지는 않는다(가정 A7).
 *
 * 모드: @e2e-mock
 */

/** AC-12.5: serious·critical만 판정한다(moderate·minor 제외). */
async function blockingViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  return results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  );
}

const PAGES = [
  { name: 'home', path: '/ko/' },
  { name: 'posts', path: '/ko/posts/' },
  { name: 'tags', path: '/ko/tags/' },
  { name: 'about', path: '/ko/about/' },
  { name: 'post detail', path: '/ko/posts/2026-07-05-meta-harness/' },
];

test.describe('automated accessibility (axe, WCAG 2 A/AA)', () => {
  for (const { name, path: pagePath } of PAGES) {
    test(
      `[AC-12.4] ${name} 에 serious/critical 위반이 없다`,
      { tag: ['@regression', '@nightly', '@e2e-mock'] },
      async ({ page }) => {
        await page.goto(pagePath);
        const blocking = await blockingViolations(page);
        expect(
          blocking,
          blocking.map((v) => `${v.id}: ${v.help}`).join('\n'),
        ).toEqual([]);
      },
    );
  }

  test(
    '[AC-12.5] en 로케일 홈도 같은 기준을 만족한다',
    { tag: ['@nightly', '@e2e-mock'] },
    async ({ page }) => {
      // ko 5개 페이지가 PR 게이트라면, 로케일 교차 검사는 야간으로 미룬다.
      await page.goto('/en/');
      const blocking = await blockingViolations(page);
      expect(
        blocking,
        blocking.map((v) => `${v.id}: ${v.help}`).join('\n'),
      ).toEqual([]);
    },
  );

  /**
   * nightly 전용 — AC-12.4의 5개 화면 밖으로 넓힌 전체 글 상세 스윕(인수조건 밖, AC-ID 없음).
   * 글 본문(표·이미지 alt·인라인 HTML)은 글마다 달라 대표 1편으로는 드러나지 않는다.
   * 97편을 글마다 개별 테스트로 만들어 실패한 글이 보고서에 따로 드러나게 한다.
   *
   * 로컬 serve는 이름에 `.`이 든 디렉터리(예: vite6.0)에서 index.html 대신 목록을 돌려준다
   * (GitHub Pages는 정상 서빙). 그 URL만 같은 산출물의 index.html로 응답해 검사한다.
   */
  const postsDir = path.join(process.cwd(), 'out', 'ko', 'posts');
  const slugs = fs.existsSync(postsDir)
    ? fs
        .readdirSync(postsDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : [];

  for (const slug of slugs) {
    test(
      `전체 글 접근성 스윕 — ${slug} 에 serious/critical 위반이 없다`,
      { tag: ['@nightly', '@e2e-mock'] },
      async ({ page }) => {
        const url = `/ko/posts/${slug}/`;
        if (slug.includes('.')) {
          await page.route(`**${url}`, (route) =>
            route.fulfill({
              path: path.join(postsDir, slug, 'index.html'),
              contentType: 'text/html; charset=utf-8',
            }),
          );
        }
        await page.goto(url);
        const blocking = await blockingViolations(page);
        expect(
          blocking,
          blocking.map((v) => `${v.id}: ${v.help}`).join('\n'),
        ).toEqual([]);
      },
    );
  }
});
