#!/usr/bin/env python3
"""The mail service of Parcelpost: POST /parcel takes a parcel and writes an email.

Each email waits as a file in the queue. The service tries to send the queue
every three seconds, and it removes a file only after the mail server took it.
It reads its settings one time, when it starts."""
import os
import pathlib
import smtplib
import socket
import threading
import time
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

QUEUE = pathlib.Path("/var/lib/mailer")
ME = socket.gethostname()
HOST, PORT = os.environ["MAIL_HOST"], int(os.environ["MAIL_PORT"])
SECONDS = float(os.environ["MAIL_TIMEOUT"])
SENDER, PASSWORD = os.environ["MAIL_SENDER"], os.environ["MAIL_PASSWORD"]


def send(file):
    name, number = file.read_text().split()
    mail = EmailMessage()
    mail["From"] = f"{SENDER}@parcelpost.example"
    mail["To"] = f"{name.lower()}@customer.example"
    mail["Subject"] = f"Your tracking number is {number}"
    mail.set_content(f"{name}, your parcel is on its way: {number}")
    with smtplib.SMTP(HOST, PORT, SENDER, SECONDS) as server:
        server.login("parcelpost", PASSWORD)
        server.send_message(mail)


def work():
    while True:
        for file in sorted(QUEUE.glob("*.mail")):
            try:
                send(file)
                file.unlink()
                print("sent:", file.name)
            except (OSError, smtplib.SMTPException) as err:
                print(f"{file.name} waits, {HOST}: {err}")
                break
        time.sleep(3)


class Parcels(BaseHTTPRequestHandler):
    def answer(self, text):
        body = f"{text}\n".encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.answer(f"Parcelpost, server {ME}")

    def do_POST(self):
        size = int(self.headers["Content-Length"])
        form = parse_qs(self.rfile.read(size).decode())
        name, number = form["name"][0], form["number"][0]
        new = QUEUE / f"{number}.new"
        new.write_text(f"{name} {number}")
        new.rename(QUEUE / f"{number}.mail")
        self.answer(f"{name}: parcel taken  ({ME})")

    def log_message(self, *args):
        pass


threading.Thread(target=work, daemon=True).start()
ThreadingHTTPServer(("", 8000), Parcels).serve_forever()
