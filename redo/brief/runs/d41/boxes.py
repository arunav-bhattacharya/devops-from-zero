"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d41.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", o.replace("dfz-d41-shop", "bookshop").replace("dfz-d41-", "").replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", re.sub(r"(drain|uncordon) bookshop-", r"\1 dfz-d41-bookshop-", c)], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(1, 11): 5, (2, 4): 5, (3, 0): 62, (4, 3): 5, (6, 2): 5}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")):
        time.sleep(WAIT.get((i, n), 0))
        if (i, n) == (1, 8):      # step 3 of the box: the reader writes the address into the file
            a = subprocess.run("kubectl get pods -l app=prices --field-selector spec.nodeName=dfz-d41-bookshop-worker -o jsonpath='{.items[0].status.podIP}'", shell=True, capture_output=True, text=True).stdout
            f = W / "bookshop-address.yaml"; f.write_text(f.read_text().replace("10.244.1.3", a)); print("(the reader writes into the file: " + a + ")")
        run(c)
S = "kubectl get endpointslices -l kubernetes.io/service-name="; P = "kubectl exec deployment/bookshop -- python calls.py"
print("\n## the worked example", flush=True); run("kubectl delete -f prices-callers.yaml"); (W / "w.yaml").write_text((W / "prices-service.yaml").read_text().replace("8000", "8080")); run("kubectl apply -f w.yaml"); time.sleep(3); run(P); run(S + "prices")
ip = run("kubectl get pods -l app=prices -o jsonpath='{.items[0].status.podIP}'"); run(P + f" 1 {ip}:8000"); run("kubectl apply -f prices-service.yaml"); time.sleep(3); run(P); run("kubectl apply -f prices-service-wrong.yaml"); run("kubectl get service prices -o jsonpath='{.spec.selector}'"); run("kubectl apply -f prices-service.yaml -f prices-callers.yaml")
print("\n## the task", flush=True); f = W / "task-search.yaml"; A = L["lab"]["run"]
def fix(a, b): t = f.read_text(); assert t.count(a) == 1, a; f.write_text(t.replace(a, b)); run(A); time.sleep(5); run(P + " 1 search"); run(S + "search")
run(A); run("kubectl rollout status deployment/search"); time.sleep(5); run("kubectl get pods -l app=search"); run(P + " 1 search"); run(S + "search")
fix("serach", "search"); fix("targetPort: 80\n", "targetPort: 8000\n"); fix("- port: 80\n" if f.read_text().count("- port: 80\n") == 1 else "        - port: 80\n", "        - port: 8000\n")
print("\n## the drill"); (W / "reviews.yaml").write_text(L["drill"]["answer"]["src"] + "\n"); run("kubectl apply --dry-run=server -f reviews.yaml")
print("\n## more commands of the page"); run("kubectl get endpointslices"); run("kubectl describe networkpolicy prices-callers"); run("docker exec dfz-d41-bookshop-worker iptables-save | grep 'default/prices ->'"); print("end")
