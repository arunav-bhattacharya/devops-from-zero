#!/usr/bin/env python3
"""customers.py NUMBER [ADDRESS]: a script that plays customers with new and old phones.

Each customer opens the payment page and presses the button. Eight of 100 have an old phone,
and two of 100 go away and do not press. These two numbers are examples.
An old phone does not know crypto.randomUUID. If the page uses it, the script sends no payment,
because a real old phone stops there too.
"""
import random, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen

NEW = ("Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 "
       "(KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1")
OLD = ("Mozilla/5.0 (iPhone; CPU iPhone OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 "
       "(KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1")
number = int(sys.argv[1]) if len(sys.argv) > 1 else 2000
shop = sys.argv[2] if len(sys.argv) > 2 else "http://localhost:8080"


def customer(old_phone, leaves):
    phone = {"User-Agent": OLD if old_phone else NEW}
    try:
        reply = urlopen(Request(shop + "/pay", headers=phone), timeout=10)
        page = reply.read().decode()
        cookie = (reply.headers["Set-Cookie"] or "").split(";")[0]
        if leaves:
            return "went away"
        if old_phone and "crypto.randomUUID" in page:
            return "pressed a dead button"
        pay = Request(shop + "/pay", data=b"", headers={**phone, "Cookie": cookie})
        urlopen(pay, timeout=10).read()
        return "paid"
    except OSError:
        return "got an error"


with ThreadPoolExecutor(20) as crowd:
    visits = [crowd.submit(customer, random.random() < 0.08, random.random() < 0.02)
              for _ in range(number)]
    ends = Counter(v.result() for v in visits)
print(f"{number} customers came, {ends['got an error']} got an error")
