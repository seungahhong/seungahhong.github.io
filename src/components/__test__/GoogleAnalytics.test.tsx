import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { siteConfig } from '@/lib/site';

/**
 * AC-18.1 / AC-18.5 — GA4 로더 배선.
 *
 * E2E(analytics.test.ts)는 배포 산출물에서 측정 ID를 뽑는다. 여기서는 그 ID가 어디서
 * 오는지(설정의 모든 측정 ID), 개발 서버에서는 싣지 않는지, 운영 호스트가 아닐 때
 * 히트를 막는 가드가 실리는지를 렌더 단위로 고정한다.
 *
 * API 경계: 외부 호출 없음. next/script는 jsdom에서 스크립트를 주입하지 않으므로
 * props를 그대로 <script>로 그리는 모듈 double로 바꾼다.
 */

vi.mock('next/script', () => ({
  default: ({
    id,
    src,
    children,
  }: {
    id: string;
    src?: string;
    children?: ReactNode;
  }) => (
    <script data-testid={id} data-src={src}>
      {children}
    </script>
  ),
}));

afterEach(() => vi.unstubAllEnvs());

function renderIn(env: string) {
  vi.stubEnv('NODE_ENV', env);
  return render(<GoogleAnalytics />).container;
}

describe('GoogleAnalytics', () => {
  it(
    '[AC-18.5] 개발 환경에서는 gtag 스크립트를 하나도 싣지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(renderIn('development').querySelectorAll('script')).toHaveLength(
        0,
      );
    },
  );

  it(
    '[AC-18.1] 운영 빌드는 첫 측정 ID로 gtag.js를 불러온다',
    { tags: ['regression', 'nightly'] },
    () => {
      const loader = renderIn('production').querySelector(
        '[data-testid="ga4-loader"]',
      );
      expect(loader?.getAttribute('data-src')).toBe(
        `https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaIds[0]}`,
      );
    },
  );

  it(
    '[AC-18.1] 설정의 모든 측정 ID에 config 호출을 싣는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const init = renderIn('production').querySelector(
        '[data-testid="ga4-init"]',
      )?.textContent;
      expect(siteConfig.gaIds.length).toBeGreaterThan(0);
      for (const id of siteConfig.gaIds) {
        expect(init).toContain(`gtag('config', "${id}");`);
      }
    },
  );

  it(
    '[AC-18.5] 운영 호스트가 아닐 때는 js·config 히트를 보내지 않도록 호스트 가드 안에 둔다',
    { tags: ['regression', 'nightly'] },
    () => {
      const init =
        renderIn('production').querySelector('[data-testid="ga4-init"]')
          ?.textContent ?? '';
      const host = new URL(siteConfig.url).hostname;
      const guard = init.indexOf(`if (location.hostname === "${host}") {`);
      expect(guard).toBeGreaterThan(-1);
      expect(init.indexOf("gtag('js'")).toBeGreaterThan(guard);
      expect(init.indexOf("gtag('config'")).toBeGreaterThan(guard);
      // 페이지뷰는 GA4 향상된 측정이 잡으므로 수동 page_view를 보내지 않는다(중복 집계 방지).
      expect(init).not.toContain('page_view');
    },
  );
});
