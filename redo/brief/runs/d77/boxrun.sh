#!/bin/bash
# boxrun.sh: each box of the page and the task, in a copy of the lab (boxes.log). Then some boxes as one paste into a zsh (paste.log)
. "$(dirname "$0")/lib.sh" boxes 20776; Q="$R/${OUT:-m2}"
[ -n "$ONLYPASTE" ] || { uptime; python3 "$R/boxes.py" 20776 "$R" "$P"; uptime; } > "$Q/boxes.log" 2>&1
{ uptime; python3 "$R/paste.py" 20776 "$R/../../../content/lessons/d77.json" "$P"; uptime; } > "$Q/paste.log" 2>&1
sed -i.x -E "/[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]/d" "$Q/paste.log"; sed -i.x "s#$T#<this folder>#g; s/$P/ticketline-load/g; s/:20776/:8000/g" "$Q/boxes.log" "$Q/paste.log"; rm -f "$Q"/*.log.x
