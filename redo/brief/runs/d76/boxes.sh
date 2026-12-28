#!/bin/bash
# boxes.sh: each box of the page in the order of the page, then the task of the lab. On the second Mac: redo/tools/m2.sh d76 lab redo/brief/runs/d76/boxes.sh
cd "$(dirname "$0")"; here=$PWD; W=$(mktemp -d)
bash run.sh "$W/page" page > boxes.log 2>&1
cp -R ../../../../labs/wheelhouse-canary "$W/task"; cd "$W/task"
sed -i '' 's/^name: /name: dfz-d76-/; s/127.0.0.1:8080:/127.0.0.1:20760:/; s/127.0.0.1:8082:/127.0.0.1:20762:/' compose.yaml
printf 'map $cookie_team $shop {\n    yes      new;\n    default  $group;\n}\n' >> nginx/groups.conf
sed -i '' 's/\$group/$shop/' nginx/shop.conf
{ docker compose up -d --wait 2>&1 | tail -2; docker compose exec nginx nginx -t
echo "team:"; for i in $(seq 1 10); do curl -s -H 'Cookie: team=yes' localhost:20760/pay | grep '<button'; done | sort | uniq -c
echo "customers:"; for i in $(seq 1 40); do curl -s localhost:20760/pay | grep '<button'; done | sort | uniq -c
docker compose logs --no-log-prefix nginx | tail -1; docker compose down; } > "$here/task.log" 2>&1
cd /; rm -rf "$W"; docker ps -a --format '{{.Names}}' | grep dfz-d76 >> "$here/task.log"
