import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { localeHtmlLang } from '../src/i18n/config';
import {
  HTML_LANG,
  localizeOutDir,
  setHtmlLang,
} from './localize-html-lang.mjs';

describe('setHtmlLang', () => {
  it(
    '기존 lang 값을 바꾸고 다른 속성은 그대로 둔다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(
        setHtmlLang('<html lang="ko" class="dark"><head></head></html>', 'en'),
      ).toBe('<html lang="en" class="dark"><head></head></html>');
    },
  );

  it('lang이 없으면 붙인다', { tags: ['regression', 'nightly'] }, () => {
    expect(setHtmlLang('<html><body></body></html>', 'en')).toBe(
      '<html lang="en"><body></body></html>',
    );
  });

  it(
    '본문 속 코드 예시의 <html lang>은 건드리지 않는다',
    { tags: ['regression', 'nightly'] },
    () => {
      const html =
        '<html lang="ko"><body><code>&lt;html lang="ko"&gt;</code><pre><html lang="ko"></pre></body></html>';
      const out = setHtmlLang(html, 'en');
      expect(out.startsWith('<html lang="en">')).toBe(true);
      expect(out.match(/lang="ko"/g)).toHaveLength(2);
    },
  );
});

describe('localizeOutDir', () => {
  it(
    '로케일 디렉토리 아래 HTML만 해당 언어로 바꾼다',
    { tags: ['regression', 'nightly'] },
    () => {
      const out = fs.mkdtempSync(path.join(os.tmpdir(), 'lang-'));
      const write = (rel, body) => {
        fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
        fs.writeFileSync(path.join(out, rel), body);
      };
      const page = '<!DOCTYPE html><html lang="ko"><head></head></html>';
      write('index.html', page);
      write('en/index.html', page);
      write('en/posts/a/index.html', page);
      write('en/index.txt', page);
      write('ko/index.html', page);

      // en HTML 2개 + ko HTML 1개. 루트 HTML과 .txt(RSC 페이로드)는 건드리지 않는다.
      expect(localizeOutDir(out)).toBe(3);
      const read = (rel) => fs.readFileSync(path.join(out, rel), 'utf8');
      expect(read('index.html')).toContain('<html lang="ko">');
      expect(read('en/index.html')).toContain('<html lang="en">');
      expect(read('en/posts/a/index.html')).toContain('<html lang="en">');
      expect(read('en/index.txt')).toContain('<html lang="ko">');
      expect(read('ko/index.html')).toContain('<html lang="ko-KR">');
    },
  );

  it(
    '언어 코드는 앱의 localeHtmlLang과 같다',
    { tags: ['regression', 'nightly'] },
    () => {
      expect(HTML_LANG).toEqual(localeHtmlLang);
    },
  );
});
