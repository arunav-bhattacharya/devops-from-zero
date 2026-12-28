#!/bin/sh
# Listens on the network of the node, as somebody who controls the node can do. Only for your own practice cluster.
cd "$(dirname "$0")" && exec docker run --rm --cap-add NET_RAW \
  --network container:wheelhouse-control-plane -v "$PWD":/lab:ro \
  python:3.13-slim python /lab/listen.py "$@"
