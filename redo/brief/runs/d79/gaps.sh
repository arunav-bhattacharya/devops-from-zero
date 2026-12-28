#!/bin/bash
# The gap of the shop on a second computer: bash gaps.sh [suffix of the log]
cd "$(dirname "$0")"; python3 play.py gaps.cmds > gaps${1:-}.log 2>&1; tail -n 1 gaps${1:-}.log
