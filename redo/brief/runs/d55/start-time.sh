# How long does the shop need after `docker compose up -d`, before it answers? And what does a curl directly after `docker compose ps` get?
cd "$(dirname "$0")/../../../.." || exit 2; L=redo/brief/runs/d55/start-time.log; T=$(mktemp -d)
printf 'services:\n  app:\n    image: dfz-d55-tickets:1.4\n    ports: ["20550:8000"]\n' > $T/compose.yaml; C="docker compose -p dfz-d55 -f $T/compose.yaml"
{ docker build -q --label dfz=d55 -t dfz-d55-tickets:1.4 labs/train-tickets
  for n in 1 2 3 4 5; do $C up -d >/dev/null 2>&1; $C ps --format '{{.Service}} {{.Status}}'; curl -sS -d amount=48 localhost:20550/orders/4710; echo "[exit $?]"
    a=$(python3 -c 'import time;print(time.time())'); until curl -s localhost:20550/ >/dev/null; do sleep .05; done; python3 -c "import time;print('ready %.2f s after this' % (time.time()-$a))"; $C down >/dev/null 2>&1; done
  docker rmi dfz-d55-tickets:1.4; docker image prune -f --filter label=dfz=d55; } > $L 2>&1; rm -rf $T; cat $L
