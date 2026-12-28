#!/usr/bin/env python3
"""Many different customers for the bookshop: python3 customers.py 1 1000. Each customer pays one time.

SHOP=http://localhost:8000 is the normal address. The two numbers are the first and the last customer.
"""
import collections
import http.client
import os
import sys
import threading
import urllib.parse

first, last = int(sys.argv[1]), int(sys.argv[2])
shop = urllib.parse.urlparse(os.getenv("SHOP", "http://localhost:8000"))
numbers, codes, lock = iter(range(first, last + 1)), collections.Counter(), threading.Lock()


def work():
    while True:
        with lock:
            n = next(numbers, None)
        if n is None:
            return
        try:
            c = http.client.HTTPConnection(shop.hostname, shop.port or 80, timeout=20)
            c.request("POST", "/pay", f"customer={n}", {"Content-Type": "application/x-www-form-urlencoded"})
            code = c.getresponse().status
            c.close()
        except (OSError, http.client.HTTPException):
            code = "no answer"
        with lock:
            codes[code] += 1


threads = [threading.Thread(target=work) for _ in range(8)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(", ".join(f"{code}: {count}" for code, count in codes.items()))
