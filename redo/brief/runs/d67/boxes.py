#!/usr/bin/env python3
"""boxes.py: runs each box of the page in one terminal, in a copy of labs/cargobird, then the task (task.cmds) before the clean-up. Writes boxes.log.

    redo/tools/m2.sh d67 lab redo/brief/runs/d67/boxes.sh

While a command runs, the cluster has the name dfz-d67b-cargobird, and the home folder is a temporary one."""
import json, os, pathlib, re, shutil, subprocess, tempfile, time
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]; W = pathlib.Path(tempfile.mkdtemp(prefix="d67-")).resolve(); D = W / "cargobird"; P = "dfz-d67b-"
shutil.copytree(TOP / "labs/cargobird", D)
(W / "home").mkdir()
ENV = {**os.environ, "HOME": str(W / "home"), "KUBECONFIG": str(W / "kube"), "TERM": "dumb"}
subprocess.run("git init -q . && git add . && git -c user.name=x -c user.email=x@example.com commit -qm start", shell=True, cwd=D, env=ENV, check=True)
LOG = open(HERE / "boxes.log", "w")
sh = subprocess.Popen(["bash"], cwd=D, env=ENV, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
def there(c): return re.sub(r"--name cargobird", f"--name {P}cargobird", c).replace("docker build ", "docker build --label dfz=d67 ")
def back(o):
    o = re.sub(r"\x1b\[[0-9;]*m", "", o).replace(str(W), "<temp>").replace(P, "")
    return re.sub(r"(?m)^dfz-d\d\d\w*-.*\n?", "", re.sub(r"/Users/\w+", "~", o))      # no clusters of other lessons
def run(c, n=0):
    t = time.time(); sh.stdin.write(there(c) + "\necho \"@@ $?\"\n"); sh.stdin.flush(); out = ""
    for l in sh.stdout:
        if m := re.search(r"@@ (\d+)$", l.rstrip("\n")): out += l[:m.start()]; code = m[1]; break
        out += l
    s = time.time() - t; print("$ " + c + "\n" + back(out).rstrip("\n") + ("\n" if out.strip() else "") + (f"[exit {code}] " if code != "0" else "") + (f"[{s:.0f} s]" if s > 4 else ""), file=LOG, flush=True)
    if "connection refused" in out and n < 5: print("# as the box says: wait one minute, and repeat the command", file=LOG, flush=True); time.sleep(60); run(c, n + 1)
    if "get policyreports" in c or "rollout status" in c or c.startswith("kubectl wait"):      # only a log line: did a busy computer start Kyverno again?
        r = subprocess.run("kubectl get pods -n kyverno --no-headers 2>/dev/null | awk '{print $4}'", shell=True, env=ENV, capture_output=True, text=True).stdout.split()
        if r and r != ["0", "0"]: print("# Kyverno restarts: " + " ".join(r), file=LOG, flush=True)
def lines(text):
    cmd = ""
    for l in text.splitlines():
        if not cmd and not l.strip(): continue
        cmd += l + "\n"
        if not l.endswith("\\"): run(cmd.rstrip("\n")); cmd = ""
try:
    print(time.strftime("%Y-%m-%d"), file=LOG); L = json.loads((TOP / "redo/content/lessons/d67.json").read_text())
    for i, s in enumerate(L["sections"], 1):
        if i == len(L["sections"]): print("\n## the task", file=LOG); lines((HERE / "task.cmds").read_text())
        print(f"\n## box {i}: {s['try']['title']}", file=LOG); lines(s["try"]["code"]["src"])
    print("\n## left", file=LOG); run("git status --short; ls")
finally:
    subprocess.run(["kind", "delete", "cluster", "--name", P + "cargobird", "-q"], env=ENV); subprocess.run("docker rmi -f parcel-print:1.0 parcel-photo:1.0; docker image prune -f --filter label=dfz=d67", shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    sh.stdin.close(); shutil.rmtree(W, ignore_errors=True)
