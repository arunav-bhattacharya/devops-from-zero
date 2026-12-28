#!/usr/bin/env python3
"""limit.py SIZE LIMIT: is the group large enough? It plays 10,000 releases with dice, and no server.

Good page: 98 of 100 pay, as with the old page. Bad page: 90 of 100 pay.
The rule: go back if the new group has LIMIT points less than 98, or a larger gap."""
import random, sys

size, limit = int(sys.argv[1]), float(sys.argv[2])
dice = random.Random(1)


def sent_back(share):
    back = 0
    for _ in range(10_000):
        paid = sum(dice.random() < share for _ in range(size))
        back += 100 * paid / size <= 98 - limit
    return back / 100


print(f"{size} customers, limit {limit:g} points")
print(f"good page goes back: {sent_back(0.98):5.1f} of 100 releases")
print(f"bad page goes back:  {sent_back(0.90):5.1f} of 100 releases")
