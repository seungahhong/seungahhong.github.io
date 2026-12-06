import { describe, expect, it } from 'vitest';
import {
  defaultLocale,
  isLocale,
  localeHtmlLang,
  locales,
  ogAlternateLocales,
  ogLocale,
} from '@/i18n/config';

/**
 * AC-10.4 — 로케일 판별과 og:locale 짝.
 *
 * `isLocale`은 `[lang]` 세그먼트를 거르는 관문이라 대소문자·빈 값·미지원 언어가
 * 통과하면 엉뚱한 로케일 페이지가 만들어진다. og:locale은 html lang과 형식이
 * 다르지만(언어_지역 vs BCP 47) 언어 부분은 같아야 한다.
 *
 * API 경계: 순수 함수, 외부 호출 없음.
 */

describe('isLocale', () => {
  it(
    '[AC-10.4] 지원 로케일 ko·en만 통과시킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(isLocale('ko')).toBe(true);
      expect(isLocale('en')).toBe(true);
    },
  );

  it(
    '[AC-10.4] 대소문자가 다르거나 지역 코드가 붙거나 빈 값이면 거른다',
    { tags: ['regression', 'nightly'] },
    () => {
      for (const value of ['KO', 'En', 'ko-KR', 'en_US', 'ja', '', ' ko']) {
        expect(isLocale(value), value).toBe(false);
      }
    },
  );

  it(
    '[AC-10.4] 기본 로케일은 ko이고 지원 목록에 들어 있다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(defaultLocale).toBe('ko');
      expect(locales).toContain(defaultLocale);
    },
  );
});

describe('og:locale', () => {
  it(
    '[AC-10.4] og:locale:alternate는 현재 로케일을 뺀 나머지 로케일이다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(ogAlternateLocales('ko')).toEqual(['en_US']);
      expect(ogAlternateLocales('en')).toEqual(['ko_KR']);
    },
  );

  it(
    '[AC-10.4] og:locale은 언어_지역 형식이고 언어 부분이 html lang과 같다',
    { tags: ['regression', 'nightly'] },
    () => {
      for (const locale of locales) {
        expect(ogLocale[locale]).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
        expect(ogLocale[locale].split('_')[0]).toBe(
          localeHtmlLang[locale].split('-')[0],
        );
      }
    },
  );
});
