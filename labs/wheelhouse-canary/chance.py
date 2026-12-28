#!/usr/bin/env python3
"""chance.py SIZE: ten groups of the SAME page. Each customer pays with a chance of 98 of 100.
The dice begin with the same number each time, so you get the same groups as the lesson.
What is different between the groups is only chance. No server is necessary."""
import random, sys

size = int(sys.argv[1]) if len(sys.argv) > 1 else 20
dice = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
rates = []
for group in range(10):
    paid = sum(dice.random() < 0.98 for _ in range(size))
    rates.append(100 * paid / size)
print(f"ten groups of {size} customers, all with the old page. Paid of each 100:")
print("  ".join(f"{r:.0f}" for r in rates))
