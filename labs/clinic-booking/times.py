"""The calendar of the clinic: it always gives the same free time."""
import signal
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer


class Calendar(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"13 January, 09:30")

    def log_message(self, *args):
        pass


signal.signal(signal.SIGTERM, lambda *args: sys.exit(0))
HTTPServer(("", 8000), Calendar).serve_forever()
