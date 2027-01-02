import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import { siteConfig } from '@/lib/site';

/**
 * AC-10.7 / AC-10.8 — robots.txt.
 *
 * 기대 봇 목록은 구현이 아니라 user-stories.md의 AC-10.7 원문(22종)에서 옮겼다.
 * 구현 배열을 그대로 비교하면 봇이 빠져도 테스트가 함께 바뀌어 초록으로 남는다.
 *
 * API 경계: 순수 함수, 외부 호출 없음.
 */

const AC_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Googlebot',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'meta-externalagent',
  'Amazonbot',
  'DuckAssistBot',
  'YouBot',
  'cohere-ai',
  'CCBot',
  'Diffbot',
  'Timpibot',
];

const rules = () => {
  const { rules } = robots();
  return Array.isArray(rules) ? rules : [rules];
};

describe('robots', () => {
  it(
    '[AC-10.7] 모든 크롤러(*)에 사이트 전체를 허용한다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(rules()).toContainEqual({ userAgent: '*', allow: '/' });
    },
  );

  it(
    '[AC-10.7] AI 크롤러 22종을 이름으로 명시해 허용한다',
    { tags: ['regression', 'nightly'] },
    () => {
      const named = rules().find((rule) => Array.isArray(rule.userAgent));
      expect(named?.allow).toBe('/');
      expect([...(named?.userAgent ?? [])].sort()).toEqual(
        [...AC_CRAWLERS].sort(),
      );
    },
  );

  it(
    '[AC-10.7] 어떤 규칙에도 Disallow가 없다',
    { tags: ['regression', 'nightly'] },
    () => {
      for (const rule of rules()) expect(rule.disallow).toBeUndefined();
    },
  );

  it(
    '[AC-10.8] Sitemap이 현재 주소용·옛 주소용 사이트맵의 절대 URL을 가리킨다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(robots().sitemap).toEqual([
        `${siteConfig.url}/sitemap.xml`,
        `${siteConfig.url}/sitemap-legacy.xml`,
      ]);
    },
  );
});
