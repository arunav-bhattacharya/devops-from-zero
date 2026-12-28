#!/bin/bash
# The boxes of the page as they stand there. kind, curl and the file of the cluster get the name and the port of this test.      redo/tools/m2.sh d60 lab redo/brief/runs/d60/boxes.sh
export PORT=${PORT:-20604} C=dfz-d60-e-rowboat; . "$(dirname "$0")/lib.sh"; exec > "$HERE/boxes${RUN:-}.log" 2>&1; trap 'gone; rm -rf "$W.bin"' EXIT
cp "$LAB"/* "$W/rowboat/"; cd "$W/rowboat"; sed -i.bak "s/8600/$PORT/" cluster.yaml; mkdir "$W.bin"; K=$(command -v kind); U=$(command -v curl)
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = rowboat ] && x=%s; a+=("$x"); done; exec %s "${a[@]}"\n' "$C" "$K" > "$W.bin/kind"
printf '#!/bin/bash\nexec %s "${@/localhost:8600/localhost:%s}"\n' "$U" "$PORT" > "$W.bin/curl"; printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = rowboat-control-plane ] && x=%s-control-plane; a+=("$x"); done; exec %s "${a[@]}"\n' "$C" "$(command -v docker)" > "$W.bin/docker"; chmod +x "$W.bin"/*; export PATH=$W.bin:$PATH CURL_HOME=$HOME; printf 'silent\nshow-error\n' > "$HOME/.curlrc"
python3 - "$ROOT/redo/content/lessons/d60.json" ${MINUTES:-8} <<'P'
import json, sys
L = json.load(open(sys.argv[1])); out = []
for i, s in enumerate(L["sections"], 1):
    c = s["try"]["code"]
    if c["lang"] != "bash": continue
    out.append(f"echo; echo '## box {i}: {s['try']['title']}'"); cmd = ""
    if i == 3: out.append("until [ $(date +%s) -gt $((END+75)) ]; do sleep 1; done")
    for l in c["src"].split("\n"):
        cmd += l + "\n"
        if l.endswith("\\") or cmd.count('"') % 2: continue
        x = cmd.rstrip("\n").replace('"20 minutes"', f'"{sys.argv[2]} minutes"'); q = "'" + x.replace("'", "'\\''") + "'"
        if x.startswith("./certificates.sh certs"): out.append(f"END=$(( $(date +%s) + {sys.argv[2]}*60 ))")
        out.append(f"echo '$ '{q}\n{x}\nr=$?; [ $r = 0 ] || echo \"[exit $r]\"" + ("; [ $r = 0 ] || exit" if x.startswith("kind create") else "")); cmd = ""
open("run.sh", "w").write("\n".join(out) + "\n")
P
kind delete cluster --name $C -q; bash run.sh 2>&1 | clean; echo end
