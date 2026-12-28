"""Asks both copies of Wheelaway for the code of booking 2, as the phone of a customer does.

python3 look.py              for one second, five times
python3 look.py 20           for 20 seconds, and it shows the slowest answer
python3 look.py 20 change    the same, but customers change their codes: a different booking each time
"""
import random
import sys
import threading
import time
import urllib.error
import urllib.request

SECONDS = float(sys.argv[1]) if len(sys.argv) > 1 else 1
CHANGE = "change" in sys.argv


def ask(port):
    number, data, method = 2, None, "GET"
    if CHANGE:                          # one of the example bookings of fill.sql
        number, data, method = random.randint(1001, 2001000), b"1234", "PUT"
    request = urllib.request.Request(f"http://localhost:{port}/code/{number}", data, method=method)
    try:
        with urllib.request.urlopen(request, timeout=120) as answer:
            return answer.headers["Version"], answer.read().decode().strip(), True
    except urllib.error.HTTPError as error:
        return error.headers["Version"], error.read().decode().strip(), False


def watch(name, port, lines):
    version = answer = fault = "none"
    good = asked = slowest = 0
    end = time.time() + SECONDS
    while time.time() < end:
        start = time.time()
        try:
            version, text, fine = ask(port)
        except OSError:                 # this copy starts again. Real customers go to another copy now
            time.sleep(0.2)
            continue
        slowest = max(slowest, time.time() - start)
        asked += 1
        good += fine
        answer, fault = (text, fault) if fine else (answer, text)
        time.sleep(max(0, 0.2 - (time.time() - start)))
    line = f"{name} copy, version {version}: {good} of {asked} good, {answer if good == asked else fault}"
    lines[name] = line + (f", slowest {slowest:.2f} s" if SECONDS > 1 else "")


lines = {}
copies = [threading.Thread(target=watch, args=(name, port, lines))
          for name, port in (("old", 8001), ("new", 8002))]
for copy in copies:
    copy.start()
for copy in copies:
    copy.join()
print(lines["old"])
print(lines["new"])
