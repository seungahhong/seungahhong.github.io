import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Header from '@/components/layout/Header';
import { getDictionary } from '@/lib/i18n';

/**
 * AC-1.4 / AC-3.10 — 상단 내비게이션·모바일 메뉴·검색 진입.
 *
 * 현재 위치 표시(aria-current)는 하위 경로(글 상세 → 포스트)까지 이어져야 하고, 홈은
 * 정확히 홈일 때만 켜져야 한다. 모바일 메뉴 버튼은 열림 상태를 aria-expanded로 알린다.
 *
 * API 경계: 외부 호출 없음. usePathname·useSearch는 모듈 double,
 * 언어·테마 버튼은 각자 테스트가 있으므로 빈 컴포넌트로 바꾼다.
 */

let pathname = '/ko/';
const openSearch = vi.fn();

vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
vi.mock('@/components/search/SearchProvider', () => ({
  useSearch: () => ({ open: openSearch }),
}));
vi.mock('@/components/layout/LanguageSwitcher', () => ({
  default: () => null,
}));
vi.mock('@/components/layout/ThemeToggle', () => ({ default: () => null }));

const dict = getDictionary('ko');

function renderAt(path: string) {
  pathname = path;
  render(<Header locale="ko" dict={dict} />);
}

/** 데스크톱 메뉴(내비게이션 안의 목록)에서 현재 위치로 표시된 링크 이름들 */
function currentDesktop() {
  const nav = screen.getByRole('navigation', { name: dict.nav.home });
  return within(within(nav).getByRole('list'))
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
    .map((link) => link.textContent);
}

describe('Header', () => {
  beforeEach(() => openSearch.mockClear());

  it(
    '[AC-1.4] 메뉴 4개가 현재 로케일 경로를 가리킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderAt('/ko/');
      const nav = screen.getByRole('navigation', { name: dict.nav.home });
      const links = within(within(nav).getByRole('list')).getAllByRole('link');
      expect(
        links.map((link) => [link.textContent, link.getAttribute('href')]),
      ).toEqual([
        ['홈', '/ko'],
        ['포스트', '/ko/posts'],
        ['태그', '/ko/tags'],
        ['About', '/ko/about'],
      ]);
    },
  );

  it(
    '[AC-1.4] 홈에서는 홈만 현재 위치다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderAt('/ko/');
      expect(currentDesktop()).toEqual(['홈']);
    },
  );

  it(
    '[AC-1.4] 글 상세(하위 경로)에서는 포스트가 현재 위치이고 홈은 아니다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderAt('/ko/posts/2024-12-05-react-v19/');
      expect(currentDesktop()).toEqual(['포스트']);
    },
  );

  it(
    '[AC-1.4] 이름이 겹치는 경로(/postsX)는 포스트로 치지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderAt('/ko/postscript/');
      expect(currentDesktop()).toEqual([]);
    },
  );

  it(
    '[AC-1.4] 모바일 메뉴 버튼이 메뉴를 열고 닫으며 상태를 aria-expanded로 알린다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const user = userEvent.setup();
      renderAt('/ko/tags/');
      const opener = screen.getByRole('button', { name: dict.nav.openMenu });
      expect(opener).toHaveAttribute('aria-expanded', 'false');
      expect(document.getElementById('mobile-menu')).toBeNull();

      await user.click(opener);
      const closer = screen.getByRole('button', { name: dict.nav.closeMenu });
      expect(closer).toHaveAttribute('aria-expanded', 'true');
      expect(closer).toHaveAttribute('aria-controls', 'mobile-menu');
      const drawer = document.getElementById('mobile-menu')!;
      expect(
        within(drawer).getByRole('link', { name: /태그/ }),
      ).toHaveAttribute('aria-current', 'page');

      await user.click(within(drawer).getByRole('link', { name: /About/ }));
      expect(document.getElementById('mobile-menu')).toBeNull();
    },
  );

  it(
    '[AC-3.10] 헤더 검색 버튼이 검색 팔레트를 연다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const user = userEvent.setup();
      renderAt('/ko/');
      await user.click(
        screen.getByRole('button', { name: new RegExp(dict.nav.search) }),
      );
      expect(openSearch).toHaveBeenCalledTimes(1);
    },
  );

  it(
    '[AC-3.10] 모바일 메뉴의 검색 버튼은 메뉴를 닫고 팔레트를 연다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const user = userEvent.setup();
      renderAt('/ko/');
      await user.click(screen.getByRole('button', { name: dict.nav.openMenu }));
      const drawer = document.getElementById('mobile-menu')!;
      await user.click(
        within(drawer).getByRole('button', {
          name: dict.nav.searchPlaceholder,
        }),
      );
      expect(openSearch).toHaveBeenCalledTimes(1);
      expect(document.getElementById('mobile-menu')).toBeNull();
    },
  );
});
