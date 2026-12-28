"""Nailbox: the small online shop for tools, with one tool. The price rule is in the private library nailbox-prices."""
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from jinja2 import Template
from nailbox_prices import price

PORT = int(os.getenv("PORT", "8000"))
PAGE = Template("Drill: {{ euros }} euros\n")


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        body = PAGE.render(euros=price(99)).encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # `docker stop` sends this signal
    print(f"Nailbox on port {PORT}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Shop).serve_forever()
