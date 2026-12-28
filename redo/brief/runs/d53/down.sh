#!/bin/bash
. redo/brief/runs/d53/env.sh
cd "$COPY" && docker compose down -v --rmi local 2>&1 | tail -3; for c in $(docker ps -aq --filter name=dfz-d53-); do docker rm -f $c; done; docker network rm dfz-d53-campus_default 2>/dev/null; docker volume ls -q --filter name=dfz-d53- | xargs -r docker volume rm; cd "$HOME" && rm -rf "${COPY%/campus}"
