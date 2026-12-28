"""The shop of Wheelhouse, with one page: the payment. PAGE says which version of the page it gives."""
import os, pathlib, uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

FOLDER = pathlib.Path(__file__).parent / "pages"
PAGE = os.environ["PAGE"]


class Shop(BaseHTTPRequestHandler):
    def answer(self, status, text):
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(text.encode())

    def do_GET(self):
        if self.path == "/health":
            return self.answer(200, "ok\n")
        if self.path != "/pay":
            return self.answer(404, "no such page\n")
        page = (FOLDER / PAGE).read_text()
        self.answer(200, page.replace("{{number}}", str(uuid.uuid4())))

    def do_POST(self):
        self.answer(200, "Lamp is paid\n")

    def log_message(self, form, *args):
        pass                     # nginx writes the log


class Server(ThreadingHTTPServer):
    request_queue_size = 128     # many customers can come at the same moment


Server(("", 8000), Shop).serve_forever()
