"""Fill the database with two years of orders: two million orders, with four keys for each one.

The orders themselves are only examples. Their number is the point: Redis reads all of them again at each start, and this takes some seconds.
"""
import os
import sys
import time

import redis

ORDERS = int(sys.argv[1]) if len(sys.argv) > 1 else 2_000_000
TOOLS = ["hammer", "saw", "drill"]
# One call saves 1,000 orders: the line in the list, and the details of each order.
SAVE = """
for n = tonumber(ARGV[1]), tonumber(ARGV[2]) do
  local tool, key = ARGV[3 + n % 3], "order:" .. n
  redis.call("RPUSH", "orders", n .. " " .. tool)
  redis.call("SET", key .. ":tool", tool)
  redis.call("SET", key .. ":day", "day " .. n % 730)
  redis.call("SET", key .. ":customer", "customer " .. n % 5000)
  redis.call("SET", key .. ":state", "sent")
end
"""

db = redis.Redis(host=os.getenv("REDIS_HOST", "redis"), decode_responses=True, socket_timeout=60)
while True:  # this script asks again until Redis is ready
    try:
        db.ping()
        break
    except redis.ConnectionError:
        time.sleep(0.5)
db.delete("orders")
for first in range(1, ORDERS + 1, 1000):
    db.eval(SAVE, 0, first, min(first + 999, ORDERS), *TOOLS)

# Redis packs its file now, so that each later start takes the same time.
while True:
    state = db.info("persistence")
    if not (state["aof_rewrite_in_progress"] or state["aof_rewrite_scheduled"] or state["rdb_bgsave_in_progress"]):
        break
    time.sleep(0.5)
db.bgrewriteaof()
while db.info("persistence")["aof_rewrite_in_progress"]:
    time.sleep(0.5)
print(f"orders: {db.llen('orders')}")
