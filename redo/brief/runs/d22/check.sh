#!/bin/bash
# The checker: the film, the exceptions, the secrets and the boxes of the page on the second Mac (a new Docker with the containerd image store). Logs: film4, more, secret, boxes, platform
O=$PWD/redo/brief/runs/d22; docker info --format 'Docker {{.ServerVersion}}, store {{.Driver}}' > "$O/platform.log"
bash "$O/film.sh" "$O/film4.log"; bash "$O/film.sh" "$O/more.log" more.cmds; bash "$O/film.sh" "$O/secret.log" secret.cmds; bash "$O/box.sh" "$O/boxes.log"
# an image for a different processor, with no --platform in "docker run" (as on the server of the film)
{ printf 'FROM python:3.13-slim\nCMD ["python", "-V"]\n' | docker build -q --platform linux/amd64 -t dfz-d22-amd:1 -; docker run --rm dfz-d22-amd:1; echo "[exit $?]"; docker image inspect dfz-d22-amd:1 --format '{{.Os}}/{{.Architecture}}'; docker rmi -f dfz-d22-amd:1 > /dev/null; } >> "$O/platform.log" 2>&1
