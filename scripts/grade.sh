#!/usr/bin/env bash
# Runs one lesson's tests (or one version's) against your working tree.
#
# The tests come from the lesson's tag, not from your files, so editing them
# cannot make a lesson pass: they are copied over a scratch copy of your work.
#
#   scripts/grade.sh 03        every test of lesson 03   (make grade LESSON=03)
#   scripts/grade.sh 03 v10    only version 10's test    (make check V=v10)
set -euo pipefail

lesson="${1:?usage: make grade LESSON=NN   (e.g. make grade LESSON=01)}"
lesson=$(printf '%02d' "$((10#$lesson))")
only="${2:-}"
tag="lesson-$lesson"

git rev-parse -q --verify "refs/tags/$tag" >/dev/null || { echo "No tag $tag. Run: git fetch --tags --force"; exit 2; }
file="tests/lesson-$lesson.test.tsx"
git cat-file -e "$tag:$file" 2>/dev/null || { echo "$tag has no $file"; exit 0; }

work=$(cd "$(mktemp -d)" && pwd -P)
trap 'rm -rf -- "$work"' EXIT
git ls-files -co --exclude-standard -z | tar --null -T - -cf - | tar -xf - -C "$work"
ln -s "$PWD/node_modules" "$work/node_modules"
for f in $(git ls-tree -r --name-only "$tag" tests/); do
  mkdir -p "$work/$(dirname "$f")"
  git show "$tag:$f" > "$work/$f"
done

name="$tag"
filter=()
if [ -n "$only" ]; then
  name="$only"
  filter=("--testNamePattern=-$only-")
fi
echo "testing $name"
cd "$work"
status=0
out=$(npx vitest run "$file" "${filter[@]}" --reporter=verbose 2>&1) || status=$?
out=$(printf '%s\n' "$out" | sed 's/\x1b\[[0-9;]*m//g')

# One line per test: ✓ passed, × failed (skipped ones are not shown).
# A file that cannot load runs no test at all, so this can print nothing.
printf '%s\n' "$out" | grep -E '^ +(✓|×) ' | sed -E 's/ [0-9]+ms$//; s/^( +[✓×] ).* > /\1/' || true

if [ "$status" = 0 ]; then
  echo "PASS $name"
  exit 0
fi

# Why: each failure's first line, and the line of the test that failed.
# A file that cannot load (a missing import, a typo) says so in a File: line.
printf '%s\n' "$out" | awk -v work="$work/" '
  / FAIL  /              { getline why
                           # "Transform failed with 1 error:" puts the reason on the next line, after file:line:col
                           if (why ~ /:$/) { getline more; if (match(more, /:[0-9]+:[0-9]+: /)) more = substr(more, RSTART + RLENGTH); why = why " " more }
                           print ""; print "  why:  " why; frame = 0; next }
  /^ ❯ tests\//          { frame = 1; w = $0; sub(/^ ❯ /, "", w); print "  where: " w; next }
  /^  File: /            { frame = 0; w = $0; sub(/^  File: /, "", w); i = index(w, work); if (i) w = substr(w, i + length(work)); print "  where: " w
                           # the frame vite prints is its compiled code; show the learner'"'"'s own line instead
                           split(w, at, ":"); n = 0
                           while ((getline src < (work at[1])) > 0) if (++n == at[2]) { printf "  %5d | %s\n", n, src; break }
                           close(work at[1]); next }
  frame && /^ +[0-9]+ *\|/ { print "  " $0; next }
  frame && /^ +\|/         { print "  " $0; frame = 0 }
'
echo ""
echo "FAIL $name"
if printf '%s\n' "$out" | grep -q 'Tests  no tests'; then
  echo "No test ran: your code did not load. Fix the line under where (often a file not created yet), then check again."
else
  echo "The test says what it looked for (why) and where. Compare your files with this step's code."
fi
exit 1
