#!/bin/bash
# The checker: what a new installation of Docker (containerd image store) prints, with and without the provenance note; the time of a WORKDIR step that nobody made before. Log: check2.log
R=$PWD; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; cp -R labs/nailbox-price "$W/p"; cd "$W/p"; I=localhost:20188/nailbox; exec > "$R/redo/brief/runs/d18/check2.log" 2>&1
docker info --format 'store: {{.Driver}} {{.DriverStatus}}  version: {{.ServerVersion}}'
docker run -d --name dfz-d18-reg2 -p 127.0.0.1:20188:5000 registry:3.1.5 > /dev/null; sleep 2
sed -i.bak 's/OFFER = .*/OFFER = 20/' price.py
for o in 20 10; do sed -i.bak "s/OFFER = .*/OFFER = $o/" price.py; docker build -q --provenance=false -t $I:latest .; docker push $I:latest; done
echo "layers: $(docker image inspect --format '{{len .RootFS.Layers}}' $I:latest)  base: $(docker image inspect --format '{{len .RootFS.Layers}}' python:3.13-slim)"
docker buildx imagetools inspect --raw $I:latest; echo; docker buildx imagetools inspect --raw $I:latest | shasum -a 256
docker history $I:latest | head -5; docker image ls $I; docker images --digests $I
head -c 20000000 /dev/urandom > photos.zip; docker build -q --provenance=false -f Dockerfile.photos -t dfz-d18-ph:1 .; docker image ls dfz-d18-ph
for i in 1 2 3; do printf "FROM python:3.13-slim\nWORKDIR /app-$RANDOM\nCOPY . .\n" > D; docker build --progress=plain -f D -t dfz-d18-w:1 . 2>&1 | grep -A1 -E '^#[0-9]+ \[[0-9]/3\]|^#[0-9]+ DONE'; done
docker rm -fv dfz-d18-reg2; docker rmi -f $I:latest dfz-d18-ph:1 dfz-d18-w:1 > /dev/null; rm -rf "$W"
