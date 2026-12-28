#!/usr/bin/env python3
"""Fills the small store of the lab with old days, until its disk is full.

    python3 fill.py            ten old days and today, up to 95 percent
    python3 fill.py 60         the same days, but only up to 60 percent

The text in "filler" is random, so it needs much space. For practice only.
"""
import base64
import datetime
import json
import os
import sys
import time
import urllib.error
import urllib.request

STORE = os.environ.get("STORE", "http://localhost:9200")
DAYS = 10
LINE = 8300  # the size of one line on the disk, in bytes


def ask(method, path, body=None):
    kind = {"Content-Type": "application/json"}
    data = body.encode() if body else None
    r = urllib.request.Request(STORE + path, data, kind, method=method)
    for wait in (2, 5, 10, 0):       # a busy computer can lose a connection
        try:
            with urllib.request.urlopen(r, timeout=90) as answer:
                return json.load(answer)
        except urllib.error.HTTPError:
            raise                    # the store gave an answer: an error
        except OSError:
            if not wait:
                raise
            time.sleep(wait)


def disk():
    """The size of the disk, and how much of it is used, in bytes."""
    time.sleep(1.5)  # the store looks at its disk one time each second
    nodes = ask("GET", "/_nodes/stats/fs")["nodes"].values()
    fs = next(iter(nodes))["fs"]["total"]
    size = fs["total_in_bytes"]
    return size, size - fs["available_in_bytes"]


def write(index, day, lines):
    """Write some lines. Say False when the store refuses them."""
    now = datetime.datetime.now(datetime.timezone.utc)
    clock = f"{now:%H:%M:%S}" if day == now.date() else "12:00:00"
    rows = []
    for n in range(lines):
        text = base64.b64encode(os.urandom(6000)).decode()
        rows.append(json.dumps({"create": {}}))
        rows.append(json.dumps({"@timestamp": f"{day}T{clock}Z",
                                "event": "practice", "filler": text}))
    answer = ask("POST", f"/{index}/_bulk", "\n".join(rows) + "\n")
    ask("POST", f"/{index}/_flush")
    return not answer["errors"]


def prepare(index):
    """Make the index. The store must not search in the filler, and it must
    not merge its files, because this needs much free space for a moment."""
    merge = {"index.merge.policy.max_merged_segment": "1mb"}
    filler = {"properties": {"filler": {"type": "object", "enabled": False}}}
    for path, body in (("", None), ("/_settings", merge),
                       ("/_mapping", filler)):
        try:
            ask("PUT", f"/{index}{path}", body and json.dumps(body))
        except urllib.error.HTTPError:
            pass  # the index is there already


def main():
    goal = float(sys.argv[1]) if len(sys.argv) > 1 else 95.3
    today = datetime.datetime.now(datetime.timezone.utc).date()
    size, start = disk()
    each = (size * goal / 100 - start) / (DAYS + 1)
    used = start
    for back in range(DAYS, -1, -1):
        day = today - datetime.timedelta(back)
        index = f"k8s-logs-{day:%Y.%m.%d}"
        part = start + each * (DAYS + 1 - back)
        prepare(index)
        while used < part - LINE:
            lines = int((part - used) / LINE)
            while lines > 0:
                if not write(index, day, min(lines, 250)):
                    sys.exit(f"{index}: the store refuses new lines")
                lines -= 250
            size, used = disk()
        print(f"{index}  disk {100 * used / size:.0f} percent", flush=True)


if __name__ == "__main__":
    main()
