export const locales = ['ko', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ko';

/** 로케일별 <html lang> 및 hreflang 값 */
export const localeHtmlLang: Record<Locale, string> = {
  ko: 'ko-KR',
  en: 'en',
};

/**
 * 로케일별 og:locale 값. Open Graph는 BCP 47(`ko-KR`)이 아니라 `언어_지역`(`ko_KR`)
 * 형식만 정의하므로 html lang과 따로 둔다. 언어 부분은 html lang과 같아야 한다.
 */
export const ogLocale: Record<Locale, string> = {
  ko: 'ko_KR',
  en: 'en_US',
};

/** 현재 로케일을 뺀 나머지 로케일의 og:locale (og:locale:alternate용) */
export function ogAlternateLocales(locale: Locale): string[] {
  return locales
    .filter((other) => other !== locale)
    .map((other) => ogLocale[other]);
}

/** 언어 스위처 표시 라벨 */
export const localeLabels: Record<Locale, string> = {
  ko: '한국어',
  en: 'English',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
