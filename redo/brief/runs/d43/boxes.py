"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, os, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d43.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", re.sub(r"dfz-d43[a-z]*-", "", re.sub(r"dfz-d43[a-z]*-shop", "bookshop", o)).replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", c.replace(" bookshop-control-plane", f" dfz-d43{os.environ.get('V', '')}-bookshop-control-plane")], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(1, 7): 10, (2, 3): 10, (2, 4): 30, (2, 7): 20, (3, 6): 5, (4, 3): 15, (4, 4): 20, (4, 5): 45, (4, 7): 60, (6, 7): 50, (6, 8): 20, (6, 9): 50, (7, 0): 60, (7, 1): 30, (7, 3): 90}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(re.sub(r"\\\n\s*", "", s["try"]["code"]["src"]).split("\n")): time.sleep(WAIT.get((i, n), 0)); run(c)
print("\n## the task", flush=True); f = W / "task-crowd.yaml"; G = "kubectl rollout status deployment/gifts --timeout=90s"; P = "kubectl get pods -l app=gifts"; H = "kubectl get hpa gifts"
def fix(a, b): t = f.read_text(); assert t.count(a) == 1, a; f.write_text(t.replace(a, b)); run(L["lab"]["run"]); run(G)
run("kubectl delete hpa,pdb,deployment bookshop"); run(L["lab"]["run"]); run(G); run("kubectl exec crowd -- python crowd.py 45 60 gifts"); run(P); run("kubectl describe pods -l app=gifts | grep -A4 'Last State'"); run(H)
fix("limits: { memory: 96Mi }", "requests: { memory: 256Mi }\n            limits: { memory: 512Mi }"); run("kubectl exec crowd -- python crowd.py 45 60 gifts"); run(P); run(H)
fix("requests: { memory: 256Mi }", "requests: { cpu: 250m, memory: 256Mi }"); run("kubectl exec crowd -- python crowd.py 45 120 gifts"); run(H); run(P)
run("kubectl scale deployment/basket --replicas=0"); time.sleep(40); run(P); run("kubectl get events --field-selector reason=Killing | grep gifts")
run("kubectl scale deployment/basket --replicas=1"); run("kubectl rollout status deployment/basket"); time.sleep(20)
t = f.read_text(); k = t.index("livenessProbe"); f.write_text(t[:k] + t[k:].replace("path: /readyz", "path: /healthz", 1)); run(L["lab"]["run"]); run(G); time.sleep(5)
run("kubectl scale deployment/basket --replicas=0"); time.sleep(60); run(P)
print("\n## the drill"); a = L["drill"]["answer"]["src"]; (W / "mail.yaml").write_text("apiVersion: v1\nkind: Pod\nmetadata:\n  name: mail\nspec:\n  containers:\n    - name: mail\n      image: mail:1\n" + "".join("      " + l + "\n" for l in a.split("\n"))); run("kubectl apply --dry-run=server -f mail.yaml"); print("end")
