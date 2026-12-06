import { describe, expect, it } from 'vitest';
import { buildRssFeed, rfc822 } from '@/lib/feed';
import { getDictionary } from '@/lib/i18n';
import { feedUrl, metadataAlternates } from '@/lib/routes';
import { siteConfig } from '@/lib/site';
import type { PostMeta } from '@/types';

function post(overrides: Partial<PostMeta> = {}): PostMeta {
  return {
    slug: '2026-01-02-a&b',
    title: 'A <&> B',
    date: '2026-01-02',
    category: '프레임워크',
    tags: ['컴파일러'],
    thumbnail: null,
    github: null,
    excerpt: '요약 "문장"',
    readingTime: 3,
    wordCount: 300,
    relDir: '2026/01',
    year: '2026',
    contentLocale: 'ko',
    ...overrides,
  };
}

describe('rfc822', () => {
  it(
    '글 날짜를 KST 자정 기준 RFC 822 날짜로 바꾼다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(rfc822('2026-01-02')).toBe('Thu, 01 Jan 2026 15:00:00 GMT');
    },
  );
});

describe('buildRssFeed', () => {
  const xml = buildRssFeed([post()], 'ko', getDictionary('ko'));

  it('self 링크와 언어를 싣는다', { tags: ['regression', 'nightly'] }, () => {
    expect(xml).toContain(
      `<atom:link href="${siteConfig.url}/ko/rss.xml" rel="self"`,
    );
    expect(xml).toContain('<language>ko-KR</language>');
  });

  it(
    '글 링크는 사이트맵과 같은 / 로 끝나는 절대 URL이다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(xml).toContain(
        `<link>${siteConfig.url}/ko/posts/2026-01-02-a&amp;b/</link>`,
      );
    },
  );

  it(
    'XML 특수문자를 이스케이프한다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(xml).toContain('<title>A &lt;&amp;&gt; B</title>');
      expect(xml).toContain('<description>요약 &quot;문장&quot;</description>');
    },
  );

  it(
    '카테고리와 태그를 category로 싣는다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(xml).toContain('<category>프레임워크</category>');
      expect(xml).toContain('<category>컴파일러</category>');
    },
  );
});

describe('RSS 자동 발견 링크', () => {
  it(
    '섹션 alternates가 같은 로케일 피드를 가리킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(metadataAlternates('en', '/posts').types).toEqual({
        'application/rss+xml': feedUrl('en'),
      });
      expect(feedUrl('en')).toBe(`${siteConfig.url}/en/rss.xml`);
    },
  );
});
