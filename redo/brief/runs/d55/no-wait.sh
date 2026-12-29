# Box 1 of the page, typed line after line with no pause: does the shop answer at once after `docker run -d`?
cd "$(dirname "$0")/../../../.." || exit 2; L=redo/brief/runs/d55/no-wait.log; N=dfz-d55-old
box() { docker run -d --name $N -p 20550:8000 dfz-d55-tickets:1.4 >/dev/null; [ -n "$1" ] && sleep "$1"
  curl -sS -d amount=48 localhost:20550/orders/4709; echo "[exit $?]"; docker logs $N 2>&1; docker stop $N; docker logs $N 2>&1 | wc -l; docker rm $N; docker logs $N; }
{ docker build -q --label dfz=d55 -t dfz-d55-tickets:1.4 labs/train-tickets
  for n in 1 2 3; do echo "## no wait, run $n"; box ""; done
  for n in 1 2 3; do echo "## sleep 2, run $n"; box 2; done
  docker rmi dfz-d55-tickets:1.4; docker image prune -f --filter label=dfz=d55; docker ps -a --filter name=dfz-d55 -q; } > $L 2>&1
cat $L
