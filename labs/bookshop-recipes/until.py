#!/usr/bin/env python3
"""Wait until this number of machines for copies is on: python3 until.py 3"""
import subprocess
import sys
import time

want, start = int(sys.argv[1]), time.time()
while time.time() - start < 300:
    r = subprocess.run(["kubectl", "get", "nodes", "--no-headers"], capture_output=True, text=True)
    on = sum("-worker" in line for line in r.stdout.splitlines())
    if r.returncode == 0 and on == want:
        sys.exit(print(f"{on} machines are on." if on > 1 else "1 machine is on."))
    time.sleep(2)
sys.exit(f"After five minutes, {on} machines are on, not {want}. Look into cloud.log.")
