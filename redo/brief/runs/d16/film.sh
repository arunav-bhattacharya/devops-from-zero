#!/bin/bash
# The commands of the film, in its order, against the stand-in. Use: bash redo/brief/runs/d16/film.sh <an empty folder>
# The stand-in runs on port 20160. The log shows its address as https://api.github.com, because the film tells the story of a real company on GitHub.
L=$PWD/labs/repo-list; W=$1; mkdir -p "$W"; cp -R "$L"/. "$W"; cd "$W" || exit 1
export PORT=20160 GITHUB_API_URL=http://localhost:20160 GITHUB_TOKEN=example-only
serve() { uv run stand_in.py --port $PORT --mode "$1" >/dev/null 2>&1 & S=$!; for _ in $(seq 50); do nc -z 127.0.0.1 $PORT 2>/dev/null && break; sleep 0.1; done; }
halt() { pkill -P $S 2>/dev/null; kill $S 2>/dev/null; wait $S 2>/dev/null; }
t() { echo "\$ $1"; bash -c "$1"; echo "[exit $?]"; }
{
serve normal
echo "== step 2: the first script"; cp steps/1-one-page.py gh_repos.py
t 'uv run gh_repos.py fjord-shop > repos.txt'; t 'wc -l repos.txt'; t 'head -n 4 repos.txt'; t 'grep photo-import repos.txt'
echo "== step 5: one entry of the JSON"; t "curl -s '$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created&per_page=1' | jq ."
echo "== step 6: codes"; t "curl -s -o /dev/null -w '%{http_code}\n' '$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created'"; t "curl -s '$GITHUB_API_URL/orgs/fjord-shopp/repos'"
echo "== step 11: the header Link"
t "curl -sI -H \"Authorization: Bearer \$GITHUB_TOKEN\" '$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created' | grep -i '^link'"
t "curl -sI -H \"Authorization: Bearer \$GITHUB_TOKEN\" '$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created&page=4' | grep -i '^link'"
echo "== the four pages of 30"; for p in 1 2 3 4 5; do curl -s "$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created&page=$p" | jq length; done
echo "== the pages of 100"; for p in 1 2; do curl -s "$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created&per_page=100&page=$p" | jq length; done
echo "== step 14: all pages"; cp steps/2-all-pages.py gh_repos.py
t 'uv run gh_repos.py fjord-shop > repos.txt'; t 'grep -n photo-import repos.txt'; t 'sort repos.txt | uniq | wc -l'
halt; serve silent
echo "== step 15: a silent server, no time limit, stopped by hand after 100 seconds"; T=$SECONDS; uv run gh_repos.py fjord-shop & P=$!; sleep 100; kill -0 $P && echo "still waits after $((SECONDS-T)) seconds"; pkill -P $P; kill $P 2>/dev/null; wait $P 2>/dev/null
echo "== with the time limit"; cp steps/3-complete.py gh_repos.py; T=$SECONDS; t 'uv run gh_repos.py fjord-shop > repos.txt'; echo "after $((SECONDS-T)) seconds"
halt; serve busy
echo "== step 16: the first answer is a 502"; t 'uv run gh_repos.py fjord-shop > repos.txt'
halt; serve down; echo "== all tries fail"; t 'uv run gh_repos.py fjord-shop'
halt; serve normal
echo "== step 17: a wrong name"; t 'uv run gh_repos.py fjord-shopp'; t "GITHUB_API_URL=http://localhost:20169 uv run gh_repos.py fjord-shop"
halt; serve limit; t 'uv run gh_repos.py fjord-shop'
halt
echo "== step 19: the test and the first script, GitHub is not there"; cp steps/1-one-page.py gh_repos.py; t 'uvx pytest -k next_page -v'
echo "== step 20: the complete script"; cp steps/3-complete.py gh_repos.py; t 'uvx pytest -v'
echo "== the second script in the tests"; cp steps/2-all-pages.py gh_repos.py; t 'uvx pytest -q --tb=no'
echo "== step 21: AWS"; t 'uv run aws_pages.py'
} 2>&1 | sed -e "s#http://localhost:20160#https://api.github.com#g" -e "s#$(cd "$W"; pwd -P)#<this folder>#g" -e "s#$W#<this folder>#g" -e 's#/Users/[^ ]*/bin/python#python#g'
