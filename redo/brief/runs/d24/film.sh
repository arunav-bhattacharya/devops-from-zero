#!/bin/bash
# The commands of the film of d24, in their order, with the names of the story. Run: bash redo/brief/runs/d24/film.sh TEMPORARY_FOLDER > redo/brief/runs/d24/film.log
# "origin" is a bare repository in the temporary folder, because GitHub needs an account. Dates and the author are fixed.
LAB=$(cd "$(dirname "$0")/../../../../labs/first-workflow" && pwd)
T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T/bookshop" "$T/clean" "$T/fresh" "$T/shop.git" "$T/venv"; mkdir -p "$T/venv"
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Victor GIT_AUTHOR_EMAIL=victor@example.com GIT_COMMITTER_NAME=Victor GIT_COMMITTER_EMAIL=victor@example.com
at() { export GIT_AUTHOR_DATE="$1:00+0200" GIT_COMMITTER_DATE="$1:00+0200"; }
clean() { sed -e "s#$LAB/##g" -e "s#file://$T#file://~#g" -e "s#$T#~#g"; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
uv venv -q --seed --python 3.14 "$T/venv"; . "$T/venv/bin/activate"; pip -q install --disable-pip-version-check -r "$LAB/bookshop/requirements-dev.txt"; python --version; git --version; pytest --version
export PYTHONDONTWRITEBYTECODE=1
echo "## before the film: the shop with no discount"
git init -q --bare -b main "$T/shop.git"; git init -q -b main "$T/bookshop"; cd "$T/bookshop"; cp "$LAB"/bookshop/* "$LAB"/bookshop/.gitignore .; at 2026-10-06T09:10; git add .; git commit -qm "The page of the shop"; git remote add origin "$T/shop.git"; git push -q -u origin main; git log --oneline
echo; echo "## step 2: the new page, and git commit -am"
cp "$LAB"/change/* .
r pytest; r git status --short; at 2026-10-06T16:20; r 'git commit -am "Show the discount"'; r git push; r git status --short; r git status
echo; echo "## step 3: the clone on the same laptop"
r git clone "$T/shop.git" ../clean; cd ../clean; r ls; r ls ../bookshop; r python app.py; r pytest
echo; echo "## the workflow file"
cd ../bookshop; r mkdir -p .github/workflows; cp "$LAB/ci.yml" .github/workflows/ci.yml; r git status --short; r git add .github; at 2026-10-07T10:05; r 'git commit -m "Test each push"'; r git push; r git status --short
echo; echo "## the red run, with the same commands in a fresh clone and a fresh Python"
red() { cd "$T"; rm -rf fresh; r git clone --depth 1 "file://$T/shop.git" fresh; cd fresh; deactivate 2>/dev/null; rm -rf "$T/py"; uv venv -q --seed --python 3.14 "$T/py"; (PATH="$T/py/bin:$PATH"; r pip install --disable-pip-version-check -r requirements-dev.txt; echo pytest > "$T/step.sh"; r bash -e "$T/step.sh"); cd ../bookshop; }
red
echo; echo "## the practice runner, red"
r uv run -q "$LAB/practice_runner.py" .
echo; echo "## the repair"
r git add discount.py; r git status --short; at 2026-10-07T10:20; r 'git commit -m "Add the discount"'; r git push; r git status --short; r git log --oneline
echo; echo "## the green run"
red
r uv run -q "$LAB/practice_runner.py" .
