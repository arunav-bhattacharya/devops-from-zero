"""Nailbox: the small online shop for tools of this course. It keeps a list of orders.

With no REDIS_HOST, the orders are lines in a file. With REDIS_HOST, they are in the Redis database at that address.
"""
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import redis
from redis.backoff import NoBackoff
from redis.retry import Retry

VERSION = os.getenv("VERSION", "dev")
PORT = int(os.getenv("PORT", "8000"))
ORDERS_FILE = Path(os.getenv("ORDERS_FILE", "orders.txt"))
REDIS_HOST = os.getenv("REDIS_HOST", "")


def database():
    # A new connection for each request: a replaced database is found again by its name.
    # It tries one time, so a missing database gives an answer at once.
    return redis.Redis(host=REDIS_HOST, port=6379, decode_responses=True,
                       socket_timeout=2, socket_connect_timeout=2, retry=Retry(NoBackoff(), 0))


def read_orders():
    if REDIS_HOST:
        return database().lrange("orders", 0, -1)
    return ORDERS_FILE.read_text().splitlines() if ORDERS_FILE.exists() else []


def save_order(order):
    if REDIS_HOST:
        database().rpush("orders", order)
    else:
        with ORDERS_FILE.open("a") as f:
            f.write(order + "\n")


class Shop(BaseHTTPRequestHandler):
    def answer(self, code, text):
        body = (text + "\n").encode()
        self.send_response(code)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_shop(self):
        order = self.rfile.read(int(self.headers.get("Content-Length", 0))).decode().strip()
        if self.path == "/":
            return self.answer(200, f"Nailbox {VERSION}, orders: {len(read_orders())}")
        if self.path != "/orders":
            return self.answer(404, "no such page")
        if self.command == "GET":
            return self.answer(200, "\n".join(read_orders()) or "no orders")
        if not order or "\n" in order:
            return self.answer(400, "send one order, for example: 1042 hammer")
        save_order(order)
        return self.answer(201, f"saved: {order}")

    def do_GET(self):
        try:
            self.handle_shop()
        except redis.RedisError:
            self.answer(503, f"no database at {REDIS_HOST}")

    do_POST = do_GET


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # `docker stop` sends this signal
    print(f"Nailbox {VERSION} on port {PORT}, orders in {REDIS_HOST or ORDERS_FILE}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Shop).serve_forever()
