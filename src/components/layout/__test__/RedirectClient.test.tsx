import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import RedirectClient from '@/components/layout/RedirectClient';

/**
 * AC-13.1 — JS가 켜진 브라우저의 자동 이동.
 *
 * `replace`여야 뒤로가기가 이동 스텁으로 돌아와 다시 튕기는 루프가 생기지 않는다.
 *
 * API 경계: 외부 호출 없음. jsdom의 location.replace는 재정의할 수 없어
 * location 전역만 대체한다.
 */

afterEach(() => vi.unstubAllGlobals());

describe('RedirectClient', () => {
  it(
    '[AC-13.1] 마운트되면 location.replace로 target에 한 번 이동하고 화면에는 아무것도 그리지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const replace = vi.fn();
      vi.stubGlobal('location', { ...window.location, replace });
      const { container } = render(<RedirectClient target="/ko/" />);
      expect(replace).toHaveBeenCalledTimes(1);
      expect(replace).toHaveBeenCalledWith('/ko/');
      expect(container).toBeEmptyDOMElement();
    },
  );
});
