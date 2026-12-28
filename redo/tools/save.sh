#!/bin/bash
# save.sh "message" LESSON ... [-- extra paths]: commits finished lessons, only on this computer. It stops when it finds private text, a key or a file over 1.5 MB. The name of a key header alone, between two backticks, is text and passes.
#   redo/tools/save.sh "Film scenes of d19" d19 -- videos/story/cv.json
cd "$(dirname "$0")/../.." || exit 1; m="$1"; shift; ids=(); while [ $# -gt 0 ] && [ "$1" != "--" ]; do ids+=("$1"); shift; done; [ "$1" = "--" ] && shift
for i in "${ids[@]}"; do
  for p in videos/story/$i redo/brief/runs/$i redo/content/lessons/$i.json redo/content/stage/$i.stage.json docs/stories/notes/$i.md redo/brief/gen/$i*.py; do [ -e "$p" ] && git add "$p"; done
  python3 - "$i" <<'E' | while read -r f; do git add "$f"; done
import json, os, sys
p = f"redo/content/lessons/{sys.argv[1]}.json"      # the lab folder of the lesson comes too
if os.path.exists(p):
    for d in sorted({"/".join(f.split("/")[:2]) for f in json.load(open(p)).get("lab", {}).get("files", []) if f.startswith("labs/")}): print(d)
E
done
for p in "$@"; do git add "$p"; done
git diff --cached --quiet && { echo "nothing new to save for ${ids[*]}"; exit 0; }
me=$(git config user.email); me=${me%%@*}; me=${me//./\\.}      # the private words come from the settings of git, so they do not stand here
bad=$(git diff --cached | grep -nE "^\+.*(/Users/[a-z]|${me:-no-mail}|BEGIN [A-Z ]*PRIVATE KEY-*([^-\`]|$)|AKIA[A-Z0-9]{9}[A-Z0-9]{7}|gh[pousr]_[A-Za-z0-9]{36})" | grep -vE "AKIA[A-Z0-9]*EXAMPLE" | cut -c1-160 | head -5); [ -n "$bad" ] && { echo "STOP, private text: $bad"; exit 1; }
big=$(git diff --cached --name-only --diff-filter=A | while read -r f; do s=$(stat -f %z "$f"); [ "$s" -gt 1500000 ] && echo "$f $s"; done); [ -n "$big" ] && { echo "STOP, large: $big"; exit 1; }
git commit -q -m "$m

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git log -1 --format='%h %s' | cut -c1-100; git show --stat --format= HEAD | tail -1
