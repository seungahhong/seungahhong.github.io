# CLAUDE.md

이 파일은 이 저장소에서 코드 작업을 할 때 Claude Code(claude.ai/code)에 지침을 제공합니다.

## 콘텐츠 규약

- `contents/blog/YYYY/MM/*.md` - 연/월별로 구성된 블로그 포스트
- 영문 번역본은 `slug.en.md` 컨벤션. 번역본이 없으면 한국어 원문으로 폴백
- `category`/`tags`는 `src/lib/__test__/content-conventions.test.ts`의 `CATEGORY_EN`·`TAG_EN`
  어휘(한국어→영문 짝)에서만 고른다. `.en.md`는 원문의 짝을 같은 순서로 쓴다 — 테스트가 강제한다.
  카테고리는 주제 하나, 태그는 카테고리를 가로지르는 기술·개념이다. 카테고리 이름을 되풀이하는
  태그나 한 편에만 붙을 태그는 만들지 않는다(글 카드는 태그를 앞 3개만 보여주니 중요한 것부터)
- 글을 내용상 고쳤다면 frontmatter에 `updated: YYYY-MM-DD`를 단다. 사이트맵 lastmod·`dateModified`의
  근거라 실제로 고친 날만 쓴다(Google은 lastmod가 실제 수정과 어긋나면 사이트 전체 lastmod를 무시)
- `data/popular.json` - GA4 조회수 스냅샷(최근 90일, ko/en 합산). 커밋되며 빌드 시 읽는다.
  `items` 배열 순서가 곧 Top 5 노출 순서다 — 빌드는 재정렬하지 않으니 정렬은 수집 스크립트 책임.
  `.github/workflows/refresh-popular.yml`(매일 07:00 KST)이 갱신하고, 없거나 비어 있으면 최신순 폴백.
  이 크론만은 `master`에 직접 커밋한다(아래 배포 특이사항 참고)

## 비표준 명령어

나머지 명령어(dev/build/lint/typecheck/test/e2e/deploy)는 `package.json`의 scripts 참고.

```bash
# GA4 조회수 → data/popular.json 갱신 (인기 글 Top 5 정렬 기준)
# GA_PROPERTY_ID / GA_SERVICE_ACCOUNT_KEY 환경변수 필요. 평소엔 CI 크론이 실행한다.
pnpm fetch:popular
```

## 정적 익스포트 / 배포 특이사항

- GitHub Pages 사용자 사이트(https://seungahhong.github.io)라 basePath 불필요
- `public/.nojekyll`로 `_next` 디렉토리가 Jekyll에 무시되지 않도록 함
- 정적 익스포트 제약 때문에 태그 페이지는 per-tag 정적 라우트 대신 쿼리 기반 클라이언트 필터 사용(한글 디렉토리명 익스포트 리스크 회피)
- 배포 경로는 `develop` → `master` 머지 → `.github/workflows/deploy.yml` → `gh-pages` 브랜치.
  GitHub Pages가 서빙하는 것은 `gh-pages`다. `pnpm deploy`는 CI를 건너뛰는 수동 폴백이다
- 예외로 `refresh-popular.yml`은 `master`에 `data/popular.json`만 직접 커밋한다(develop 경유 안 함).
  크론이 작업 중인 `develop`을 배포로 밀어내지 않게 하려는 것이다. 대신 `develop`의 스냅샷은
  뒤처지므로, `develop`에서 `pnpm fetch:popular`를 돌려 커밋하면 머지 때 충돌할 수 있다
- 루트 레이아웃이 하나라 정적 HTML이 모두 `<html lang="ko">`로 나온다. `postbuild`
  (`scripts/localize-html-lang.mjs`)가 `out/<locale>/` HTML의 lang을 고친다 — JS를 안 돌리는
  AI 크롤러가 보는 값이라 이 훅을 빼면 안 된다(E2E `seo.test.ts`가 확인)
- Gatsby 시절 주소(`/blog/<연>/<월>/<슬러그>/`, `/about/`)는 `src/lib/legacy-urls.ts` 기준으로
  canonical 스텁을 익스포트해 새 주소로 합친다. 정적 호스팅이라 301을 쓸 수 없어서다.
  개편 전에 공개됐던 주소는 `sitemap-legacy.xml`에 따로 싣는다 — `sitemap.xml`에는 canonical과
  일치하는 현재 주소만 둔다(E2E가 확인)
