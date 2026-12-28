"""The bookshop: a very small web shop. Each server keeps its orders in its own file, /data/orders.txt.

    python3 shop.py serve NAME                    start the shop on port 8000
    python3 shop.py add TIME CUSTOMER BOOK PRICE  write a paid order by hand
"""
import sys, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

ORDERS = "/data/orders.txt"


def add(clock, customer, book, price):
    with open(ORDERS) as f:
        number = int(f.readlines()[-1].split()[0]) + 1
    with open(ORDERS, "a") as f:
        f.write(f"{number} {clock} {customer:<6} {book:<19} {price}\n")
    return number


class Shop(BaseHTTPRequestHandler):
    def answer(self, status, text):
        body = (text + "\n").encode()
        self.send_response(status)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Served-By", NAME)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_GET(self):
        self.answer(200, "Bookshop")

    do_HEAD = do_GET

    def do_POST(self):
        form = parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode())
        number = add(time.strftime("%H:%M"), *(form[k][0] for k in ("customer", "book", "price")))
        self.answer(201, f"Thank you. Your order is {number}.")

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    if sys.argv[1] == "add":
        print("order", add(*sys.argv[2:]), "added")
    else:
        NAME = sys.argv[2]
        ThreadingHTTPServer(("127.0.0.1", 8000), Shop).serve_forever()
