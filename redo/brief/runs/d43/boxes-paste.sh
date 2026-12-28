#!/bin/bash
# The fresh check: each box pasted at once (the box has its own sleep lines), on the second Mac, with a home folder of its own.
export DOCKER_CONFIG="${DOCKER_CONFIG:-$HOME/.docker}" DOCKER_HOST="${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}"
H=$(mktemp -d); export HOME=$H
V=c bash "$(dirname "$0")/boxes.sh" > "$(dirname "$0")/boxes-3.log" 2>&1; rm -rf "$H"
grep -c 'exit [1-9]' "$(dirname "$0")/boxes-3.log"; tail -3 "$(dirname "$0")/boxes-3.log"; docker ps -a --format '{{.Names}}' | grep dfz-d43c
