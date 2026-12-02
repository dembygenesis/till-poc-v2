#!/usr/bin/env bash
# make start LESSON=NN: your till where lesson NN-1 ended, with lesson NN's
# tests in (they fail until you build the lesson). Run it once per lesson.
#
#   scripts/start.sh 04
set -euo pipefail

n="${1:?usage: make start LESSON=NN   (e.g. make start LESSON=01)}"
n=$((10#$n))
lesson=$(printf '%02d' "$n")
[ "$n" -ge 1 ] || { echo "Lesson 00 is reading only: start with make start LESSON=01"; exit 2; }
prev=$(printf '%02d' "$((n - 1))")
branch="my-lesson-$lesson"

for t in "lesson-$prev" "lesson-$lesson"; do
  git rev-parse -q --verify "refs/tags/$t" >/dev/null || { echo "No tag $t. Run: git fetch --tags --force"; exit 2; }
done

if [ "$(git branch --show-current)" = "$branch" ]; then
  echo "You are already in lesson $lesson (branch $branch). Nothing to do: carry on."
  exit 0
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "You have changes that are not committed. Keep them first:"
  echo "  git add -A && git commit -m \"wip\""
  echo "then run make start LESSON=$lesson again."
  exit 1
fi

if git rev-parse -q --verify "refs/heads/$branch" >/dev/null; then
  git switch -q "$branch"
  echo "Lesson $lesson was already started: you are back on $branch, your work is as you left it."
else
  git switch -q -c "$branch" "lesson-$prev"
  git checkout -q "lesson-$lesson" -- tests/
  git reset -q
  first=$(git log --reverse --format=%s "lesson-$prev..lesson-$lesson" | grep -oE 'v[0-9]{2}' | head -1)
  last=$(git log --format=%s "lesson-$prev..lesson-$lesson" | grep -oE 'v[0-9]{2}' | head -1)
  echo "Lesson $lesson started on branch $branch."
  echo "  Your till is where lesson $prev ended."
  echo "  This lesson's tests are in tests/lesson-$lesson.test.tsx. They fail until you build $first to $last."
  echo "Next: npm run dev (if it is not running), then do $first."
fi
