#!/bin/bash
# starts a container with no network and no mount, runs one file in it, prints the output. Use: run.sh story.sh > story.log
cd "$(dirname "$0")"; N=dfz-d03-$$
docker run -d --rm --network none --name $N python:3.13-slim sleep 600 >/dev/null
docker cp -q shop.sh $N:/root/shop.sh; docker cp -q "$1" $N:/root/x.sh
docker exec -t -e COLUMNS=80 $N bash /root/x.sh | tr -d '\r'
docker rm -f $N >/dev/null
