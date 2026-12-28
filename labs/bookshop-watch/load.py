#!/usr/bin/env python3
"""Customers for the bookshop: python3 load.py [PAYMENTS_FOR_EACH_SECOND] [SECONDS]. Stop it with Ctrl+C.

SHOP=http://localhost:8000 is the normal address. The customers have the numbers 1 to 50.
"""
import collections
import os
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

rate = float(sys.argv[1]) if len(sys.argv) > 1 else 5
seconds = float(sys.argv[2]) if len(sys.argv) > 2 else 60
shop = os.getenv("SHOP", "http://localhost:8000")
codes = collections.Counter()


def pay(n):
    try:
        with urllib.request.urlopen(f"{shop}/pay", data=f"customer={n % 50 + 1}".encode(), timeout=10) as r:
            codes[r.status] += 1
    except urllib.error.HTTPError as e:
        codes[e.code] += 1
    except OSError:
        codes["no answer"] += 1


start = time.monotonic()
with ThreadPoolExecutor(20) as pool:
    try:
        for n in range(round(rate * seconds)):
            time.sleep(max(0, start + n / rate - time.monotonic()))
            pool.submit(pay, n)
    except KeyboardInterrupt:
        pass
print(", ".join(f"{code}: {count}" for code, count in codes.items()))
