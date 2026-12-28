#!/usr/bin/env python3
"""watch.py [SECONDS]: one request each second through the proxy. It prints each slow or bad answer."""
import sys, time
from urllib.request import urlopen

PROXY = "http://localhost:10000/day"
seconds = int(sys.argv[1]) if len(sys.argv) > 1 else 60
slow = bad = 0
begin = time.monotonic()
for second in range(seconds):
    time.sleep(max(0, begin + second - time.monotonic()))
    start, state = time.monotonic(), "good"
    try:
        urlopen(PROXY, timeout=20).read()
    except OSError as e:
        state, bad = str(e), bad + 1
    took = time.monotonic() - start
    if took > 0.9 or state != "good":
        slow += took > 0.9
        print(f"second {second:3}: {took:.2f} s, {state}", flush=True)
print(f"{seconds} requests, {slow} slow, {bad} bad")
