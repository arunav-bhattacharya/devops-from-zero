"""The service parcel-track: a small web server that answers each request with its name."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

NAME = "parcel-track"


def answer(path):
    if path == "/ready":
        return 200, "ready\n"
    return 200, f"Hello from {NAME}\n"


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status, text = answer(self.path)
        self.send_response(status)
        self.end_headers()
        self.wfile.write(text.encode())


if __name__ == "__main__":
    ThreadingHTTPServer(("", 8000), Handler).serve_forever()
