import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Footer from '@/components/layout/Footer';
import { getDictionary } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';
import type { Locale } from '@/i18n/config';

/**
 * AC-11.6 — 공통 푸터의 소셜 링크와 저작권 표기.
 *
 * 아이콘만 있는 링크라 접근 가능한 이름(aria-label)이 곧 링크 텍스트다. 외부로 나가는
 * 새 탭 링크는 opener를 넘기지 않는다. 브랜드 이름(GitHub 등)은 영어 단어라 ko 화면에서도
 * 그대로 두고, en 화면에서는 lang="en"을 단다(현재 동작).
 *
 * API 경계: 외부 호출 없음. 연도는 가짜 시계로 고정.
 */

afterEach(() => vi.useRealTimers());

function renderFooter(locale: Locale) {
  render(<Footer locale={locale} dict={getDictionary(locale)} />);
  return screen.getByRole('navigation', { name: 'social' });
}

describe('Footer', () => {
  it(
    '[AC-11.6] GitHub·LinkedIn·Notion 링크가 설정의 주소로 새 탭에서 열린다',
    { tags: ['regression', 'nightly'] },
    () => {
      const nav = renderFooter('ko');
      const expected = {
        GitHub: siteConfig.social.github,
        LinkedIn: siteConfig.social.linkedin,
        Notion: siteConfig.social.notion,
      };
      const links = within(nav).getAllByRole('link');
      expect(links.map((link) => link.getAttribute('aria-label'))).toEqual(
        Object.keys(expected),
      );
      for (const [name, href] of Object.entries(expected)) {
        const link = within(nav).getByRole('link', { name });
        expect(link).toHaveAttribute('href', href);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link.getAttribute('rel')?.split(' ')).toEqual(
          expect.arrayContaining(['noopener', 'noreferrer']),
        );
      }
    },
  );

  it(
    '[AC-11.6] en 화면에서는 소셜 링크에 lang="en"을, ko 화면에서는 달지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      for (const link of within(renderFooter('en')).getAllByRole('link')) {
        expect(link).toHaveAttribute('lang', 'en');
      }
      document.body.innerHTML = '';
      for (const link of within(renderFooter('ko')).getAllByRole('link')) {
        expect(link).not.toHaveAttribute('lang');
      }
    },
  );

  it(
    '[AC-11.6] 저작권 연도는 시작 연도부터 올해까지다',
    { tags: ['regression', 'nightly'] },
    () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2031-03-01T00:00:00+09:00'));
      renderFooter('ko');
      expect(
        screen.getByText(new RegExp(`©\\s*${siteConfig.since}–2031`)),
      ).toBeInTheDocument();
    },
  );
});
