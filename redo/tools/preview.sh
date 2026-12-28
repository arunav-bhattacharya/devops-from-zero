#!/bin/bash
# tools/preview.sh: builds the site and puts it on the preview address (wrangler.jsonc: devops-from-zero-sample).
# It never touches the live site: that one is the folder public/ on the branch main.
# Search engines get "noindex" for the preview only, so the header is added for the upload and taken out again.
set -eo pipefail
cd "$(dirname "$0")/.."
grep -q '"name": "devops-from-zero-sample"' wrangler.jsonc || { echo "stop: wrangler.jsonc does not name the preview"; exit 1; }
uv run -q --with markdown --with pygments python site/build.py
python3 tools/filmcut.py
cp web/_headers build/_headers.keep
trap 'cp build/_headers.keep web/_headers' EXIT
printf '\n/*\n  X-Robots-Tag: noindex\n' >> web/_headers
npx --yes wrangler deploy 2>&1 | sed -E 's/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/<mail>/g' | tail -12
