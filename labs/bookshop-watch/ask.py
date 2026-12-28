#!/usr/bin/env python3
"""Ask Prometheus one question: python3 ask.py 'up'. Each row of the answer is one line: the labels, then the value.

PROM=http://localhost:9090 is the normal address. A question with a window, such as up[1m], also shows the times.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

if len(sys.argv) != 2:
    sys.exit("Use: python3 ask.py 'up'")
prom = os.getenv("PROM", "http://localhost:9090")
form = urllib.parse.urlencode({"query": sys.argv[1]}).encode()
try:
    with urllib.request.urlopen(prom + "/api/v1/query", data=form, timeout=30) as r:
        data = json.load(r)["data"]
except urllib.error.HTTPError as e:
    sys.exit("error: " + json.load(e).get("error", str(e)))
except OSError:
    sys.exit(f"no answer from Prometheus at {prom}")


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
    if not sys.argv[1].startswith(("topk", "bottomk", "sort")):  # these three have an order of their own
        rows.sort(key=name)
    for row in rows:
        if "values" in row:
            print(name(row))
            for t, v in row["values"]:
                print(time.strftime("  %H:%M:%S  ", time.localtime(t)) + v)
        else:
            print(f"{name(row)}  {row['value'][1]}".strip())
