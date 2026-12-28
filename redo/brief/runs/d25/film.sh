#!/bin/bash
# The commands of the film of d25, in their order, with the names of the story. Run: bash redo/brief/runs/d25/film.sh TEMPORARY_FOLDER > redo/brief/runs/d25/film.log
# "origin" is a bare repository in the temporary folder, because GitHub needs an account. Dates and the author are fixed. Docker is necessary.
# The image is dfz-d25-bookshop:ci on this shared computer. The log shows it as bookshop:ci, the name of the lab. It is removed at the end.
LAB=$(cd "$(dirname "$0")/../../../../labs/ci-pipeline" && pwd)
T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T"/{bookshop,shop.git,tools,practice-cache,artifacts}
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Zoe GIT_AUTHOR_EMAIL=zoe@example.com GIT_COMMITTER_NAME=Zoe GIT_COMMITTER_EMAIL=zoe@example.com PYTHONDONTWRITEBYTECODE=1 NO_COLOR=1
trap 'docker rmi -f dfz-d25-bookshop:ci >/dev/null 2>&1' EXIT
at() { export GIT_AUTHOR_DATE="$1:00+0200" GIT_COMMITTER_DATE="$1:00+0200"; }
clean() { sed -E -e "s#$LAB/#../#g" -e "s#file://$T#file://~#g" -e "s#$T#~#g" -e "s#dfz-d25-bookshop#bookshop#g" -e "s#/Users/[a-z]+#~#g" -e "s#hostname=\"[^\"]*\"#hostname=\"mac\"#"; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
flow() { mkdir -p .github/workflows; sed 's/bookshop:ci/dfz-d25-bookshop:ci/' "$1" > .github/workflows/ci.yml; }
RUN="uv run -q $LAB/practice_runner.py ."
uv venv -q --seed --python 3.14 "$T/tools"; . "$T/tools/bin/activate"; pip -q install --disable-pip-version-check -r "$LAB/bookshop/requirements-dev.txt"; python --version; git --version; pytest --version; ruff --version; docker --version; actionlint --version | head -1
git init -q --bare -b main "$T/shop.git"; git init -q -b main "$T/bookshop"; cd "$T/bookshop"; cp "$LAB"/bookshop/* "$LAB"/bookshop/.gitignore .; flow "$LAB/ci-old.yml"
at 2026-10-12T09:10; git add .; git commit -qm "The shop with the old pipeline"; git remote add origin "$T/shop.git"; git push -q -u origin main
echo; echo "## the change of Zoe, and the old pipeline"
r git switch -c free-delivery; cp "$LAB"/change/*.py .; r pytest -q; r git diff --stat; at 2026-10-13T10:00; r 'git commit -am "Free delivery from 30 dollars"'; r git push -u origin free-delivery
r $RUN
echo; echo "## lint"
r ruff check .; r ruff check . --output-format concise
echo; echo "## three jobs"
flow "$LAB/ci.yml"; r actionlint; at 2026-10-13T11:00; r 'git commit -am "Quick checks first"'; r git push
r $RUN
echo; echo "## the repair, two runs"
r ruff check --fix .; r git diff -U0; at 2026-10-13T11:20; r 'git commit -am "Remove an import"'; r git push
r $RUN; r "$RUN --log | grep -v '^ *#\|^$'"; r ls ../artifacts; r "cat ../artifacts/*3.13/junit.xml | head -c 400"; r ls ../practice-cache
echo; echo "## a test is red on purpose"
sed -i '' 's/PERCENT = 10/PERCENT = 20/' discount.py; r pytest -q; at 2026-10-13T14:00; r 'git commit -am "Try a wrong discount"'; r git push
r "$RUN --rule $LAB/task/main-rule.json"; r "$RUN --rule $LAB/main-rule.json"; r "$RUN --rule $LAB/main-rule.json | tail -8"
r git revert --no-edit HEAD; r git push; r "$RUN --rule $LAB/main-rule.json | tail -8"
echo; echo "## the version of Python"
git switch -q -c order main; flow "$LAB/ci.yml"; cp "$LAB"/versions/*.py .; r pytest -q; r ruff check .; git add .; git commit -qm "An order number"
r $RUN
