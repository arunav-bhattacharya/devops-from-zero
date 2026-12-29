"""The Bookshop: a page with a greeting, and orders that go into Redis.

GET  /        the greeting
POST /order   pay one book: 201 and a number, or 503 when Redis does not answer
GET  /orders  how many orders are paid
"""
import json
import os
import sys
import time

import redis
from flask import Flask, g, request
from prometheus_client import (
    CONTENT_TYPE_LATEST,
    Counter,
    Histogram,
    disable_created_metrics,
    generate_latest,
)
from redis.backoff import NoBackoff
from redis.retry import Retry

GREETING = "Welcome to the Bookshop."

VERSION = os.getenv("VERSION", "laptop")
store = redis.Redis(host=os.getenv("STORE", "localhost"), decode_responses=True, socket_timeout=1,
                    socket_connect_timeout=1, retry=Retry(NoBackoff(), 0))
disable_created_metrics()
ORDERS = Counter("bookshop_orders_total", "Orders of the shop", ["result", "version"])
SECONDS = Histogram("bookshop_order_seconds", "Time for one order, in seconds",
                    buckets=[0.005, 0.01, 0.025, 0.05, 0.1, 0.5, 1, 2.5])
for result in ("paid", "failed"):
    ORDERS.labels(result, VERSION)  # both numbers begin at zero
app = Flask(__name__)


def text(words, code=200):
    return words + "\n", code, {"Content-Type": "text/plain; charset=utf-8"}


def log(**fields):
    print(json.dumps({"version": VERSION, **fields}), file=sys.stdout, flush=True)


@app.get("/")
def front():
    return text(GREETING)


@app.post("/order")
def order():
    g.start = time.perf_counter()
    number = store.incr("orders")
    ORDERS.labels("paid", VERSION).inc()
    SECONDS.observe(time.perf_counter() - g.start)
    log(event="order paid", order=number, customer=request.args.get("customer", "guest"))
    return text(f"order {number} is paid", 201)


@app.get("/orders")
def orders():
    return text(store.get("orders") or "0")


@app.errorhandler(redis.RedisError)
def no_store(error):
    if request.path == "/order":
        ORDERS.labels("failed", VERSION).inc()
        SECONDS.observe(time.perf_counter() - g.start)
        log(event="order failed", reason="no answer from Redis")
    return text("order failed", 503)


@app.get("/health")
def health():
    return text("ok")


@app.get("/metrics")
def metrics():
    return generate_latest(), 200, {"Content-Type": CONTENT_TYPE_LATEST}
