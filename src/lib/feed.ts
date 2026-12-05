import { localeHtmlLang, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/lib/i18n';
import type { PostMeta } from '@/types';
import { absoluteUrl, feedUrl, localePath, postPath } from '@/lib/routes';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * 글 날짜(YYYY-MM-DD)를 RSS의 RFC 822 날짜로 바꾼다.
 * 글은 한국 시간 기준으로 쓰이므로 KST 자정으로 본다.
 */
export function rfc822(date: string): string {
  return new Date(`${date}T00:00:00+09:00`).toUTCString();
}

/** 로케일별 RSS 2.0 문서. 목록과 같은 순서(최신순)로 모든 글을 싣는다. */
export function buildRssFeed(
  posts: PostMeta[],
  locale: Locale,
  dict: Dictionary,
): string {
  const home = absoluteUrl(localePath(locale));
  const self = feedUrl(locale);
  const items = posts.map((post) => {
    const url = absoluteUrl(postPath(locale, post.slug));
    const categories = [post.category, ...post.tags]
      .map((name) => `      <category>${escapeXml(name)}</category>`)
      .join('\n');
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${rfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.excerpt)}</description>`,
      `      <dc:creator>${escapeXml(dict.meta.author)}</dc:creator>`,
      categories,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${escapeXml(dict.meta.siteTitle)}</title>`,
    `    <link>${escapeXml(home)}</link>`,
    `    <description>${escapeXml(dict.meta.siteDescription)}</description>`,
    `    <language>${localeHtmlLang[locale]}</language>`,
    `    <atom:link href="${escapeXml(self)}" rel="self" type="application/rss+xml"/>`,
    ...(posts[0]
      ? [`    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>`]
      : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
