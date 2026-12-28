import os
from http.server import BaseHTTPRequestHandler, HTTPServer

from discount import reduced

VERSION = os.environ.get("VERSION", "with no version")
BOOKS = {"Harbour Lights": 20.00, "The Night Train": 15.00}


def page():
    lines = [
        f"{name}: {price:.2f}, now {reduced(price):.2f} dollars"
        for name, price in BOOKS.items()
    ]
    return f"Bookshop {VERSION}\n" + "\n".join(lines) + "\n"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(page().encode())


if __name__ == "__main__":
    HTTPServer(("", 8000), Shop).serve_forever()
