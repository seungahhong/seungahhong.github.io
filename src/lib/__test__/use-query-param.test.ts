import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useQueryParam } from '@/lib/use-query-param';

/**
 * AC-4.2 / AC-4.4 — 필터 상태를 URL 쿼리로 읽고 쓰는 훅.
 *
 * 새로고침·새 탭에서 `?tag=`로 필터가 복원되려면(AC-4.4) 훅이 현재 쿼리를 읽어야 하고,
 * 칩 재클릭으로 필터를 풀면(AC-4.2) 그 키만 URL에서 빠져야 한다. 다른 쿼리 키를
 * 지우거나 경로를 바꾸면 안 된다.
 *
 * API 경계: 외부 호출 없음. jsdom의 실제 history/location을 쓴다.
 */

function go(url: string) {
  window.history.replaceState(null, '', url);
}

describe('useQueryParam', () => {
  beforeEach(() => go('/ko/tags/'));

  it(
    '[AC-4.4] 현재 URL의 쿼리 값을 읽고 없으면 null이다',
    { tags: ['regression', 'nightly'] },
    () => {
      go('/ko/tags/?tag=React&page=2');
      expect(renderHook(() => useQueryParam('tag')).result.current[0]).toBe(
        'React',
      );
      expect(
        renderHook(() => useQueryParam('category')).result.current[0],
      ).toBe(null);
    },
  );

  it(
    '[AC-4.4] 값을 쓰면 경로와 다른 쿼리 키는 그대로 두고 그 키만 바꾼다',
    { tags: ['regression', 'nightly'] },
    () => {
      go('/ko/tags/?tag=React&page=2');
      const { result } = renderHook(() => useQueryParam('tag'));

      act(() => result.current[1]('Next.js'));

      expect(window.location.pathname).toBe('/ko/tags/');
      const params = new URLSearchParams(window.location.search);
      expect(params.get('tag')).toBe('Next.js');
      expect(params.get('page')).toBe('2');
      expect(result.current[0]).toBe('Next.js');
    },
  );

  it(
    '[AC-4.2] null을 쓰면 그 키가 URL에서 빠지고 남은 쿼리가 없으면 ?도 남지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      go('/ko/tags/?tag=React');
      const { result } = renderHook(() => useQueryParam('tag'));

      act(() => result.current[1](null));

      expect(window.location.href).toBe(`${window.location.origin}/ko/tags/`);
      expect(result.current[0]).toBe(null);
    },
  );

  it(
    '[AC-4.4] 뒤로가기(popstate)로 URL이 바뀌면 값이 따라 바뀐다',
    { tags: ['regression', 'nightly'] },
    () => {
      go('/ko/tags/?tag=React');
      const { result } = renderHook(() => useQueryParam('tag'));

      act(() => {
        go('/ko/tags/?tag=Vue');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });

      expect(result.current[0]).toBe('Vue');
    },
  );

  it(
    '[AC-4.4] 같은 키를 구독하는 다른 컴포넌트도 쓰기 직후 함께 갱신된다',
    { tags: ['regression', 'nightly'] },
    () => {
      const writer = renderHook(() => useQueryParam('tag'));
      const reader = renderHook(() => useQueryParam('tag'));

      act(() => writer.result.current[1]('CSS'));

      expect(reader.result.current[0]).toBe('CSS');
    },
  );
});
