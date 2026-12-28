#!/usr/bin/env python3
"""compare.py NUMBER [--browser]: reads the log of the shop from a pipe, and compares the groups.

It takes the last NUMBER customers, and counts for each group: how many opened the payment page,
how many of them paid, and how many this is of each 100."""
import json, re, sys

words = [w for w in sys.argv[1:] if w != "--browser"]
number = int(words[0]) if words else 2000
opened, paid = {}, set()                 # opened: customer -> group
for line in sys.stdin:
    if not line.startswith("{"):
        continue                         # not a line about a request
    visit = json.loads(line)
    customer, group = visit["visitor"], visit["group"]
    if "--browser" in sys.argv:
        version = re.search(r"Version/(\d+)", visit["browser"])
        group += f", Safari {version[1]}" if version else ", other"
    if visit["path"] != "/pay":
        continue
    if visit["method"] == "GET":
        opened[customer] = group
    elif visit["status"] == 200:
        paid.add(customer)

last = list(opened)[-number:]
print(f"{'group':15}{'opened':>7}{'paid':>7}{'of 100':>9}")
for group in sorted(set(opened[c] for c in last)):
    here = [c for c in last if opened[c] == group]
    good = sum(c in paid for c in here)
    print(f"{group:15}{len(here):7}{good:7}{100 * good / len(here):9.1f}")
