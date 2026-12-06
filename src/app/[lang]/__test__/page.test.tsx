import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/[lang]/page';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { jsonLdTypes } from '@/app/__test__/helpers/json-ld';

/**
 * AC-1.4 / AC-10.6 — 홈 페이지 조립.
 *
 * "최근 글" 영역이 최신 글부터 보이고 "전체 보기"가 목록으로 가는지(AC-1.4),
 * 홈의 구조화 데이터가 WebSite·Blog인지(AC-10.6)를 실제 콘텐츠로 본다.
 *
 * API 경계: 외부 호출 없음. 사이드바의 검색 박스만 컨텍스트 의존이라 useSearch를 모듈 double.
 */

vi.mock('@/components/search/SearchProvider', () => ({
  useSearch: () => ({ open: vi.fn() }),
}));

async function renderHome(lang: 'ko' | 'en') {
  return render(await HomePage({ params: Promise.resolve({ lang }) }))
    .container;
}

function recentSection(lang: 'ko' | 'en') {
  return screen.getByRole('region', {
    name: getDictionary(lang).home.recentPosts,
  });
}

describe('HomePage', () => {
  it(
    '[AC-1.4] 최근 글 영역에 최신 글 6편이 최신순으로 보인다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderHome('ko');
      const titles = within(recentSection('ko'))
        .getAllByRole('article')
        .map(
          (card) => within(card).getByRole('heading', { level: 3 }).textContent,
        );
      expect(titles).toEqual(
        getAllPosts('ko')
          .slice(0, 6)
          .map((post) => post.title),
      );
    },
  );

  it(
    '[AC-1.4] "전체 보기" 링크가 현재 로케일의 글 목록으로 간다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderHome('en');
      const link = within(recentSection('en')).getByRole('link', {
        name: new RegExp(getDictionary('en').home.viewAll),
      });
      expect(link.getAttribute('href')).toMatch(/^\/en\/posts\/?$/);
    },
  );

  it(
    '[AC-10.6] 홈의 구조화 데이터는 WebSite와 Blog다',
    { tags: ['regression', 'nightly'] },
    async () => {
      expect(jsonLdTypes(await renderHome('ko'))).toEqual(['WebSite', 'Blog']);
    },
  );

  it(
    '[AC-1.4] 히어로의 글 수 통계가 실제 글 수와 같다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderHome('ko');
      const dict = getDictionary('ko');
      const term = screen.getByText(dict.home.statPosts, { selector: 'dt' });
      expect(term.parentElement?.querySelector('dd')).toHaveTextContent(
        String(getAllPosts('ko').length),
      );
    },
  );

  it(
    '최근 글의 첫 카드 썸네일만 바로 받는다(LCP)',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderHome('ko');
      const images = within(recentSection('ko'))
        .getAllByRole('article')
        .map((card) => card.querySelector('img'));
      const [first, ...rest] = images;
      // 실제 콘텐츠라 첫 글에 썸네일이 없으면 이 계약은 의미가 없다 — 그 경우 알려준다.
      expect(first, '최신 글에 썸네일이 없습니다').not.toBeNull();
      expect(first).toHaveAttribute('loading', 'eager');
      for (const img of rest.filter(Boolean)) {
        expect(img).toHaveAttribute('loading', 'lazy');
      }
    },
  );
});
