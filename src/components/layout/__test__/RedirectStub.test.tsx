import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RedirectStub from '@/components/layout/RedirectStub';

/**
 * AC-13.2 / AC-13.3 — 이동 스텁의 세 겹 안전장치.
 *
 * JS 없이도 meta refresh로 이동하고(AC-13.2), 둘 다 막힌 환경에서는 누를 링크가 남아야
 * 한다(AC-13.3). JS 이동은 RedirectClient 테스트가 본다 — 여기서는 target 배선만.
 *
 * 셀렉터: <meta>는 접근성 트리에 없고, React 19가 document.head로 호이스팅하므로
 * document.head.querySelector로 찾는다.
 * API 경계: 외부 호출 없음. RedirectClient는 받은 target을 기록하는 모듈 double.
 */

const clientTargets: string[] = [];
vi.mock('@/components/layout/RedirectClient', () => ({
  default: ({ target }: { target: string }) => {
    clientTargets.push(target);
    return null;
  },
}));

function renderStub() {
  clientTargets.length = 0;
  document.head.innerHTML = '';
  return render(
    <RedirectStub
      target="/ko/posts/2024-12-05-react-v19/"
      label="React 19 페이지로 이동 →"
    />,
  ).container;
}

describe('RedirectStub', () => {
  it(
    '[AC-13.2] JS 없이도 즉시 이동하는 meta refresh를 싣는다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderStub();
      const meta = document.head.querySelector('meta[http-equiv="refresh"]');
      expect(meta).toHaveAttribute(
        'content',
        '0; url=/ko/posts/2024-12-05-react-v19/',
      );
    },
  );

  it(
    '[AC-13.3] 자동 이동이 막혀도 같은 주소로 가는 링크가 보인다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderStub();
      // 후행 슬래시는 고정하지 않는다 — next/link가 테스트 환경에서 정규화한다(RootPage.test 참고).
      expect(
        screen
          .getByRole('link', { name: 'React 19 페이지로 이동 →' })
          .getAttribute('href'),
      ).toMatch(/^\/ko\/posts\/2024-12-05-react-v19\/?$/);
    },
  );

  it(
    '[AC-13.1] JS 이동에도 같은 target을 넘긴다',
    { tags: ['regression', 'nightly'] },
    () => {
      renderStub();
      expect(clientTargets).toEqual(['/ko/posts/2024-12-05-react-v19/']);
    },
  );
});
