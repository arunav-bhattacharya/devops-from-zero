#!/bin/bash
# box.sh LOG: each box of the page and the lab, from the start to the end, on the second Mac
W=$(mktemp -d); O=$PWD/redo/brief/runs/d52
python3 $O/run.py "$W/copy" page > "$W/raw" 2>&1; cp $O/clean.sh "$W/"; bash "$W/clean.sh" < "$W/raw" > "$O/$1"; rm -rf "$W"
