"""Runs each box of the page in its order with the changes that its steps ask for, then the task with its solution, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d46.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"dfz-d46-", "", o.replace("dfz-d46-shop", "bookshop")).replace("/private" + str(W), "<this folder>").replace(str(W), "<this folder>"))
def run(c):
    print("$ " + c, flush=True); r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout
def edit(f, a, b):
    p = W / f; t = p.read_text(); assert a in t, (f, a); p.write_text(t.replace(a, b)); print(f"(the reader changes {f}: {a!r} becomes {b!r})", flush=True)
def send(f, a, b, app=None): edit(f, a, b); run(f"kubectl apply -f {f}"); app and run(f"kubectl rollout status deployment/{app} --timeout=120s")
BEFORE = {(1, 6): lambda: time.sleep(5), (3, 1): lambda: time.sleep(5), (4, 1): lambda: time.sleep(120), (8, 1): lambda: time.sleep(15)}
def reports():
    send("broken/reports.yaml", "40Mi", "512Mi", "reports"); run("kubectl exec deployment/reports -- python peak.py"); send("broken/reports.yaml", "512Mi", "256Mi", "reports"); run("kubectl get pods")
def search():
    send("broken/search-service.yaml", "search-api", "search"); time.sleep(3); [run(c) for c in L["sections"][5]["try"]["code"]["src"].split("\n")[:2]]; run("kubectl get pods")
def four():
    send("broken/catalog.yaml", "3.1", "3.0", "catalog"); send("broken/checkout.yaml", "checkout-config", "checkout-settings", "checkout"); run("kubectl get pods")
AFTER = {3: lambda: (send("gift.yaml", "500Gi", "50Mi", "gift"), run("kubectl get pods"), run("kubectl delete -f gift.yaml")), 4: four, 5: reports, 6: search}
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")): BEFORE.get((i, n), lambda: 0)(); run(c)
    AFTER.get(i, lambda: 0)()
M = open(ROOT / "redo/brief/runs/d46/more.log", "w")
def m(c, show=True):
    r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    if show: print("$ " + c + "\n" + back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), file=M, flush=True)
    return r.stdout
def until(c, *words, n=120):
    for _ in range(n):
        o = m(c, False)
        if all(w in o for w in words): return o
        time.sleep(1)
    print("[not seen: " + ", ".join(words) + "]", file=M, flush=True)
G = "kubectl get pods"; NAME = lambda a: m(f"kubectl get pods -l app={a} -o name", False).strip().split("\n")[-1].split("/")[-1]
print("\n## again, for the film: one server", flush=True); m("kubectl delete deployment --all; kubectl delete service search; kubectl delete configmap checkout-settings; cp -R " + str(ROOT / "labs/bookshop-broken") + " again", False); W = W / "again"; time.sleep(10)
print("## gift", file=M); m("kubectl apply -f gift.yaml"); until(G + "; kubectl get events", "Pending", "FailedScheduling"); m(G); m("kubectl describe pod " + NAME("gift")); m("kubectl logs " + NAME("gift")); m("kubectl describe nodes | grep -A8 Allocatable: | grep memory"); edit("gift.yaml", "500Gi", "50Mi"); m("kubectl apply -f gift.yaml"); m("kubectl rollout status deployment/gift --timeout=120s", False); time.sleep(5); m(G); m("kubectl delete -f gift.yaml"); time.sleep(5)
print("## four", file=M); m("kubectl apply -f broken/"); time.sleep(120)
for k in range(3):      # one moment at which each app stands at its word
    until(G, "ImagePullBackOff", "CreateContainerConfigError", "CrashLoopBackOff", n=240); m(G); m("kubectl logs " + NAME("reports") + " --previous"); m("kubectl logs " + NAME("reports")); time.sleep(5)
for k in range(30): print(f"-- {k * 10} s " + " ".join(re.findall(r"reports\S+\s+\S+\s+(\S+)", m(G, False))), file=M, flush=True); time.sleep(10)
print("## both faults", file=M); m("kubectl delete deployment checkout", False); time.sleep(5); edit("broken/checkout.yaml", "3.0", "3.1"); m("kubectl apply -f broken/checkout.yaml"); until("kubectl get pods -l app=checkout", "ImagePullBackOff"); m("kubectl get pods -l app=checkout"); m("kubectl describe pod " + NAME("checkout"))
edit("broken/checkout.yaml", "3.1", "3.0"); m("kubectl apply -f broken/checkout.yaml"); until("kubectl get pods -l app=checkout", "CreateContainerConfigError"); time.sleep(5); m("kubectl get pods -l app=checkout"); m("kubectl get pods -l app=checkout --show-labels")
print("## the restart of Daniel", file=M); m("kubectl delete deployment --all; kubectl delete service search; kubectl delete configmap checkout-settings", False); time.sleep(10); S = "saturday/"
m(f"kubectl apply -f {S}list-old.yaml -f {S}checkout.yaml"); m("kubectl rollout status deployment/checkout --timeout=120s", False); m(f"kubectl apply -f {S}list-new.yaml"); m(f"kubectl delete -f {S}list-old.yaml"); m(G); m("kubectl rollout restart deployment/checkout"); until(G, "CreateContainerConfigError"); time.sleep(20); m(G)
m("kubectl delete pod -l app=checkout"); until(G, "CreateContainerConfigError"); time.sleep(15); m(G); m("kubectl rollout restart deployment/checkout"); time.sleep(30); m(G); m(f"kubectl delete -f {S}checkout.yaml -f {S}list-new.yaml")
W = W.parent; M.close(); m = None; run("kubectl delete deployment --all; kubectl delete service search")
print("\n## the task", flush=True); run(L["lab"]["run"]); time.sleep(60); run("kubectl get pods -l app=profile"); run("kubectl logs deployment/profile --previous"); run("kubectl describe pod -l app=profile")
send("task/profile.yaml", "8080", "8000", "profile"); time.sleep(60); run("kubectl get pods -l app=profile"); run("kubectl get pods")
run("kind delete cluster --name bookshop"); print("end")
