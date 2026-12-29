#!/bin/bash
# Boxes 2 to 8 of the page, one line after the other in one shell, then the task and the drill. Run it with: redo/tools/m2.sh d68 lab redo/brief/runs/d68/boxes.sh
. "$(dirname "$0")/lib.sh"; exec > "$HERE/boxes.log" 2>&1; trap gone EXIT; lab; date +%H:%M:%S; export LAB
python3 "$HERE/boxes.py" "$ROOT/redo/content/lessons/d68.json" > "$W/all.sh"; names "$W/all.sh"; bash "$W/all.sh" 2>&1 | clean; date +%H:%M:%S; echo end
