#!/bin/bash
# all.sh: the runs of d84 that need the image of betterleaks, one after the other. No cluster (m2.sh d84 lab redo/brief/runs/d84/all.sh).
export DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect -f "{{.Endpoints.docker.Host}}")}      # the scripts change HOME, and docker looks there for its address
for s in film boxes try; do bash "redo/brief/runs/d84/$s.sh"; done
