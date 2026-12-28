#!/bin/bash
# Each box of the page, pasted at once into a real zsh (paste.py), then the worked example, the task with its solution and the drill, in one shell.
export PREFIX=dfz-d48b- REGISTRY_PORT=20482 GIT_PORT=20483; . "$(dirname "$0")/lib.sh"; exec > >(tee "$W/boxes.log") 2>&1; trap gone EXIT; $REAL network create $NETWORK >/dev/null; date
python3 "$HERE/paste.py" $ROOT 2>&1 | clean; [ ${PIPESTATUS[0]} = 0 ] || exit 1
python3 "$HERE/boxes.py" $ROOT > $W/all.sh; bash $W/all.sh 2>&1 | clean; date; echo end; sleep 1; cp $W/boxes.log "$HERE/paste.log"      # boxes.log is an earlier run, line by line: its digests are the ones of film.log, and the page shows its worked example
