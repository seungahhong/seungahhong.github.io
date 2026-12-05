/**
 * 정적 익스포트 산출물(out/)의 `<html lang>`을 로케일 디렉토리에 맞춘다.
 *
 * 루트 레이아웃이 하나라 모든 HTML이 `<html lang="ko">`로 나간다. 클라이언트에서는
 * `HtmlLang`이 고쳐 주지만, JS를 실행하지 않는 크롤러(GPTBot·ClaudeBot·PerplexityBot 등
 * 대부분의 AI 크롤러)와 첫 HTML만 보는 도구에는 영어 페이지가 한국어로 보인다.
 * 루트 레이아웃을 로케일별로 쪼개려면 전역 404까지 다시 짜야 해서, 빌드 뒤에
 * `out/<locale>/` 아래 HTML의 lang 속성만 바꾼다.
 *
 * `<html>`에는 `suppressHydrationWarning`이 걸려 있어 하이드레이션 경고도 나지 않는다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** src/i18n/config.ts의 localeHtmlLang과 같은 값이어야 한다(테스트가 확인한다). */
export const HTML_LANG = { ko: 'ko-KR', en: 'en' };

const HTML_TAG = /<html(\s[^>]*)?>/;

/** `<html ...>` 여는 태그의 lang 속성만 바꾼다(없으면 붙인다). */
export function setHtmlLang(html, lang) {
  return html.replace(HTML_TAG, (tag, attrs = '') => {
    if (/\slang="[^"]*"/.test(attrs)) {
      return `<html${attrs.replace(/\slang="[^"]*"/, ` lang="${lang}"`)}>`;
    }
    return `<html lang="${lang}"${attrs}>`;
  });
}

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

export function localizeOutDir(outDir) {
  let changed = 0;
  for (const [locale, lang] of Object.entries(HTML_LANG)) {
    const dir = path.join(outDir, locale);
    if (!fs.existsSync(dir)) continue;
    for (const file of htmlFiles(dir)) {
      const before = fs.readFileSync(file, 'utf8');
      const after = setHtmlLang(before, lang);
      if (after !== before) {
        fs.writeFileSync(file, after);
        changed += 1;
      }
    }
  }
  return changed;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = path.resolve(process.argv[2] ?? 'out');
  if (!fs.existsSync(outDir)) {
    console.error(`[localize-html-lang] ${outDir} 가 없습니다. 빌드 뒤에 실행하세요.`);
    process.exit(1);
  }
  const changed = localizeOutDir(outDir);
  console.log(`[localize-html-lang] <html lang> 보정: ${changed}개 파일`);
}
