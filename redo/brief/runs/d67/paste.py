#!/usr/bin/env python3
"""paste.py: each box of the page, pasted at once into a real zsh (a pty), as a reader does it. After box 5 (the policy says Deny) Kyverno stops: does a new app with no team come in, and does the report name it later?
Writes paste.log. The cluster is dfz-d67p-cargobird. On this Mac: python3 redo/tools/turn.py kube 2 -- python3 redo/brief/runs/d67/paste.py"""
import json, os, pathlib, pty, re, select, shutil, subprocess, tempfile, time
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]; W = pathlib.Path(tempfile.mkdtemp(prefix="d67p-")).resolve(); D = W / "cargobird"; P = "dfz-d67p-"
shutil.copytree(TOP / "labs/cargobird", D); (W / "home").mkdir()
ENV = {**os.environ, "HOME": str(W / "home"), "KUBECONFIG": str(W / "kube"), "TERM": "dumb", "PS1": "$ "}
subprocess.run("git init -q . && git add . && git -c user.name=x -c user.email=x@example.com commit -qm start", shell=True, cwd=D, env=ENV, check=True)
LOG = open(HERE / "paste.log", "w"); pid, fd = pty.fork()
if pid == 0: os.chdir(D); os.execvpe("zsh", ["zsh", "-f", "-i"], ENV)
def clean(o): return re.sub(r"(?m)^(dfz|check)-\S+\n", "", re.sub(r"/Users/\w+", "~", re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o)).replace(str(W), "<temp>").replace(P, ""))
def paste(title, box, limit=900):
    c = box.replace("--name cargobird", f"--name {P}cargobird").replace("docker build ", "docker build --label dfz=d67 ")
    os.write(fd, b"\x1b[200~" + (c + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r"); out, t = "", time.time()
    while time.time() - t < limit and not re.search(r"BOX_END_2", out):
        if select.select([fd], [], [], 1)[0]: out += os.read(fd, 65536).decode(errors="replace")
    ok = "BOX_END_2" in out; print(f"\n## {title}: {'finished' if ok else 'NOT FINISHED'}, {time.time() - t:.0f} s\n" + clean(out), file=LOG, flush=True)
try:
    time.sleep(2); print(time.strftime("%Y-%m-%d"), file=LOG); L = json.loads((TOP / "redo/content/lessons/d67.json").read_text())
    for i, s in enumerate(L["sections"], 1):
        if i == len(L["sections"]): paste("the task", (HERE / "task.cmds").read_text().rstrip())
        paste(f"box {i}", s["try"]["code"]["src"])
        if i == 5: paste("Kyverno stops, and the policy says Deny (Ignore)", """grep -n 'Actions\\|failure' team-label.yaml
kubectl scale deployment -n kyverno --all --replicas=0
kubectl wait -n kyverno --for=delete pod --all --timeout=120s
kubectl create deployment gap-app -n cargo --image=registry.k8s.io/pause:3.10
kubectl scale deployment -n kyverno --all --replicas=1
kubectl rollout status deployment -n kyverno
sleep 60
kubectl get policyreports -n cargo
kubectl delete deployment gap-app -n cargo
kubectl rollout status deployment -n cargo""")
finally:
    os.write(fd, b"\x03\nexit\n"); subprocess.run(["kind", "delete", "cluster", "--name", P + "cargobird", "-q"], env=ENV)
    subprocess.run("docker rmi -f parcel-print:1.0 parcel-photo:1.0; docker image prune -f --filter label=dfz=d67", shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); shutil.rmtree(W, ignore_errors=True)
