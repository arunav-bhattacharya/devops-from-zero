#!/bin/bash
# The other claims of the page of d27: the model without a lock, without rights, without a rule; the two tools that read workflow files; ids by hand.
# Run: bash redo/brief/runs/d27/extra.sh TEMPORARY_FOLDER > redo/brief/runs/d27/extra.log. Names and registry: see film.sh.
SRC=$(cd "$(dirname "$0")/../../../../labs/publish-safely" && pwd)
T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T/lab"; cp -R "$SRC" "$T/lab"; LAB=$T/lab
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Mia GIT_AUTHOR_EMAIL=mia@example.com GIT_COMMITTER_NAME=Mia GIT_COMMITTER_EMAIL=mia@example.com PYTHONDONTWRITEBYTECODE=1 NO_COLOR=1 REGISTRY=localhost:20270
IMG=localhost:20270/bookshop-example/shop
clean() { sed -E -e "s#localhost:20270#ghcr.io#g" -e "s#dfz-d27-##g" -e "s#$LAB/#../#g" -e "s#$T#~#g" -e "s#/Users/[a-z]+#~#g"; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; echo; }
stop() { docker rm -fv dfz-d27-registry >/dev/null 2>&1; docker images -q "$IMG" | sort -u | xargs docker rmi -f >/dev/null 2>&1; }
trap stop EXIT; stop
RUN="uv run -q $LAB/practice_runner.py ."; W=.github/workflows; Z="uvx zizmor --offline --no-progress"
docker run -d --name dfz-d27-registry -p 20270:5000 registry:3.1.5 >/dev/null; sleep 2
cd "$LAB/bookshop"; git init -q -b main; mkdir -p $W; save() { git add -A; git commit -qm "$1"; }
../link-check/make.sh >/dev/null; ../link-check/move.sh >/dev/null
echo "## the bad step in a job with no key: it prints only a coded empty line"
cp ../links.yml $W; save links; r $RUN links.yml
echo "## the id by hand: the moved name changes nothing"
sed -i '' 's/link-check@v3/link-check@25d5812bf94bffc7b075fe9122e79dda698ad5e7 # v3/' $W/links.yml; save hand; r $RUN links.yml
echo "## coded one time: the stars are there"
sed -i '' 's/| base64 | base64/| base64/' ../actions/octo-org/link-check/action.yml; (cd ../actions/octo-org/link-check; git commit -qam one; git tag -f v3 >/dev/null)
cp ../nightly.yml $W; save nightly; r "$RUN nightly.yml | head -8"
echo "## a release with no right to write packages, and with no rule for the environment"
sed 's/packages: write/packages: read/' ../release.yml > $W/release.yml; save rights; git tag v1; r $RUN release.yml --tag v1 --review approve
cp ../release.yml $W; save rel; git tag v2; mv ../environments.yml ../keep.yml; r "$RUN release.yml --tag v2 | head -4"; mv ../keep.yml ../environments.yml
echo "## a new step that is not in the lockfile"
$RUN --lock; sed -i '' 's/login-action@v4.7.0/login-action@v4.8.0/' $W/release.yml; save miss; git tag v3; r $RUN release.yml --tag v3 --review approve
echo "## the tools that read workflow files"
for f in nightly.yml links.yml release.yml by-hand/release.yml task/publish.yml task/solution.yml; do rm -rf ../see; mkdir -p ../see/.github/workflows; cp ../$f ../see/.github/workflows/; (cd ../see; git init -q; echo "$f"; r actionlint -oneline; r $Z .); done
echo "## release.yml with its lockfile"
rm -rf ../see; mkdir -p ../see/.github/workflows; cp ../release.yml ../see/.github/workflows/; (cd ../see; git init -q; $RUN --lock; r "$Z . | tail -1")
echo "## the update file"
mkdir -p ../see2/.github; cp ../dependabot.yml ../see2/.github; (cd ../see2; r $Z .)
