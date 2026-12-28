"""Show the way of one change: the work, the wait before each step, and the longest wait."""
import csv
import sys
from datetime import datetime

with open(sys.argv[1]) as file:
    rows = list(csv.DictReader(file))


def hours(start, end):
    return (datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds() / 3600


work, before = 0, rows[0]["start"]
waits = []
for row in rows:
    wait = hours(before, row["start"])
    work += hours(row["start"], row["end"])
    waits.append((wait, row["step"]))
    print(f"{row['step']:14} waits {wait:g} h, then {hours(row['start'], row['end']):g} h of work")
    before = row["end"]

total = hours(rows[0]["start"], rows[-1]["end"])
print(f"full way: {total:g} h, work: {work:g} h, that is {100 * work / total:.1f} percent")
print(f"longest wait: {max(waits)[0]:g} h, before the step: {max(waits)[1]}")
