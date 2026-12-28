#!/bin/bash
# Step 8 of the film, sentences 9 and 10: docker tag, then docker push, with a registry of its own on this computer. Log: tag-push.log
T=$(mktemp -d); say() { echo "\$ $*"; "$@" 2>&1; echo "(exit $?)"; }
HAD=$(docker images -q registry:2); docker run -d --name d38-registry -p 5001:5000 registry:2 >/dev/null 2>&1; sleep 1
printf 'FROM nginx:1.28\nCOPY index.html /usr/share/nginx/html/\n' > $T/Dockerfile; echo '<h1>Bookshop, open all night</h1>' > $T/index.html
docker build -q -t bookshop:1.1 $T
say docker tag bookshop:1.1 localhost:5001/bookshop:1.1
docker images --format '{{.Repository}}:{{.Tag}} {{.ID}}' | grep bookshop
say docker push localhost:5001/bookshop:1.1
curl -s localhost:5001/v2/bookshop/tags/list
docker rm -f d38-registry >/dev/null; docker rmi localhost:5001/bookshop:1.1 bookshop:1.1 >/dev/null; [ -z "$HAD" ] && docker rmi registry:2 >/dev/null; rm -r $T; echo end
