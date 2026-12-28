"""The order page: a book costs 20 euros, and a voucher takes 2 off."""
import os
import signal
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse

VOUCHERS = os.environ.get("VOUCHERS", "").split()      # a setting, for example "BOOK10 BOOK20"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        code = parse_qs(urlparse(self.path).query).get("voucher", [""])[0]
        code = code.upper()      # customers also type small letters
        if code in VOUCHERS:
            text = "Voucher counted: 18 euros"
        else:
            text = "Full price paid: 20 euros"
        self.send_response(200)
        self.end_headers()
        self.wfile.write(text.encode() + b"\n")

    def log_message(self, *args):
        pass


signal.signal(signal.SIGTERM, lambda *args: sys.exit(0))
print("shop starts, vouchers:", VOUCHERS)
HTTPServer(("", 8000), Shop).serve_forever()
