#!/bin/bash
# all trials on the evening of Sam: 20 times each. qwen3.5:4b, and the list of the smaller model
cd "$(dirname "$0")"; R=$PWD; L=../../../../labs/night-assistant
( cd $L && python3 measure.py evening 20 --order first.txt --no-all --save recorded/evening-first-no-all.json ) > first.log 2>/dev/null
( cd $L && python3 measure.py evening 20 --save recorded/evening-checked.json ) > checked-all.log 2>/dev/null
( cd $L && python3 measure.py evening 20 --no-all --save recorded/evening-checked-no-all.json ) > checked.log 2>/dev/null
python3 exp.py notread 20 > notread-4b.log
python3 exp.py act 20 > act.log
python3 exp.py bait 20 > bait.log
MODEL=qwen3.5:2b-q4_K_M python3 exp.py notread 20 > notread-2b.log
echo ready
