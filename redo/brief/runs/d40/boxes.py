"""Runs each box of the page in its order, then the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, signal, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d40.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", o.replace("dfz-d40-shop", "bookshop").replace("dfz-d40-", "").replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
WAIT = {(1, 8): 5, (2, 0): 0, (3, 4): 5, (4, 1): 10, (4, 3): 5, (5, 2): 5}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True); w = None
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")):
        time.sleep(WAIT.get((i, n), 0))
        if c.endswith(" -w"): print("(second terminal) $ " + c); w = subprocess.Popen(["bash", "-c", "exec " + c], cwd=W, stdout=subprocess.PIPE, text=True); time.sleep(2); continue
        run(c)
        if w and n == 2: time.sleep(3); w.send_signal(signal.SIGINT); print("(second terminal)\n" + w.communicate()[0]); w = None
print("\n## the task", flush=True); f = W / "task.yaml"; P = "kubectl exec deployment/night-shop -- python pay.py"; ST = "kubectl rollout status deployment/night-shop --timeout=40s"
run(L["lab"]["run"]); run(ST); time.sleep(4); run(P)
f.write_text(f.read_text().replace("path: /,", "path: /readyz,")); run(L["lab"]["run"]); run(ST); run("kubectl get pods -l app=night-shop"); run(P); run("kubectl logs -l app=night-shop --tail=1 --prefix")
f.write_text(f.read_text().replace("basket-shop", "basket")); run(L["lab"]["run"]); run(ST.replace("40", "120")); run(P)
print("\n## the drill"); (W / "web.yaml").write_text(L["drill"]["answer"]["src"] + "\n"); run("kubectl apply --dry-run=server -f web.yaml")
print("\n## more commands of the page"); run('kubectl annotate deployment/bookshop kubernetes.io/change-cause="1.2, new search"'); run("kubectl rollout history deployment/bookshop"); run("kubectl rollout undo deployment/bookshop --to-revision=2"); run("kubectl rollout status deployment/bookshop"); time.sleep(5); run("kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].env}'")
(W / "deploy.sh").write_text(re.search(r"```bash deploy.sh:\d+\n(.*?)```", json.dumps(L["sections"][7]["body"]).encode().decode("unicode_escape"), re.S)[1]); run("bash deploy.sh"); run("kubectl set image deployment/bookshop shop=bookshop:1.1"); run("kubectl diff -f bookshop.yaml | grep image:"); run("kubectl apply -f bookshop.yaml"); run("kubectl patch deployment bookshop -p '{\"spec\":{\"strategy\":{\"rollingUpdate\":{\"maxSurge\":2}}}}'"); run("kubectl rollout history deployment/bookshop"); run("kubectl rollout pause deployment/bookshop"); run("kubectl rollout resume deployment/bookshop")
for _ in "123": run("kubectl apply -f bookshop.yaml")
run("kubectl get deployment bookshop -o yaml | head -12"); print("end")
