#!/usr/bin/env bash
# Runs one lesson's tests against your working tree.
#
# The tests come from the lesson's tag, not from your files, so editing them
# cannot make a lesson pass: they are copied over a scratch copy of your work.
#
#   scripts/grade.sh 03
set -euo pipefail

lesson="${1:?usage: scripts/grade.sh NN   (e.g. 03)}"
lesson=$(printf '%02d' "$((10#$lesson))")
tag="lesson-$lesson"

git rev-parse -q --verify "refs/tags/$tag" >/dev/null || { echo "no tag $tag: run git fetch --tags --force"; exit 2; }
file="tests/lesson-$lesson.test.tsx"
git cat-file -e "$tag:$file" 2>/dev/null || { echo "$tag has no $file"; exit 0; }

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
git ls-files -co --exclude-standard -z | tar --null -T - -cf - | tar -xf - -C "$work"
ln -s "$PWD/node_modules" "$work/node_modules"
for f in $(git ls-tree -r --name-only "$tag" tests/); do
  mkdir -p "$work/$(dirname "$f")"
  git show "$tag:$f" > "$work/$f"
done

echo "grading $tag: $file"
cd "$work"
if npx vitest run "$file" --reporter=verbose 2>&1 | grep -E '✓|✗|×|Test Files|Tests '; then :; fi
npx vitest run "$file" >/dev/null 2>&1 && echo "PASS $tag" || { echo "FAIL $tag"; exit 1; }
