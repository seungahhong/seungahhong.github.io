#!/usr/bin/env bash
# Sanity — 이번 변경이 건드린 파일과 그 상위 페이지·컴포넌트의 유닛/통합 테스트(Vitest)
#
# 사용법: .github/scripts/sanity.sh [base-ref]
#   base-ref 우선순위: 인자 → $BASE_REF → origin/master
#   CI(pr-check.yml)는 BASE_REF=origin/<PR base>로 부른다. 로컬에선 `git fetch origin master` 후 실행.
#
# 대상 산정(test-layering-harness sanity 레인, principles §3.5.3)
#  1) 변경 파일: <base>...HEAD (three-dot = 분기점 이후 변경)
#  2) 역참조: `vitest related`가 모듈 그래프로 그 파일을 import하는
#     상위 페이지·컴포넌트의 테스트까지 고른다
#  3) 그래프로 좁힐 수 없는 변경은 좁히지 않고 전체 실행
#     - fs로 읽는 contents/·data/, 의존성·설정, CSS 등 src·scripts 밖/비코드 파일
#     - 삭제된 파일(그래프에 없어 related가 0개를 돌려준다)
#  E2E·CI·문서만 바뀌었으면 유닛/통합 대상이 없어 건너뛴다.
# `@sanity` 태그는 쓰지 않는다 — 대상은 매 실행마다 변경에서 새로 산정한다.
# 고른 범위 안에서도 regression 태그만 돌려(`--tags-filter`) nightly 전용(전체 글 스윕 등)은 빼낸다.
set -euo pipefail

base_ref="${1:-${BASE_REF:-origin/master}}"

# 저장소 루트 기준 상대 경로로 판정하므로 어디서 불러도 루트에서 돈다.
cd "$(git rev-parse --show-toplevel)"

# 프로세스 치환은 git 실패를 삼키므로 먼저 받아 두고 실패하면 바로 멈춘다.
changed="$(git diff --name-only "$base_ref...HEAD")"

related=()
untrackable=()
total=0
while IFS= read -r file; do
  [[ -z "$file" ]] && continue
  total=$((total + 1))
  case "$file" in
    e2e/* | .github/* | .claude/* | .husky/* | playwright.config.ts | README.md | CLAUDE.md)
      continue ;;
  esac
  if [[ "$file" =~ ^(src|scripts)/.+\.(tsx?|jsx?|mjs|cjs|json)$ && -f "$file" ]]; then
    related+=("$file")
  else
    untrackable+=("$file")
  fi
done <<< "$changed"
echo "base: $base_ref · 변경 파일 ${total}개"

if (( ${#untrackable[@]} > 0 )); then
  echo "모듈 그래프로 좁힐 수 없는 변경 — 전체를 실행합니다:"
  printf '  %s\n' "${untrackable[@]}"
  pnpm exec vitest run --tags-filter regression
elif (( ${#related[@]} > 0 )); then
  echo "변경 파일과 그 상위 페이지·컴포넌트의 테스트를 고릅니다:"
  printf '  %s\n' "${related[@]}"
  pnpm exec vitest related --run --passWithNoTests --tags-filter regression "${related[@]}"
else
  echo "유닛/통합 테스트에 영향을 주는 변경이 없습니다 — 건너뜁니다."
fi
