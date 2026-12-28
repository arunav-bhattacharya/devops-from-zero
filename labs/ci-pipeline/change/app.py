import json
from http.server import BaseHTTPRequestHandler, HTTPServer

from discount import reduced

BOOKS = {"Harbour Lights": 20.00, "The Night Train": 15.00}
FREE_FROM = 30


def page():
    lines = [
        f"{name}: {price:.2f}, now {reduced(price):.2f} dollars"
        for name, price in BOOKS.items()
    ]
    lines.append(f"Free delivery from {FREE_FROM} dollars")
    return "Bookshop\n" + "\n".join(lines) + "\n"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(page().encode())


if __name__ == "__main__":
    print("The shop is open: http://localhost:8000")
    HTTPServer(("localhost", 8000), Shop).serve_forever()
