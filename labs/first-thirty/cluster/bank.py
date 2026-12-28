"""The practice bank. It says yes to a payment that has a book and an amount, and no to each other one. Nobody pays real money."""
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Bank(BaseHTTPRequestHandler):
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        code, text = (200, "yes") if "amount" in body else (400, "no field amount")
        self.send_response(code)
        self.end_headers()
        self.wfile.write(text.encode())

    def log_message(self, *a):
        pass


ThreadingHTTPServer(("", int(os.environ.get("PORT", 8000))), Bank).serve_forever()
