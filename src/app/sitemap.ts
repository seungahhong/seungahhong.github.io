import type { MetadataRoute } from 'next';
import { getAllPosts, getAllSlugs, getPostMeta } from '@/lib/posts';
import { locales } from '@/i18n/config';
import { absoluteUrl, localePath, postPath } from '@/lib/routes';

export const dynamic = 'force-static';

/**
 * `trailingSlash: true`라 실제 서빙 URL과 canonical은 모두 끝에 `/`가 붙는다.
 * 사이트맵도 `absoluteUrl`로 같은 형태를 써야 리다이렉트/중복 URL로 보이지 않는다.
 */
function alternatesFor(
  sub: string,
): MetadataRoute.Sitemap[number]['alternates'] {
  return {
    languages: {
      ko: absoluteUrl(localePath('ko', sub)),
      en: absoluteUrl(localePath('en', sub)),
      'x-default': absoluteUrl(localePath('ko', sub)),
    },
  };
}

/**
 * Google은 lastmod가 실제 수정 시점과 꾸준히 맞을 때만 신뢰한다(어긋나면 사이트 전체의
 * lastmod를 무시). 그래서 빌드 시각이 아니라 글의 수정일(updated, 없으면 발행일)을 쓴다.
 * changefreq·priority는 Google이 쓰지 않지만 다른 검색엔진용으로 남겨 둔다.
 */
function lastModifiedOf(
  post: { date: string; updated?: string } | null | undefined,
) {
  return post ? (post.updated ?? post.date) : undefined;
}

const SECTIONS = [
  { sub: '', priority: 1, changeFrequency: 'daily' },
  { sub: '/posts', priority: 0.9, changeFrequency: 'daily' },
  { sub: '/tags', priority: 0.7, changeFrequency: 'weekly' },
  { sub: '/about', priority: 0.5, changeFrequency: 'monthly' },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  // 목록/홈은 글이 새로 올라오거나 고쳐질 때 바뀌므로 그중 가장 최근 날짜를 쓴다.
  const latest = getAllPosts().map(lastModifiedOf).sort().at(-1);

  for (const { sub, priority, changeFrequency } of SECTIONS) {
    for (const lang of locales) {
      entries.push({
        url: absoluteUrl(localePath(lang, sub)),
        lastModified: sub === '/about' ? undefined : latest,
        changeFrequency,
        priority,
        alternates: alternatesFor(sub),
      });
    }
  }

  for (const slug of getAllSlugs()) {
    for (const lang of locales) {
      entries.push({
        url: absoluteUrl(postPath(lang, slug)),
        lastModified: lastModifiedOf(getPostMeta(slug, lang)),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: alternatesFor(`/posts/${slug}`),
      });
    }
  }

  return entries;
}
