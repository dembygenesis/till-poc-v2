#!/usr/bin/env bash
# make check V=vNN: runs only version NN's test against your code, using the
# course's copy of the test, so editing the test cannot make it pass.
#
#   scripts/check.sh v12
set -euo pipefail

v="${1:?usage: make check V=vNN   (e.g. make check V=v01)}"
git rev-parse -q --verify "refs/tags/$v" >/dev/null || { echo "No version $v. Versions are v01 to $(git tag -l 'v[0-9][0-9]' | sort | tail -1)."; exit 2; }
tag=$(git tag -l 'lesson-[0-9][0-9]' --contains "$v" | sort | head -1)
exec scripts/grade.sh "${tag#lesson-}" "$v"
