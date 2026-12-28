#!/usr/bin/env python3
"""The payment service of Parcelpost: GET / is the start page, POST /pay buys one label.

It reads its two files one time, when it starts. So a new file needs a restart."""
import configparser
import pathlib
import socket
import ssl
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import urllib3

FOLDER = pathlib.Path("/etc/parcelpost")
ME = socket.gethostname()

conf = configparser.ConfigParser()
conf.read(FOLDER / "payments.conf")
bank_url = conf["bank"]["url"]
seconds = conf["bank"].getfloat("timeout_seconds")

trust = ssl.create_default_context()
if (FOLDER / "bank-ca.crt").exists():
    trust.load_verify_locations(FOLDER / "bank-ca.crt")
bank = urllib3.PoolManager(ssl_context=trust, retries=False, timeout=seconds)


class Payments(BaseHTTPRequestHandler):
    def answer(self, status, text):
        body = f"{text}\n".encode()
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.answer(200, f"Parcelpost, server {ME}")

    def do_POST(self):
        try:
            paid = bank.request("POST", bank_url).status == 200
        except urllib3.exceptions.HTTPError as err:
            print("payment failed:", err)
            paid = False
        if paid:
            self.answer(200, f"Label paid      ({ME})")
        else:
            self.answer(502, f"Payment failed  ({ME})")

    def log_message(self, *args):
        pass


ThreadingHTTPServer(("", 8000), Payments).serve_forever()
