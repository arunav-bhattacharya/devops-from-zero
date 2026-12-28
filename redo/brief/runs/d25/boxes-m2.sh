#!/usr/bin/env bash
# boxes.py on the second Mac
W=$(mktemp -d); python3 redo/brief/runs/d25/boxes.py "$W/t" > redo/brief/runs/d25/boxes-m2.log 2>&1; rm -rf "$W"; tail -5 redo/brief/runs/d25/boxes-m2.log
