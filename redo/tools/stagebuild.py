#!/usr/bin/env python3
"""stagebuild.py [N]: N more workers (3) beside stageq.py for the second half of its work: hear, cut and write the diagrams whose takes are all there. They take the lessons from the end of the course order, and stageq.py goes from the front.
It ends when stageq.py has no more work, or when only the lessons near its place are left (it does those itself)."""
import importlib.util, json, pathlib, subprocess, sys, threading, time
T = pathlib.Path(__file__).resolve().parents[2]; sys.path.insert(0, str(T / "redo/site")); import stagevoice as V
src = (T / "redo/tools/stageq.py").read_text().split('H, D = "mac2"')[0]; argv, sys.argv = sys.argv, ["x"]; exec(compile(src.replace("__file__", repr(str(T / "redo/tools/stageq.py"))), "stageq", "exec")); sys.argv = argv
N = int(sys.argv[1]) if len(sys.argv) > 1 else 3; W = {i: V.prepare(i) for i in ALL if not done(i)}; busy, L, bad = set(), threading.Lock(), set(); f = open(Q / "stagebuild.log", "a")
def running(): return subprocess.run(["pgrep", "-f", "tools/stageq.py"], capture_output=True).returncode == 0
def work():
    while running():
        with L:
            ready = [i for i in ALL if i in W and i not in busy | bad and not done(i) and full(W[i][0], W[i][2])]; i = ready[-1] if len(ready) > 2 else None
            if i: busy.add(i)
        if not i: time.sleep(5); continue
        c = subprocess.run(["nice", "-n", "8", V.ASR_PY, str(T / "redo/site/stagevoice.py"), "--build", str(W[i][0]), str(W[i][1])], stdout=f, stderr=subprocess.STDOUT).returncode; log("+", i, "OK" if c == 0 else f"code {c}")
        with L: busy.discard(i); c and bad.add(i)
t = [threading.Thread(target=work) for _ in range(N)]; [x.start() for x in t]; [x.join() for x in t]
