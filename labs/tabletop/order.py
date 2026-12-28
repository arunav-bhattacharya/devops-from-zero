#!/usr/bin/env python3
"""The order app of Tabletop. It takes orders, and it says when it is ready."""
import os
import signal
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

START = float(os.environ.get("START", "10"))  # seconds until the menus of all cafes are read
LEAVE = float(os.environ.get("LEAVE", "5"))   # seconds in which a copy still answers after "please stop"
name = socket.gethostname()
ready = threading.Event()


class Orders(BaseHTTPRequestHandler):
    def do_GET(self):
        good = ready.is_set() and self.path in ("/order", "/ready")
        text = f"order taken by {name}\n" if self.path == "/order" and good else "yes\n" if good else "not now\n"
        self.send_response(200 if good else 503)
        self.end_headers()
        self.wfile.write(text.encode())

    def log_message(self, *args):
        pass


def read_menus():
    time.sleep(START)
    ready.set()
    print("the menus are read, orders can come", flush=True)


def leave(*args):
    # Kubernetes takes this copy off the list of the Service at the same moment.
    # The news needs a short time to reach each machine, so the copy answers a little longer.
    print("please stop: I finish my orders and leave", flush=True)
    threading.Timer(LEAVE, os._exit, [0]).start()


signal.signal(signal.SIGTERM, leave)
threading.Thread(target=read_menus, daemon=True).start()
print("orders 1.0 starts", flush=True)


class Server(ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


Server(("", 8000), Orders).serve_forever()
