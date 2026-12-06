import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { getAllSlugs, getPostMeta } from '@/lib/posts';
import { siteConfig } from '@/lib/site';

/**
 * AC-10.1 / AC-10.2 — 사이트맵 구성과 lastmod.
 *
 * 실제 contents/blog를 읽는다(빌드 타임과 같은 입력). lastmod는 CLAUDE.md 규약대로
 * 글의 `updated`(없으면 발행일)여야 한다 — 빌드 시각을 쓰면 Google이 사이트 전체의
 * lastmod를 무시한다.
 *
 * API 경계: 외부 호출 없음. 로컬 콘텐츠 파일만 읽는다.
 */

const SECTIONS = ['', '/posts', '/tags', '/about'];
const entries = sitemap();
const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

describe('sitemap', () => {
  it(
    '[AC-10.1] 섹션 4개와 전체 글 상세가 ko·en 두 로케일로 빠짐없이 한 번씩 실린다',
    { tags: ['regression', 'nightly'] },
    () => {
      const slugs = getAllSlugs();
      const expected = [
        ...SECTIONS.flatMap((sub) =>
          ['ko', 'en'].map((lang) => `${siteConfig.url}/${lang}${sub}/`),
        ),
        ...slugs.flatMap((slug) =>
          ['ko', 'en'].map(
            (lang) => `${siteConfig.url}/${lang}/posts/${slug}/`,
          ),
        ),
      ];
      expect(entries.map((entry) => entry.url).sort()).toEqual(expected.sort());
    },
  );

  it(
    '[AC-10.2] 모든 URL과 hreflang 대체 URL이 /로 끝나는 절대 URL이다',
    { tags: ['regression', 'nightly'] },
    () => {
      for (const entry of entries) {
        const urls = [
          entry.url,
          ...Object.values(entry.alternates?.languages ?? {}),
        ];
        for (const url of urls) {
          expect(url, entry.url).toMatch(new RegExp(`^${siteConfig.url}/.*/$`));
        }
      }
    },
  );

  it(
    '[AC-10.1] 각 항목의 hreflang이 ko·en·x-default(=ko)로 같은 페이지를 가리킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      const entry = byUrl.get(
        `${siteConfig.url}/en/posts/2024-12-05-react-v19/`,
      );
      expect(entry?.alternates?.languages).toEqual({
        ko: `${siteConfig.url}/ko/posts/2024-12-05-react-v19/`,
        en: `${siteConfig.url}/en/posts/2024-12-05-react-v19/`,
        'x-default': `${siteConfig.url}/ko/posts/2024-12-05-react-v19/`,
      });
    },
  );

  it(
    '[AC-10.1] 글 lastmod는 수정일(updated), 없으면 발행일이다',
    { tags: ['regression', 'nightly'] },
    () => {
      // react-v19는 2026-12-06에 내용을 고쳐 updated가 붙었다.
      expect(
        byUrl.get(`${siteConfig.url}/ko/posts/2024-12-05-react-v19/`)
          ?.lastModified,
      ).toBe('2026-12-06');
      for (const slug of getAllSlugs()) {
        const meta = getPostMeta(slug, 'ko');
        expect(
          byUrl.get(`${siteConfig.url}/ko/posts/${slug}/`)?.lastModified,
          slug,
        ).toBe(meta?.updated ?? meta?.date);
      }
    },
  );

  it(
    '[AC-10.1] 목록·홈 lastmod는 가장 최근 글 날짜이고 about에는 lastmod가 없다',
    { tags: ['regression', 'nightly'] },
    () => {
      const postDates = entries
        .filter(
          (entry) =>
            entry.url.includes('/posts/') && !entry.url.endsWith('/posts/'),
        )
        .map((entry) => String(entry.lastModified));
      const latest = postDates.sort().at(-1);

      expect(byUrl.get(`${siteConfig.url}/ko/`)?.lastModified).toBe(latest);
      expect(byUrl.get(`${siteConfig.url}/en/posts/`)?.lastModified).toBe(
        latest,
      );
      expect(
        byUrl.get(`${siteConfig.url}/ko/about/`)?.lastModified,
      ).toBeUndefined();
    },
  );
});
