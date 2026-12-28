"""Runs each box of the page in its order, then the task with its solution, in a cluster of its own. boxes.sh starts it. A command that does not end by itself runs for some seconds in the background."""
import json, os, pathlib, re, signal, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d39.json").read_text()); bg = []


def there(c): return re.sub(r"\b(800[01]):8000", lambda m: ("20390" if m[1] == "8000" else "20391") + ":8000", c).replace("localhost:8000", "localhost:20390").replace("localhost:8001", "localhost:20391")
def back(o): return re.sub(r"/Users/\w+", "~", o.replace("dfz-d39-", "").replace(str(W), "<this folder>").replace("20390", "8000").replace("20391", "8001"))


def run(c, wait=0):
    print("$ " + c, flush=True); cmd = there(c); slow = "port-forward" in c or c.endswith(" -w")
    if slow:
        p = subprocess.Popen(["bash", "-c", "exec " + cmd], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); time.sleep(3)
        if c.endswith(" -w"): time.sleep(wait or 12); p.send_signal(signal.SIGINT); print(back(p.communicate()[0]), flush=True)
        else: bg.append(p)
        return
    r = subprocess.run(["bash", "-c", cmd], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)


def stop():
    while bg: p = bg.pop(); p.terminate(); print("(second terminal, port-forward) " + back(p.communicate()[0]).strip())


for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for c in s["try"]["code"]["src"].split("\n"):
        if i in (1, 6) and c.startswith("kubectl get pods"): time.sleep(10)
        if i == 6 and "describe" in c: time.sleep(5)
        run(c, 60 if i == 5 else 12)
    if i == 6: run("curl localhost:8000")
    stop()
print("\n## the task", flush=True); run(L["lab"]["run"]); time.sleep(15)
for c in ("kubectl get pods", "kubectl logs night-reader -c get-book", "kubectl logs night-reader -c get-book --previous"): run(c)
f = W / "task.yaml"; f.write_text(f.read_text().replace("> /book/", "> /books/")); run("kubectl apply -f task.yaml"); run("kubectl replace --force -f task.yaml"); time.sleep(8); run("kubectl get pods"); run("kubectl describe pod night-reader | tail -8")
f.write_text(f.read_text().replace("1.O", "1.0")); run("kubectl apply -f task.yaml"); time.sleep(12); run("kubectl get pods"); run("kubectl port-forward pod/night-reader 8000:8000"); run("curl localhost:8000"); stop()
print("\n## the drill"); (W / "shop.yaml").write_text(L["drill"]["answer"]["src"] + "\n"); run("kubectl apply --dry-run=server -f shop.yaml")
print("\n## restart policy Never and a wrong setting, three times")
for n in "123": subprocess.run(f"kubectl run once{n} --image=reader:1.0 --restart=Never", shell=True, cwd=W)
time.sleep(20); run("kubectl get pods"); run("kubectl get pod once1 -o jsonpath='{.status.phase}'"); run("time kubectl delete pod once1 once2 once3")
print("end")
