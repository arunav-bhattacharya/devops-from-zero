"""A small Git server with one empty repository, booking.git. Each person can read and write it.

It gives each request to `git http-backend`, a program that comes with Git. If HOOK is set, the server
sends a message to this address after each push, in the form that GitHub uses (a webhook).
"""
import json
import os
import signal
import ssl
import subprocess
import sys
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT = "/srv/git"
REPO = ROOT + "/booking.git"
HOOK = os.environ.get("HOOK")
URL = os.environ.get("URL", "http://clinic-git:8000/booking")


def git(*args):
    return subprocess.run(["git", "-C", REPO, *args], capture_output=True, text=True, check=True).stdout.strip()


def tell(old, new):
    body = {"ref": "refs/heads/main", "before": old, "after": new, "commits": [],
            "repository": {"html_url": URL, "default_branch": "main"}}
    head = {"Content-Type": "application/json", "X-GitHub-Event": "push"}
    request = urllib.request.Request(HOOK, json.dumps(body).encode(), head)
    try:
        # The practice cluster has a certificate that it made itself, so there is no check here.
        with urllib.request.urlopen(request, timeout=10, context=ssl._create_unverified_context()) as answer:
            print("webhook:", answer.status)
    except OSError as fault:
        print("webhook:", fault)


def main_commit():
    try:
        return git("rev-parse", "--verify", "-q", "refs/heads/main")
    except subprocess.CalledProcessError:
        return "0" * 40


class Git(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def body(self):
        if self.headers.get("Transfer-Encoding") != "chunked":
            return self.rfile.read(int(self.headers.get("Content-Length") or 0))
        data = b""
        while size := int(self.rfile.readline().split(b";")[0], 16):
            data += self.rfile.read(size)
            self.rfile.readline()
        self.rfile.readline()
        return data

    def answer(self):
        data, before = self.body(), main_commit()
        path, _, query = self.path.partition("?")
        env = {**os.environ, "GIT_PROJECT_ROOT": ROOT, "GIT_HTTP_EXPORT_ALL": "1", "PATH_INFO": path,
               "QUERY_STRING": query, "REQUEST_METHOD": self.command, "CONTENT_LENGTH": str(len(data)),
               "CONTENT_TYPE": self.headers.get("Content-Type", ""),
               "HTTP_CONTENT_ENCODING": self.headers.get("Content-Encoding", ""),
               "HTTP_GIT_PROTOCOL": self.headers.get("Git-Protocol", "")}
        out = subprocess.run(["git", "http-backend"], input=data, env=env, stdout=subprocess.PIPE).stdout
        head, _, content = out.partition(b"\r\n\r\n")
        fields = [line.split(": ", 1) for line in head.decode().split("\r\n") if ": " in line]
        self.send_response(next((int(v.split()[0]) for k, v in fields if k == "Status"), 200))
        for key, value in fields:
            if key != "Status":
                self.send_header(key, value)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)
        after = main_commit()
        if HOOK and after != before:
            tell(before, after)

    do_GET = do_POST = answer

    def log_message(self, *args):
        pass


if not os.path.exists(REPO):
    subprocess.run(["git", "init", "-q", "--bare", "-b", "main", REPO], check=True)
    git("config", "http.receivepack", "true")
signal.signal(signal.SIGTERM, lambda *args: sys.exit(0))
print("Git server with booking.git")
ThreadingHTTPServer(("", 8000), Git).serve_forever()
