"""One small program that plays each part of the bookshop. The setting APP says which part."""
import os, signal, sys, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

APP = os.environ.get("APP", "shop")
PAGES = {
    "catalog": "catalog: 3 books",
    "checkout": "checkout: travel guide paid",
    "gift": "gift: red paper",
    "letters": "letters: all labels are printed",
    "profile": "profile: Carl, 2 orders",
    "reports": "reports: 12 books sold today",
    "search": "search: 2 books found",
}


class Part(BaseHTTPRequestHandler):
    def do_GET(self):
        if APP == "letters" and self.path == "/print/1042":
            print("order 1042", flush=True)
            print("letters stops: order 1042 has no address", flush=True)
            os._exit(1)
        try:
            self.send_response(200)
            self.end_headers()
            self.wfile.write(PAGES.get(APP, "shop").encode() + b"\n")
        except ConnectionError:                   # the caller did not wait
            pass

    def log_message(self, form, *args):
        if self.path not in ("/readyz", "/healthz"):
            print(self.path, args[1], flush=True)


signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))
print(f"{APP} 3.0 starts", flush=True)
time.sleep(2)                                     # stands for a slow start
if APP == "checkout":
    print(f"payments go to {os.environ['PAY_HOST']}", flush=True)
if APP == "reports":
    print("reads the orders of this year", flush=True)
    time.sleep(1)
    orders = b"x" * (96 * 1024 * 1024)            # stands for the orders: 96 MiB
print("ready on port 8000", flush=True)
ThreadingHTTPServer(("", 8000), Part).serve_forever()
