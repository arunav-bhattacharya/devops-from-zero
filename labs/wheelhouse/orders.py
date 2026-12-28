#!/usr/bin/env python3
"""orders.py [NUMBER]: customers who order at the same moment. Each one waits ten seconds at most."""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen

SHOP = "http://localhost:8000"


def ask(path, limit=10):
    try:
        return urlopen(SHOP + path, timeout=limit).status == 200
    except OSError:              # an error, or no answer in time
        return False


number = int(sys.argv[1]) if len(sys.argv) > 1 else 20
start = time.monotonic()
with ThreadPoolExecutor(number) as customers:
    orders = [customers.submit(ask, "/order") for _ in range(number)]
    sent = sum(o.result() for o in orders)
print(f"{number} orders, {sent} sent, {number - sent} with no good answer")
print(f"time: {time.monotonic() - start:.1f} seconds")
print("front page:", "open" if ask("/", 5) else "no answer in 5 seconds")
