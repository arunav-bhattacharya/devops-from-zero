"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d42.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", o.replace("dfz-d42-shop", "bookshop").replace("dfz-d42-", "").replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(1, 8): 10, (1, 10): 5, (3, 4): 15, (4, 2): 5, (5, 6): 120, (6, 1): 15, (6, 5): 5, (6, 8): 5, (7, 6): 5}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")): time.sleep(WAIT.get((i, n), 0)); run(c)
ASK = "kubectl exec deployment/bookshop -- python delivery.py 20"; ROLL = "kubectl rollout status deployment/bookshop"
print("\n## the worked example", flush=True)
for c in ("kubectl apply -f shop-config.yaml -f bookshop-config.yaml", "kubectl rollout restart deployment/bookshop", ROLL, ASK, "kubectl apply -f shop-config-six.yaml", "kubectl rollout restart deployment/bookshop", ROLL, ASK, "kubectl rollout undo deployment/bookshop", ROLL, ASK, "kubectl get deployment bookshop -o jsonpath='{..configMapRef.name}'", "kubectl get configmap shop-config -o jsonpath='{.data.DELIVERY_PRICE}'", "kubectl apply -f shop-config.yaml", "kubectl rollout restart deployment/bookshop", ROLL, ASK): time.sleep(5 if c == ASK else 0); run(c)
print("\n## the task", flush=True); f = W / "task-gifts.yaml"; G = "kubectl rollout status deployment/gifts --timeout=60s"; LOG = "sleep 10; kubectl logs deployment/gifts"
def fix(a, b): t = f.read_text(); assert t.count(a) >= 1, a; f.write_text(t.replace(a, b)); run(L["lab"]["run"]); run(G); run(LOG)
run(L["lab"]["run"]); time.sleep(12); run("kubectl get pods -l app=gifts"); run("kubectl get events --field-selector reason=Failed | grep gifts"); fix("gifts-config", "gift-config")
(W / "gift.env").write_text("PAYMENT_PASSWORD=green-ladder-4\n"); run("kubectl create secret generic gift-payment --from-env-file=gift.env"); t = f.read_text(); f.write_text(t.replace("  PAYMENT_PASSWORD: green-ladder-4\n", "").rstrip() + "\n            - secretRef:\n                name: gift-payment\n"); run(L["lab"]["run"]); run(G); run(LOG)
t = f.read_text(); a, b = t.split("---\n"); f.write_text(a + "---\n" + a.replace("gift-config", "gift-config-2").replace('"3"', '"2"') + "---\n" + b.replace("name: gift-config", "name: gift-config-2")); run(L["lab"]["run"]); run(G); run(LOG); run("kubectl rollout undo deployment/gifts"); run(G); run(LOG); run("kubectl get configmaps -o yaml | grep -c PASSWORD")
print("\n## the drill"); a = L["drill"]["answer"]["src"].split("---\n"); (W / "mail.yaml").write_text(a[0]); run("kubectl apply --dry-run=server -f mail.yaml")
print("\n## more commands of the page"); run("kubectl apply -f bookshop-secret.yaml"); run(ROLL); run("kubectl exec deployment/bookshop -- printenv PAYMENT_PASSWORD"); run("kubectl apply --dry-run=server -f shop-config.yaml"); print("end")
