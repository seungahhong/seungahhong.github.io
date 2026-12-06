// @vitest-environment node
// 빌드 타임(Node)에서 도는 코드다. shiki 4.6+는 wasm을 Blob.stream()으로 읽는데 jsdom의 Blob엔 stream()이 없다.
import { beforeAll, describe, expect, it } from 'vitest';
import {
  extractHeadings,
  makeExcerpt,
  renderMarkdown,
  rewriteAssetSrc,
  stripMdInline,
} from '@/lib/markdown';
import { getAllSlugs, getPostBySlug } from '@/lib/posts';
import type { Post } from '@/types';

describe('rewriteAssetSrc', () => {
  it(
    'rewrites relative ./assets paths to /blog-assets/<relDir>',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(rewriteAssetSrc('./assets/18/thumbnail.png', '2024/03')).toBe(
        '/blog-assets/2024/03/assets/18/thumbnail.png',
      );
    },
  );

  it(
    'rewrites bare assets/ paths too',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(rewriteAssetSrc('assets/1/x.png', '2020/01')).toBe(
        '/blog-assets/2020/01/assets/1/x.png',
      );
    },
  );

  it(
    'leaves absolute/remote/data URLs untouched',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(rewriteAssetSrc('https://x.dev/y.png', '2024/03')).toBe(
        'https://x.dev/y.png',
      );
      expect(rewriteAssetSrc('/already/abs.png', '2024/03')).toBe(
        '/already/abs.png',
      );
      expect(rewriteAssetSrc('data:image/png;base64,AAAA', '2024/03')).toBe(
        'data:image/png;base64,AAAA',
      );
    },
  );
});

describe('stripMdInline', () => {
  it(
    'removes links, images, code, emphasis and html',
    { tags: ['regression', 'nightly'] },
    () => {
      // 태그는 제거하되 태그 안의 보이는 텍스트('h')는 남긴다(rehype-slug와 동일 규칙)
      expect(
        stripMdInline('**굵게** `코드` [링크](/x) ![img](/y.png) <b>h</b>'),
      ).toBe('굵게 코드 링크 h');
    },
  );
});

describe('extractHeadings', () => {
  it(
    'extracts h1~h3 with slug ids and depth, skipping code fences',
    { tags: ['regression', 'nightly'] },
    () => {
      const md = [
        '# 서론',
        '',
        '## 배경 설명',
        '',
        '```',
        '## 코드 안 제목',
        '```',
        '',
        '### 세부 항목',
      ].join('\n');
      const headings = extractHeadings(md);
      expect(headings).toEqual([
        { id: '서론', text: '서론', depth: 1 },
        { id: '배경-설명', text: '배경 설명', depth: 2 },
        { id: '세부-항목', text: '세부 항목', depth: 3 },
      ]);
    },
  );

  it(
    'dedupes repeated heading ids in document order',
    { tags: ['regression', 'nightly'] },
    () => {
      const headings = extractHeadings('## 반복\n\n## 반복');
      expect(headings.map((h) => h.id)).toEqual(['반복', '반복-1']);
    },
  );
});

describe('makeExcerpt', () => {
  it(
    'returns short text unchanged',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(makeExcerpt('짧은 소개 문장입니다.')).toBe(
        '짧은 소개 문장입니다.',
      );
    },
  );

  it(
    'truncates long text with an ellipsis within the limit',
    { tags: ['regression', 'nightly'] },
    () => {
      const excerpt = makeExcerpt('가나다 '.repeat(100), 40);
      expect(excerpt.endsWith('…')).toBe(true);
      expect(excerpt.length).toBeLessThanOrEqual(41);
    },
  );

  it(
    'strips code fences and markdown syntax',
    { tags: ['regression', 'nightly'] },
    () => {
      const excerpt = makeExcerpt(
        '# 제목\n\n본문 내용\n\n```js\nconst a=1;\n```',
      );
      expect(excerpt).not.toContain('#');
      expect(excerpt).not.toContain('const');
      expect(excerpt).toContain('본문 내용');
    },
  );

  it(
    '제목 줄은 요약에서 빼고 본문 문장으로 시작한다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(
        makeExcerpt(
          '# SVELTE\n\nSvelte는 컴파일러입니다.\n\n## 특징\n\n빠르다.',
        ),
      ).toBe('Svelte는 컴파일러입니다. 빠르다.');
    },
  );

  it(
    '제목뿐인 글이면 제목 텍스트를 요약으로 쓴다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(makeExcerpt('# 제목만 있음\n\n## 소제목')).toBe(
        '제목만 있음 소제목',
      );
    },
  );
});

describe('renderMarkdown', () => {
  it(
    'renders headings with ids, highlights code, and rewrites asset paths',
    { tags: ['regression', 'nightly'], timeout: 30000 },
    async () => {
      const md = [
        '# 제목',
        '',
        '본문 문단입니다.',
        '',
        '![썸네일](./assets/1/t.png)',
        '',
        '```js',
        'const a = 1;',
        '```',
      ].join('\n');
      const { html, headings } = await renderMarkdown(md, '2024/03');

      expect(headings[0]).toMatchObject({ id: '제목', text: '제목', depth: 1 });
      expect(html).toContain('id="제목"');
      expect(html).toContain('/blog-assets/2024/03/assets/1/t.png');
      expect(html).toContain('<pre');
    },
  );

  it(
    '[AC-12.4] 언어 없는 코드 블록과 본문에 직접 쓴 <pre>도 키보드로 포커스할 수 있다',
    { tags: ['regression', 'nightly'], timeout: 30000 },
    async () => {
      const md = [
        '```ts',
        'const a = 1;',
        '```',
        '',
        '    들여쓰기 코드 블록',
        '',
        '<pre><code>직접 쓴 pre</code></pre>',
      ].join('\n');
      const { html } = await renderMarkdown(md, '2024/03');

      const pres = html.match(/<pre\b[^>]*>/g) ?? [];
      expect(pres).toHaveLength(3);
      for (const pre of pres) expect(pre).toMatch(/\stabindex="0"/);
    },
  );
});

/**
 * nightly 전용 — 실제 글 전체(ko·en)를 렌더해 본문 품질 불변식을 확인한다.
 * 194회 렌더에 약 6~7초가 걸려 PR·머지마다 돌리기엔 무겁고, 글이 늘수록 더 길어진다.
 * 대표 샘플만 보는 regression(위 renderMarkdown, post.test.ts의 AC-2.4)을 전 글로 넓힌 버전이다.
 */
describe('전체 글 렌더 스윕', () => {
  const rendered: { label: string; post: Post }[] = [];

  beforeAll(async () => {
    for (const slug of getAllSlugs()) {
      for (const locale of ['ko', 'en'] as const) {
        const post = await getPostBySlug(slug, locale);
        if (post) rendered.push({ label: `${locale}/${slug}`, post });
      }
    }
  }, 120_000);

  it(
    '[AC-2.4] 모든 글에서 heading id가 문서 안에서 겹치지 않고 목차 항목이 본문 heading을 가리킨다',
    { tags: ['nightly'] },
    () => {
      expect(rendered.length).toBeGreaterThan(0);
      const problems: string[] = [];
      for (const { label, post } of rendered) {
        const ids = [...post.html.matchAll(/<h[1-6][^>]*\sid="([^"]+)"/g)].map(
          (match) => match[1],
        );
        // 앵커가 없는 heading이 있으면 아래 두 검사가 공허하게 통과하므로 먼저 막는다.
        const headingCount = (post.html.match(/<h[1-6][\s>]/g) ?? []).length;
        if (ids.length !== headingCount) {
          problems.push(
            `${label} id 없는 heading: ${headingCount - ids.length}개`,
          );
        }
        const duplicated = ids.filter((id, index) => ids.indexOf(id) !== index);
        if (duplicated.length) problems.push(`${label} 중복 id: ${duplicated}`);
        const missing = post.headings
          .map((heading) => heading.id)
          .filter((id) => !ids.includes(id));
        if (missing.length)
          problems.push(`${label} 목차만 있는 id: ${missing}`);
      }
      expect(problems).toEqual([]);
    },
  );

  it(
    '[AC-19.5] 모든 글 본문에서 상대 경로 이미지가 /blog-assets/로 치환돼 남지 않는다',
    { tags: ['nightly'] },
    () => {
      const leftovers = rendered.flatMap(({ label, post }) =>
        [
          ...post.html.matchAll(/<img[^>]*\ssrc="((?:\.\/)?assets\/[^"]*)"/g),
        ].map((match) => `${label} → ${match[1]}`),
      );
      expect(leftovers).toEqual([]);
    },
  );
});
