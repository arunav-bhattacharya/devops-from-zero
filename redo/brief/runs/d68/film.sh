#!/bin/bash
# The full project of d68, in the order of the film. Run it with: redo/tools/m2.sh d68 lab redo/brief/runs/d68/film.sh
# It needs one cluster, about 3 GB of memory and 3 GB of disk in Docker. The log is film.log beside it.
. "$(dirname "$0")/lib.sh"; exec > "$HERE/${OUTLOG:-film.log}" 2>&1; trap gone EXIT; lab
free() { $REAL run --rm nginx:1.28 df -h / | awk 'NR==2 {print "free disk in Docker: " $4}'; }
until_() { n=$1; shift; for i in $(seq "$n"); do eval "$*" >/dev/null 2>&1 && return 0; sleep 1; done; echo "NOT REACHED: $*" | clean; return 1; }
healthy() { until_ "$1" "./checks/06-run-argocd.sh"; }
green() { until_ 120 "[ \"\$(jq -r .commit .runner/last.json)\" = \$(git log -1 --format=%H origin/main -- shop pipeline) ]"; }
argo() { kubectl -n argocd get applications | clean; }
mem() { $REAL stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep dfz-d68 | clean; }
free
part "Empty: the folder of Felix, and nothing runs"; cp -R "$LAB/project" "$P"; cd "$P"; t=$(now); say ./check.sh; since "$t"
part "Build"; (cd "$LAB"; say ./start.sh); say git init -q; say git add .; say git commit -qm '"The Bookshop and 14 checks"'
say git remote add origin http://localhost:20682/bookshop.git; say git push -qu origin main
python3 -u pipeline/runner.py > "$W/runner.log" 2>&1 & until_ 200 "grep -qE 'GREEN|RED' $W/runner.log"; say git pull -q; say ./check.sh; cat .runner/*.log | clean
part "Run"; (cd "$LAB"; t=$(now); say ./groups/run.sh 2>&1 | grep -vE '•|dragons|WARN'; since "$t"); say "terraform -chdir=infra init -no-color | grep success"; say "terraform -chdir=infra apply -auto-approve -no-color | tail -1"
say git add infra; say git commit -qm '"The lock file of Terraform"'; say git push -q; t=$(now); say kubectl apply -f apps/shop.yaml; healthy 300; since "$t"; say kubectl -n shop get pods; say curl -sSf localhost:20681; echo "\$ echo \$?"; curl -sf localhost:20681 >/dev/null; echo $?; say ./check.sh; mem; free
part "Watch"; t=$(now); say kubectl apply -f apps/watch.yaml; healthy 400; since "$t"; say kubectl -n watch get pods; until_ 60 ./checks/07-watch-numbers.sh; sleep 45; say ./check.sh; mem; free
part "Protect"; (cd "$LAB"; t=$(now); say ./groups/protect.sh; since "$t"); say ./backup.sh; say git add .; say git commit -qm '"Sign each image, and two rules for the cluster"'; say git push -q; green; say git pull -q; ./now.sh; healthy 200; say ./check.sh protect
say kubectl apply -f apps/rules.yaml; healthy 200; sleep 5; t=$(now); say ./check.sh; since "$t"; mem; free; argo
[ -n "${SHORT:-}" ] && exit
part "The parts touch each other: Redis gets a memory limit, and the rule for the team is there"
cp steps/redis-limit.yaml deploy/shop/redis.yaml; say "git diff | grep '^[+-] '"; say git commit -qam '"A memory limit for Redis"'; say git push -q; ./now.sh; sleep 25
say ./check.sh run; say ./why.sh; argo; say "curl -s -X POST localhost:20681/order"
cp steps/redis-team.yaml deploy/shop/redis.yaml; say "git diff | grep '^[+-] '"; say git commit -qam '"Redis belongs to the team felix"'; say git push -q; ./now.sh; healthy 200; say ./check.sh run; kubectl -n shop get pods | clean
change() { # the way of one change: from git push to the new text
  sed -i '' "s/^GREETING = .*/GREETING = \"$1\"/" shop/app.py; say "git diff | grep '^[+-]G'"; say git commit -qam '"A new greeting"'; t0=$(now); say git push -q
  python3 "$HERE/way.py" "$t0" "$1" "$W/runner.log" | clean; sleep 20; say git pull -q; say "git --no-pager log --oneline -3"; }
part "One change, first time"; change "Which book do you read next? Welcome to the Bookshop."; say ./check.sh; tail -2 "$W/runner.log" | clean
part "What shows the change"; say "curl -sG localhost:20685/api/v1/query --data-urlencode 'query=sum by (version) (increase(bookshop_orders_total[5m]))' | jq -c '.data.result[] | [.metric.version, .value[1]]'"
say "curl -sG localhost:20684/loki/api/v1/query_range --data-urlencode 'query={app=\"bookshop\"}' --data-urlencode limit=2 | jq -r '.data.result[].values[][1]'"
part "One change, second and third time"; change "Good to see you at the Bookshop."; change "Which book do you read next? Welcome to the Bookshop."
part "A test stops a bad change"; sed -i '' 's/^GREETING = .*/GREETING = "Hello."/' shop/app.py; say git commit -qam '"A short greeting"'; say git push -q; green; tail -1 "$W/runner.log" | clean; tail -4 .runner/$(git rev-parse --short=7 HEAD).log | clean; say ./check.sh build; say curl -s localhost:20681/
say git revert --no-edit HEAD '| head -1'; say git push -q; green; say git pull -q; ./now.sh; healthy 200
part "Game day, first try: stop Redis by hand"; say kubectl -n shop scale deployment/redis --replicas=0; python3 "$HERE/hand.py" | clean; sleep 100; say kubectl -n watch logs deployment/phone; say kubectl -n shop logs deployment/visitors; say ./check.sh
part "Game day, second try: the mistake comes through Git"; echo "orders before: $(curl -s localhost:20681/orders)"; cp steps/redis-zero.yaml deploy/shop/redis.yaml; say "git diff | grep '^[+-] '"; say git commit -qam '"Save memory"'
t0=$(now); T0=$(date -u +%H:%M:%S); echo "push at $T0 UTC"; say git push -q; python3 "$HERE/fault.py" "$t0" ring | clean; argo; say ./check.sh; say kubectl -n shop get pods; say kubectl -n watch logs deployment/phone
cp steps/05-run-cluster.sh checks/; say ./check.sh run
say "curl -sG localhost:20684/loki/api/v1/query_range --data-urlencode 'query={app=\"bookshop\"} |= \"failed\"' --data-urlencode limit=2 | jq -r '.data.result[].values[][1]'"
id=$(openssl rand -hex 16); curl -s -X POST -H "traceparent: 00-$id-$(openssl rand -hex 8)-01" "localhost:20681/order?customer=felix"; sleep 6; curl -s "localhost:20687/api/traces/$id" | jq -c '.data[0].spans[] | [.operationName, .duration, (.tags[] | select(.key=="error" or .key=="http.status_code" or .key=="otel.status_description" or .key=="http.response.status_code") | .value)]'
say "git --no-pager log --oneline -3"; git checkout -q checks; say git revert --no-edit HEAD '| head -1'; t1=$(now); echo "the revert goes out $(python3 -c "print(round($t1-$t0))") s after the push of the fault"; say git push -q; say ./now.sh; python3 "$HERE/fault.py" "$t1" over | clean; echo "orders after: $(curl -s localhost:20681/orders)"
cp steps/05-run-cluster.sh checks/; say git commit -qam '"The check buys a book"'; say git push -q; ./now.sh; healthy 200; for n in $(seq 12); do ./check.sh >"$W/c.txt" && break; sleep 10; done; clean < "$W/c.txt"; echo "all green $(python3 -c "import time;print(round(time.time()-$t1))") s after the push of the repair"
say kubectl -n watch logs deployment/phone; clean < "$W/runner.log"; mem; free
