#!/bin/bash
# again.sh: the boxes and measure.sh again, after look.py changed: "change" writes a different booking each time.
# (The first runs wrote booking 2 again and again. Its row moves to the end of the table with each write, so the big UPDATE reached it last, and nobody waited.)
cd "$(dirname "$0")"; echo "this Mac: $(sysctl -n hw.ncpu) cores; Docker: $(docker info --format "{{.NCPU}} processors, {{.MemTotal}} bytes")" > where-again.log
python3 boxrun.py boxes.cmds > boxes.log 2>&1; bash measure.sh
