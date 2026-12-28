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
    # One connection for many customers. With a new one for each customer, a fast Mac has no free ports after some seconds.
    c = http.client.HTTPConnection(shop.hostname, shop.port or 80, timeout=20)
    while True:
        with lock:
            n = next(numbers, None)
        if n is None:
            return c.close()
        for _ in range(2):      # the shop can close an old connection, so try one more time
            try:
                c.request("POST", "/pay", f"customer={n}", {"Content-Type": "application/x-www-form-urlencoded"})
                answer = c.getresponse()
                answer.read()
                code = answer.status
                break
            except (http.client.RemoteDisconnected, BrokenPipeError, ConnectionResetError):
                c.close()
                code = "no answer"
            except (OSError, http.client.HTTPException):
                c.close()
                code = "no answer"
                break
        with lock:
            codes[code] += 1


threads = [threading.Thread(target=work) for _ in range(8)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(", ".join(f"{code}: {count}" for code, count in codes.items()))
