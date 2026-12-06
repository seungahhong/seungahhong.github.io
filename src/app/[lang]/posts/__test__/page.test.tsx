import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostsPage, { generateMetadata } from '@/app/[lang]/posts/page';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { jsonLdNodes, jsonLdTypes } from '@/app/__test__/helpers/json-ld';

/**
 * AC-10.4 / AC-10.5 / AC-10.6 — 글 목록 페이지의 메타데이터와 구조화 데이터.
 *
 * 목록 화면 동작(필터·정렬)은 PostsExplorer 테스트와 E2E가 본다. 여기서는 페이지가
 * 넘기는 메타데이터와 JSON-LD가 그 로케일의 전체 글을 담는지만 본다.
 *
 * API 경계: 외부 호출 없음.
 */

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

describe('PostsPage', () => {
  it(
    '[AC-10.4] 제목·설명은 사전의 목록 문구이고 canonical은 /{lang}/posts/다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const dict = getDictionary('en');
      const metadata = await generateMetadata(params('en'));
      expect(metadata.title).toBe(dict.posts.title);
      expect(metadata.description).toBe(dict.posts.subtitle);
      expect(metadata.alternates?.canonical).toBe(
        `${siteConfig.url}/en/posts/`,
      );
    },
  );

  it(
    '[AC-10.5] og:image는 로케일 기본 이미지다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(params('ko'));
      expect(openGraph?.images).toEqual([
        expect.objectContaining({
          url: '/og/ko.png',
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
      const { container } = render(await PostsPage(params('ko')));
      expect(jsonLdTypes(container)).toEqual([
        'CollectionPage',
        'BreadcrumbList',
      ]);
    },
  );

  it(
    '[AC-10.6] CollectionPage 목록이 그 로케일의 전체 글을 최신순으로 담는다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { container } = render(await PostsPage(params('en')));
      const [collection] = jsonLdNodes(container);
      const list = collection.mainEntity as {
        numberOfItems: number;
        itemListElement: { name: string }[];
      };
      const posts = getAllPosts('en');
      expect(list.numberOfItems).toBe(posts.length);
      expect(list.itemListElement.map((item) => item.name)).toEqual(
        posts.map((post) => post.title),
      );
    },
  );
});
