import os
from http.server import BaseHTTPRequestHandler, HTTPServer

from discount import reduced

BOOKS = {"Harbour Lights": 20.00, "The Night Train": 15.00}


def page():
    lines = [
        f"{name}: {price:.2f}, now {reduced(price):.2f} dollars"
        for name, price in BOOKS.items()
    ]
    return "Bookshop\n" + "\n".join(lines) + "\n"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(page().encode())

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    port = int(os.environ.get("SHOP_PORT", "8000"))
    HTTPServer(("localhost", port), Shop).serve_forever()
