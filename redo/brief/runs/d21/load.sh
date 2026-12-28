#!/bin/bash
# load.sh COMPOSE_FOLDER RUNS: start only Redis with its data RUNS times, and print how long it loads. The project is dfz-d21.
cd "$1" && export COMPOSE_PROJECT_NAME=dfz-d21 DOCKER_CLI_HINTS=false
for i in $(seq "$2"); do
  docker compose down 2>/dev/null; docker compose up -d redis 2>/dev/null
  until docker compose exec redis redis-cli ping | grep -q PONG; do sleep 0.5; done
  docker compose logs redis --no-log-prefix | grep -oE 'only file: .*|keys loaded: [0-9]*'
done
docker compose exec redis sh -c "redis-cli dbsize; redis-cli info memory | grep used_memory_human; du -sh /data"
docker compose down 2>/dev/null
