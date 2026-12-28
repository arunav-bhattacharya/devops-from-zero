#!/usr/bin/env python3
"""How much can fail? From a target to a budget and a burn rate.

python3 error_budget.py 99.9 30 10000
    the target in percent, the days, the requests for each day
python3 error_budget.py 99.9 30 10000 --failed 2 --hours 1
    the same, and now 2 percent of the requests fail for 1 hour
"""
import argparse

p = argparse.ArgumentParser(description="error budget and burn rate")
p.add_argument("target", type=float, help="the SLO in percent: 99.9")
p.add_argument("days", type=int, help="the time of the SLO in days")
p.add_argument("requests", type=int, help="requests for each day")
p.add_argument("--failed", type=float, help="percent that fails now")
p.add_argument("--hours", type=float, default=1, help="how long")
a = p.parse_args()
if not 0 < a.target < 100:
    p.error("the target is more than 0 and less than 100")

budget = 100 - a.target  # the percent of the requests that can fail
total = a.days * a.requests
minutes = a.days * 24 * 60

if a.failed is None:
    fail, time = total * budget / 100, minutes * budget / 100
    print(f"target: {a.target:g}% good in {a.days} days")
    print(f"budget: {fail:,.0f} of {total:,} requests can fail")
    print(f"budget: or {time:.1f} minutes with no good answer")
else:
    burn = a.failed / budget  # 1: the budget lasts to the last day
    used = 100 * burn * a.hours / (a.days * 24)
    print(f"burn rate: {burn:.1f}")
    if burn > a.days:
        print(f"the full budget lasts {minutes / burn:.1f} minutes")
    elif burn:
        print(f"the full budget lasts {a.days / burn:.1f} days")
    print(f"used in {a.hours:g} h: {used:.1f}% of the budget")
