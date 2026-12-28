#!/usr/bin/env python3
"""Invented numbers for seven days, with one fault of four minutes three days ago: python3 make_week.py > prometheus/week.txt

One answer each second. From 12:01 to 12:05 (UTC), 11 of 12 answers have the code 503.
"""
import time

end = int(time.time()) // 60 * 60
day = 86400
fault = end // day * day - 3 * day + 12 * 3600 + 60
good, bad = [], []
total = {"200": 0, "503": 0}
for t in range(end - 7 * day, end, 15):
    failed = 13.75 if fault <= t < fault + 240 else 0
    total["503"] += failed
    total["200"] += 15 - failed
    good.append(f'week_responses_total{{code="200"}} {total["200"]} {t}')
    bad.append(f'week_responses_total{{code="503"}} {total["503"]} {t}')
print("# TYPE week_responses counter")
print("\n".join(good + bad))
print("# EOF")
