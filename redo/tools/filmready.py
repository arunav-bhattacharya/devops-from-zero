#!/usr/bin/env python3
"""filmready.py LESSON ...: waits until one of these films waits for its check (its word times are done and its record is open), or until something failed; then it prints a line and ends. filmwatch.py is for all films."""
import pathlib, sys, time
N = sys.argv[1:]; sys.argv = ["filmq.py", "none"]; T = pathlib.Path(__file__).resolve().parents[2]; exec(compile((T / "redo/tools/filmq.py").read_text().split("k, ids = ")[0].replace("__file__", repr(str(T / "redo/tools/filmq.py"))), "filmq", "exec"))
while True:
    a = [i for i in N if ok(i, "time") and not closed(i)]; b = [(i, k) for i in ALL for k in ("voice", "time", "render") if not ok(i, k) and failed(i, k)]
    if a or b or all(closed(i) for i in N): print("ready:", " ".join(a) or "-", "| failed:", " ".join(f"{k} of {i}" for i, k in b) or "-"); break
    time.sleep(15)
