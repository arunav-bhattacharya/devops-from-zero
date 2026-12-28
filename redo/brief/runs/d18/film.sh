#!/usr/bin/env bash
# The commands of the film of d18, in the order of the story, with two real servers.
# A server is a container of docker:29.5.3-dind with its own Docker Engine and its own images. The laptop is the test Mac.
# The registry of the shop is registry:3.1.5. The servers use its name registry.nailbox.example, and the Mac uses 127.0.0.1:20182: it is the same registry.
# Each name on the Mac has the prefix dfz-d18-, and the ports 8000 and 5001 are 20180 and 20181. The print has the names of the lesson.
# Start: python3 redo/tools/turn.py heavy 3 -- bash redo/brief/runs/d18/film.sh
set -u
HERE=$(cd "$(dirname "$0")" && pwd); LAB=$(cd "$HERE/../../../../labs/nailbox-price" && pwd); W=$(mktemp -d); R=127.0.0.1:20182; P=dfz-d18
end() { docker rm -fv $P-server1 $P-server2 $P-lb $P-shopreg $P-registry; docker network rm $P-shop; docker image rm -f $(docker image ls -q --filter "reference=$R/nailbox" --filter "reference=localhost:20181/nailbox" --filter "reference=$P-nailbox" | sort -u); rm -rf "$W"; }
trap 'end >/dev/null 2>&1' EXIT
names() { sed -E "s#127\.0\.0\.1:20182#registry.nailbox.example#g; s#$P-##g; s#20181#5001#g; s#20180#8000#g; /: (Preparing|Waiting|Pulling fs layer|Download complete|Verifying Checksum)\$/d"; }
on() { local s=$1; shift; echo "[server $s] \$ $*"; docker exec $P-server$s sh -c "curl() { wget -qO- \$1; }; $*" 2>&1 | names; }
me() { echo "[laptop] \$ $*" | names; bash -c "$*" 2>&1 | names; }
server() { docker run -d --privileged --name $P-server$1 --hostname server$1 --network $P-shop -e DOCKER_TLS_CERTDIR= docker:29.5.3-dind --insecure-registry registry.nailbox.example >/dev/null; until docker exec $P-server$1 docker info >/dev/null 2>&1; do sleep 1; done; }
offer() { sed -i '' -E "s/OFFER = [0-9]+/OFFER = $1/" price.py; }
START='docker run -d --name nailbox -p 8000:8000 registry.nailbox.example/nailbox:latest'
cp "$LAB"/{app.py,price.py,Dockerfile,Dockerfile.photos} "$W"; cd "$W"; head -c 20000000 /dev/urandom > photos.zip; mv photos.zip ../dfz-d18-photos.zip
docker network create $P-shop >/dev/null
docker run -d --name $P-shopreg --network $P-shop --network-alias registry.nailbox.example -e REGISTRY_HTTP_ADDR=0.0.0.0:80 -p $R:80 registry:3.1.5 >/dev/null

echo "## Before the film. Monday, server 1"
offer 20; me "docker build -q -t $R/nailbox:latest ."; me "docker push -q $R/nailbox:latest"; server 1; on 1 "$START"
echo; echo "## Step 2. Thursday: a new offer, the same name, a second server"
offer 10; me "docker build -q -t $R/nailbox:latest ."; me "docker push $R/nailbox:latest"; server 2
on 1 'docker rm -f nailbox'; on 1 "$START"; on 2 "$START"; sleep 1
for s in 1 2; do on $s 'docker ps'; on $s 'curl localhost:8000'; done
printf 'upstream shop { zone shop 64k; server server1:8000; server server2:8000; }\nserver { listen 80; location / { proxy_pass http://shop; } }\n' > lb.conf
docker run -d --name $P-lb --network $P-shop -p 127.0.0.1:20180:80 -v "$W/lb.conf":/etc/nginx/conf.d/default.conf:ro nginx:1.28 >/dev/null; sleep 1
echo "a customer loads the page four times, through nginx:"; for i in 1 2 3 4; do curl -s 127.0.0.1:20180; done
echo; echo "## Steps 5 and 6. Monday again, on the laptop"
offer 20; me "docker build --progress=plain -t $P-nailbox:latest ."; me "docker history $P-nailbox:latest"; me "docker history --format 'table {{.CreatedBy}}\t{{.Size}}' $P-nailbox:latest"
echo; echo "## Step 7. A file that a later step deletes"
mv ../dfz-d18-photos.zip photos.zip
me "docker build -q -f Dockerfile.photos -t $P-nailbox:photos ."; me "docker run --rm $P-nailbox:photos ls"; me "docker history $P-nailbox:photos | head -5"; me "docker image ls $P-nailbox"; me "docker image rm $P-nailbox:photos"; rm photos.zip
echo; echo "## Step 10. A registry on the laptop, and the first push"
me "docker run -d --name $P-registry -p 127.0.0.1:20181:5000 registry:3.1.5"; sleep 1
me "docker tag $P-nailbox:latest localhost:20181/nailbox:latest"; me "docker push localhost:20181/nailbox:latest"
echo; echo "## Step 11. The new build with the same name"
offer 10; me "docker build -q -t $P-nailbox:latest ."; me "docker tag $P-nailbox:latest localhost:20181/nailbox:latest"; me "docker push localhost:20181/nailbox:latest"
echo; echo "## Step 13. One digit in the file"
offer 20; me "shasum -a 256 price.py"; offer 10; me "shasum -a 256 price.py"
echo; echo "## Step 14. The two servers"
for s in 1 2; do on $s 'docker images --digests'; done
echo; echo "## Step 15. A real version"
me "docker tag $P-nailbox:latest localhost:20181/nailbox:1.1"; me "docker push localhost:20181/nailbox:1.1"
me "docker tag $P-nailbox:latest $R/nailbox:1.1"; me "docker push $R/nailbox:1.1"
N=$(docker exec $P-server2 docker images --digests --format '{{.Digest}}'); O=$(docker exec $P-server1 docker images --digests --format '{{.Digest}}')
echo; echo "## Step 17. The two servers with the digest"
for s in 1 2; do on $s 'docker rm -f nailbox'; on $s "docker run -d --name nailbox -p 8000:8000 registry.nailbox.example/nailbox@$N"; sleep 1; on $s 'curl localhost:8000'; on $s 'docker ps'; done
echo "a customer loads the page four times, through nginx:"; for i in 1 2 3 4; do curl -s 127.0.0.1:20180; done
echo; echo "## Step 18. The way back, on the laptop"
me "docker run -d --name $P-old -p 20183:8000 localhost:20181/nailbox@$O"; sleep 1; me "curl -s localhost:20183"; me "docker rm -f $P-old"
echo; echo "## Not in the film: docker pull alone does not change a container"
on 1 'docker rm -f nailbox'; on 1 "docker run -d --name nailbox -p 8000:8000 registry.nailbox.example/nailbox:latest"; sleep 1; on 1 'curl localhost:8000'
T=registry.nailbox.example/nailbox:latest
on 1 "docker pull $T"; on 1 'curl localhost:8000'
on 1 "docker inspect --format '{{.Image}}' nailbox"; on 1 "docker image inspect --format '{{.Id}}' $T"; on 1 'docker images --digests'
on 1 'docker rm -f nailbox'; on 1 "$START"; sleep 1; on 1 'curl localhost:8000'
