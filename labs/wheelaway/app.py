"""Wheelaway, a small app for rental cars. VERSION says which file of versions/ it uses.

GET  /code/2             the code of the key box for booking 2
POST /code/4  with 7230  save the new booking 4
PUT  /code/4  with 9052  booking 4 gets a different car, so it gets a different code
"""
import importlib
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import psycopg

VERSION = os.environ["VERSION"]
SQL = importlib.import_module(f"versions.v{VERSION}")


class App(BaseHTTPRequestHandler):
    def answer(self, status, text):
        body = (text + "\n").encode()
        self.send_response(status)
        self.send_header("Version", VERSION)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def ask(self, question):
        if self.path == "/health":
            return self.answer(200, "ok")
        number = int(self.path.rsplit("/", 1)[-1])
        size = int(self.headers.get("Content-Length") or 0)
        values = {"number": number, "code": self.rfile.read(size).decode()}
        try:
            # psycopg reads PGHOST, PGUSER and the other settings itself
            with psycopg.connect(autocommit=True) as db:
                result = db.execute(question, values)
                row = result.fetchone() if result.description else ["saved"]
            self.answer(200, str(row[0]) if row else "no booking")
        except psycopg.Error as error:
            self.answer(500, "error: " + str(error).splitlines()[0])

    def do_GET(self):
        self.ask(SQL.READ)

    def do_POST(self):
        self.ask(SQL.SAVE)

    def do_PUT(self):
        self.ask(SQL.CHANGE)

    def log_message(self, *args):
        pass


ThreadingHTTPServer(("", 8000), App).serve_forever()
