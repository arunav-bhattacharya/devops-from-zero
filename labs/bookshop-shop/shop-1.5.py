"""The shop app of Bookshop, version 1.5: it sells signed books, and it has a page for each health check."""
import os, signal, socket, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = os.environ.get("VERSION", "dev")
BASKET = os.environ.get("BASKET_HOST", "basket")
START = float(os.environ.get("START_SECONDS", "3"))       # stands for a slow start
PICTURE = 4_000_000                                       # bytes that one open page holds: the large picture of the book
CLOSED = "/tmp/closed"                                    # close.py makes this file


def basket(command):
    """Send one command to the basket (Redis), and return its answer."""
    with socket.create_connection((BASKET, 6379), timeout=0.8) as c:
        c.sendall(command.encode() + b"\r\n")
        return c.recv(100).decode().strip()


def signed_book():
    """One page of the sale. It takes some memory, some work of the processor, and one second."""
    picture = b"x" * PICTURE                              # the memory stays in use until the page is complete
    end = time.thread_time() + 0.003                      # 3 ms of work for the processor
    while time.thread_time() < end:
        pass
    time.sleep(1)                                         # stands for the slow line to the phone of the customer
    return f"Signed novel, 40 euros ({len(picture) // 1_000_000} MB picture)"


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            if self.path == "/healthz":                   # alive? It asks nobody else
                self.answer(200, "alive")
            elif self.path == "/readyz":                  # can this copy take customers now?
                if os.path.exists(CLOSED):
                    self.answer(503, "not ready: closed for a moment")
                else:
                    basket("PING")
                    self.answer(200, "ready")
            elif self.path == "/signed-book":
                self.answer(200, signed_book())
            else:
                self.answer(200, f"Bookshop {VERSION}")
        except (BrokenPipeError, ConnectionResetError):   # the customer has gone
            pass
        except OSError as fault:
            print(f"no basket at {BASKET}: {fault}", flush=True)
            self.answer(503, "not ready: no basket")

    def answer(self, code, text):
        self.send_response(code)
        self.send_header("X-Copy", socket.gethostname())
        self.end_headers()
        self.wfile.write(text.encode() + b"\n")

    def log_message(self, form, *args):
        if self.path not in ("/readyz", "/healthz", "/signed-book"):
            print(self.path, args[1], flush=True)


class Server(ThreadingHTTPServer):
    request_queue_size = 512                              # customers that can wait at the door


def stop(*_):                                             # finish the last requests first
    threading.Timer(3, os._exit, [0]).start()


def hang(*_):                                             # stuck.py sends this signal: the app takes no new request
    print("the shop is stuck", flush=True)
    time.sleep(3600)


signal.signal(signal.SIGTERM, stop)
signal.signal(signal.SIGUSR1, hang)
print(f"shop {VERSION} starts", flush=True)
time.sleep(START)
print("the shop listens on port 8000", flush=True)
Server(("", 8000), Shop).serve_forever()
