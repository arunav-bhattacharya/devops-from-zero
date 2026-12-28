"""Ticketline, a small ticket shop. VERSION says which file changes a ticket: swap1.py or swap2.py.

POST /swap  with 4711    the guest with ticket 4711 gets a seat in the hall
GET  /line               how many lines to the database are free, and how many guests wait for one
"""
import importlib
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from psycopg_pool import ConnectionPool

LINES = int(os.environ["LINES"])
swap = importlib.import_module("swap" + os.environ["VERSION"]).swap
# psycopg reads PGHOST, PGUSER and the other settings itself. A guest waits for a line for 30 seconds at most
pool = ConnectionPool(min_size=LINES, max_size=LINES, timeout=30, open=True)


class Shop(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"               # a guest can use one connection for more than one request
    wbufsize = 4096                             # send each answer in one piece

    def answer(self, status, text):
        body = (text + "\n").encode()
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        now = pool.get_stats()
        self.answer(200, f"lines {now['pool_size']}, free {now['pool_available']}, guests who wait {now['requests_waiting']}")

    def do_POST(self):
        number = int(self.rfile.read(int(self.headers["Content-Length"])))
        try:
            seat, code = swap(pool, number)
            self.answer(200, f"ticket {number}: hall, seat {seat}, code {code}")
        except Exception as error:
            self.answer(500, f"error: {error}")

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 1024                   # so many guests can knock at the same time


pool.wait()
Server(("", 8000), Shop).serve_forever()
