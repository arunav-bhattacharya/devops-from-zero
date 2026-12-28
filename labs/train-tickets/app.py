"""Train Tickets, a small shop for practice.

An order goes through three steps: take the payment, make the ticket, save.
Each step writes one line of JSON, so a program can read the log.
The file payments.txt stands for the payment service. No real money moves.
"""
import json
import os
import pathlib
import signal
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "1.4")
SEND_KEY = os.environ.get("PAYMENT_KEY", "no") == "yes"
TICKET_SECONDS = float(os.environ.get("TICKET_SECONDS", "20"))
DATA = pathlib.Path("/data")
ORDERS = DATA / "orders"
PAYMENTS = DATA / "payments.txt"


def log(event, message, **fields):
    line = {"level": "INFO", "event": event, "message": message, **fields}
    print(json.dumps({**line, "version": VERSION}), flush=True)


def pay(order, amount):
    """The payment service. It knows an old payment only by its key."""
    known = PAYMENTS.read_text().split() if PAYMENTS.exists() else []
    if SEND_KEY and f"key={order}" in known:
        return False
    with PAYMENTS.open("a") as f:
        key = f" key={order}" if SEND_KEY else ""
        f.write(f"order {order}: {amount:.2f} euros{key}\n")
    return True


def work(order, amount):
    if pay(order, amount):
        log("payment taken", f"Payment for order {order} is done",
            order=order, amount=amount)
    else:
        log("payment known", f"Order {order} has its payment already",
            order=order, amount=amount)
    time.sleep(TICKET_SECONDS)  # makes the ticket: long, for practice
    save(order, amount, "done")
    log("order saved", f"Order {order} has its ticket", order=order)


def save(order, amount, status):
    text = json.dumps({"amount": amount, "status": status})
    (ORDERS / f"{order}.json").write_text(text)


def start(order, amount):
    threading.Thread(target=work, args=(order, amount), daemon=True).start()


class Shop(BaseHTTPRequestHandler):
    def do_POST(self):
        order = self.path.removeprefix("/orders/")
        size = int(self.headers.get("Content-Length", 0))
        name, _, value = self.rfile.read(size).decode().partition("=")
        ok = order.isdigit() and name == "amount"
        ok = ok and value.replace(".", "", 1).isdigit()
        if ok:
            save(order, float(value), "open")
            log("order received", f"Order {order} is new", order=order)
            start(order, float(value))
        self.send_response(202 if ok else 400)
        self.end_headers()
        answer = f"order {order}: accepted" if ok else "wrong order"
        self.wfile.write(f"{answer}\n".encode())

    def log_message(self, *args):
        pass  # no second log line for each request


if __name__ == "__main__":
    ORDERS.mkdir(parents=True, exist_ok=True)
    # Docker says stop: the program ends at once, also in the middle of work.
    signal.signal(signal.SIGTERM, lambda *_: os._exit(143))
    log("app started", f"Train Tickets {VERSION} is ready")
    for file in sorted(ORDERS.glob("*.json")):
        old = json.loads(file.read_text())
        if old["status"] == "open":
            log("order open", f"Order {file.stem} is not complete, start again",
                order=file.stem)
            start(file.stem, old["amount"])
    ThreadingHTTPServer(("", 8000), Shop).serve_forever()
