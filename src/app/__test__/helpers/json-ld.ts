/**
 * 렌더 결과에서 JSON-LD 최상위 `@type`을 문서 순서대로 뽑는다(AC-10.6 판정용).
 * <script>는 접근성 트리에 없어 role 쿼리로 찾을 수 없다 — querySelectorAll.
 */
export function jsonLdTypes(root: ParentNode): string[] {
  return [...root.querySelectorAll('script[type="application/ld+json"]')].map(
    (script) => JSON.parse(script.innerHTML)['@type'],
  );
}

/** 같은 스크립트들을 객체로 파싱해 돌려준다. */
export function jsonLdNodes(root: ParentNode): Record<string, unknown>[] {
  return [...root.querySelectorAll('script[type="application/ld+json"]')].map(
    (script) => JSON.parse(script.innerHTML),
  );
}
