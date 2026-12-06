import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostCard from '@/components/home/PostCard';
import { getDictionary } from '@/lib/i18n';
import { makePostMeta } from '@/lib/__test__/fixtures/post-meta';
import type { Locale } from '@/i18n/config';
import type { PostMeta } from '@/types';

/**
 * AC-1.2 / AC-1.3 / AC-1.5 — 목록 카드.
 *
 * 카드에는 카테고리·제목·발췌·태그·읽기 시간이 보이고(AC-1.2), en에서는 영어 단위로
 * (AC-1.3), 제목은 글 상세로 간다(AC-1.5). 태그는 CLAUDE.md 규약대로 앞 3개만 보인다.
 *
 * 픽스처: makePostMeta [스키마 유도 — 실측 캡처 아님].
 * API 경계: 외부 호출 없음.
 */

function renderCard(
  locale: Locale,
  overrides: Partial<PostMeta> = {},
  eager?: boolean,
) {
  const post = makePostMeta({
    slug: '2024-12-05-react-v19',
    title: 'React 19',
    date: '2024-12-05',
    category: '프레임워크',
    tags: ['React', 'Hooks', 'SSR', 'Compiler'],
    excerpt: 'React 19의 변화를 정리합니다.',
    readingTime: 7,
    ...overrides,
  });
  return render(
    <PostCard
      post={post}
      locale={locale}
      dict={getDictionary(locale)}
      eager={eager}
    />,
  ).container;
}

describe('PostCard', () => {
  it(
    '[AC-1.5] 제목이 현재 로케일의 글 상세로 가는 링크다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderCard('en');
      expect(screen.getByRole('link', { name: 'React 19' })).toHaveAttribute(
        'href',
        '/en/posts/2024-12-05-react-v19',
      );
    },
  );

  it(
    '[AC-1.2] 카테고리·발췌·날짜·읽기 시간이 보인다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderCard('ko');
      expect(screen.getAllByText('프레임워크').length).toBeGreaterThan(0);
      expect(
        screen.getByText('React 19의 변화를 정리합니다.'),
      ).toBeInTheDocument();
      expect(screen.getByText('2024.12.05')).toHaveAttribute(
        'datetime',
        '2024-12-05',
      );
      expect(screen.getByText(/^7\s*분/)).toBeInTheDocument();
    },
  );

  it(
    '[AC-1.3] en 카드는 영어 날짜·읽기 시간 단위를 쓴다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderCard('en');
      expect(screen.getByText('12/05/2024')).toBeInTheDocument();
      expect(screen.getByText(/^7\s*min read$/)).toBeInTheDocument();
    },
  );

  it(
    '[AC-1.2] 태그는 앞 3개만 태그 페이지 링크로 보인다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderCard('ko');
      for (const tag of ['React', 'Hooks', 'SSR']) {
        expect(screen.getByRole('link', { name: tag })).toHaveAttribute(
          'href',
          expect.stringMatching(new RegExp(`^/ko/tags/?\\?tag=${tag}$`)),
        );
      }
      expect(screen.queryByRole('link', { name: 'Compiler' })).toBeNull();
    },
  );

  it(
    '[AC-1.2] 썸네일이 있으면 이미지를, 없으면 커버 그래픽을 장식으로 보여준다',
    { tags: ['regression', 'nightly'] },
    () => {
      const withThumb = renderCard('ko', { thumbnail: '/blog-assets/t.png' });
      const image = withThumb.querySelector('img');
      expect(image).not.toBeNull();
      expect(image).toHaveAttribute('alt', '');
      expect(withThumb.querySelector('.cover-glyph')).toBeNull();

      const withoutThumb = renderCard('ko', { thumbnail: null });
      expect(withoutThumb.querySelector('img')).toBeNull();
      expect(
        withoutThumb
          .querySelector('.cover-glyph')
          ?.closest('[aria-hidden="true"]'),
      ).not.toBeNull();
    },
  );

  it(
    'eager면 썸네일을 바로 높은 우선순위로 받고, 기본은 지연 로딩한다',
    { tags: ['regression', 'nightly'] },
    () => {
      // 목록 첫 카드의 썸네일은 첫 화면의 LCP라 lazy면 늦게 그려진다(Next dev 경고).
      const eager = renderCard('ko', { thumbnail: '/blog-assets/t.png' }, true);
      expect(eager.querySelector('img')).toHaveAttribute('loading', 'eager');
      expect(eager.querySelector('img')).toHaveAttribute(
        'fetchpriority',
        'high',
      );

      const lazy = renderCard('ko', { thumbnail: '/blog-assets/t.png' });
      expect(lazy.querySelector('img')).toHaveAttribute('loading', 'lazy');
      expect(lazy.querySelector('img')).not.toHaveAttribute('fetchpriority');
    },
  );
});
