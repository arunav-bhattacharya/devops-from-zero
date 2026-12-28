"""Practice Desk, the smallest version: one page that says which server answers."""
import os
import socket

from flask import Flask

app = Flask(__name__)


@app.get("/")
def home():
    return {"app": "Practice Desk", "status": "ok", "server": socket.gethostname(), "user": os.environ.get("USER", "?")}
