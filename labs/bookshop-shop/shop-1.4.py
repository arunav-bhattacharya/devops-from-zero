"""The shop app of Bookshop, version 1.4: it also shows the price of a delivery, which is a setting."""
import os, signal, socket, threading, time, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "dev")
BASKET = os.environ.get("BASKET_HOST", "basket")
PRICES = os.environ.get("PRICES_URL", "http://prices")
DELIVERY = os.environ.get("DELIVERY_PRICE", "?")          # read one time, at the start
DELIVERY_FILE = "/settings/DELIVERY_PRICE"
PASSWORD = os.environ.get("PAYMENT_PASSWORD", "")


def delivery():
    """The price of a delivery. If the setting is mounted as a file, open the file again for each page."""
    try:
        with open(DELIVERY_FILE) as f:
            return f.read().strip()
    except FileNotFoundError:
        return DELIVERY


def basket(command):
    """Send one command to the basket (Redis), and return its answer."""
    with socket.create_connection((BASKET, 6379), timeout=0.8) as c:
        c.sendall(command.encode() + b"\r\n")
        return c.recv(100).decode().strip()


def price(book):
    """Ask the price service. With no answer, the page still comes."""
    try:
        with urllib.request.urlopen(f"{PRICES}/{book}", timeout=2) as r:
            return r.read().decode().strip()
    except OSError as fault:
        print(f"no price from {PRICES}: {fault}", flush=True)
        return "no price"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            if self.path == "/readyz":        # can this copy do its work?
                basket("PING")
                self.answer(200, "ready")
            elif self.path == "/pay":
                number = basket("INCR orders").strip(":")
                self.answer(200, f"Travel guide paid, order {number}")
            elif self.path == "/cookbook":    # needs the price service
                self.answer(200, f"Cookbook: {price('cookbook')}")
            elif self.path == "/delivery":    # needs only a setting
                self.answer(200, f"Delivery: {delivery()} euros")
            else:
                self.answer(200, f"Bookshop {VERSION}")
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
print(f"shop {VERSION} starts, delivery {delivery()} euros", flush=True)
print(f"payment password: {len(PASSWORD)} characters" if PASSWORD else "payment password: not set", flush=True)
time.sleep(3)                                 # stands for a slow start
print("the shop listens on port 8000", flush=True)
ThreadingHTTPServer(("", 8000), Shop).serve_forever()
