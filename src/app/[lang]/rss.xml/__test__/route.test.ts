import { describe, expect, it, vi } from 'vitest';
import { GET, generateStaticParams } from '@/app/[lang]/rss.xml/route';
import { getAllPosts } from '@/lib/posts';
import { feedUrl } from '@/lib/routes';

/**
 * AC-10.9 — 로케일별 RSS 피드 라우트.
 *
 * 피드 문서 형식은 feed.test.ts가 본다. 여기서는 라우트 배선 — 로케일마다 정적으로
 * 만들어지고, 그 로케일의 글만 담아 RSS MIME으로 응답하며, 모르는 로케일은 404 — 을 본다.
 *
 * API 경계: 외부 호출 없음. next/navigation의 notFound만 모듈 double(던지는 함수).
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const call = (lang: string) =>
  GET(new Request(`http://localhost/${lang}/rss.xml`), {
    params: Promise.resolve({ lang }),
  });

describe('rss.xml route', () => {
  it(
    '[AC-10.9] ko·en 두 로케일 피드를 정적으로 만든다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(generateStaticParams()).toEqual([{ lang: 'ko' }, { lang: 'en' }]);
    },
  );

  it(
    '[AC-10.9] RSS MIME으로 응답하고 그 로케일의 글을 모두 담는다',
    { tags: ['regression', 'nightly'] },
    async () => {
      for (const lang of ['ko', 'en'] as const) {
        const response = await call(lang);
        expect(response.status).toBe(200);
        expect(response.headers.get('Content-Type')).toBe(
          'application/rss+xml; charset=utf-8',
        );
        const body = await response.text();
        expect(body).toContain(`<atom:link href="${feedUrl(lang)}"`);
        // 번역 커버리지가 100%라 글 수만 세면 다른 로케일 글이 섞여도 같다 — 제목으로 본다.
        const titles = [
          ...body.matchAll(/<item>\s*<title>([^<]*)<\/title>/g),
        ].map((match) => match[1]);
        expect(titles).toEqual(
          getAllPosts(lang).map((post) => escapeXml(post.title)),
        );
        expect(body).toContain(`/${lang}/posts/`);
        expect(body).not.toContain(`/${lang === 'ko' ? 'en' : 'ko'}/posts/`);
      }
    },
  );

  it(
    '[AC-10.9] ko·en 피드의 글 제목이 서로 다르다(로케일 혼입 검사가 공허하지 않음)',
    { tags: ['regression', 'nightly'] },
    () => {
      const ko = getAllPosts('ko').map((post) => post.title);
      const en = getAllPosts('en').map((post) => post.title);
      expect(ko).not.toEqual(en);
    },
  );

  it(
    '[AC-10.9] 지원하지 않는 로케일은 404로 끝낸다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await expect(call('ja')).rejects.toThrow('NEXT_NOT_FOUND');
    },
  );
});
