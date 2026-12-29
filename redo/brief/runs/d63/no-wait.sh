# Box 1 of the page, typed line after line with no pause: does the shop answer at once after `docker run -d`?
cd "$(dirname "$0")/../../../.." || exit 2; R=$PWD; L=$R/redo/brief/runs/d63/no-wait.log; T=$(mktemp -d); cp -R labs/greenleaf/. $T; cd $T
S=dfz-d63-shop
{ sed -i.bak 's/8063/20631/g' Dockerfile.loose
  docker run -d --name dfz-d63-packages -p 20631:8063 -v "$T/packages":/srv python:3.13-slim python /srv/store.py; sleep 3
  echo 3.2.0 >> packages/published.txt
  docker build -q --no-cache --label dfz=d63 -f Dockerfile.loose -t dfz-d63-greenleaf:1.4.0 .
  docker run --rm dfz-d63-greenleaf:1.4.0 python -m unittest
  for w in "" "" "" 2 2 2; do echo "## wait: ${w:-none}"
    docker run -d --name $S -p 20630:8000 dfz-d63-greenleaf:1.4.0 >/dev/null; [ -n "$w" ] && sleep $w
    curl -sS "localhost:20630/label?name=simon++stone&street=12+mill++road"; echo "[exit $?]"; docker exec $S cat /tmp/copy.txt; docker rm -f $S; done
  docker rm -f -v dfz-d63-packages; docker rmi dfz-d63-greenleaf:1.4.0; docker image prune -f --filter label=dfz=d63; } > $L 2>&1
cd $R; rm -rf $T; cat $L
