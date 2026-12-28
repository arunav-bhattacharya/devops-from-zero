#!/bin/bash
# final.sh NAME: the official runs, three times 20 questions for each instruction, one after the other. Writes final-NAME.log, and the answers as NAME-<instruction>.json
here=$PWD/redo/brief/runs/d72; log=$here/final-$1.log
ollama list | grep -q 2b-q4_K_M || { ollama pull qwen3.5:2b-q4_K_M >/dev/null 2>&1; new=1; }
cd labs/shoehouse
{ sysctl -n machdep.cpu.brand_string; date '+%d %B %Y'; ollama --version
for f in old new warm-short; do echo "\$ python3 measure.py $f.txt --runs 3"; python3 measure.py $f.txt --runs 3; cp last-$f.json $here/$1-$f.json; done
echo '$ ollama ps'; ollama ps; } > $log 2>&1
rm -f last-*.json answers-*.txt
