#!/bin/bash
# the same measurements with the larger model qwen3.5:9b
cd "$(dirname "$0")/../../../../labs/night-assistant"; R=../../redo/brief/runs/d70; export MODEL=qwen3.5:9b
python3 measure.py cases 3 --save $R/cases-9b.json > $R/cases-9b.log 2>/dev/null
python3 measure.py evening 20 --order first.txt --no-all --save $R/evening-first-9b.json > $R/first-9b.log 2>/dev/null
python3 measure.py evening 20 --save $R/evening-checked-9b.json > $R/checked-all-9b.log 2>/dev/null
