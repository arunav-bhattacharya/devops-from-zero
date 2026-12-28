#!/bin/bash
# all.sh WORKFOLDER: each command of the film and the page, on the Mac (zsh) and in Debian (python:3.13-slim, no root). jq is only on the Mac.
set -e; R=$(cd "$(dirname "$0")" && pwd); TOP=$R/../../../..; W=$1; mkdir -p "$W"
for s in mac linux; do
  rm -rf "$W/$s"; mkdir "$W/$s"; cp "$TOP/labs/error-count/make_logs.py" "$R"/*.cmds "$R/run.sh" "$TOP/videos/story/d05/commands.txt" "$W/$s"
  printf '%s\n' '#!/bin/bash' "awk '\$9 >= 400 {print \$1}' access.log |" '  sort | uniq -c | sort -rn | head' > "$W/$s/top-errors.sh"
done
cd "$W/mac"; python3 make_logs.py; for f in commands.txt more.cmds jq.cmds page.cmds; do bash run.sh zsh $f; done > "$R/mac.log" 2>&1
docker run --rm --name dfz-d05-linux --user 1000 --tmpfs /tmp -v "$W/linux:/src:ro" python:3.13-slim sh -c 'cp -r /src /tmp/w; cd /tmp/w; python3 make_logs.py; for f in commands.txt more.cmds page.cmds; do bash run.sh bash $f; done' > "$R/linux.log" 2>&1
