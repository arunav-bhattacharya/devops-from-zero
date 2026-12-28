#!/bin/bash
# All runs of d74, one after the other: the film, the follower, the red tests, the boxes of the page, and the times.
cd "$(dirname "$0")"; what=${*:-film red follow page measure}
for w in $what; do case $w in
  page) [ -f ../../../content/lessons/d74.json ] && python3 play.py --page > boxes.log 2>&1;;
  measure) bash measure.sh;;
  *) { docker info --format 'Docker {{.ServerVersion}}, {{.NCPU}} processors'; python3 play.py $w.cmds; } > $w.log 2>&1;;
esac; done; tail -n 2 *.log
