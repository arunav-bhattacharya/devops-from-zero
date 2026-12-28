"""The mail program: POST /send with {"to": ..., "order": ...} writes one line into practice/emails.txt."""
import json, os
from http.server import BaseHTTPRequestHandler, HTTPServer
from teashop import HERE


class Mailer(BaseHTTPRequestHandler):
    def answer(self, status, text):
        self.send_response(status)
        self.end_headers()
        self.wfile.write(text.encode())

    def do_GET(self):
        self.answer(200, "up")

    def do_POST(self):
        mail = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        if "@" not in mail["to"]:
            return self.answer(400, "no @ in the address")
        with open(HERE / "emails.txt", "a") as emails:
            emails.write(f"{mail['to']}  your order {mail['order']}\n")
        self.answer(200, "sent")


HTTPServer(("127.0.0.1", int(os.environ["MAIL_PORT"])), Mailer).serve_forever()
