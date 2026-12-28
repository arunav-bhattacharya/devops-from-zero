"""The small online bookshop of the lessons about monitoring. A customer pays, and the order goes into Redis.

GET  /         the front page (it does not need Redis)
POST /pay      pay for one book: 201 and an order number, or 503 when Redis does not answer
GET  /orders   the last ten orders
GET  /health   ok, when the program runs (Docker asks it; it does not count as a request)
GET  /metrics  the numbers of the shop, for Prometheus (shop_metrics.py makes them)
POST /test     make the shop fail or slow, for practice only: /test?fail=2&slow=300
"""
import logging
import os
import threading
import time

import redis
from flask import Flask, request
from redis.backoff import NoBackoff
from redis.retry import Retry

import shop_metrics

REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
# One try with a limit of one second: when Redis is not there, the customer gets the answer fast.
store = redis.Redis(host=REDIS_HOST, decode_responses=True, socket_timeout=1,
                    socket_connect_timeout=1, retry=Retry(NoBackoff(), 0))
log = logging.getLogger("shop")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
app = Flask(__name__)
shop_metrics.watch(app)

test = {"fail": 0.0, "slow": 0, "sum": 0.0}  # the page /test changes fail and slow
lock = threading.Lock()


def text(words, code=200):
    return words + "\n", code, {"Content-Type": "text/plain; charset=utf-8"}


def must_fail():
    """Exactly `fail` percent of the payments: with 2, each fiftieth payment fails."""
    with lock:
        test["sum"] += test["fail"]
        if test["sum"] < 100:
            return False
        test["sum"] -= 100
        return True


@app.get("/")
def front():
    return text("Bookshop: open")


@app.get("/health")
def health():
    return text("ok")


@app.post("/pay")
def pay():
    customer = request.form.get("customer", "guest")
    time.sleep(test["slow"] / 1000)
    if must_fail():
        log.info("payment failed: test, customer %s", customer)
        return text("payment failed", 503)
    number = store.incr("last-order")
    store.lpush("orders", f"order {number}, customer {customer}")
    shop_metrics.ORDERS.inc()
    log.info("order %s paid, customer %s", number, customer)
    return text(f"paid: order {number}", 201)


@app.get("/orders")
def orders():
    return text("\n".join(store.lrange("orders", 0, 9)) or "no orders")


@app.post("/test")
def change_test():
    fail = request.args.get("fail", 0, type=float)
    slow = request.args.get("slow", 0, type=int)
    with lock:
        test.update(fail=min(max(fail, 0), 100), slow=min(max(slow, 0), 5000), sum=0.0)
    return text(f"test: {test['fail']:g}% of the payments fail, each payment waits {test['slow']} ms")


@app.errorhandler(redis.RedisError)
def no_store(error):
    log.info("payment failed: no answer from Redis" if request.path == "/pay" else "no answer from Redis")
    return text("payment failed" if request.path == "/pay" else "no answer from the store", 503)
