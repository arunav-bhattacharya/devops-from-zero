"""Nailbox: the start page of the small online shop for tools. It sends the file page.html to each visitor."""
import signal
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PORT = 8000


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        body = Path("page.html").read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    for stop in (signal.SIGINT, signal.SIGTERM):  # Ctrl+C, and `docker stop`
        signal.signal(stop, lambda *_: sys.exit(0))
    print(f"Nailbox on port {PORT}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Shop).serve_forever()
