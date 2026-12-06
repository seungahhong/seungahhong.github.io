import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JsonLd from '@/components/JsonLd';

/**
 * AC-10.6 — JSON-LD 스크립트 렌더.
 *
 * 구조화 데이터가 크롤러에게 읽히려면 `application/ld+json` 스크립트 안의 JSON이
 * 그대로 파싱돼야 한다. 글 제목·발췌에 `</script>`가 들어 있어도 스크립트가 일찍
 * 닫히지 않아야 한다.
 *
 * 셀렉터: <script>는 접근성 트리에 없어 role로 찾을 수 없다 — container.querySelector.
 * API 경계: 외부 호출 없음.
 */

function scripts(data: Parameters<typeof JsonLd>[0]['data']) {
  return render(<JsonLd data={data} />).container.querySelectorAll(
    'script[type="application/ld+json"]',
  );
}

describe('JsonLd', () => {
  it(
    '[AC-10.6] application/ld+json 스크립트 하나에 데이터를 JSON으로 싣는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const data = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: '블로그',
      };
      const found = scripts(data);
      expect(found).toHaveLength(1);
      expect(JSON.parse(found[0].innerHTML)).toEqual(data);
    },
  );

  it(
    '[AC-10.6] 배열 데이터도 그대로 싣는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const data = [{ '@type': 'WebSite' }, { '@type': 'Blog' }];
      expect(JSON.parse(scripts(data)[0].innerHTML)).toEqual(data);
    },
  );

  it(
    '[AC-10.6] 값에 </script>가 있어도 스크립트가 일찍 닫히지 않고 원래 값으로 파싱된다',
    { tags: ['regression', 'nightly'] },
    () => {
      const data = { headline: '</script><script>alert(1)</script>' };
      const [script] = scripts(data);
      expect(script.innerHTML).not.toContain('</script');
      expect(script.innerHTML).not.toContain('<');
      expect(JSON.parse(script.innerHTML)).toEqual(data);
    },
  );
});
