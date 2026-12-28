#!/bin/bash
# tune.sh RUNS FILE...: measures some instructions; it gets the small model when it is not there
command -v ollama >/dev/null || { echo no ollama; exit 1; }
curl -s localhost:11434/api/version || exit 1; echo
ollama list | grep -q 2b-q4_K_M || ollama pull qwen3.5:2b-q4_K_M >/dev/null 2>&1
runs=$1; shift; cd labs/shoehouse
for f in "$@"; do python3 measure.py $f --runs $runs; python3 - $f <<'P'
import re, sys, collections
c = collections.Counter()
for l in open("answers-" + sys.argv[1]):
    m = re.match(r"(WRONG|right) \d+\. (.*) \((.*)\)$", l)
    if m and m[1] == "WRONG": c[m[2]] += 1
print("   wrong:", dict(c))
P
done
