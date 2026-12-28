#!/bin/bash
# The move in the correct order, with a time to live of 60 seconds. Three runs, real clock. Run: bash redo/brief/runs/d10/short.sh LAB_FOLDER WORK_FOLDER
LAB=$1; W=$2/short; rm -rf "${W:?}"; mkdir -p "$W"; cp -R "$LAB/." "$W"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d10 COMPOSE_PROGRESS=quiet; trap 'docker compose down >/dev/null 2>&1' EXIT
on() { local w=$1; shift; docker compose exec -T "$w" "$@" 2>&1; }
ask() { on phone dig +noall +answer www.bookshop.example; }
cat steps/3-short-time.zone > dns/bookshop.zone; docker compose up -d; sleep 2
for run in 1 2 3; do
  echo "== run $run"; cat steps/3-short-time.zone > dns/bookshop.zone; on names nsd-control reload; on mobile-dns unbound-control flush www.bookshop.example >/dev/null; sleep 1
  ask; t0=$(date +%s); cat steps/4-short-time-moved.zone > dns/bookshop.zone; on names nsd-control reload
  while a=$(ask); do now=$(( $(date +%s) - t0 )); case $a in *203.0.113.80*) echo "after $now s: $a"; break;; esac; [ $((now % 15)) = 0 ] && echo "after $now s: $a"; sleep 1; done
done
