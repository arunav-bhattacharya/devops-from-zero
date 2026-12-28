"""The shop app of Bookshop for the lesson about Helm. One copy completes two orders in a second, one after the other."""
import os, queue, signal, socket, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "dev")
TEXT = os.environ.get("TEXT", "Welcome")                  # the line at the top of the page
ORDER_SECONDS = 0.5                                       # stands for the work of one order
line = queue.Queue()                                      # the orders that wait in this copy


def work():
    """Take the orders in the order in which they came, one at a time."""
    while True:
        done = line.get()
        time.sleep(ORDER_SECONDS)
        done.set()


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/order":
            done = threading.Event()
            line.put(done)
            done.wait()
            self.answer(f"Ordered: a book about roses ({socket.gethostname()})")
        elif self.path == "/readyz":
            self.answer("ready")
        else:
            self.answer(f"Bookshop {VERSION}: {TEXT}")

    def answer(self, text):
        try:
            self.send_response(200)
            self.end_headers()
            self.wfile.write(text.encode() + b"\n")
        except (BrokenPipeError, ConnectionResetError):   # the customer has gone
            pass

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 512


def stop(*_):                                             # finish the last requests first
    threading.Timer(3, os._exit, [0]).start()


signal.signal(signal.SIGTERM, stop)
threading.Thread(target=work, daemon=True).start()
print(f"shop {VERSION} listens on port 8000", flush=True)
Server(("", 8000), Shop).serve_forever()
