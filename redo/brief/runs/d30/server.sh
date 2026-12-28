#!/usr/bin/env bash
# Step 2 of the film: the "server", a container with a restart rule. The load comes again and again until Docker has started it 14 times.
# Run it in a copy of labs/cloudbird-container, after the image cloudbird:2.0 is there. Names and port as in runbox.py.
n=dfz-d30-server
docker run -d --name $n --restart always -m 512m --memory-swap 512m -p 20301:8080 dfz-d30-cloudbird:2.0 >/dev/null
export CLOUDBIRD=http://localhost:20301
while [ "$(docker inspect -f '{{.RestartCount}}' $n)" -lt 14 ]; do ./load.sh 80 >/dev/null; sleep 1; done
sleep 2
echo '$ docker logs --tail 4 cloudbird'; docker logs --tail 4 $n
echo "\$ docker logs cloudbird, each line that is not GET /pass 200, counted"; docker logs $n 2>&1 | grep -v 'GET /pass 200' | sort | uniq -c
echo "\$ docker inspect -f '{{.RestartCount}}' cloudbird"; docker inspect -f '{{.RestartCount}}' $n
echo "\$ docker inspect -f '{{.State.Status}} {{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird"; docker inspect -f '{{.State.Status}} {{.State.ExitCode}} {{.State.OOMKilled}}' $n
docker rm -f $n >/dev/null
