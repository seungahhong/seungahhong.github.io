import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import HtmlLang from '@/components/layout/HtmlLang';

/**
 * AC-5.7 — 클라이언트 내비게이션 뒤에도 <html lang>이 현재 로케일을 따른다.
 *
 * 정적 HTML의 lang은 postbuild가 고치지만(E2E seo.test.ts), 로케일을 바꾸는 클라이언트
 * 전환은 새 HTML을 받지 않는다 — 그 자리를 이 컴포넌트가 맡는다.
 *
 * API 경계: 외부 호출 없음.
 */

afterEach(() => {
  document.documentElement.lang = '';
});

describe('HtmlLang', () => {
  it(
    '[AC-5.7] 마운트되면 <html lang>을 넘겨받은 값으로 바꾸고 화면에는 아무것도 그리지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      document.documentElement.lang = 'ko-KR';
      const { container } = render(<HtmlLang lang="en" />);
      expect(document.documentElement.lang).toBe('en');
      expect(container).toBeEmptyDOMElement();
    },
  );

  it(
    '[AC-5.7] 로케일이 바뀌면 <html lang>도 따라 바뀐다',
    { tags: ['regression', 'nightly'] },
    () => {
      const { rerender } = render(<HtmlLang lang="en" />);
      rerender(<HtmlLang lang="ko-KR" />);
      expect(document.documentElement.lang).toBe('ko-KR');
    },
  );
});
