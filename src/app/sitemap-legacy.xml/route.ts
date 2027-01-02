import { getIndexedLegacyPaths } from '@/lib/legacy-urls';
import { absoluteUrl } from '@/lib/routes';

export const dynamic = 'force-static';

/**
 * `/sitemap-legacy.xml` — 개편 전(Gatsby) 주소 목록.
 *
 * 사이트맵 자체로는 리다이렉트할 수 없다. 이동은 각 주소의 스텁(canonical +
 * meta refresh → `/ko/...`)이 맡고, 이 파일은 크롤러가 옛 주소를 다시 방문해
 * 그 이동을 빨리 확인하게 한다. `sitemap.xml`에 섞으면 canonical이 아닌 주소가
 * 들어가 현재 주소의 신호가 흐려지므로 파일을 나눴다.
 */
export function GET() {
  const urls = getIndexedLegacyPaths()
    .map((path) => `<url><loc>${absoluteUrl(path)}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
