import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostNav from '@/components/post/PostNav';
import { getDictionary } from '@/lib/i18n';
import { postPath } from '@/lib/routes';

/**
 * AC-7.6 — 이전/다음 글 내비게이션의 경계.
 *
 * "없는 쪽 자리는 카드 없이 비고 반대쪽은 제자리"를 두 가지로 판정한다.
 *  - 없는 쪽: 그 방향의 링크가 없다(접근성 트리 기준).
 *  - 제자리: 있는 카드가 원래 칸(이전 = 첫 칸, 다음 = 둘째 칸)에 남는다.
 *
 * 빈 자리는 역할·텍스트가 없는 aria-hidden 요소라 role/label/text/testid 어느 쿼리로도
 * 잡히지 않는다. 그래서 칸 위치는 nav의 자식 순서로 본다(셀렉터 사다리 최후 수단) —
 * 2칸 그리드라는 마크업 구조에 결합되므로 레이아웃을 바꾸면 이 테스트도 고쳐야 한다.
 */
const dict = getDictionary('ko');
const older = { slug: '2026-11-29-older', title: '더 오래된 글' };
const newer = { slug: '2026-12-05-newer', title: '더 최근 글' };

function renderNav(adjacency: Parameters<typeof PostNav>[0]['adjacency']) {
  render(<PostNav adjacency={adjacency} locale="ko" dict={dict} />);
  const nav = screen.getByRole('navigation', {
    name: `${dict.post.prev} / ${dict.post.next}`,
  });
  return { slots: [...nav.children] };
}

describe('PostNav 경계', () => {
  it(
    '[AC-7.6] 가장 최신 글이면 다음 글 자리가 비고 이전 글 카드는 첫 칸에 남는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const { slots } = renderNav({ previous: older, next: null });

      const prev = screen.getByRole('link', {
        name: new RegExp(dict.post.prev),
      });
      expect(prev).toHaveAttribute('href', postPath('ko', older.slug));
      expect(prev).toHaveTextContent(older.title);
      expect(
        screen.queryByRole('link', { name: new RegExp(dict.post.next) }),
      ).toBeNull();

      expect(slots).toHaveLength(2);
      expect(slots[0]).toBe(prev);
      expect(slots[1]).toBeEmptyDOMElement();
    },
  );

  it(
    '[AC-7.6] 가장 오래된 글이면 이전 글 자리가 비고 다음 글 카드는 둘째 칸에 남는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const { slots } = renderNav({ previous: null, next: newer });

      const next = screen.getByRole('link', {
        name: new RegExp(dict.post.next),
      });
      expect(next).toHaveAttribute('href', postPath('ko', newer.slug));
      expect(next).toHaveTextContent(newer.title);
      expect(
        screen.queryByRole('link', { name: new RegExp(dict.post.prev) }),
      ).toBeNull();

      expect(slots).toHaveLength(2);
      expect(slots[0]).toBeEmptyDOMElement();
      expect(slots[1]).toBe(next);
    },
  );
});
