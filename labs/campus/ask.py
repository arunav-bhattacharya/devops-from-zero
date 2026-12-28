#!/usr/bin/env python3
"""Ask Prometheus one question: python3 ask.py 'up'. Each row of the answer is one line: the labels, then the value.

With --wait, it asks each second until a row comes, for five minutes at most: python3 ask.py --wait 'up == 0'

PROM=http://localhost:9090 is the normal address. A question with a window, such as up[1m], also shows the times.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

wait = "--wait" in sys.argv
query = [a for a in sys.argv[1:] if a != "--wait"]
if len(query) != 1:
    sys.exit("Use: python3 ask.py 'up'")
prom = os.getenv("PROM", "http://localhost:9090")
form = urllib.parse.urlencode({"query": query[0]}).encode()
for turn in range(300 if wait else 1):
    try:
        with urllib.request.urlopen(prom + "/api/v1/query", data=form, timeout=30) as r:
            data = json.load(r)["data"]
    except urllib.error.HTTPError as e:
        sys.exit("error: " + json.load(e).get("error", str(e)))
    except OSError:
        sys.exit(f"no answer from Prometheus at {prom}")
    if data["result"] or not wait:
        break
    time.sleep(1)


def name(row):
    labels = dict(row["metric"])
    first = labels.pop("__name__", "")
    inside = ", ".join(f'{k}="{v}"' for k, v in labels.items())
    return first + ("{" + inside + "}" if inside else "")


if data["resultType"] == "scalar":
    print(data["result"][1])
elif not data["result"]:
    print("no rows")
else:
    rows = data["result"]
    if not query[0].startswith(("topk", "bottomk", "sort")):  # these three have an order of their own
        rows.sort(key=name)
    for row in rows:
        if "values" in row:
            print(name(row))
            for t, v in row["values"]:
                print(time.strftime("  %H:%M:%S  ", time.localtime(t)) + v)
        else:
            print(f"{name(row)}  {row['value'][1]}".strip())
