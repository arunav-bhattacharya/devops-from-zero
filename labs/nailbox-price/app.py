"""Nailbox: the small online shop for tools. It sells one drill, and price.py has the rule for its price."""
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from price import price

PORT = int(os.getenv("PORT", "8000"))
LIST_PRICE = 99


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"Drill: {price(LIST_PRICE)} euros\n".encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # `docker stop` sends this signal
    print(f"Nailbox on port {PORT}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Shop).serve_forever()
