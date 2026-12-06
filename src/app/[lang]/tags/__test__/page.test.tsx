import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TagsPage, { generateMetadata } from '@/app/[lang]/tags/page';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { jsonLdTypes } from '@/app/__test__/helpers/json-ld';

/**
 * AC-10.4 / AC-10.5 / AC-10.6 — 태그 페이지의 메타데이터와 구조화 데이터.
 *
 * API 경계: 외부 호출 없음.
 */

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

describe('TagsPage', () => {
  it(
    '[AC-10.4] 제목·설명은 사전의 태그 문구이고 canonical은 /{lang}/tags/다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const dict = getDictionary('ko');
      const metadata = await generateMetadata(params('ko'));
      expect(metadata.title).toBe(dict.tags.title);
      expect(metadata.description).toBe(dict.tags.subtitle);
      expect(metadata.alternates?.canonical).toBe(`${siteConfig.url}/ko/tags/`);
    },
  );

  it(
    '[AC-10.4] keywords는 그 로케일 글에 쓰인 태그 전부다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { keywords } = await generateMetadata(params('en'));
      const tags = new Set(getAllPosts('en').flatMap((post) => post.tags));
      expect(keywords).toHaveLength(tags.size);
      expect(new Set(keywords as string[])).toEqual(tags);
    },
  );

  it(
    '[AC-10.5] og:image는 로케일 기본 이미지다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(params('en'));
      expect(openGraph?.images).toEqual([
        expect.objectContaining({
          url: '/og/en.png',
          width: 1200,
          height: 630,
        }),
      ]);
    },
  );

  it(
    '[AC-10.6] 구조화 데이터는 CollectionPage와 BreadcrumbList다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { container } = render(await TagsPage(params('ko')));
      expect(jsonLdTypes(container)).toEqual([
        'CollectionPage',
        'BreadcrumbList',
      ]);
    },
  );
});
