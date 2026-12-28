"""A small store of Python packages, only for this lesson. It has one package, textfix, which is an invention.

Each line of published.txt is one version that everybody can get. For each other name, the store sends pip to the public store pypi.org.
"""
import hashlib
import io
import pathlib
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = pathlib.Path(__file__).parent


def wheel(version):
    """A wheel is a zip file with the code and some lines about it."""
    info = f"textfix-{version}.dist-info/"
    files = {
        "textfix.py": (HERE / f"textfix-{version}.py").read_text(),
        info + "METADATA": f"Metadata-Version: 2.1\nName: textfix\nVersion: {version}\n",
        info + "WHEEL": "Wheel-Version: 1.0\nGenerator: store\nRoot-Is-Purelib: true\nTag: py3-none-any\n",
    }
    files[info + "RECORD"] = "".join(f"{name},,\n" for name in [*files, info + "RECORD"])
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w") as z:
        for name, text in files.items():
            z.writestr(zipfile.ZipInfo(name), text)
    return out.getvalue()


def published():
    return {f"textfix-{v}-py3-none-any.whl": v for v in (HERE / "published.txt").read_text().split()}


class Store(BaseHTTPRequestHandler):
    def send(self, code, body=b"", **headers):
        self.send_response(code)
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_GET(self):
        path = self.path.strip("/")
        if path == "simple/textfix":
            links = [f'<a href="/files/{f}#sha256={hashlib.sha256(wheel(v)).hexdigest()}">{f}</a>\n' for f, v in published().items()]
            return self.send(200, "".join(links).encode(), Content_Type="text/html")
        if path.startswith("files/") and path[6:] in published():
            return self.send(200, wheel(published()[path[6:]]), Content_Type="application/octet-stream")
        if path.startswith("simple/"):
            return self.send(302, Location=f"https://pypi.org/{path}/")
        self.send(404)

    do_HEAD = do_GET


ThreadingHTTPServer(("0.0.0.0", 8063), Store).serve_forever()
