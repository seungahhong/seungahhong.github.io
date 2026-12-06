import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostHeader from '@/components/post/PostHeader';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/i18n/config';
import type { Post } from '@/types';

/**
 * AC-6.3 / AC-6.4 — 번역본이 없는 글의 폴백 안내.
 *
 * 실제 콘텐츠는 번역 커버리지가 100%라 배포본에서는 폴백이 일어나지 않는다(AC 문서의
 * "재현 불가"). 그래서 화면 단위 대신 "본문 언어 ≠ 화면 언어"인 글을 컴포넌트에 직접
 * 넣어 판정한다. 영어 화면이 한국어 본문으로 폴백되는 것 자체(contentLocale='ko')는
 * posts.test.ts의 translation fallback이 지킨다.
 */
function makePost(contentLocale: Locale): Post {
  return {
    slug: '2026-01-01-only-ko',
    title: '한국어로만 쓴 글',
    date: '2026-01-01',
    category: 'AI 엔지니어링',
    tags: [],
    thumbnail: null,
    github: null,
    excerpt: '',
    readingTime: 3,
    wordCount: 100,
    relDir: '2026/01',
    year: '2026',
    contentLocale,
    html: '<p>본문</p>',
    headings: [],
  };
}

describe('번역 폴백 안내', () => {
  it(
    '[AC-6.3] 영어 화면에 한국어 원문이 나가면 원문 안내 박스를 보여준다',
    { tags: ['regression', 'nightly'] },
    () => {
      const en = getDictionary('en');
      render(<PostHeader post={makePost('ko')} locale="en" dict={en} />);

      expect(
        screen.getByText(
          'This article is currently shown in its original Korean.',
        ),
      ).toBeInTheDocument();
    },
  );

  it(
    '[AC-6.4] 같은 글을 한국어 화면에서 열면 안내 박스가 없다',
    { tags: ['regression', 'nightly'] },
    () => {
      const ko = getDictionary('ko');
      render(<PostHeader post={makePost('ko')} locale="ko" dict={ko} />);

      expect(
        screen.queryByText(ko.post.translationFallbackNotice),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText(getDictionary('en').post.translationFallbackNotice),
      ).not.toBeInTheDocument();
    },
  );
});
