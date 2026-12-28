#!/usr/bin/env bash
# Two containers in a network of their own: an old server with port 22, and a stranger.
# The stranger tries eight usual names and passwords. Nothing leaves this computer.
# Use it only here. To try passwords on the server of somebody else is a crime.
#   ./open-door.sh          the server accepts passwords
#   ./open-door.sh keys     the server accepts only keys, as a new server in AWS
#   ./open-door.sh stop     delete all of it
set -euo pipefail
cd "$(dirname "$0")"
D="${DOOR:-practice-desk-door}"
clean() {
  docker rm -f "$D-old" "$D-stranger" > /dev/null 2>&1 || true
  docker network rm "$D" > /dev/null 2>&1 || true
}
clean
if [ "${1:-}" = stop ]; then
  docker rmi "$D" > /dev/null 2>&1 || true
  echo "deleted"
  exit 0
fi
answer=yes
[ "${1:-}" = keys ] && answer=no

docker build -q -t "$D" -f open-door.Dockerfile . > /dev/null
docker network create --internal --subnet 203.0.113.0/24 "$D" > /dev/null
docker run -d --name "$D-old" -h practice-desk-old --network "$D" --ip 203.0.113.10 "$D" \
  bash -c "useradd -m test && echo test:test | chpasswd
    exec /usr/sbin/sshd -D -E /var/log/auth.log -o PasswordAuthentication=$answer" > /dev/null
sleep 2

docker run --rm --name "$D-stranger" --network "$D" --ip 203.0.113.77 "$D" bash -c '
  for try in root:123456 admin:admin ubuntu:ubuntu user:password \
             postgres:postgres guest:guest oracle:oracle test:test; do
    if sshpass -p "${try#*:}" ssh -o StrictHostKeyChecking=no -o LogLevel=ERROR \
         -o NumberOfPasswordPrompts=1 "${try%:*}@203.0.113.10" true 2> /dev/null
    then echo "$try: in"; else echo "$try: no"; fi
  done'
docker cp -q "$D-old:/var/log/auth.log" auth.log
echo "The log of the old server is in auth.log"
