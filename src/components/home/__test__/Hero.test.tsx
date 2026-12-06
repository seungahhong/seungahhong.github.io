import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from '@/components/home/Hero';
import { getDictionary } from '@/lib/i18n';

/**
 * AC-1.4 — 홈 히어로(제목·통계).
 *
 * 통계는 <dl>의 용어(dt)·값(dd) 짝이어야 스크린리더가 "글 N개"처럼 묶어 읽는다.
 * 화면에서는 CSS order로 값을 위에 보이지만, DOM 순서는 짝이 맞아야 한다.
 *
 * API 경계: 외부 호출 없음.
 */

function statPairs(locale: 'ko' | 'en') {
  const { container } = render(
    <Hero
      dict={getDictionary(locale)}
      stats={{ posts: 97, categories: 9, since: 2020 }}
    />,
  );
  const list = container.querySelector('dl');
  return [...(list?.querySelectorAll('dt') ?? [])].map((term) => [
    term.textContent,
    term.parentElement?.querySelector('dd')?.textContent,
  ]);
}

describe('Hero', () => {
  it(
    '[AC-1.4] 페이지 제목(h1)이 하나 있다',
    { tags: ['regression', 'nightly'] },
    () => {
      render(
        <Hero
          dict={getDictionary('ko')}
          stats={{ posts: 1, categories: 1, since: 2020 }}
        />,
      );
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    },
  );

  it(
    '[AC-1.4] 글 수·카테고리 수·시작 연도를 라벨과 짝지어 보여준다',
    { tags: ['regression', 'nightly'] },
    () => {
      const dict = getDictionary('en');
      expect(statPairs('en')).toEqual([
        [dict.home.statPosts, '97'],
        [dict.home.statCategories, '9'],
        [dict.home.statSince, '2020–'],
      ]);
    },
  );
});
