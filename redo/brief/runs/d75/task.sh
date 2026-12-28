#!/bin/bash
# the task of the page again, for a check. The film and the page use task.log
cd "$(dirname "$0")"; L=$(mktemp); python3 boxrun.py task.cmds > "$L" 2>&1; cp "$L" task-again.log; rm "$L"
