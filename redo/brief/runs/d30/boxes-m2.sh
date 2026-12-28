#!/usr/bin/env bash
# Each box of the page and the lab, on the second Mac, in a copy of the lab with its own home folder and its own Gradle folder.
R=$PWD; W=$(mktemp -d); export HOME=$W/home GRADLE_USER_HOME=$W/gradle; mkdir -p "$HOME"; cp -R labs/cloudbird-container "$W/lab"; export CLOUDBIRD=http://localhost:20300
python3 redo/tools/runbox.py d30 "$W/lab" --page --names cloudbird,small --images cloudbird --ports 8080 > "$R/redo/brief/runs/d30/boxes-m2.log" 2>&1
docker rm -f dfz-d30-cloudbird dfz-d30-small >/dev/null 2>&1; docker rmi dfz-d30-cloudbird:2.0 dfz-d30-cloudbird:2.1 >/dev/null 2>&1; pkill -f "$W/gradle" ; rm -rf "$W"; tail -5 "$R/redo/brief/runs/d30/boxes-m2.log"
