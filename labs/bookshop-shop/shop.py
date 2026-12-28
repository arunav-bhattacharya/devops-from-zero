"""The shop app of Bookshop: it shows one book and takes the payment."""
import os, signal, socket, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "dev")
BASKET = os.environ.get("BASKET_HOST", "basket")


def basket(command):
    """Send one command to the basket (Redis), and return its answer."""
    with socket.create_connection((BASKET, 6379), timeout=0.8) as c:
        c.sendall(command.encode() + b"\r\n")
        return c.recv(100).decode().strip()


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            if self.path == "/readyz":        # can this copy do its work?
                basket("PING")
                self.answer(200, "ready")
            elif self.path == "/pay":
                number = basket("INCR orders").strip(":")
                self.answer(200, f"Travel guide paid, order {number}")
            else:                             # needs no basket
                self.answer(200, f"Bookshop {VERSION}: travel guide, 12 dollars")
        except OSError as fault:
            print(f"no basket at {BASKET}: {fault}", flush=True)
            if self.path == "/readyz":
                self.answer(503, "not ready: no basket")
            else:
                self.answer(500, "Payment not possible")

    def answer(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(text.encode() + b"\n")

    def log_message(self, form, *args):
        if self.path != "/readyz":
            print(self.path, args[1], flush=True)


def stop(*_):                                 # finish the last requests first
    threading.Timer(3, os._exit, [0]).start()


signal.signal(signal.SIGTERM, stop)
print(f"shop {VERSION} starts", flush=True)
time.sleep(3)                                 # stands for a slow start
print("the shop listens on port 8000", flush=True)
ThreadingHTTPServer(("", 8000), Shop).serve_forever()
