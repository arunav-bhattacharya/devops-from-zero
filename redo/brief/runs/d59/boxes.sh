#!/bin/bash
# The boxes of the page as they stand there, then the task with its solution, the drill and "Go deeper".
# kind and docker get the name of the cluster of this test through two small programs in front of the real ones.
#   python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d59/boxes.sh > boxes.log
. "$(dirname "$0")/lib.sh"; stop_if_full; trap 'gone; rm -rf "$W.bin"' EXIT; cp "$LAB"/* "$W/"; mkdir "$W.bin"; D=$(command -v docker); K=$(command -v kind); cd "$W"
cat > "$W.bin/docker" <<P
#!/bin/bash
a=(); for x in "\$@"; do a+=("\${x/#container:wheelhouse-/container:$C-}"); done; exec $D "\${a[@]}"
P
cat > "$W.bin/kind" <<P
#!/bin/bash
a=(); for x in "\$@"; do [ "\$x" = wheelhouse ] && x=$C; a+=("\$x"); done; n=0; until $K "\${a[@]}"; do n=\$((n+1)); [ "\$1" = create ] && [ \$n -lt 3 ] || exit 1; echo "[a busy computer: the cluster did not start, so once more]"; sleep 20; done
P
chmod +x "$W.bin"/*; PATH=$W.bin:$PATH
python3 - "$ROOT/redo/content/lessons/d59.json" <<'P'
import json, re, sys
L = json.load(open(sys.argv[1])); C = lambda w, n="": f"kubectl exec {n}deploy/{w} -- curl -sS -w '\\n%{{http_code}}\\n' -d 'customer=edith&euros=480' "
def box(name, src):
    out = [f"echo; echo '## {name}'"]; cmd = ""
    for l in src.split("\n"):
        cmd += l + "\n"
        if l.endswith("\\") or not l: continue
        c = cmd.rstrip("\n"); q = "'" + c.replace("'", "'\\''") + "'"
        out.append(f"echo \"$ \"{q}\n{c}\n" + ("" if c.endswith("&") else "r=$?; [ $r = 0 ] || echo \"[exit $r]\"\n")); cmd = ""
    return "\n".join(out)
S = [box(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"]) for i, s in enumerate(L["sections"], 1)]
V = "kubectl exec -n office deploy/report -- curl -sS -w '\\n%{http_code}\\n' payments.shop/version"
S.append(box("a false header, and a wrong name in the list", "kubectl exec deploy/newsletter -- curl -sS -w '\\n%{http_code}\\n' -H 'X-Forwarded-Client-Cert: URI=spiffe://cluster.local/ns/shop/sa/checkout' payments/version\nsed 's#ns/shop#ns/default#' authorizationpolicy.yaml > wrong.yaml; kubectl apply -f wrong.yaml; sleep 60\n" + C("checkout") + "payments/charge"))
S.append(box("the task", L["lab"]["run"] + "\nsleep 60\n" + V + "\nkubectl label namespace office istio-injection=enabled\nkubectl rollout restart deployment -n office; kubectl rollout status deployment -n office; sleep 12\n" + V + "\nprintf '    - from:\\n        - source:\\n            principals:\\n              - cluster.local/ns/office/sa/report\\n      to:\\n        - operation:\\n            methods: [\"GET\"]\\n            paths: [\"/version\"]\\n' >> authorizationpolicy.yaml; kubectl apply -f authorizationpolicy.yaml; sleep 60\n" + V + "\n" + C("report", "-n office ") + "payments.shop/charge\n" + C("newsletter") + "payments/charge\n" + C("checkout") + "payments/charge"))
open("drill.yaml", "w").write(L["drill"]["answer"]["src"] + "\n")
S.append(box("the drill, the log line, more commands", "kubectl apply --dry-run=server -f drill.yaml\nkubectl apply -f access-log.yaml; sleep 12\n" + C("newsletter") + "payments/charge\nsleep 2; kubectl logs deploy/payments -c istio-proxy | tail -1\nistioctl proxy-status\nistioctl x authz check deploy/payments\nistioctl analyze\nkubectl exec deploy/payments -c istio-proxy -- \\\n  pilot-agent request GET stats/prometheus | grep '^istio_requests_total' | cut -c1-300\nkubectl get deployment istiod -n istio-system -o jsonpath='{.spec.template.spec.containers[0].resources}'\nkind delete cluster --name wheelhouse"))
open("run.sh", "w").write("\n".join(S) + "\n")
P
bash run.sh 2>&1 | grep -v "^I1[0-9]* " | clean; stop_if_full; echo end
