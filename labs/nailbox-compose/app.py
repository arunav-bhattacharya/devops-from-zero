"""Nailbox: the small online shop for tools of this course, with its orders in Redis.

This variant reads its catalogue one time, at the start. When the database gives no good answer at that moment, the app ends.
"""
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import redis
from redis.backoff import NoBackoff
from redis.retry import Retry

REDIS_HOST = os.getenv("REDIS_HOST", "redis")
FIRST_TOOLS = ["hammer", "saw", "drill"]


def database():
    # A new connection for each request: a restarted database is found again.
    # It tries one time, so a missing database gives an answer at once.
    return redis.Redis(host=REDIS_HOST, port=6379, decode_responses=True,
                       socket_timeout=2, socket_connect_timeout=2,
                       retry=Retry(NoBackoff(), 0))


def read_catalogue():
    db = database()
    if not db.exists("catalogue"):  # a new, empty database gets three tools
        db.rpush("catalogue", *FIRST_TOOLS)
    return db.lrange("catalogue", 0, -1)


class Shop(BaseHTTPRequestHandler):
    catalogue = []

    def answer(self, code, text):
        body = (text + "\n").encode()
        self.send_response(code)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_shop(self):
        size = int(self.headers.get("Content-Length", 0))
        order = self.rfile.read(size).decode().strip()
        if self.path == "/":
            orders = database().llen("orders")
            return self.answer(200, f"Nailbox, tools: {len(self.catalogue)}, orders: {orders}")
        if self.path != "/orders":
            return self.answer(404, "no such page")
        if self.command == "GET":  # the last five orders
            lines = database().lrange("orders", -5, -1)
            return self.answer(200, "\n".join(lines) or "no orders")
        if not order or "\n" in order:
            return self.answer(400, "send one order, for example: 1042 hammer")
        database().rpush("orders", order)
        return self.answer(201, f"saved: {order}")

    def do_GET(self):
        try:
            self.handle_shop()
        except redis.RedisError:
            self.answer(503, f"no database at {REDIS_HOST}")

    do_POST = do_GET


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # `docker stop` sends this signal
    print("Nailbox reads the catalogue", flush=True)
    try:
        Shop.catalogue = read_catalogue()
    except redis.RedisError as error:
        sys.exit(f"Nailbox ends, no catalogue: {error}")
    print(f"Nailbox is open on port 8000, tools: {len(Shop.catalogue)}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", 8000), Shop).serve_forever()
