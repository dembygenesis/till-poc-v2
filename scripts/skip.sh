#!/usr/bin/env bash
# make skip V=vNN: copies version NN's finished files over yours (never the
# tests), for a step you do not want to type. Then make check V=vNN passes.
#
#   scripts/skip.sh v12
set -euo pipefail

v="${1:?usage: make skip V=vNN   (e.g. make skip V=v01)}"
git rev-parse -q --verify "refs/tags/$v" >/dev/null || { echo "No version $v."; exit 2; }
files=$(git diff --name-only "$v~1" "$v" -- . ':(exclude)tests')
# shellcheck disable=SC2086
git checkout "$v" -- $files
git reset -q
echo "Copied $v's files:"
printf '  %s\n' $files
echo "Next: make check V=$v"
