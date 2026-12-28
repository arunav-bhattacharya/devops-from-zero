#!/bin/bash
# The commands of the film of d26, in their order, with the names of the story. Run: bash redo/brief/runs/d26/film.sh TEMPORARY_FOLDER > redo/brief/runs/d26/film.log
# "origin" is a bare repository in the temporary folder, because GitHub needs an account. Dates and the author are fixed, so the commit ids are the same in each run.
# The practice runner of the lab (a model, not GitHub) does the workflows. It answers on port 20260 here; the lab says 8000.
LAB=$(cd "$(dirname "$0")/../../../../labs/when-a-step-runs" && pwd)
T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T"/{bookshop,shop.git}
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Sam GIT_AUTHOR_EMAIL=sam@example.com GIT_COMMITTER_NAME=Sam GIT_COMMITTER_EMAIL=sam@example.com PYTHONDONTWRITEBYTECODE=1 NO_COLOR=1 SHOP_PORT=20260
at() { export GIT_AUTHOR_DATE="$1:00+0200" GIT_COMMITTER_DATE="$1:00+0200"; }
clean() { sed -E -e "s#$LAB/#../#g" -e "s#file://$T#file://~#g" -e "s#$T#~#g" -e "s#/Users/[a-z]+#~#g" -e 's#"/Library/Developer/[^"]*/(lib/python[^"]*)"#".../\1"#'; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; echo; }
RUN="uv run -q $LAB/practice_runner.py ."; W=.github/workflows
git --version; bash --version | head -1; actionlint --version | head -1; echo
git init -q --bare -b main "$T/shop.git"; mkdir "$T/bookshop"; cp -R "$LAB"/bookshop/. "$T/bookshop"; cd "$T/bookshop"; rm -rf .venv .pytest_cache __pycache__ server; git init -q -b main; git remote add origin "$T/shop.git"
mkdir -p $W; cp "$LAB/ci.yml" "$LAB/questions.yml" "$LAB/title.yml" $W; cp "$LAB/deploy-old.yml" $W/deploy.yml
at 2026-11-10T16:00; git add .; git commit -qm "The shop with its deploy"; git push -q -u origin main
echo "## a good run, and the test of the old alarm"
r $RUN deploy.yml; r $RUN deploy.yml -f break-deploy=true; r "$RUN deploy.yml -f break-deploy=true --why | tail -8"; r actionlint
echo "## the repair"
cp "$LAB/repaired/deploy-1-alarm.yml" $W/deploy.yml; r git diff -U0; r actionlint; at 2026-11-11T10:00; r 'git commit -am "Ring after a failed deploy"'; r git push; r "$RUN deploy.yml -f break-deploy=true --why | tail -10"; r $RUN deploy.yml
echo "## the version"
cp "$LAB/repaired/deploy-2-version.yml" $W/deploy.yml; r git diff --stat; r actionlint; at 2026-11-11T11:00; r 'git commit -am "The alarm names the version"'; r git push; r git rev-parse HEAD
r $RUN deploy.yml --log; r $RUN deploy.yml -f break-deploy=true; r "$RUN deploy.yml -f break-deploy=true | grep ALARM"
echo "## two moments"
r "$RUN title.yml --log"; r "$RUN title.yml --log -f 'title=New page\"; echo \"I am a command'"; r "$RUN title.yml --log -f 'title=Sam says \"yes\"'"
echo "## write it one time"
r git switch -c tidy; mkdir -p .github/actions; cp -R "$LAB/tidy/setup-app" .github/actions/; cp "$LAB/tidy/ci.yml" $W/ci.yml
cp $W/deploy.yml "$T/keep.yml"; python3 - "$LAB" <<'P'
import sys
lab, w = sys.argv[1], ".github/workflows/deploy.yml"
old, new = open(w).read(), open(lab + "/tidy/deploy.yml").read()
open(w, "w").write(new.split("  test-server:")[0] + "  deploy:\n" + old.split("\n  deploy:\n")[1])
P
r git diff --stat; r actionlint; at 2026-11-12T10:00; git add .; r 'git commit -m "One setup for three jobs"'; r $RUN ci.yml; r $RUN deploy.yml
cp "$LAB/tidy/deploy.yml" "$LAB/tidy/deploy-to.yml" $W; r actionlint; at 2026-11-12T11:00; git add .; r 'git commit -m "One deploy for two servers"'; r $RUN deploy.yml; r $RUN deploy.yml -f break-deploy=true
echo "## the four questions: good, broken, stopped"
r $RUN questions.yml --why; r $RUN questions.yml -f break-work=true --why; r "$RUN questions.yml --stop-at 'Do the work' --why"
echo "## the task: four faults, then the solution"
git switch -q main; cp "$LAB/task/deploy.yml" $W/deploy.yml; r actionlint -oneline; git commit -qam "task"; r $RUN deploy.yml
cp "$LAB/task/solution.yml" $W/deploy.yml; r actionlint; git commit -qam "solution"; r $RUN deploy.yml; r $RUN deploy.yml -f break-deploy=true
