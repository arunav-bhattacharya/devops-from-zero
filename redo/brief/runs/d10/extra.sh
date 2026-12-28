#!/bin/bash
# The facts of the page that the film does not show. Run: bash redo/brief/runs/d10/extra.sh LAB_FOLDER WORK_FOLDER
LAB=$1; W=$2/extra; rm -rf "${W:?}"; mkdir -p "$W"; cp -R "$LAB/." "$W"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d10 COMPOSE_PROGRESS=quiet; trap 'docker compose down >/dev/null 2>&1' EXIT
on() { local w=$1; shift; echo "$w \$ $*"; docker compose exec -T "$w" bash -c "$*" 2>&1; echo "[exit $?]"; echo; }
docker compose up -d --build; sleep 2
echo "== who listens on the new server"; on new 'ss -tln'
echo "== a program that listens only for its own machine"; on phone 'nc -zv 203.0.113.80 8000'; on new 'nc -zv 127.0.0.1 8000'
echo "== the number of questions that reach the name server: 5 questions of the phone"; for i in 1 2 3 4 5; do docker compose exec -T phone dig +noall +answer www.bookshop.example; sleep 1; done; on names 'nsd-control stats_noreset | grep -E "^num.queries="'
echo "== the hosts file wins for curl, dig does not read it"; on phone 'echo "203.0.113.80 www.bookshop.example" >> /etc/hosts; curl -sI https://www.bookshop.example | grep X-Served; dig +noall +answer www.bookshop.example'
echo "== a name that is not there yet"; on phone 'dig new.bookshop.example | grep -E "status|SOA"'
{ cat steps/1-start.zone; echo 'new  60     IN  A    203.0.113.80'; } > dns/bookshop.zone; on names 'nsd-control reload'; sleep 1
on names 'true'; on phone 'dig @203.0.113.10 +noall +answer new.bookshop.example'; on phone 'dig +noall +answer new.bookshop.example; dig new.bookshop.example | grep -E "status|SOA"'; sleep 62; on phone 'dig +noall +answer new.bookshop.example'
echo "== a timeout with no limit"; on phone 'time timeout 100 nc -zv 203.0.113.80 5432' &
for i in 1 2 3; do on phone 'curl -sS -o /dev/null -w "%{time_connect}\n" --connect-timeout 2 http://203.0.113.80:8080'; done; wait
