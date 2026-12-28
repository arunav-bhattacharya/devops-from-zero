#!/bin/bash
# The server of the story: a container of ubuntu:22.04 with the Python of Ubuntu (apt-get). The laptop: the Mac with Python 3.14.
# Run: bash redo/brief/runs/d17/server.sh > redo/brief/runs/d17/server.log
cd "$(dirname "$0")/../../../../labs/nailbox-first" || exit 1
N=dfz-d17-server; export PYTHONDONTWRITEBYTECODE=1
trap 'docker rm -f $N >/dev/null' EXIT
echo "## laptop"
echo '$ python3 --version'; python3.14 --version
echo '$ python3 -m unittest'; python3.14 -m unittest 2>&1
echo '$ python3 app.py'; PORT=20179 python3.14 app.py & sleep 1; echo '$ curl localhost:8000'; curl -s localhost:20179; kill %1; wait 2>/dev/null
echo "## server"
docker run -d --name $N -v "$PWD":/srv/nailbox:ro -w /srv/nailbox ubuntu:22.04 sleep 600 >/dev/null
docker exec $N bash -c 'apt-get update -qq && apt-get install -y -qq python3 >/dev/null 2>&1'
on() { echo "\$ $1"; docker exec $N bash -c "$1" 2>&1; echo "[exit $?]"; }
on 'grep PRETTY_NAME /etc/os-release'
on 'python3 --version'
on 'python3 app.py'
on 'python3 -c "from datetime import UTC"'
on 'echo $?'
on 'python3 -c "from datetime import timezone; print(timezone.utc)"'
echo "## which packages of Ubuntu need its python3 (server image with common tools)"
on 'apt-cache rdepends --no-recommends --no-suggests python3 | grep -E "^ +(ufw|cloud-init|software-properties-common|unattended-upgrades|ubuntu-server|landscape-common)$" | sort -u'
