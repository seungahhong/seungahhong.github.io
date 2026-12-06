import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import SearchTrigger from '@/components/search/SearchTrigger';

/**
 * AC-3.10 — 사이드바 검색 박스 등에서 쓰는 팔레트 열기 버튼.
 *
 * `onActivate`(예: 모바일 메뉴 닫기)가 팔레트 열기보다 먼저 돌아야 한다 — 반대면
 * 메뉴가 닫히며 포커스를 가져가 팔레트 입력창 포커스를 빼앗는다.
 *
 * API 경계: 외부 호출 없음. useSearch는 모듈 double.
 */

const calls: string[] = [];
vi.mock('@/components/search/SearchProvider', () => ({
  useSearch: () => ({ open: () => calls.push('open') }),
}));

describe('SearchTrigger', () => {
  beforeEach(() => {
    calls.length = 0;
  });

  it(
    '[AC-3.10] 클릭하면 검색 팔레트를 연다',
    { tags: ['regression', 'nightly'] },
    async () => {
      render(<SearchTrigger>검색</SearchTrigger>);
      await userEvent.click(screen.getByRole('button', { name: '검색' }));
      expect(calls).toEqual(['open']);
    },
  );

  it(
    '[AC-3.10] onActivate가 있으면 팔레트를 열기 전에 먼저 부른다',
    { tags: ['regression', 'nightly'] },
    async () => {
      render(
        <SearchTrigger onActivate={() => calls.push('activate')}>
          검색
        </SearchTrigger>,
      );
      await userEvent.click(screen.getByRole('button', { name: '검색' }));
      expect(calls).toEqual(['activate', 'open']);
    },
  );

  it(
    '[AC-3.10] 폼 안에 있어도 제출하지 않는 type="button"이다',
    { tags: ['regression', 'nightly'] },
    () => {
      render(<SearchTrigger>검색</SearchTrigger>);
      expect(screen.getByRole('button', { name: '검색' })).toHaveAttribute(
        'type',
        'button',
      );
    },
  );
});
