#!/usr/bin/env python3
"""Marks each hour that has far fewer orders than this hour usually has."""
import argparse, csv, os

p = argparse.ArgumentParser()
p.add_argument("file", nargs="?", default="orders.csv")
p.add_argument("--limit", type=int, help="one fixed limit for all hours")
p.add_argument("--spreads", type=float, default=3)
p.add_argument("--smallest", type=float, default=2, help="smallest spread")
p.add_argument("--twice", action="store_true", help="wait for two low hours")
p.add_argument("--holidays", help="a file with one date in each line")
p.add_argument("--show", help='one hour, for example "2026-09-28 Mon 10:00"')
a = p.parse_args()
WEEK = 7 * 24      # one hour of the week comes again after 168 lines
holidays = open(a.holidays).read().split() if a.holidays else []
rows = [(hour, int(n)) for hour, n in csv.reader(open(a.file))]


def middle(numbers):
    s, n = sorted(numbers), len(numbers)
    return (s[(n - 1) // 2] + s[n // 2]) / 2      # with 8 numbers: s[3] and s[4]


def earlier(i):
    """The orders of the same hour in the eight weeks before."""
    lines = [rows[i - WEEK * k] for k in range(8, 0, -1) if i >= WEEK * k]
    return [n for hour, n in lines if hour[:10] not in holidays]


def normal(old):
    """Gives the usual number, the spread and the lowest normal number."""
    usual = middle(old)
    spread = max(a.smallest, middle([abs(n - usual) for n in old]))
    return usual, spread, usual - a.spreads * spread


# With --show: the calculation for one hour, and nothing more
if a.show:
    i = [hour for hour, n in rows].index(a.show)
    old = earlier(i)
    if len(old) < 5:
        raise SystemExit("not enough history: " + str(len(old)) + " earlier")
    usual, spread, limit = normal(old)
    print("earlier:", *old)
    print("sorted: ", *sorted(old))
    print(f"usual {usual:g}, spread {spread:g}, limit {limit:g}")
    print("now:", rows[i][1], "too low" if rows[i][1] < limit else "normal")
    raise SystemExit

alarms, checked, blind, before = [], 0, 0, False
for i in range(max(0, len(rows) - 4 * WEEK), len(rows)):      # the last four weeks
    hour, n = rows[i]
    old = earlier(i)
    if hour[:10] in holidays or (a.limit is None and len(old) < 5):
        before = False
        continue
    limit = a.limit if a.limit is not None else normal(old)[2]
    checked += 1
    blind += limit <= 0      # no number of orders is below zero
    low = n < limit
    if low and (before or not a.twice):
        alarms.append((hour, n, limit))
    before = low

for hour, n, limit in alarms[-6:]:
    print(f"{hour}  {n:2} orders, limit {limit:g}")
print(f"hours checked: {checked}, hours that can never ring: {blind}")

# The check reads the bad hours that a person wrote. The rule never sees them.
answers = a.file.replace(".csv", "-faults.csv")
if os.path.exists(answers):
    bad = [line[0] for line in csv.reader(open(answers))]
    found = sum(hour in bad for hour, n, limit in alarms)
    print(f"alarms: {len(alarms)}, false: {len(alarms) - found}, "
          f"found: {found} of {len(bad)} bad hours")
else:
    print(f"alarms: {len(alarms)}")
