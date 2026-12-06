import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LangLayout, {
  generateMetadata,
  generateStaticParams,
} from '@/app/[lang]/layout';
import { getDictionary } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/lib/site';

/**
 * AC-10.4 / AC-10.5 / AC-12.2 — 로케일 레이아웃의 메타데이터와 공통 골격.
 *
 * 홈·섹션 페이지가 이어받는 기본 메타데이터(title 템플릿·hreflang·og)가 로케일별로
 * 맞는지, 모르는 로케일은 404로 끝내는지, 본문 건너뛰기 대상(#main-content)이
 * 실제로 있는지를 본다.
 *
 * API 경계: 외부 호출 없음. next/navigation은 모듈 double(notFound는 던진다),
 * 헤더의 언어·테마 버튼은 각자 테스트가 있어 빈 컴포넌트로 바꾼다.
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
  usePathname: () => '/ko/',
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock('@/components/layout/LanguageSwitcher', () => ({
  default: () => null,
}));
vi.mock('@/components/layout/ThemeToggle', () => ({ default: () => null }));

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

afterEach(() => {
  document.documentElement.lang = '';
});

describe('[lang] layout 메타데이터', () => {
  it(
    '[AC-10.4] ko·en 두 로케일을 정적으로 만든다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(generateStaticParams()).toEqual([{ lang: 'ko' }, { lang: 'en' }]);
    },
  );

  it(
    '[AC-10.4] canonical과 hreflang ko·en·x-default가 로케일 홈을 가리킨다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { alternates } = await generateMetadata(params('en'));
      expect(alternates?.canonical).toBe(`${siteConfig.url}/en/`);
      expect(alternates?.languages).toMatchObject({
        ko: `${siteConfig.url}/ko/`,
        en: `${siteConfig.url}/en/`,
        'x-default': `${siteConfig.url}/ko/`,
      });
    },
  );

  it(
    '[AC-10.5] og:image는 로케일 기본 이미지(1200×630)이고 카드는 summary_large_image다',
    { tags: ['regression', 'nightly'] },
    async () => {
      for (const lang of ['ko', 'en'] as const) {
        const { openGraph, twitter } = await generateMetadata(params(lang));
        expect(openGraph?.images).toEqual([
          expect.objectContaining({
            url: `/og/${lang}.png`,
            width: 1200,
            height: 630,
          }),
        ]);
        expect(twitter).toMatchObject({ card: 'summary_large_image' });
      }
    },
  );

  it(
    '[AC-10.4] og:locale은 현재 로케일, alternate는 나머지 로케일이다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(params('ko'));
      expect(openGraph).toMatchObject({
        locale: 'ko_KR',
        alternateLocale: ['en_US'],
      });
    },
  );

  it(
    '[AC-10.4] 하위 페이지 제목은 "제목 · 사이트 제목" 템플릿을 쓴다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const dict = getDictionary('ko');
      const { title } = await generateMetadata(params('ko'));
      expect(title).toEqual({
        default: dict.meta.siteTitle,
        template: `%s · ${dict.meta.siteTitle}`,
      });
    },
  );

  it(
    '[AC-10.4] keywords는 그 로케일 글의 태그를 중복 없이 모은 것이다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { keywords } = await generateMetadata(params('ko'));
      const tags = new Set(getAllPosts('ko').flatMap((post) => post.tags));
      expect(keywords).toHaveLength(tags.size);
      expect(new Set(keywords as string[])).toEqual(tags);
    },
  );

  it(
    '[AC-10.4] 모르는 로케일의 메타데이터는 기본 로케일(ko)로 만든다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const { openGraph } = await generateMetadata(params('ja'));
      expect(openGraph).toMatchObject({ locale: 'ko_KR' });
    },
  );
});

describe('[lang] layout 골격', () => {
  it(
    '[AC-10.4] 지원하지 않는 로케일은 404로 끝낸다',
    { tags: ['regression', 'nightly'] },
    async () => {
      await expect(
        LangLayout({ children: null, ...params('ja') }),
      ).rejects.toThrow('NEXT_NOT_FOUND');
    },
  );

  it(
    '[AC-12.2] 본문 건너뛰기 링크가 #main-content를 가리키고 그 main 안에 페이지가 들어간다',
    { tags: ['regression', 'nightly'] },
    async () => {
      const dict = getDictionary('ko');
      render(
        await LangLayout({ children: <p>페이지 본문</p>, ...params('ko') }),
      );
      expect(
        screen.getByRole('link', { name: dict.nav.skipToContent }),
      ).toHaveAttribute('href', '#main-content');
      const main = screen.getByRole('main');
      expect(main).toHaveAttribute('id', 'main-content');
      expect(main).toHaveTextContent('페이지 본문');
    },
  );

  it(
    '[AC-5.7] 현재 로케일의 html lang을 문서에 반영한다',
    { tags: ['regression', 'nightly'] },
    async () => {
      render(await LangLayout({ children: null, ...params('en') }));
      expect(document.documentElement.lang).toBe('en');
    },
  );
});
