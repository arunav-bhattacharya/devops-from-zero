#!/usr/bin/env python3
"""Students who use the campus all day: ten requests each second. Compose starts this script.

courses gets 6 of them, library 3, homework 1. Nine of ten requests to homework hand in a file.
"""
import itertools
import threading
import time
import urllib.error
import urllib.request


def ask(url, data=None):
    try:
        urllib.request.urlopen(url, data=data, timeout=10).read()
    except (urllib.error.HTTPError, OSError):
        pass  # the service writes its own line


def student(service, rate):
    start = time.monotonic()
    for n in itertools.count():
        time.sleep(max(0, start + n / rate - time.monotonic()))
        url, data = f"http://{service}:8000/page/{n % 40 + 1}", None
        if n % 10 == 0:
            url = f"http://{service}:8000/"
        elif service == "homework":
            url, data = f"http://homework:8000/hand-in?student={2000 + n % 1000}", b""  # POST
        threading.Thread(target=ask, args=(url, data), daemon=True).start()


for name, rate in (("courses", 6), ("library", 3), ("homework", 1)):
    threading.Thread(target=student, args=(name, rate), daemon=True).start()
while True:
    time.sleep(3600)
