"""The price service of Bookshop: other apps ask it for the price of a book."""
import os, signal, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BOOKS = {"/cookbook": "22 euros", "/travel-guide": "12 euros"}


def a_break():
    """The file /tmp/pause gives this copy a break of one minute, for a test."""
    return os.path.exists("/tmp/pause") and time.time() - os.path.getmtime("/tmp/pause") < 60


class Prices(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"             # one connection can carry many requests

    def do_GET(self):
        if self.path == "/readyz":            # can this copy take calls?
            if a_break():
                self.answer(503, "I take a break")
            else:
                self.answer(200, "ready")
        elif self.path in BOOKS:
            self.answer(200, BOOKS[self.path])
        else:
            self.answer(404, "no such book")

    def answer(self, code, text):
        body = text.encode() + b"\n"
        self.send_response(code)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Copy", os.uname().nodename)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, form, *args):
        if self.path != "/readyz":
            print(self.path, args[1], flush=True)


def stop(*_):                                 # finish the last requests first
    threading.Timer(3, os._exit, [0]).start()


signal.signal(signal.SIGTERM, stop)
print("the price service listens on port 8000", flush=True)
ThreadingHTTPServer(("", 8000), Prices).serve_forever()
