import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AboutPage, { generateMetadata } from '@/app/[lang]/about/page';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { jsonLdTypes } from '@/app/__test__/helpers/json-ld';

/**
 * AC-11.3 / AC-11.4 / AC-10.6 — About 페이지의 링크·FAQ·구조화 데이터.
 *
 * AC-11.4 원문의 "71편"은 2026-08-03 기준 실측이다. 사전은 `{postCount}` 자리표시자로
 * 실제 글 수를 채우므로, 오라클은 그 로케일의 실제 글 수다.
 *
 * API 경계: 외부 호출 없음.
 */

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

async function renderAbout(lang: 'ko' | 'en') {
  return render(await AboutPage(params(lang))).container;
}

/** 섹션에 접근 가능한 이름이 없어 region이 아니다 — 제목(h2)에서 감싼 section으로 올라간다. */
function linksSection(lang: 'ko' | 'en') {
  const heading = screen.getByRole('heading', {
    level: 2,
    name: getDictionary(lang).about.linksHeading,
  });
  const section = heading.closest('section');
  if (!section) throw new Error('링크 섹션이 없다');
  return section;
}

describe('AboutPage', () => {
  it(
    '[AC-11.3] 링크 5개(GitHub·Portfolio·LinkedIn·Notion·Email)가 설정의 주소를 가리킨다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderAbout('ko');
      const hrefs = within(linksSection('ko'))
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'));
      expect(hrefs).toEqual([
        siteConfig.social.github,
        siteConfig.social.portfolio,
        siteConfig.social.linkedin,
        siteConfig.social.notion,
        `mailto:${siteConfig.social.email}`,
      ]);
    },
  );

  it(
    '[AC-11.3] Email만 같은 탭이고 나머지는 opener 없이 새 탭에서 열린다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await renderAbout('ko');
      for (const link of within(linksSection('ko')).getAllByRole('link')) {
        if (link.getAttribute('href')?.startsWith('mailto:')) {
          expect(link).not.toHaveAttribute('target');
        } else {
          expect(link).toHaveAttribute('target', '_blank');
          expect(link.getAttribute('rel')).toContain('noopener');
        }
      }
    },
  );

  it(
    '[AC-11.4] FAQ 답변의 자리표시자가 실제 글 수와 시작 연도로 채워진다',
    { tags: ['regression', 'nightly'] },
    async () => {
      for (const lang of ['ko', 'en'] as const) {
        const container = await renderAbout(lang);
        const text = container.textContent ?? '';
        expect(text).not.toMatch(/\{postCount\}|\{since\}/);
        expect(text).toContain(String(getAllPosts(lang).length));
        expect(text).toContain(String(siteConfig.since));
      }
    },
  );

  it(
    '[AC-10.6] 구조화 데이터는 ProfilePage·FAQPage·BreadcrumbList다',
    { tags: ['regression', 'nightly'] },
    async () => {
      expect(new Set(jsonLdTypes(await renderAbout('ko')))).toEqual(
        new Set(['ProfilePage', 'FAQPage', 'BreadcrumbList']),
      );
    },
  );

  it(
    '[AC-10.4] 메타데이터는 profile 유형이고 canonical은 /{lang}/about/다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const metadata = await generateMetadata(params('en'));
      expect(metadata.openGraph).toMatchObject({ type: 'profile' });
      expect(metadata.alternates?.canonical).toBe(
        `${siteConfig.url}/en/about/`,
      );
    },
  );
});
