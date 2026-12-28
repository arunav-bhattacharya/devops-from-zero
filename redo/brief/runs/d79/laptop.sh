#!/bin/bash
# All runs with the two Postgres containers. bash laptop.sh [suffix of the logs]
cd "$(dirname "$0")"; docker pull -q python:3.13-slim > /dev/null 2>&1 || true
for w in film-laptop gaps late; do python3 play.py $w.cmds > $w${1:-}.log 2>&1; done
tail -n 1 film-laptop${1:-}.log gaps${1:-}.log late${1:-}.log
