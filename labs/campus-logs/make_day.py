#!/usr/bin/env python3
"""Brings one invented day into Loki: ten lines each second, 864,000 lines. python3 make_day.py

The day ends 24 hours ago, so its lines never stand between the real ones. They have one more label: day="example".
courses writes 6 lines each second, library 3, homework 1, as in the campus. One line has the number 8841 of a parcel of books:
nobody knows in which service, and nobody knows when.
"""
import gzip
import json
import os
import time
import urllib.parse
import urllib.request

loki = os.getenv("LOKI", "http://localhost:3100")
start = int(time.time()) // 3600 * 3600 - 48 * 3600
total = size = 0
for service, each in (("courses", 6), ("library", 3), ("homework", 1)):
    for hour in range(24):
        values = []
        for second in range(3600):
            t = start + hour * 3600 + second
            clock = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(t))
            for n in range(each):
                path = f"/page/{(second * each + n) % 40 + 1}" if service != "homework" else "/hand-in"
                line = f'{{"time": "{clock}", "path": "{path}", "status": {200 if service != "homework" else 201}, "ms": {20 + (second * 7 + n) % 60}}}'
                if (service, hour, second, n) == ("library", 9, 1234, 1):
                    line = line[:-1] + ', "parcel": "8841"}'
                values.append([str(t * 10**9 + n * 10**8), line])
        total += len(values)
        size += sum(len(v[1]) + 1 for v in values)
        body = {"streams": [{"stream": {"service": service, "day": "example"}, "values": values}]}
        urllib.request.urlopen(urllib.request.Request(
            loki + "/loki/api/v1/push", gzip.compress(json.dumps(body).encode(), 1),
            {"Content-Type": "application/json", "Content-Encoding": "gzip"}), timeout=60)
# tell Loki to write its packs to the disk now, and wait until the first and the last hour are there
urllib.request.urlopen(urllib.request.Request(loki + "/flush", b""), timeout=60)
for turn in range(120):
    form = urllib.parse.urlencode({"query": 'sum(count_over_time({day="example"}[27h]))', "time": time.time() - 23 * 3600})
    answer = json.load(urllib.request.urlopen(loki + "/loki/api/v1/query?" + form, timeout=60))["data"]["result"]
    if answer and int(answer[0]["value"][1]) >= total:
        break
    time.sleep(1)
print(f"{total:,} lines, {size / 1e6:.0f} MB")
