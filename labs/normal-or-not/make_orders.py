#!/usr/bin/env python3
"""Makes the example orders of Nailbox: twelve weeks, one line for each hour.

The shop and its orders are invented. So we know which hours were bad.
"""
import argparse, datetime, random

p = argparse.ArgumentParser()
p.add_argument("--seed", type=int, default=3464, help="other chance, same faults")
p.add_argument("--to", default=".", help="the folder for the files")
a = p.parse_args()

# The usual orders of a Monday, from hour 0 to hour 23
MONDAY = [2, 1, 1, 1, 1, 3, 7, 12, 19, 23, 24, 22,
          20, 19, 19, 18, 17, 16, 17, 18, 16, 12, 7, 4]
# Each day has a part of this: Monday 1, ..., Sunday one half
DAY = [1, 0.95, 0.95, 0.9, 0.8, 0.6, 0.5]
START = datetime.date(2026, 7, 13)      # a Monday
HOLIDAYS = ["2026-08-31", "2026-09-17"]
# The bad hours. We wrote these numbers by hand
FAULTS = {"2026-09-23 Wed 02:00": 0, "2026-09-23 Wed 03:00": 0,
          "2026-09-23 Wed 04:00": 0,
          "2026-09-28 Mon 07:00": 3, "2026-09-28 Mon 08:00": 3,
          "2026-09-28 Mon 09:00": 2, "2026-09-28 Mon 10:00": 3,
          "2026-09-28 Mon 11:00": 3}


def orders(hour, usual):
    """1,000 customers, and each one orders with a small chance."""
    chance = random.Random(a.seed * 100_000 + hour)
    return sum(chance.random() < usual / 1000 for _ in range(1000))


real, slow = [], []
for hour in range(12 * 7 * 24):
    day = hour // 24
    date = START + datetime.timedelta(days=day)
    name = f"{date} {date:%a} {hour % 24:02}:00"
    # Some days are a little better or worse than others
    luck = random.Random(a.seed * 100_000 + 90_000 + day).gauss(1, 0.05)
    usual = MONDAY[hour % 24] * DAY[day % 7] * luck
    holiday = 0.12 if str(date) in HOLIDAYS else 1
    n = FAULTS[name] if name in FAULTS else orders(hour, usual * holiday)
    real.append(f"{name},{n}")
    # The slow file: each week has 4 percent less than the week before
    slow.append(f"{name},{orders(hour, usual * 0.96 ** (day // 7))}")

for file, lines in (("orders.csv", real), ("slow.csv", slow),
                    ("orders-faults.csv", FAULTS), ("holidays.txt", HOLIDAYS)):
    open(f"{a.to}/{file}", "w").write("\n".join(lines) + "\n")
