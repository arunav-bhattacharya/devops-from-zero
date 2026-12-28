#!/bin/bash
# film.sh: the commands of the film that ask the model (the measurements are in final-mac1.log and recorded.log)
cd "$(dirname "$0")/../../../../labs/shoehouse" || exit 1
r() { echo "\$ $*"; "$@"; echo; }
{ r python3 health.py old.txt; r python3 health.py new.txt
r python3 next.py "Shoes can come back within 14"
r python3 next.py "A customer can send a bag back within" 4
for n in 1 2 3; do r python3 helper.py old.txt "Do you sell gift cards?" --pieces; done
for n in 1 2 3; do r python3 helper.py old.txt "How long can I send back a bag?"; done
for n in 1 2; do r python3 helper.py new.txt "How long can I send back a bag?"; done
for n in 1 2; do r python3 helper.py warm-short.txt "How long can I send back a bag?"; done; r ollama ps; } 2>&1 | sed -E 's#/Users/[a-z]+#~#g' > ../../redo/brief/runs/d72/film.log
