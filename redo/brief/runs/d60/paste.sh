#!/bin/bash
# The boxes of the page and its task, each one pasted at once into a real terminal (zsh, marked paste), as a reader does it.     redo/tools/m2.sh d60 lab redo/brief/runs/d60/paste.sh
export PORT=${PORT:-20606} C=dfz-d60-g-rowboat; . "$(dirname "$0")/lib.sh"; trap 'gone; rm -rf "$W.bin"' EXIT
cp "$LAB"/* "$W/rowboat/"; cd "$W/rowboat"; sed -i.bak "s/8600/$PORT/" cluster.yaml; mkdir "$W.bin"
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = rowboat ] && x=%s; a+=("$x"); done; exec %s "${a[@]}"\n' "$C" "$(command -v kind)" > "$W.bin/kind"
printf '#!/bin/bash\nexec %s "${@/localhost:8600/localhost:%s}"\n' "$(command -v curl)" "$PORT" > "$W.bin/curl"
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = rowboat-control-plane ] && x=%s-control-plane; a+=("$x"); done; exec %s "${a[@]}"\n' "$C" "$(command -v docker)" > "$W.bin/docker"
chmod +x "$W.bin"/*; export PATH=$W.bin:$PATH
python3 "$HERE/paste.py" "$ROOT/redo/content/lessons/d60.json" "${MINUTES:-8}" $TASK 2>&1 | clean > "$HERE/paste${TASK:+-task}.log"; echo end >> "$HERE/paste${TASK:+-task}.log"
