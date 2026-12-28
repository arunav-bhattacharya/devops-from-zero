"""Runs each box of the page in its order, then the worked example, the task and the drill, in a cluster of its own. boxes.sh starts it. A box is one script, so "&" and "wait" work as in a terminal."""
import json, pathlib, re, subprocess, sys
ROOT, W, C, PORT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3], sys.argv[4]
L = json.loads((ROOT / "redo/content/lessons/d78.json").read_text())
def there(c): return re.sub(r"tabletop(?=-|$|\s)", C, c.replace("tabletop-orders", C + "-orders"))
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(C + "-orders", "tabletop-orders").replace(C, "tabletop").replace(str(W), "<this folder>").replace(":" + PORT, ":8078"))
def box(name, src, shell="bash"):
    print(f"\n## {name}", flush=True); lines = src.split("\n"); s = ""
    for l in lines:
        if not s.endswith("\\\n"): s += "printf '%s\\n' " + "'$ " + l.replace("'", "'\\''") + "'\n"
        s += there(l) + "\n"
    r = subprocess.run([shell, "-c", s], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=1500); print(back(r.stdout).rstrip(), flush=True)
D = "--ignore-daemonsets"
for i, s in enumerate(L["sections"], 1): box(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
NODE = "$(kubectl get pods -l app=bills -o jsonpath='{.items[0].spec.nodeName}')"
box("the worked example", f"kubectl create deployment bills --image=tabletop-orders:1.0\nkubectl create pdb bills --selector=app=bills --min-available=1\nkubectl rollout status deployment/bills\nkubectl uncordon tabletop-worker3 tabletop-worker2\nkubectl drain {NODE} {D} --timeout=20s\nkubectl get pdb\nkubectl get deployment bills\nkubectl scale deployment bills --replicas=2\nkubectl rollout status deployment/bills\nkubectl get pdb bills\nkubectl uncordon tabletop-worker3 tabletop-worker2\nkubectl drain {NODE} {D} --timeout=60s\nkubectl uncordon tabletop-worker3 tabletop-worker2\nkubectl delete deployment,pdb bills\nkubectl rollout restart deployment/orders\nkubectl rollout status deployment/orders\nkubectl get nodes")
T = "kubectl drain tabletop-worker2 " + D + " --timeout="
box("the task", f"kubectl apply -f task-menus.yaml\nsed -i.x 's/v1beta1/v1/' task-menus.yaml\nkubectl apply -f task-menus.yaml\nkubectl rollout status deployment/menus\nkubectl get pods -o wide\n{T}60s\nkubectl get pdb\nsed -i.x 's/minAvailable: 2/minAvailable: 1/' task-menus.yaml\nkubectl apply -f task-menus.yaml\nsleep 3\n{T}60s\nkubectl get pods -o wide\nkubectl uncordon tabletop-worker2\nkubectl get pdb")
(W / "drill.yaml").write_text(L["drill"]["answer"]["src"]); box("the drill", "kubectl apply --dry-run=server -f drill.yaml")
print("end")
