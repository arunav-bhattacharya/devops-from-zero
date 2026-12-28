"""The shop with a flag. The flag says which customers see the button "Pay by invoice"."""
import json, pathlib, uuid, zlib
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = pathlib.Path(__file__).parent
INVOICE = '<button id="invoice">Pay by invoice</button>'


def flag_on(name, visitor):
    flags = json.loads((HERE / "flags/flags.json").read_text())
    place = zlib.crc32(f"{name} {visitor}".encode()) % 100      # 0 to 99
    return place < flags.get(name, 0)                           # no such flag: off


class Shop(BaseHTTPRequestHandler):
    def answer(self, status, text, headers={}):
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        for name, value in headers.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(text.encode())

    def visitor(self):
        cookie = SimpleCookie(self.headers["Cookie"] or "").get("visitor")
        return cookie.value if cookie else None

    def do_GET(self):
        if self.path == "/health":
            return self.answer(200, "ok\n")
        known = self.visitor()
        visitor = known or uuid.uuid4().hex
        button = ""
        if flag_on("pay-by-invoice", visitor):
            button = INVOICE
        text = (HERE / "pages/pay-flag.html").read_text()
        text = text.replace("{{number}}", str(uuid.uuid4())).replace("{{invoice}}", button)
        cookie = f"visitor={visitor}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax"
        self.answer(200, text, {} if known else {"Set-Cookie": cookie})
        self.log(visitor)

    def do_POST(self):
        self.answer(200, "Lamp is paid\n")
        self.log(self.visitor() or "nobody")

    def log(self, visitor):
        group = "on" if flag_on("pay-by-invoice", visitor) else "off"
        print(json.dumps({"visitor": visitor, "group": group, "method": self.command, "path": self.path,
                          "status": 200, "browser": self.headers["User-Agent"]}), flush=True)

    def log_message(self, form, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 128


Server(("", 8000), Shop).serve_forever()
