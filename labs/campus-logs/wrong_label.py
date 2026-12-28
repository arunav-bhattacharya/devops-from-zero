#!/usr/bin/env python3
"""Shows what a bad label costs: python3 wrong_label.py [1000]

It sends one line for each student two times. First all lines have the same labels: {test="line"}, and the number stands in the line.
Then the number is a label: {test="label", student="1"}, {test="label", student="2"} ... Each number makes a new stream.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.request

loki = os.getenv("LOKI", "http://localhost:3100")
many = int(sys.argv[1]) if len(sys.argv) > 1 else 1000
now = time.time_ns()
values = [[str(now + n), json.dumps({"path": "/hand-in", "status": 201, "student": n})] for n in range(1, many + 1)]
good = [{"stream": {"test": "line"}, "values": values}]
bad = [{"stream": {"test": "label", "student": str(n)}, "values": [v]} for n, v in enumerate(values, 1)]
for name, streams in (("number in the line ", good), ("number as a label  ", bad)):
    try:
        urllib.request.urlopen(urllib.request.Request(loki + "/loki/api/v1/push", json.dumps({"streams": streams}).encode(),
                                                      {"Content-Type": "application/json"}), timeout=60)
        print(f"{name} {many:,} lines, streams: {len(streams):,}")
    except urllib.error.HTTPError as e:
        print(f"{name} error {e.code}: {e.read().decode().strip()[:170]}")
