#!/bin/bash
# All boxes of the page, each one pasted at once into a real zsh, then the task and the drill. Run it with: redo/tools/m2.sh d68 lab redo/brief/runs/d68/paste.sh
. "$(dirname "$0")/lib.sh"; exec > "$HERE/paste.log" 2>&1; trap gone EXIT; lab; date +%H:%M:%S; export LAB P
cp "$ROOT/redo/content/lessons/d68.json" "$W/page.json"; names "$W/page.json"; python3 "$HERE/paste.py" "$W/page.json" 2>&1 | clean | cat; date +%H:%M:%S; echo end
