"""The reader app of Bookshop: it shows the first page of an e-book."""
import os, signal, sys, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

PAGE = "<h1>Chapter one</h1>\n<p>The rain stopped, and the bus came.</p>\n"


class Reader(BaseHTTPRequestHandler):
    def do_GET(self):
        book = Path("/books/chapter1.html")    # from a shared volume
        body = book.read_text() if book.exists() else PAGE
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(body.encode())

    def log_message(self, form, *args):
        line = f"visit {self.path}"
        print(line, flush=True)
        if Path("/visits").is_dir():      # a shared volume
            with open("/visits/visits.log", "a") as log:
                log.write(line + "\n")


signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))
print("reader 1.0 starts", flush=True)
time.sleep(5)                                    # stands for a slow start
host = os.environ.get("LIBRARY_HOST")
if not host:
    sys.exit("reader stops: LIBRARY_HOST is not set")
print(f"library: {host}", flush=True)
print("ready on port 8000", flush=True)
HTTPServer(("", 8000), Reader).serve_forever()
