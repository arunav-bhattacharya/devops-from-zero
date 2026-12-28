"""Train Tickets 2.0, a small shop for practice. It sells one train.

Each Pod keeps its own list of the sold seats in its memory. This is the
fault of the story: two Pods can sell the same seat.
"""
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "2.0")
COACH = {row: "A" if row <= 10 else "B" for row in range(1, 21)}
sold = {}


def log(event, message, **fields):
    line = {"level": "INFO", "event": event, "message": message, **fields}
    print(json.dumps({**line, "version": VERSION}), flush=True)


def sell(order, seat):
    coach = COACH[int(seat[:-1])]
    if seat in sold:
        log("seat refused", f"Seat {seat} is not free",
            order=order, seat=seat, coach=coach)
        return 409, f"seat {seat} is not free"
    sold[seat] = order
    log("seat sold", f"Order {order} has seat {seat}",
        order=order, seat=seat, coach=coach)
    return 201, f"seat {seat} is yours"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        self.answer(200, "ready")

    def do_POST(self):
        order = self.path.removeprefix("/orders/")
        size = int(self.headers.get("Content-Length", 0))
        seat = self.rfile.read(size).decode().removeprefix("seat=")
        try:
            code, text = sell(order, seat)
        except Exception:
            traceback.print_exc()       # one error, many lines
            code, text = 500, "error"
        self.answer(code, f"order {order}: {text}")

    def answer(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(f"{text}\n".encode())

    def log_message(self, *args):
        pass  # no second log line for each request


if __name__ == "__main__":
    log("app started", f"Train Tickets {VERSION} is ready")
    ThreadingHTTPServer(("", 8000), Shop).serve_forever()
