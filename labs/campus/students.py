#!/usr/bin/env python3
"""Students who read the campus all day. Compose starts this script.

Each student opens the front page one time, the list one time, and ten entries. So 1 of 12 requests is the front page.
"""
import itertools
import threading
import time
import urllib.error
import urllib.request

# the service, its list, requests for each second
SERVICES = [("courses", "courses", 6), ("library", "books", 3), ("homework", "homework", 1.5)]


def get(url):
    try:
        urllib.request.urlopen(url, timeout=10).read()
    except (urllib.error.HTTPError, OSError):
        pass  # the service counts its own answers


def read(service, entries, rate):
    start = time.monotonic()
    for n in itertools.count():
        time.sleep(max(0, start + n / rate - time.monotonic()))
        page = ["/", f"/{entries}"][n % 12] if n % 12 < 2 else f"/{entries}/{n % 40 + 1}"
        threading.Thread(target=get, args=(f"http://{service}:8000{page}",), daemon=True).start()


for s in SERVICES:
    threading.Thread(target=read, args=s, daemon=True).start()
while True:
    time.sleep(3600)
