#!/usr/bin/env python3
"""minutes.py FILE FROM TO: counts the failed payments of each minute, for example
    python3 minutes.py payments-1.csv 18:15 18:21
The last column is what the graph of the shop shows: the failed share of this minute and the four minutes before it."""
import csv
import sys

file, first, last = sys.argv[1:4]
paid, failed = {}, {}
for row in csv.DictReader(open(file)):
    minute = row["time"][:5]
    box = failed if row["result"] == "failed" else paid
    box[minute] = box.get(minute, 0) + 1

minutes = sorted(set(paid) | set(failed))
print("minute   failed   last 5 minutes")
for i, m in enumerate(minutes):
    if first <= m <= last:
        five = minutes[max(0, i - 4):i + 1]
        bad = sum(failed.get(x, 0) for x in five)
        all_ = bad + sum(paid.get(x, 0) for x in five)
        here = failed.get(m, 0)
        print(f"{m}  {here:>2} of {here + paid.get(m, 0):<2}   {100 * bad / all_:>3.0f} percent")
