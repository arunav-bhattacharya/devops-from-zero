"""The booking page of Clinic Booking. It asks the calendar for a free time.

The address of the calendar is a setting: CALENDAR_URL. The page reads it one time, at its start.
"""
import os
import signal
import sys
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "?")
CALENDAR = os.environ.get("CALENDAR_URL", "")


def book():
    try:
        with urllib.request.urlopen(CALENDAR + "/free", timeout=3) as answer:
            return 200, "Visit booked: " + answer.read().decode()
    except (OSError, ValueError) as fault:
        print(f"no calendar at {CALENDAR}: {fault}")
        return 502, "Page error: no calendar"


class Page(BaseHTTPRequestHandler):
    def do_GET(self):
        # /health says only that this program answers. It does not ask the calendar.
        code, text = (200, "ok") if self.path == "/health" else book()
        self.send_response(code)
        self.end_headers()
        self.wfile.write((text + "\n").encode())

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    def handle_error(self, *args):
        pass  # a caller went away before the answer


signal.signal(signal.SIGTERM, lambda *args: sys.exit(0))
print(f"booking page {VERSION}, calendar: {CALENDAR}")
Server(("", 8000), Page).serve_forever()
