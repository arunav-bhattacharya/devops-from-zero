"""Runs each box of the page in a copy of the lab, with a cluster name, a HOME and a kubeconfig of its own, and prints commands and output.
   python3 redo/tools/turn.py kube 2 -- python3 redo/brief/runs/d73/boxes.py > redo/brief/runs/d73/boxes.log       (about 5 minutes; "quick" leaves out the box with the cluster)"""
import json, os, pathlib, re, shutil, subprocess, sys, tempfile
ROOT = pathlib.Path(__file__).resolve().parents[4]; W = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d73-")) / "first-thirty"
shutil.copytree(ROOT / "labs/first-thirty", W); L = json.loads((ROOT / "redo/content/lessons/d73.json").read_text())
sock = os.environ.get("DOCKER_HOST") or subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip()
env = {**os.environ, "DOCKER_HOST": sock, "DOCKER_CONFIG": os.environ.get("DOCKER_CONFIG", os.path.expanduser("~/.docker")), "HOME": str(W.parent), "KUBECONFIG": str(W.parent / "kube")}
C = "dfz-d73-first-thirty"
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(C, "first-thirty").replace(str(W), "<this folder>"))
def run(c):
    print("$ " + c, flush=True)
    r = subprocess.run(["bash", "-c", re.sub(r"--name first-thirty", f"--name {C}", c)], cwd=W, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=400)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
try:
    for i, s in enumerate(L["sections"], 1):
        src = s["try"]["code"]["src"]
        if "kind" in src and "quick" in sys.argv: continue
        print(f"\n## box {i}: {s['try']['title']}", flush=True)
        for c in src.split("\n"): run(c)
    print("\n## the lab: its first command", flush=True); run(L["lab"]["run"]); run("cmp incident.md monday.md && echo equal")
finally:
    if "quick" not in sys.argv:
        subprocess.run(["kind", "delete", "cluster", "--name", C], env=env, capture_output=True)
        subprocess.run(["docker", "rmi", "-f", "bookshop:2.3", "bookshop:2.4", "bookshop:2.5"], env=env, capture_output=True)
    shutil.rmtree(W.parent)
