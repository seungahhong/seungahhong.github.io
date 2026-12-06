import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Breadcrumb from '@/components/post/Breadcrumb';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/i18n/config';

/**
 * AC-7.8 — 글 상세 브레드크럼 `홈 / 포스트 / {카테고리} / {제목}`.
 *
 * API 경계: 외부 호출 없음.
 */

function renderCrumb(locale: Locale) {
  render(
    <Breadcrumb
      locale={locale}
      dict={getDictionary(locale)}
      category="프레임워크"
      title="React 19 정리"
    />,
  );
  return screen.getByRole('navigation', { name: 'breadcrumb' });
}

describe('Breadcrumb', () => {
  it(
    '[AC-7.8] 홈 / 포스트 / 카테고리 / 제목 순서로 보인다',
    { tags: ['regression', 'nightly'] },
    () => {
      const items = within(renderCrumb('ko'))
        .getAllByRole('listitem')
        .filter((item) => item.getAttribute('aria-hidden') !== 'true')
        .map((item) => item.textContent);
      expect(items).toEqual(['홈', '포스트', '프레임워크', 'React 19 정리']);
    },
  );

  it(
    '[AC-7.8] 마지막 항목(제목)에만 aria-current="page"가 있다',
    { tags: ['regression', 'nightly'] },
    () => {
      const nav = renderCrumb('ko');
      const current = nav.querySelectorAll('[aria-current]');
      expect(current).toHaveLength(1);
      expect(current[0]).toHaveAttribute('aria-current', 'page');
      expect(current[0]).toHaveTextContent('React 19 정리');
    },
  );

  it(
    '[AC-7.8] 홈·포스트 링크가 현재 로케일 경로를 가리킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      const nav = renderCrumb('en');
      expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute(
        'href',
        '/en',
      );
      expect(within(nav).getByRole('link', { name: 'Posts' })).toHaveAttribute(
        'href',
        '/en/posts',
      );
    },
  );

  it(
    '[AC-7.8] 구분자 "/"는 스크린리더가 읽지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const separators = within(renderCrumb('ko'))
        .getAllByRole('listitem', { hidden: true })
        .filter((item) => item.textContent === '/');
      expect(separators).toHaveLength(3);
      for (const separator of separators) {
        expect(separator).toHaveAttribute('aria-hidden', 'true');
      }
    },
  );
});
