"""The invoice app of Bookshop. Each invoice is one small file in a folder."""
import os, pathlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "dev")
FOLDER = pathlib.Path("/invoices")                        # the invoices stand here, one file for each number
FOLDER.mkdir(exist_ok=True)


class Invoices(BaseHTTPRequestHandler):
    def do_GET(self):
        page = self.path.strip("/")                       # /1042 asks for the invoice 1042
        if page in ("", "readyz"):
            return self.answer(200, f"Invoices {VERSION}")
        file = FOLDER / f"{page}.txt"
        if page.isdigit() and file.exists():
            return self.answer(200, file.read_text().strip())
        self.answer(404, "No such invoice")

    def answer(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(text.encode() + b"\n")

    def log_message(self, form, *args):
        if self.path != "/readyz":
            print(self.headers.get("Host"), self.path, args[1], flush=True)


print(f"invoices {VERSION} listens on port 8000", flush=True)
ThreadingHTTPServer(("", 8000), Invoices).serve_forever()
