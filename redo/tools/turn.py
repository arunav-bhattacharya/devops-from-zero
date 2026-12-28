#!/usr/bin/env python3
"""turn.py NAME N -- command ...: waits for one of N places with this name, runs the command, and gives the place back. Many helpers work on this computer at the same time, so heavy things stand in a line.
  python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d43/oom.sh      at most 2 kind clusters at one time (Docker has 7.75 GiB)
  python3 redo/tools/turn.py heavy 3 -- bash build.sh                       a large image, a Gradle build, a stack with some containers"""
import fcntl, os, pathlib, subprocess, sys, time
if len(sys.argv) < 5 or sys.argv[3] != "--": sys.exit(__doc__)
name, n = sys.argv[1], int(sys.argv[2]); d = pathlib.Path.home() / ".cache/dfz-turn"; d.mkdir(parents=True, exist_ok=True); t0 = time.time()
while True:
    for i in range(n):
        f = open(d / f"{name}.{i}", "w")
        try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError: f.close(); continue
        if time.time() - t0 > 2: print(f"[turn] waited {time.time() - t0:.0f} s for {name}", file=sys.stderr)
        sys.exit(subprocess.run(sys.argv[4:]).returncode)
    time.sleep(1.5)
