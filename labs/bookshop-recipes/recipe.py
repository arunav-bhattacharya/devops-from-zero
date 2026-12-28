#!/usr/bin/env python3
"""The recipe page of Bookshop. A copy is ready two seconds after its start."""
import socket
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

name = socket.gethostname()


class Recipes(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f"tomato tart, from {name}\n".encode())

    def log_message(self, *args):
        pass


time.sleep(2)  # the app loads its recipes
ThreadingHTTPServer(("", 8000), Recipes).serve_forever()
