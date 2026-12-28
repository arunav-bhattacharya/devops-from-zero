#!/bin/bash
# The commands of the film of d27, in their order, with the names of the story. Run: bash redo/brief/runs/d27/film.sh TEMPORARY_FOLDER > redo/brief/runs/d27/film.log
# "origin" is a bare repository in the temporary folder, because GitHub needs an account. Dates and the author are fixed, so the commit ids are the same in each run.
# The practice runner of the lab (a model, not GitHub) does the workflows. ghcr.io is a registry in a container (dfz-d27-registry, port 20270), and the log shows its name as ghcr.io.
# The action octo-org/link-check is invented: a local Git repository of the lab. The secret tea-and-paper-27 is an invented text.
SRC=$(cd "$(dirname "$0")/../../../../labs/publish-safely" && pwd)
T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T"/{lab,shop.git}; cp -R "$SRC" "$T/lab"; LAB=$T/lab
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Mia GIT_AUTHOR_EMAIL=mia@example.com GIT_COMMITTER_NAME=Mia GIT_COMMITTER_EMAIL=mia@example.com PYTHONDONTWRITEBYTECODE=1 NO_COLOR=1 REGISTRY=localhost:20270
IMG=localhost:20270/bookshop-example/shop
at() { export GIT_AUTHOR_DATE="$1:00+0200" GIT_COMMITTER_DATE="$1:00+0200"; }
clean() { sed -E -e "s#localhost:20270#ghcr.io#g" -e "s#dfz-d27-##g" -e "s#20271#8000#g" -e "s#$LAB/#../#g" -e "s#file://$T#file://~#g" -e "s#$T#~#g" -e "s#/Users/[a-z]+#~#g"; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; echo; }
stop() { docker rm -fv dfz-d27-registry dfz-d27-shop >/dev/null 2>&1; docker images -q "$IMG" | sort -u | xargs docker rmi -f >/dev/null 2>&1; }
trap stop EXIT; stop
RUN="uv run -q $LAB/practice_runner.py ."; W=.github/workflows
docker run -d --name dfz-d27-registry -p 20270:5000 registry:3.1.5 >/dev/null; sleep 2
git --version; docker --version; actionlint --version | head -1; uvx zizmor --version; echo
git init -q --bare -b main "$T/shop.git"; cd "$LAB/bookshop"; git init -q -b main; git remote add origin "$T/shop.git"
mkdir -p $W; cp ../nightly.yml $W; at 2026-11-03T16:00; git add .; git commit -qm "Publish each night"; git push -q -u origin main
echo "## the borrowed step, and the name that moves"
r ../link-check/make.sh; r $RUN nightly.yml; r git ls-remote --tags ../actions/octo-org/link-check
r ../link-check/move.sh; r git ls-remote --tags ../actions/octo-org/link-check
echo "## the desk of Mia"
r git log --oneline --since=yesterday; r git status --short; r git log --oneline; r $RUN nightly.yml
LONG=$($RUN nightly.yml | grep -A9 "Check the links" | grep "=" | tr -d ' '); r "echo $LONG | base64 -d"; r "echo $LONG | base64 -d | base64 -d"
echo "## the name and the commit id of a real action (needs the internet, no account)"
r 'git ls-remote --tags https://github.com/docker/login-action v4 v4.7.0 v4.8.0'
echo "## the lock"
git rm -q $W/nightly.yml; mkdir -p $W; cp ../links.yml ../release.yml $W; cp ../dependabot.yml .github
r actionlint; r ../link-check/back.sh; r $RUN --lock; r cat $W/actions.lock
at 2026-11-24T10:00; r git add .github; r 'git commit -m "Release with small keys and fixed steps"'; r git push
r ../link-check/move.sh; r $RUN links.yml
echo "## the release"
at 2026-11-24T11:00; r 'git tag -a v1.5.0 -m "The shop shows its version"'; r git push origin v1.5.0; r git rev-parse HEAD
r $RUN release.yml; r $RUN release.yml --tag v1.5.0; r $RUN release.yml --tag v1.5.0 --review reject; r $RUN release.yml --tag v1.5.0 --review approve
echo "## from outside"
docker rmi -f $IMG:1.5.0 >/dev/null
r docker buildx imagetools inspect $IMG:1.5.0; r docker pull $IMG:1.5.0; r docker run -d --name dfz-d27-shop -p 20271:8000 $IMG:1.5.0; sleep 2; r curl -s localhost:20271; r "docker image inspect -f '{{index .RepoDigests 0}}' $IMG:1.5.0"
