import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { buildRssFeed } from '@/lib/feed';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** `/ko/rss.xml`, `/en/rss.xml` — 빌드 시 정적 파일로 익스포트된다. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const body = buildRssFeed(getAllPosts(lang), lang, getDictionary(lang));
  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
