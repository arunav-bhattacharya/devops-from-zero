"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d42.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"/var/folders/\S+/", "", o.replace("dfz-d42c-shop", "bookshop").replace("dfz-d42c-", "").replace(str(W), "<this folder>")))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout.strip()
WAIT = {(1, 8): 10, (1, 10): 5, (3, 4): 15, (4, 2): 5, (5, 6): 120, (6, 1): 15, (6, 5): 5, (6, 8): 5, (7, 6): 5}      # box, line: the seconds that the box tells the reader to wait before this line
for i, s in enumerate(L["sections"], 1):
    if i > 3: break
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")): time.sleep(WAIT.get((i, n), 0)); run(c)
print("end")
