#!/bin/bash
# The worked example of the page: a check that is green when no cluster answers. It needs no Docker. The first box of the page is at the end.
HERE=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d); trap 'rm -r "$W"' EXIT; cd "$W" || exit 1; export KUBECONFIG=$W/none
python3 - "$HERE/../../../content/lessons/d68.json" <<'P'
import json, sys
for n, s in enumerate(x for x in json.load(open(sys.argv[1]))["worked"]["steps"] if x.get("lang") == "bash"): open(f"reader-{n + 1}.sh", "w").write(s["code"] + "\n")
P
run() { echo "\$ $*"; eval "$*" 2>&1; }
{ run bash reader-1.sh; echo; run "kubectl auth can-i delete pods -n shop --as system:serviceaccount:shop:reader | tail -1"; echo; run bash reader-2.sh; echo; echo "## step 8 of the film, with no shop"; run curl -sSf localhost:8068; echo "\$ echo \$?"; curl -sf localhost:8068; echo $?; } > "$HERE/worked.log"; cat "$HERE/worked.log"
{ echo "## box 1"; run docker pull -q nginx:1.28; run docker tag nginx:1.28 dfz-d68-joint:1.0; run docker run --rm --pull never dfz-d68-joint:1.0 echo it starts; run docker run --rm --pull never dfz-d68-joint:v1.0 echo it starts; run docker rmi dfz-d68-joint:1.0; } | sed 's/dfz-d68-//g' | tee "$HERE/box1.log"
