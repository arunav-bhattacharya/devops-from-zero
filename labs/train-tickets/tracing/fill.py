"""Puts old shopping carts into the store, for practice: fill.py 40000"""
import json
import sys

import redis

store = redis.Redis(host="store")
number = int(sys.argv[1])
with store.pipeline(transaction=False) as pipe:
    for n in range(number):
        pipe.set(f"cart:{n}", json.dumps({"seat": "3C", "days": 31}))
        if n % 1000 == 999:
            pipe.execute()
    pipe.execute()
print(number, "old carts are in the store")
