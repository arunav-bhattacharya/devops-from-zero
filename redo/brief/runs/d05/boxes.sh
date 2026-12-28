#!/bin/bash
# boxes.sh WORKFOLDER: each box of the page and the task, from a new copy of the lab. The script top-errors.sh is taken from the text of the page.
set -e; R=$(cd "$(dirname "$0")" && pwd); W=$1; rm -rf "$W"; mkdir -p "$W"; cp "$R/../../../../labs/error-count/"* "$R"/*.cmds "$R/run.sh" "$W"
python3 "$R/boxes.py" > "$W/boxes.cmds"
python3 -c "import json,re,sys; b=json.load(open(sys.argv[1]))['sections'][5]['body']; print(re.search(r'\`\`\`bash top-errors.sh\n(.*?)\n\`\`\`', b, re.S)[1])" "$R/../../../content/lessons/d05.json" > "$W/top-errors.sh"
cp -r "$W" "$W-linux"
cd "$W"; { echo "## boxes, Mac"; bash run.sh zsh boxes.cmds; echo "## task, Mac"; bash run.sh zsh task.cmds; } > "$R/boxes.log" 2>&1
docker run --rm --name dfz-d05-linux --user 1000 --tmpfs /tmp -v "$W-linux:/src:ro" python:3.13-slim sh -c 'cp -r /src /tmp/w; cd /tmp/w; grep -v jq boxes.cmds > b; bash run.sh bash b; bash run.sh bash task.cmds' > "$R/boxes-linux.log" 2>&1
rm -rf "$W-linux"
