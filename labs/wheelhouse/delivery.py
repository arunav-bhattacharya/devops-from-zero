"""The delivery service: it tells the delivery day of an order."""
import json, os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen

COPY, TIMETABLE = os.environ["COPY"], os.environ["TIMETABLE_URL"]


class Delivery(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            body = "ok\n"        # it does not look at the timetable
        else:
            day = urlopen(TIMETABLE).read().decode().strip()
            body = json.dumps({"copy": COPY, "day": day}) + "\n"
        self.send_response(200)
        self.end_headers()
        self.wfile.write(body.encode())

    def log_message(self, form, *args):
        if self.path != "/health":
            print(f"copy {COPY} answered {self.path}", flush=True)


class Server(ThreadingHTTPServer):
    def handle_error(self, request, address):
        print(f"copy {COPY}: the caller went away", flush=True)


Server(("", 8000), Delivery).serve_forever()
