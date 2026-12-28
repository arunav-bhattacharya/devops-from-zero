"""The bookshop with one job: it takes a payment and asks the bank. FIELD and WAIT differ between the versions (see build.sh)."""
import json
import os
import signal
import sys
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION, FIELD, WAIT = os.environ["VERSION"], os.environ["FIELD"], int(os.environ["WAIT"])
BANK, PORT = os.environ.get("BANK_URL", "http://bank:8000"), int(os.environ.get("PORT", 8000))


def pay(cents):
    """Asks the bank for this amount, and gives back the code and the answer."""
    data = json.dumps({"book": "Travel guide", FIELD: cents}).encode()
    try:
        with urllib.request.urlopen(BANK, data, timeout=WAIT) as answer:
            return 200, "paid"
    except urllib.error.HTTPError as e:
        return 502, "bank says: " + e.read().decode()
    except OSError as e:
        return 502, f"no bank: {e}"


class Shop(BaseHTTPRequestHandler):
    def send(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(f"{VERSION} {text}\n".encode())

    def do_GET(self):      # the readiness check. It does not ask the bank, so it is also green for a version that cannot pay
        self.send(200, "ready")

    def do_POST(self):
        code, text = pay(1250)
        print(VERSION, code, text, flush=True)
        self.send(code, text)

    def log_message(self, *a):
        pass


signal.signal(signal.SIGTERM, lambda *a: sys.exit(0))
ThreadingHTTPServer(("", PORT), Shop).serve_forever()
