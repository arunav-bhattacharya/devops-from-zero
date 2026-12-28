"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, os, pathlib, re, subprocess, sys, time
ROOT, W, DOOR, X = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3], sys.argv[4]
L = json.loads((ROOT / "redo/content/lessons/d44.json").read_text()); P2 = str(int(DOOR) + 1); tunnels = []
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(X + "-shop", "bookshop").replace(X + "-", "").replace(str(W), "<this folder>").replace(DOOR, "8443").replace(P2, "8080"))
def run(c, show=True):
    print("$ " + c, flush=True); c = c.replace("8443", DOOR).replace("8080", P2)
    if "port-forward" in c:
        tunnels.append(subprocess.Popen(["bash", "-c", f"while :; do {c}; sleep .5; done"], cwd=W, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)); time.sleep(4); return ""
    try: r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=400)
    except subprocess.TimeoutExpired: print("[no end after 400 s]", flush=True); return ""
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(4, 1): 5, (4, 4): 5, (5, 3): 5, (6, 1): 3, (6, 5): 3, (7, 9): 3, (7, 11): 4, (8, 4): 1}      # box, line: seconds of waiting before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(re.sub(r"\\\n\s*", "", s["try"]["code"]["src"]).split("\n")): time.sleep(WAIT.get((i, n), 0)); run(c)
    if i == 2 and tunnels: os.killpg(tunnels.pop().pid, 15)
print("\n## the worked example", flush=True)
run("kubectl apply -f task-claim.yaml"); time.sleep(5)
for c in ("kubectl get pod reviews", "kubectl describe pod reviews | tail -4", "kubectl get pvc reviews", "kubectl describe pvc reviews | tail -4", "kubectl get storageclass"): run(c)
f = W / "task-claim.yaml"; f.write_text(f.read_text().replace("  storageClassName: fast\n", "")); run("kubectl apply -f task-claim.yaml"); run("kubectl delete -f task-claim.yaml"); run("kubectl apply -f task-claim.yaml"); run("kubectl wait pod/reviews --for=condition=Ready --timeout=120s"); run("kubectl get pod,pvc"); run("kubectl delete -f task-claim.yaml")
print("\n## the task", flush=True); f = W / "task-help.yaml"; C = "curl -K door.txt -i https://help.bookshop.example/"
run(L["lab"]["run"]); run("kubectl rollout status deployment/help --timeout=120s"); time.sleep(4); run(C); run("kubectl describe httproute help | tail -12"); run("kubectl get httproutes")
def fix(a, b): t = f.read_text(); assert t.count(a) == 1, a; f.write_text(t.replace(a, b)); run(L["lab"]["run"]); time.sleep(5)
fix("- name: bookshop-door", "- name: bookshop"); run(C); run("kubectl describe httproute help"); fix("port: 8080", "port: 80"); run(C)
S = "kubectl exec deployment/help -- sh -c 'echo \"Call us: 555 0100\" > /usr/share/nginx/html/index.html'"; DEL = "kubectl delete pod -l app=help"; OK = "kubectl rollout status deployment/help --timeout=120s"
run(S); run(C); run(DEL); run(OK); time.sleep(3); run(C)
fix("          image: nginx:1.28\n", "          image: nginx:1.28\n          volumeMounts:\n            - name: files\n              mountPath: /usr/share/nginx/html\n      volumes:\n        - name: files\n          persistentVolumeClaim:\n            claimName: help-files\n")
(W / "help-files.yaml").write_text((W / "invoices-claim.yaml").read_text().replace("invoice-files", "help-files")); run("kubectl apply -f help-files.yaml"); run(OK); time.sleep(6); run(C); run(S); run(C); run(DEL); run(OK); time.sleep(3); run(C)
print("\n## the drill"); (W / "drill.yaml").write_text(L["drill"]["answer"]["src"]); run("kubectl apply --dry-run=server -f drill.yaml")
print("\n## the rule with a path"); t = re.search(r"```yaml\n(rules:.*?)```", L["sections"][3]["body"], re.S)[1]
(W / "path.yaml").write_text("apiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata:\n  name: shop\nspec:\n  parentRefs:\n    - name: bookshop\n  hostnames: [\"shop.bookshop.example\"]\n" + "".join("  " + l + "\n" for l in t.rstrip().split("\n")))
run("kubectl apply -f path.yaml"); time.sleep(4); run("curl -K door.txt https://shop.bookshop.example/"); run("curl -K door.txt -i https://shop.bookshop.example/help")
for p in tunnels: os.killpg(p.pid, 15)
print("end")
