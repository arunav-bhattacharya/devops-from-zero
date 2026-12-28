"""Nailbox: the small online shop for tools, before it has a container.

It answers each request with its version and the time in UTC. It needs Python 3.11 or newer, because of the next line.
"""
from datetime import UTC, datetime
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = "0.9"
PORT = int(os.getenv("PORT", "8000"))


def page(now):
    return f"Nailbox {VERSION} is open. Time: {now:%H:%M} UTC\n"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        body = page(datetime.now(UTC)).encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    for stop in (signal.SIGINT, signal.SIGTERM):  # Ctrl+C, and `docker stop`
        signal.signal(stop, lambda *_: sys.exit(0))
    print(f"Nailbox {VERSION} on port {PORT}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Shop).serve_forever()
