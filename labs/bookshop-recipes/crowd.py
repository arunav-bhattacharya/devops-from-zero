#!/usr/bin/env python3
"""Order a number of copies of the shop, and show how long they wait: python3 crowd.py 12"""
import json
import subprocess
import sys
import time

want = int(sys.argv[1])
subprocess.run(["kubectl", "scale", "deployment/bookshop", f"--replicas={want}"], check=True, capture_output=True)
start, last = time.time(), None
while time.time() - start < 900:
    r = subprocess.run(["kubectl", "get", "pods", "-l", "app=bookshop", "-o", "json"], capture_output=True, text=True)
    if r.returncode:
        time.sleep(1)
        continue
    pods = [p for p in json.loads(r.stdout)["items"] if "deletionTimestamp" not in p["metadata"]]
    ready = sum(any(c["type"] == "Ready" and c["status"] == "True" for c in p["status"].get("conditions", [])) for p in pods)
    place = sum(not p["spec"].get("nodeName") for p in pods)
    now = (ready, place)
    if now != last:
        print(f"{time.time() - start:3.0f} s  ready: {ready:2}  without a place: {place}", flush=True)
        last = now
    if ready == want and len(pods) == want:
        sys.exit()
    time.sleep(0.5)
sys.exit("The copies were not ready after 15 minutes.")
