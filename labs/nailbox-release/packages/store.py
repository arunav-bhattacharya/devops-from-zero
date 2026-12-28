"""A small private store of Python packages, only for this lesson. Each request needs the token.

It has one private package, nailbox-prices. For each other name, it sends pip to the public store pypi.org.
"""
import base64
import hashlib
import io
import os
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

TOKEN = os.environ["TOKEN"]
LOGIN = "Basic " + base64.b64encode(f"build:{TOKEN}".encode()).decode()
WHEEL = "nailbox_prices-1.4.0-py3-none-any.whl"


def wheel():
    """A wheel is a zip file with the code and some lines about it."""
    info = "nailbox_prices-1.4.0.dist-info/"
    files = {
        "nailbox_prices.py": '"""The price rule of Nailbox. Only the company can read it."""\n\n\ndef price(list_price):\n    return list_price - 20\n',
        info + "METADATA": "Metadata-Version: 2.1\nName: nailbox-prices\nVersion: 1.4.0\n",
        info + "WHEEL": "Wheel-Version: 1.0\nGenerator: store\nRoot-Is-Purelib: true\nTag: py3-none-any\n",
    }
    files[info + "RECORD"] = "".join(f"{name},,\n" for name in [*files, info + "RECORD"])
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w") as z:
        for name, text in files.items():
            z.writestr(zipfile.ZipInfo(name), text)
    return out.getvalue()


DATA = wheel()
LINK = f'<a href="/files/{WHEEL}#sha256={hashlib.sha256(DATA).hexdigest()}">{WHEEL}</a>\n'.encode()


class Store(BaseHTTPRequestHandler):
    def send(self, code, body=b"", **headers):
        self.send_response(code)
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get("Authorization") != LOGIN:
            return self.send(401, b"wrong token\n", WWW_Authenticate='Basic realm="packages"')
        if self.path == "/files/" + WHEEL:
            return self.send(200, DATA, Content_Type="application/octet-stream")
        name = self.path.removeprefix("/simple/").strip("/")
        if name in ("", "nailbox-prices"):
            return self.send(200, LINK, Content_Type="text/html")
        self.send(302, Location=f"https://pypi.org/simple/{name}/")


ThreadingHTTPServer(("0.0.0.0", 8022), Store).serve_forever()
