// @vitest-environment node
// 본문 렌더(shiki 4.6+)는 wasm을 Blob.stream()으로 읽는데 jsdom의 Blob엔 stream()이 없다.
// 그래서 node 환경에서 정적 HTML로 렌더하고, 접근성 쿼리는 그 HTML을 jsdom 문서로 파싱해 쓴다.
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import PostPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/[lang]/posts/[slug]/page';
import { getAllSlugs, getPostMeta } from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { makePostMeta } from '@/lib/__test__/fixtures/post-meta';
import { jsonLdTypes } from '@/app/__test__/helpers/json-ld';

/**
 * AC-10.4 / AC-10.5 / AC-10.6 / AC-14.5 — 글 상세 페이지의 메타데이터와 조립.
 *
 * 글 상세의 og:image는 썸네일이고, 썸네일이 없으면 로케일 기본 이미지로 떨어진다
 * (AC-10.5, 2026-12-06 정정). 실제 글은 모두 썸네일이 있어 폴백 분기에 닿지 않으므로,
 * 썸네일 없는 가짜 글 하나만 getPostMeta에 끼워 넣는다.
 *
 * API 경계: 외부 호출 없음. next/navigation의 notFound는 던지는 모듈 double,
 * @/lib/posts는 실제 구현을 쓰되 가짜 슬러그 하나만 덧붙인다
 * (픽스처: makePostMeta [스키마 유도 — 실측 캡처 아님]).
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));
vi.mock('@/lib/posts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/posts')>();
  return {
    ...actual,
    getPostMeta: (slug: string, locale?: 'ko' | 'en') =>
      slug === 'no-thumbnail'
        ? makePostMeta({ slug, title: '썸네일 없는 글', thumbnail: null })
        : actual.getPostMeta(slug, locale),
  };
});

// jsdom은 vitest가 쓰는 직접 의존성이지만 타입 패키지가 없다 — 쓰는 부분만 타입을 붙인다.
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string) => { window: { document: Document } };
};

const SLUG = '2024-12-05-react-v19';
const params = (lang: string, slug: string) => ({
  params: Promise.resolve({ lang, slug }),
});

async function renderPost(lang: string, slug: string) {
  const html = renderToStaticMarkup(await PostPage(params(lang, slug)));
  return new JSDOM(`<!DOCTYPE html><body>${html}</body>`).window.document.body;
}

describe('글 상세 메타데이터', () => {
  it(
    '[AC-10.4] 모든 글을 ko·en 두 로케일로 정적으로 만든다',
    { tags: ['regression', 'nightly'] },
    () => {
      const routes = generateStaticParams();
      expect(routes).toHaveLength(getAllSlugs().length * 2);
      expect(routes).toContainEqual({ lang: 'en', slug: SLUG });
    },
  );

  it(
    '[AC-10.4] canonical과 hreflang ko·en·x-default가 끝에 /가 붙은 글 주소다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { alternates } = await generateMetadata(params('en', SLUG));
      expect(alternates?.canonical).toBe(`${siteConfig.url}/en/posts/${SLUG}/`);
      expect(alternates?.languages).toEqual({
        ko: `${siteConfig.url}/ko/posts/${SLUG}/`,
        en: `${siteConfig.url}/en/posts/${SLUG}/`,
        'x-default': `${siteConfig.url}/ko/posts/${SLUG}/`,
      });
    },
  );

  it(
    '[AC-10.4] 이름에 .이 든 슬러그도 canonical 끝에 /가 붙는다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { alternates } = await generateMetadata(
        params('ko', '2025-06-29-vite6.0'),
      );
      expect(alternates?.canonical).toBe(
        `${siteConfig.url}/ko/posts/2025-06-29-vite6.0/`,
      );
    },
  );

  it(
    '[AC-10.4] article 유형이며 발행·수정 시각은 frontmatter의 date·updated다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(params('ko', SLUG));
      expect(openGraph).toMatchObject({
        type: 'article',
        publishedTime: expect.stringMatching(/^2024-12-05T/),
        modifiedTime: expect.stringMatching(/^2026-12-06T/),
        locale: 'ko_KR',
        alternateLocale: ['en_US'],
      });
    },
  );

  it(
    '[AC-10.5] og:image는 글 썸네일이고 카드는 summary_large_image다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const thumbnail = getPostMeta(SLUG, 'ko')?.thumbnail;
      expect(thumbnail).toBeTruthy();
      const { openGraph, twitter } = await generateMetadata(params('ko', SLUG));
      expect(openGraph?.images).toEqual([
        expect.objectContaining({ url: thumbnail }),
      ]);
      expect(twitter).toMatchObject({
        card: 'summary_large_image',
        images: [thumbnail],
      });
    },
  );

  it(
    '[AC-10.5] 썸네일이 없는 글은 로케일 기본 OG 이미지로 떨어진다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(
        params('en', 'no-thumbnail'),
      );
      expect(openGraph?.images).toEqual([
        expect.objectContaining({ url: '/og/en.png' }),
      ]);
    },
  );

  it(
    '[AC-14.5] 없는 글의 메타데이터는 비어 있다',
    { tags: ['regression', 'nightly'] },
    async () => {
      expect(await generateMetadata(params('ko', 'does-not-exist'))).toEqual(
        {},
      );
    },
  );
});

describe('글 상세 조립', () => {
  it(
    '[AC-14.5] 없는 글은 404로 끝낸다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await expect(PostPage(params('ko', 'does-not-exist'))).rejects.toThrow(
        'NEXT_NOT_FOUND',
      );
    },
  );

  it(
    '[AC-14.5] 실제 글은 제목(h1)과 본문을 그린다',
    { tags: ['regression', 'nightly'], timeout: 30_000 },
    async () => {
      const body = await renderPost('ko', SLUG);
      expect(within(body).getByRole('heading', { level: 1 })).toHaveTextContent(
        getPostMeta(SLUG, 'ko')!.title,
      );
      expect(body.querySelector('.post-prose')?.innerHTML).toContain(
        '<code>&lt;form',
      );
    },
  );

  it(
    '[AC-10.6] 구조화 데이터는 BlogPosting과 BreadcrumbList다',
    { tags: ['regression', 'nightly'], timeout: 30_000 },
    async () => {
      expect(jsonLdTypes(await renderPost('en', SLUG))).toEqual([
        'BlogPosting',
        'BreadcrumbList',
      ]);
    },
  );
});
