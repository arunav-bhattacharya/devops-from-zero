#!/bin/bash
# film.sh: everything that the lesson measures, in one turn. film.log: the commands of the film in their order. boxes.log: the boxes of the page. task.log: the task. The rest: measure.sh
cd "$(dirname "$0")"; echo "this Mac: $(sysctl -n hw.ncpu) cores; Docker: $(docker info --format "{{.NCPU}} processors, {{.MemTotal}} bytes")" > where.log
python3 boxrun.py film.cmds > film.log 2>&1; tail -3 film.log
[ -f boxes.cmds ] && python3 boxrun.py boxes.cmds > boxes.log 2>&1
[ -f task.cmds ] && python3 boxrun.py task.cmds > task.log 2>&1
bash measure.sh; ls
