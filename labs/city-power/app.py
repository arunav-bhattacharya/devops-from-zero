"""app.py NUMBER: one copy of the payment app of City Power. Copy 1 uses port 8001, copy 2 uses port 8002."""
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

COPY = int(sys.argv[1])


class App(BaseHTTPRequestHandler):
    def answer(self, text):
        if self.path == "/slow":
            time.sleep(5)
        body = f"{text} (copy {COPY})\n".encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_GET(self):
        self.answer("Bill for November: 64.20")

    do_HEAD = do_GET

    def do_POST(self):
        self.answer("Paid: 64.20")

    def log_message(self, form, *args):
        print(f"copy {COPY}: {self.command} {self.path}", flush=True)


print(f"copy {COPY} listens on port {8000 + COPY}", flush=True)
ThreadingHTTPServer(("127.0.0.1", 8000 + COPY), App).serve_forever()
