#!/bin/bash
# Builds the image and starts the two practice servers new, with names of this lesson. down.sh removes them.
cd "$(dirname "$0")/../../../../labs/shop-backup" || exit 1
docker rm -f dfz-d07-bookshop dfz-d07-archive >/dev/null 2>&1
docker network create dfz-d07-net >/dev/null 2>&1
docker build -q -t dfz-d07-shop:1 . >/dev/null || exit 1
docker run -d --name dfz-d07-archive -h archive --network dfz-d07-net --network-alias archive dfz-d07-shop:1 \
  bash -c "ssh-keygen -A && mkdir -p /run/sshd && exec /usr/sbin/sshd -D -e" >/dev/null
docker run -d --privileged --name dfz-d07-bookshop -h bookshop --network dfz-d07-net dfz-d07-shop:1 >/dev/null
for _ in $(seq 60); do
  docker exec dfz-d07-bookshop systemctl is-system-running 2>/dev/null | grep -qE 'running|degraded' && break; sleep 1
done
docker exec dfz-d07-bookshop bash -c 'mkdir -p /tmp/stock; printf "#!/bin/bash\necho Small Boats,0\necho Bread and Salt,7\n" > /tmp/stock/book-stock; chmod -R 755 /tmp/stock'
for f in ../../redo/brief/runs/d07/{backup-3,task,worked-1,worked-2}.sh; do docker cp -q "$f" dfz-d07-bookshop:/tmp/; done
docker exec dfz-d07-bookshop bash -c 'chmod 755 /tmp/*.sh'
