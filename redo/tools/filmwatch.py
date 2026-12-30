#!/usr/bin/env python3
"""filmwatch.py: one line for each event of the film lanes that somebody must see: a failed step, a lane that died, too little disk, each group of 8 films that is ready for its check, each 8 finished films, and the end.
filmwatch.py [N]: it ends after the first event, so the main session gets one message (N films that wait for their check, 8 without a number)."""
import os, pathlib, shutil, sys, time
NEED = int(sys.argv[1]) if len(sys.argv) > 1 else 8; sys.argv = ["filmq.py", "none"]; T = pathlib.Path(__file__).resolve().parents[2]; src = (T / "redo/tools/filmq.py").read_text().split("k, ids = ")[0]; exec(compile(src.replace("__file__", repr(str(T / "redo/tools/filmq.py"))), "filmq", "exec"))
E = []; say = E.append; seen, g, r, dead, low = {(i, k) for i in ALL for k in ('voice', 'time', 'render') if not ok(i, k) and failed(i, k)}, 0, sum(ok(i, 'render') for i in ALL) // 8, set(), 0
while True:
    b = {(i, k) for i in ALL for k in ("voice", "time", "render") if not ok(i, k) and failed(i, k)}
    for i, k in sorted(b - seen): say(f"FAILED {k} of {i}: build/filmq/{i}.{k}.log")
    seen = b; t = [i for i in ALL if ok(i, "time") and not closed(i)]; d = sum(ok(i, "render") for i in ALL)
    if len(t) >= NEED: say(f"{len(t)} films wait for their check: {' '.join(t)}")
    if d // 8 > r or d == len(ALL): say(f"{d} of {len(ALL)} films are finished"); r = d // 8
    for p in sorted(Q.glob("*.pid")):      # each lane that was started: voice, voice2 (second Mac), time ...
        k = p.stem
        if alive(p): dead.discard(k)
        elif k not in dead and not all(ok(i, k.rstrip("2b")) or failed(i, k.rstrip("2b")) for i in ALL): dead.add(k); say(f"the lane {k} is not running")
    f = shutil.disk_usage(T).free // 2 ** 30
    if f < 9 and not low: say(f"only {f} GB free disk"); low = 1
    if E: print("\n".join(E)); break
    time.sleep(20)
