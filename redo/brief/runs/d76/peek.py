#!/usr/bin/env python3
"""peek.py: what is the price of many looks? 10,000 releases of a good page (98 of 100 pay), with the limit of 5 points.
One team looks one time, at 100 customers. The other one looks after each 5 customers, and stops at the first bad number."""
import random
dice = random.Random(1); once = often = 0
for _ in range(10_000):
    paid = 0; bad = False
    for n in range(1, 101):
        paid += dice.random() < 0.98
        bad = bad or n % 5 == 0 and 100 * paid / n <= 93
    once += 100 * paid / 100 <= 93; often += bad
print(f"one look at 100 customers:      {once / 100:5.1f} of 100 good pages go back")
print(f"a look after each 5 customers:  {often / 100:5.1f} of 100 good pages go back")
