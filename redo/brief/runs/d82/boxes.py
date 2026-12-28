"""Runs each box of the page in its order, then the task and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys
ROOT, W, C = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3]
L = json.loads((ROOT / "redo/content/lessons/d82.json").read_text())
def there(c): return re.sub(r"recipes-worker", C + "-worker", c.replace("--name recipes", "--name " + C))
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(C + "-shop", "bookshop-recipes").replace(C, "recipes").replace(str(W), "<this folder>"))
def box(name, src, shell="zsh"):
    print(f"\n## {name}", flush=True); s = ""
    for l in src.split("\n"):
        if not s.endswith("\\\n"): s += "printf '%s\\n' " + "'$ " + l.replace("'", "'\\''") + "'\n"
        s += there(l) + "\n"
    r = subprocess.run([shell, "-c", s], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=1500); print(back(r.stdout).rstrip(), flush=True)
for i, s in enumerate(L["sections"], 1): box(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
box("the task", "kubectl apply -f newsletter.yaml\nsleep 40\nkubectl get pods -l app=newsletter\ntail -n 3 cloud.log\nsed -i.x 's/2500m/250m/' newsletter.yaml\nkubectl apply -f newsletter.yaml\nkubectl rollout status deployment/newsletter --timeout=240s\nkubectl get nodes\nkubectl get pods -o wide\ntail -n 4 cloud.log")
(W / "drill.yaml").write_text(L["drill"]["answer"]["src"]); box("the drill", "kubectl apply --dry-run=server -f drill.yaml")
box("the end", 'kill "$(cat cloud.pid)"\nkind delete cluster --name recipes\nrm cloud.log cloud.pid')
print("end")
