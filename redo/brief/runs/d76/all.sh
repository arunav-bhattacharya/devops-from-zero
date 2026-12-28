#!/bin/bash
# all.sh: the film three times (the film shows the third run, film.log), then the extra facts. On the second Mac: redo/tools/m2.sh d76 lab redo/brief/runs/d76/all.sh
cd "$(dirname "$0")"; W=$(mktemp -d); export HOME_OLD=$HOME
bash run.sh "$W/film" film.cmds > film-run1.log 2>&1
bash run.sh "$W/film" film.cmds > film-run2.log 2>&1
bash run.sh "$W/film" film.cmds > film.log 2>&1
rm -rf "$W/x"; cp -R ../../../../labs/wheelhouse-canary "$W/x"; cd "$W/x"
sed -i '' 's/^name: /name: dfz-d76-/; s/127.0.0.1:8080:/127.0.0.1:20760:/; s/127.0.0.1:8082:/127.0.0.1:20762:/' compose.yaml
docker compose up -d --wait >/dev/null 2>&1; python3 "$OLDPWD/extra.py" > "$OLDPWD/extra.log" 2>&1; node "$OLDPWD/phone.cjs" > "$OLDPWD/phone.log" 2>&1; bash "$OLDPWD/oldphone.sh" > "$OLDPWD/oldphone.log" 2>&1
docker compose down >/dev/null 2>&1; cd /; rm -rf "$W"
