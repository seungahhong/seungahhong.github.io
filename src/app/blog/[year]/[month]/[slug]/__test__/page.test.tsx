import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import LegacyBlogPostRedirect, {
  generateMetadata,
  generateStaticParams,
} from '@/app/blog/[year]/[month]/[slug]/page';
import { getAllPosts, getPostMeta } from '@/lib/posts';
import { siteConfig } from '@/lib/site';

/**
 * AC-13.5 — Gatsby 시절 글 주소 `/blog/<연>/<월>/<슬러그>/`의 이동 스텁.
 *
 * 정적 호스팅이라 301을 못 쓰므로 canonical로 새 주소에 색인을 합친다. noindex를 같이
 * 걸면 canonical 합치기가 무산되므로 걸지 않는다. 옛 주소 목록 자체는
 * legacy-urls.test.ts가 본다 — 여기서는 페이지 배선만.
 *
 * API 경계: 외부 호출 없음. next/navigation의 notFound는 던지는 모듈 double,
 * RedirectClient는 받은 target을 기록하는 double.
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));
const clientTargets: string[] = [];
vi.mock('@/components/layout/RedirectClient', () => ({
  default: ({ target }: { target: string }) => {
    clientTargets.push(target);
    return null;
  },
}));

const params = (year: string, month: string, slug: string) => ({
  params: Promise.resolve({ year, month, slug }),
});

/** 실제 글 하나의 옛 주소(연/월은 글이 놓인 폴더) */
const sample = getAllPosts('ko').find(
  (post) => post.slug === '2024-12-05-react-v19',
)!;
const [year, month] = sample.relDir.split('/');

describe('옛 글 주소 이동 스텁', () => {
  it(
    '[AC-13.5] 모든 글의 옛 주소와 별칭 주소를 정적으로 만든다',
    { tags: ['regression', 'nightly'] },
    () => {
      const routes = generateStaticParams();
      for (const post of getAllPosts('ko')) {
        const [y, m] = post.relDir.split('/');
        expect(routes, post.slug).toContainEqual({
          year: y,
          month: m,
          slug: post.slug,
        });
      }
      expect(routes).toContainEqual({
        year: '2024',
        month: '11',
        slug: '2024-11-24-react-v19-rc',
      });
    },
  );

  it(
    '[AC-13.5] 옛 주소의 canonical이 현재 글 주소(ko, 끝에 /)이고 noindex는 없다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const metadata = await generateMetadata(params(year, month, sample.slug));
      expect(metadata.alternates?.canonical).toBe(
        `${siteConfig.url}/ko/posts/${sample.slug}/`,
      );
      expect(metadata.title).toBe(getPostMeta(sample.slug)?.title);
      expect(metadata.robots).toBeUndefined();
    },
  );

  it(
    '[AC-13.5] 이름이 바뀐 글의 옛 주소는 별칭이 가리키는 현재 글로 합친다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const metadata = await generateMetadata(
        params('2024', '11', '2024-11-24-react-v19-rc'),
      );
      expect(metadata.alternates?.canonical).toBe(
        `${siteConfig.url}/ko/posts/2024-12-05-react-v19/`,
      );
    },
  );

  it(
    '[AC-13.5] 옛 주소는 현재 글로 이동시키고 누를 수 있는 링크를 남긴다',
    { tags: ['regression', 'nightly'] },
    async () => {
      clientTargets.length = 0;
      render(await LegacyBlogPostRedirect(params(year, month, sample.slug)));
      const target = `/ko/posts/${sample.slug}/`;
      expect(clientTargets).toEqual([target]);
      expect(
        document.head.querySelector('meta[http-equiv="refresh"]'),
      ).toHaveAttribute('content', `0; url=${target}`);
      expect(
        screen.getByRole('link', { name: `${sample.title} 페이지로 이동 →` }),
      ).toBeInTheDocument();
    },
  );

  it(
    '[AC-13.5] 연/월이 맞지 않거나 없는 글은 메타데이터 없이 404로 끝낸다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const wrongMonth = params(
        year,
        month === '01' ? '02' : '01',
        sample.slug,
      );
      expect(await generateMetadata(wrongMonth)).toEqual({});
      await expect(LegacyBlogPostRedirect(wrongMonth)).rejects.toThrow(
        'NEXT_NOT_FOUND',
      );
      await expect(
        LegacyBlogPostRedirect(params('2024', '12', 'no-such-post')),
      ).rejects.toThrow('NEXT_NOT_FOUND');
    },
  );
});
