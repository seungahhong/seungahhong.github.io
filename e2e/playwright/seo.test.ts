import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';

const SITE_ORIGIN = 'https://seungahhong.github.io';
const OUT_DIR = path.join(process.cwd(), 'out');

/** 사이트맵의 <loc> 목록(배포 절대 URL). */
async function sitemapLocs(
  request: APIRequestContext,
  file = '/sitemap.xml',
): Promise<string[]> {
  const response = await request.get(file);
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

/**
 * 사이트맵 URL이 가리키는 페이지의 HTML.
 *
 * 로컬 정적 서버(`serve`)는 `2025-06-29-vite6.0/`처럼 이름에 `.`이 든 디렉토리에서
 * index.html 대신 디렉토리 목록을 돌려주고, index.html을 직접 요청하면 다시
 * 디렉토리로 301을 준다. GitHub Pages는 이 주소를 정상 서빙하므로(배포본에서 확인)
 * 서버가 목록을 준 경우에만 익스포트 산출물을 파일로 직접 읽어 검사한다.
 */
async function fetchPageHtml(
  request: APIRequestContext,
  loc: string,
): Promise<{ status: number; html: string }> {
  const pathname = loc.replace(SITE_ORIGIN, '');
  const response = await request.get(pathname);
  const html = await response.text();
  if (!html.includes('<title>Files within')) {
    return { status: response.status(), html };
  }
  const file = path.join(OUT_DIR, pathname, 'index.html');
  if (!fs.existsSync(file)) return { status: 404, html: '' };
  return { status: 200, html: fs.readFileSync(file, 'utf8') };
}

/**
 * 사이트맵 URL과 canonical이 어긋나면 크롤러 입장에선 사이트맵의 모든 주소가
 * "리다이렉트되는 URL"이 된다(GitHub Pages는 슬래시 없는 주소를 301로 넘긴다).
 * 실제 익스포트 산출물로 두 값이 문자 단위로 같은지 확인한다.
 */
test.describe('sitemap ↔ canonical 정합성', () => {
  test(
    '[AC-10.2] 사이트맵의 모든 URL이 슬래시로 끝난다',
    { tag: ['@smoke', '@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const locs = await sitemapLocs(request);
      expect(locs.length).toBeGreaterThan(0);
      expect(locs.filter((loc) => !loc.endsWith('/'))).toEqual([]);
    },
  );

  test(
    '[AC-10.3] 모든 사이트맵 URL의 canonical이 <loc>과 정확히 일치한다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const locs = await sitemapLocs(request);
      const mismatched: string[] = [];

      for (const loc of locs) {
        const { status, html } = await fetchPageHtml(request, loc);
        if (status !== 200) {
          mismatched.push(`${loc} → HTTP ${status}`);
          continue;
        }
        const canonical = html.match(
          /<link rel="canonical" href="([^"]+)"/,
        )?.[1];
        if (canonical !== loc) {
          mismatched.push(`${loc} → canonical=${canonical ?? '(없음)'}`);
        }
      }

      expect(mismatched).toEqual([]);
    },
  );

  /**
   * 슬러그가 라우트 파라미터로 오갈 때 인코딩이 어긋나면 페이지는 200을 주면서
   * not-found 본문을 렌더한다(soft 404). 그러면 제목·canonical이 레이아웃 기본값으로
   * 떨어지므로, 특수문자가 든 슬러그가 실제 글로 렌더되는지 직접 확인한다.
   */
  test(
    '[AC-1.6] AC-14.5 AC-19.3 특수문자·점이 든 슬러그도 실제 글로 렌더된다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const cases = [
        { slug: '2020-02-17-c-c++', title: 'C/C++' },
        { slug: '2025-06-29-vite6.0', title: 'Vite 6.0' },
      ];

      for (const { slug, title } of cases) {
        const loc = `${SITE_ORIGIN}/ko/posts/${slug}/`;
        const { status, html } = await fetchPageHtml(request, loc);
        expect(status, `${slug} 응답 상태`).toBe(200);
        expect(html, `${slug} 제목`).toContain(`<title>${title} · `);
        expect(html, `${slug} canonical`).toContain(
          `<link rel="canonical" href="${loc}"/>`,
        );
      }
    },
  );
});

/**
 * Gatsby 시절 주소는 2020~2024년 내내 색인돼 있었는데 Next 마이그레이션이
 * 리다이렉트를 남기지 않아 전부 404가 됐다. 정적 호스팅이라 301을 못 쓰므로
 * canonical 스텁으로 새 주소에 합친다 — 여기서 검증할 것은 **크롤러가 받는 HTML**이다.
 * (매핑 자체의 완전성은 `src/lib/__test__/legacy-urls.test.ts`가 옛 배포본 목록에 대고 본다.)
 */
test.describe('Gatsby 옛 주소 → 현재 주소 합치기', () => {
  const cases = [
    {
      from: '/blog/2020/04/2020-04-12-webtools/',
      to: '/ko/posts/2020-04-12-webtools/',
    },
    // 퍼센트 인코딩되는 유일한 슬러그.
    {
      from: '/blog/2020/02/2020-02-17-c-c++/',
      to: '/ko/posts/2020-02-17-c-c++/',
    },
    // 마이그레이션에서 이름이 바뀐 글(RC → 정식 릴리스).
    {
      from: '/blog/2024/11/2024-11-24-react-v19-rc/',
      to: '/ko/posts/2024-12-05-react-v19/',
    },
    { from: '/about/', to: '/ko/about/' },
    { from: '/', to: '/ko/' },
  ];

  test(
    '[AC-10.4] 옛 주소가 200으로 살아 있고 canonical이 현재 주소를 가리킨다',
    { tag: ['@smoke', '@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const broken: string[] = [];

      for (const { from, to } of cases) {
        const { status, html } = await fetchPageHtml(
          request,
          `${SITE_ORIGIN}${from}`,
        );
        if (status !== 200) {
          broken.push(`${from} → HTTP ${status}`);
          continue;
        }
        const canonical = html.match(
          /<link rel="canonical" href="([^"]+)"/,
        )?.[1];
        if (canonical !== `${SITE_ORIGIN}${to}`) {
          broken.push(`${from} → canonical=${canonical ?? '(없음)'}`);
        }
      }

      expect(broken).toEqual([]);
    },
  );

  test(
    '[AC-10.4] 옛 주소 사이트맵의 모든 URL이 /ko/ 아래 현재 주소로 이동한다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const current = new Set(await sitemapLocs(request));
      const legacy = await sitemapLocs(request, '/sitemap-legacy.xml');
      expect(legacy).toHaveLength(59);

      const broken: string[] = [];
      for (const loc of legacy) {
        const { status, html } = await fetchPageHtml(request, loc);
        const refresh = html.match(
          /<meta http-equiv="refresh" content="0; url=([^"]+)"/,
        )?.[1];
        const canonical = html.match(
          /<link rel="canonical" href="([^"]+)"/,
        )?.[1];
        if (
          status !== 200 ||
          !refresh?.startsWith('/ko/') ||
          canonical !== `${SITE_ORIGIN}${refresh}` ||
          !current.has(canonical)
        ) {
          broken.push(`${loc} → ${status} ${refresh} ${canonical}`);
        }
      }
      expect(broken).toEqual([]);
    },
  );

  test(
    '[AC-10.4] 옛 주소에 noindex를 걸지 않는다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      // noindex와 canonical을 함께 주면 noindex가 이겨서, 옛 주소에 쌓인 색인과
      // 백링크가 새 주소로 합쳐지지 않고 그대로 버려진다.
      const indexed: string[] = [];

      for (const { from } of cases) {
        const { html } = await fetchPageHtml(request, `${SITE_ORIGIN}${from}`);
        if (/<meta name="robots" content="[^"]*noindex/.test(html)) {
          indexed.push(from);
        }
      }

      expect(indexed).toEqual([]);
    },
  );

  test(
    '[AC-10.4] JS 없이도 이동하도록 meta refresh를 심는다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      for (const { from, to } of cases) {
        const { html } = await fetchPageHtml(request, `${SITE_ORIGIN}${from}`);
        expect(html, `${from} meta refresh`).toContain(
          `<meta http-equiv="refresh" content="0; url=${to}"/>`,
        );
      }
    },
  );
});

/**
 * 루트 레이아웃이 하나라 정적 HTML은 모두 `<html lang="ko">`로 나온다. JS를 실행하지
 * 않는 크롤러(대부분의 AI 크롤러)는 이 첫 HTML만 보므로, `postbuild`
 * (scripts/localize-html-lang.mjs)가 로케일별로 고쳐 놓았는지 산출물로 확인한다.
 */
test.describe('로케일별 정적 HTML 신호', () => {
  test(
    '사이트맵의 모든 URL이 첫 HTML부터 자기 언어의 lang을 가진다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const expected = { ko: 'ko-KR', en: 'en' } as const;
      const wrong: string[] = [];
      for (const loc of await sitemapLocs(request)) {
        const locale = loc.replace(SITE_ORIGIN, '').split('/')[1] as
          keyof typeof expected | undefined;
        if (!locale || !(locale in expected)) continue;
        const { html } = await fetchPageHtml(request, loc);
        const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
        if (lang !== expected[locale]) wrong.push(`${loc} → ${lang}`);
      }
      expect(wrong).toEqual([]);
    },
  );

  test(
    '로케일별 RSS 피드가 있고 페이지가 자동 발견 링크로 가리킨다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      for (const locale of ['ko', 'en']) {
        const feed = await request.get(`/${locale}/rss.xml`);
        expect(feed.status()).toBe(200);
        const xml = await feed.text();
        expect(xml).toContain('<rss version="2.0"');
        expect(xml).toContain(
          `<atom:link href="${SITE_ORIGIN}/${locale}/rss.xml" rel="self"`,
        );

        const home = await (await request.get(`/${locale}/`)).text();
        expect(home).toContain(
          `<link rel="alternate" type="application/rss+xml" href="${SITE_ORIGIN}/${locale}/rss.xml"/>`,
        );
      }
    },
  );
});

/** 사이트맵의 모든 페이지 HTML (로컬 산출물 기준). */
async function allPageHtml(
  request: APIRequestContext,
): Promise<{ loc: string; html: string }[]> {
  const pages = [];
  for (const loc of await sitemapLocs(request)) {
    const { status, html } = await fetchPageHtml(request, loc);
    expect(status, loc).toBe(200);
    pages.push({ loc, html });
  }
  return pages;
}

/** `<meta name|property="key" content="...">`의 content 값 목록. */
function metaContents(html: string, key: string): string[] {
  const pattern = new RegExp(
    `<meta[^>]*(?:name|property)="${key}"[^>]*content="([^"]*)"`,
    'g',
  );
  return [...html.matchAll(pattern)].map((match) => match[1]);
}

/**
 * 배포 산출물 HTML이 지켜야 할 계약.
 * 로컬 정적 서버로 out/을 검사하므로 "빌드 결과물에 실렸는가"까지만 본다.
 * 운영 서버(GitHub Pages)가 실제로 서빙하는지는 live 영역이라 여기서 확인하지 않는다.
 */
test.describe('배포 산출물 HTML 계약', () => {
  // 섹션 페이지는 로케일 기본 OG 이미지(/og/{ko|en}.png, 1200×630)를 쓰고,
  // 글 상세는 썸네일을 쓴다(없으면 로케일 기본 이미지로 폴백).
  test(
    '[AC-10.5] 모든 페이지의 og:image가 산출물에서 200으로 응답하는 이미지다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const images = new Set<string>();
      for (const { loc, html } of await allPageHtml(request)) {
        const [image] = metaContents(html, 'og:image');
        expect(image, `${loc} og:image`).toBeTruthy();
        const [, locale, section] = loc.replace(SITE_ORIGIN, '').split('/');
        if (section !== 'posts' || loc.endsWith(`/${locale}/posts/`)) {
          expect(image, loc).toBe(`${SITE_ORIGIN}/og/${locale}.png`);
        }
        images.add(image);
      }

      for (const image of images) {
        expect(image.startsWith(`${SITE_ORIGIN}/`), image).toBe(true);
        const response = await request.get(image.replace(SITE_ORIGIN, ''));
        expect(response.status(), image).toBe(200);
        expect(response.headers()['content-type'], image).toMatch(/^image\//);
        if (/\/og\/(ko|en)\.png$/.test(image)) {
          // PNG IHDR: 16~19바이트 = 너비, 20~23바이트 = 높이 (빅엔디언)
          const png = await response.body();
          expect(
            { width: png.readUInt32BE(16), height: png.readUInt32BE(20) },
            image,
          ).toEqual({ width: 1200, height: 630 });
        }
      }
    },
  );

  test(
    '[AC-18.6] 모든 페이지에 검색엔진 소유권 확인 메타가 각 1개씩 값과 함께 있다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const wrong: string[] = [];
      for (const { loc, html } of await allPageHtml(request)) {
        for (const key of [
          'google-site-verification',
          'naver-site-verification',
        ]) {
          const values = metaContents(html, key);
          if (values.length !== 1 || values[0].trim() === '') {
            wrong.push(`${loc} ${key} → ${JSON.stringify(values)}`);
          }
        }
      }
      expect(wrong).toEqual([]);
    },
  );

  // 서버 렌더 HTML만 본다. 클라이언트에서 나중에 그리는 UI(검색 팔레트 등)는
  // 이 검사 범위 밖이다 — 검색 입력은 질의일 뿐 수집 UI가 아니기도 하다.
  test(
    '[AC-20.1] 어느 페이지에도 댓글·구독·로그인 같은 입력 수집 UI가 없다',
    { tag: ['@regression', '@nightly', '@e2e-mock'] },
    async ({ request }) => {
      const collecting =
        /<form[\s>]|<textarea[\s>]|<input[^>]*type="(?:email|password)"/i;
      const found = (await allPageHtml(request))
        .filter(({ html }) => collecting.test(html))
        .map(({ loc, html }) => `${loc} → ${html.match(collecting)?.[0]}`);
      expect(found).toEqual([]);
    },
  );
});

/**
 * AC-16.2 — 정적 호스팅(GitHub Pages)으로 그대로 올릴 수 있는 산출물인가.
 * 서버 진입점이 섞이면 Pages가 서빙하지 못하므로 배포를 막는 smoke로 둔다.
 * 글 첨부(zip·mp4 등)도 정적 자산이라 확장자 허용 목록이 아니라 "서버 코드가 없음"으로 판정한다.
 */
test.describe('정적 익스포트 산출물', () => {
  test(
    '[AC-16.2] out/은 서버 진입점 없이 정적 파일만 담고 .nojekyll을 포함한다',
    { tag: ['@smoke', '@regression', '@nightly', '@e2e-mock'] },
    async () => {
      const files = fs
        .readdirSync(OUT_DIR, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) =>
          path
            .relative(OUT_DIR, path.join(entry.parentPath, entry.name))
            .split(path.sep)
            .join('/'),
        );

      expect(files).toContain('.nojekyll');
      expect(files).toContain('index.html');
      expect(files.filter((file) => /(^|\/)server\.js$/.test(file))).toEqual(
        [],
      );
      expect(
        files.filter((file) => /^(\.next|_next\/server)\//.test(file)),
      ).toEqual([]);
      // 실행되는 JS는 브라우저 번들(_next/static)뿐이어야 한다.
      expect(
        files.filter(
          (file) => file.endsWith('.js') && !file.startsWith('_next/static/'),
        ),
      ).toEqual([]);
    },
  );
});
