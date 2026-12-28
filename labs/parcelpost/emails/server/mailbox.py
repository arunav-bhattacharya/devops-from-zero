#!/usr/bin/env python3
"""The practice mail server: port 25 takes emails, port 80 shows them.

It knows one user, parcelpost, with two passwords: the old one and the new one.
Each email stays in the memory of this program and goes nowhere."""
import base64
import email
import socketserver
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PASSWORDS = ["practice-mail-one", "practice-mail-two"]
INBOX = []


class Mail(socketserver.StreamRequestHandler):
    def reply(self, text):
        self.wfile.write(f"{text}\r\n".encode())

    def handle(self):
        ok = False
        self.reply("220 mail-new")
        while line := self.rfile.readline().decode().strip():
            word = line.split()[0].upper()
            if word == "EHLO":
                self.reply("250-mail-new\r\n250 AUTH PLAIN")
            elif word == "AUTH":
                secret = base64.b64decode(line.split()[2]).decode()
                ok = secret.split("\0")[2] in PASSWORDS
                self.reply("235 welcome" if ok else "535 wrong password")
            elif word == "DATA" and ok:
                self.reply("354 go on")
                text = b""
                while (part := self.rfile.readline()) not in (b".\r\n", b""):
                    text += part
                INBOX.append(email.message_from_bytes(text))
                self.reply("250 taken")
            elif word == "QUIT":
                return self.reply("221 bye")
            else:
                self.reply("250 ok" if ok else "530 log in first")


class Page(BaseHTTPRequestHandler):
    def do_GET(self):
        lines = [f"{m['To']}: {m['Subject']}  ({m['From'].split('@')[0]})"
                 for m in INBOX]
        self.send_response(200)
        self.end_headers()
        self.wfile.write(("\n".join(lines or ["No email"]) + "\n").encode())

    def log_message(self, *args):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


threading.Thread(target=Server(("", 25), Mail).serve_forever, daemon=True).start()
ThreadingHTTPServer(("", 80), Page).serve_forever()
