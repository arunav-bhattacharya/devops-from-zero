#!/bin/bash
# The runs for the ground: a file that loses an order, a small database, bytes, and a signature.
export DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}      # before HOME changes: the address stands there
export DOCKER_CONFIG=${DOCKER_CONFIG:-$HOME/.docker}      # only read: the builder of Docker stands there
export HOME=$(mktemp -d)   # never the real home folder
cd "$(dirname "$0")" || exit 1
bash up.sh && python3 session.py dfz-d07-bookshop ground.cmds > ground.log
bash down.sh image >/dev/null
