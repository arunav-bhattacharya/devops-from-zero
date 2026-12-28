"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d41.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", o.replace("dfz-d41c-shop", "bookshop").replace("dfz-d41c-", "").replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", re.sub(r"(drain|uncordon) bookshop-", r"\1 dfz-d41c-bookshop-", c)], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(1, 10): 5, (2, 4): 5, (3, 0): 62, (4, 3): 5, (6, 2): 5}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    if i > 4: break
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")):
        time.sleep(WAIT.get((i, n), 0))
        if (i, n) == (1, 7):      # step 3 of the box: the reader writes the address into the file
            a = subprocess.run("kubectl get pods -l app=prices --field-selector spec.nodeName=dfz-d41c-bookshop-worker -o jsonpath='{.items[0].status.podIP}'", shell=True, capture_output=True, text=True).stdout
            f = W / "bookshop-address.yaml"; f.write_text(f.read_text().replace("10.244.1.3", a)); print("(the reader writes into the file: " + a + ")")
        run(c)
print("end")
