#!/usr/bin/env bash
# Runs a list of commands in one shell against a fresh practice AWS, and shows each command with its output. $1 = film.cmds (default), extra.cmds or boxes.cmds.
# HOME must be a scratch folder. A line with "##" is a heading, "\" at the end continues a command. boxes.cmds starts and stops the practice itself.
R="$(cd "$(dirname "$0")" && pwd)"; cd "$R/../../../../labs/teashop-accounts" || exit 1
export PORT="${PORT:-20830}"; f="${1:-film.cmds}"; out=$(mktemp); lab=$PWD
[ "$f" = boxes.cmds ] || { ./practice.sh; source practice/env; }
one=""; code=0
while IFS= read -r line <&3 || [ -n "$line" ]; do
  case $line in "## "*) printf '\n%s\n' "$line"; continue;; "") continue;; esac
  one+="$line"$'\n'
  case $line in *\\) continue;; esac
  printf '$ %s' "$one"
  (exit "$code"); eval "$one" > "$out" 2>&1 < /dev/null; code=$?
  sed "s#$lab#<this folder>#g" "$out"
  one=""
done 3< "$R/$f"
[ "$f" = boxes.cmds ] || ./practice.sh stop
rm "$out"
