#!/bin/bash
# Starts the two stand-ins for GitHub: a small Git server and a store for images. No account, no password.
set -e
cd "$(dirname "$0")"
docker network inspect final > /dev/null 2>&1 || docker network create final > /dev/null
docker build -q -t final-git:1 git-server > /dev/null
docker run -d --name final-git --network final -p 127.0.0.1:8069:8000 final-git:1 > /dev/null
docker run -d --name final-registry --network final --network-alias registry.localhost \
  -p 127.0.0.1:5068:5068 -e REGISTRY_HTTP_ADDR=:5068 registry:3.1.5 > /dev/null
for i in $(seq 60); do   # a server needs a moment before it answers, and a push must not come earlier
  curl -fs -o /dev/null "http://localhost:8069/bookshop.git/info/refs?service=git-upload-pack" &&
    curl -fs -o /dev/null http://localhost:5068/v2/ && break
  [ "$i" = 60 ] && { echo "no answer: look at docker logs final-git"; exit 1; }
  sleep 1
done
echo "ready: the Git server (port 8069) and the registry (port 5068)"
