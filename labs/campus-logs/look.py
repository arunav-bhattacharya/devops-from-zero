#!/usr/bin/env python3
"""Ask Loki one question: python3 look.py '{service="homework"}'

It prints the newest lines (5), the oldest of them first: the time on your clock, then the line. The last row says how many lines Loki read.
--since 15m   how far back Loki looks (the normal value is 15m; also 1h, 3d)
--until 24h   stop at this time before now
--lines 20    show more lines
--labels      show the labels in front of each line
--wait        ask each second until an answer comes, for five minutes at most
LOKI=http://localhost:3100 is the normal address.
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument("question")
a.add_argument("--since", default="15m")
a.add_argument("--until", default="0m")
a.add_argument("--lines", type=int, default=5)
a.add_argument("--labels", action="store_true")
a.add_argument("--wait", action="store_true")
a = a.parse_args()
loki = os.getenv("LOKI", "http://localhost:3100")
SECONDS = {"s": 1, "m": 60, "h": 3600, "d": 86400}
back = lambda t: int(t[:-1]) * SECONDS[t[-1]]
number = re.match(r"\s*(sum|count|topk|max|min|avg|rate|count_over_time|absent_over_time)\b", a.question)


def ask():
    now = time.time()
    form = {"query": a.question}
    if number:
        form["time"] = now - back(a.until)
    else:
        form |= {"start": f"{(now - back(a.since)) * 1e9:.0f}", "end": f"{(now - back(a.until)) * 1e9:.0f}", "limit": a.lines}
    url = f"{loki}/loki/api/v1/{'query' if number else 'query_range'}?" + urllib.parse.urlencode(form)
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)["data"]
    except urllib.error.HTTPError as e:
        sys.exit("error: " + e.read().decode().strip())
    except OSError:
        if not a.wait:
            sys.exit(f"no answer from Loki at {loki}")


for turn in range(300 if a.wait else 1):
    data = ask()
    if data and data["result"]:
        break
    if a.wait:
        time.sleep(1)
if not data or not data["result"]:
    print("no answer" if number else "no lines")
elif number:
    for row in sorted(data["result"], key=lambda r: -float(r["value"][1])):
        labels = ", ".join(f'{k}="{v}"' for k, v in row["metric"].items())
        print((f"{{{labels}}}  " if labels else "") + row["value"][1])
else:
    rows = sorted((int(t), s["stream"], line) for s in data["result"] for t, line, *_ in s["values"])
    for t, labels, line in rows[-a.lines:]:
        front = [time.strftime("%H:%M:%S", time.localtime(t / 1e9))]
        if a.labels:
            front.append("{" + ", ".join(f'{k}="{labels[k]}"' for k in ("service", "day") if k in labels) + "}")
        print(*front, line)
if data:
    s = data["stats"]["summary"]
    print(f"Loki read {s['totalLinesProcessed']:,} lines in {s['execTime']:.2f} seconds")
