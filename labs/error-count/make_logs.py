"""Make the files of this lab: access.log, access.log.1 and events.jsonl.

    python3 make_logs.py

The files are the same on each computer, because the start number of the
random numbers is fixed. All addresses are from the ranges for examples.
"""
import json
import os
import random

ATTACKER, SCHOOL = "203.0.113.66", "198.51.100.20"
BROWSER = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/140.0"
PAGES = ["/", "/books", "/books/history", "/cart", "/search?q=atlas"]
LOST = ["/img/cover-1187.jpg", "/books/old-list", "/favicon.ico"]
rnd = random.Random(5)


def pick(items):
    return items[int(rnd.random() * len(items))]


def at(first, last):
    """A time between two hours of the day, in seconds."""
    return (first + rnd.random() * (last - first)) * 3600


def clock(sec):
    sec = int(sec)
    return f"{sec // 3600:02d}:{sec // 60 % 60:02d}:{sec % 60:02d}"


def row(sec, address, request, status, agent=BROWSER):
    size = 153 if status >= 400 else 900 + int(rnd.random() * 9000)
    return sec, address, request, status, size, agent


def write(name, day, rows):
    rows.sort(key=lambda r: r[0])
    with open(name, "w") as f:
        for sec, address, request, status, size, agent in rows:
            f.write(f'{address} - - [{day}:{clock(sec)} +0000] "{request} HTTP/1.1"'
                    f' {status} {size} "-" "{agent}"\n')


readers = [f"{net}.{n}" for net in ("192.0.2", "198.51.100", "203.0.113")
           for n in range(1, 255) if n % 5 and f"{net}.{n}" not in (ATTACKER, SCHOOL)]
rows, events = [], []


def reader_error(sec, address):
    if rnd.random() < 0.6:
        rows.append(row(sec, address, "POST /login", 401))
    else:
        rows.append(row(sec, address, "GET " + pick(LOST), 404))


def event(sec, kind, address, customer):
    request, status = ("POST /login", 303) if kind == "login" else ("POST /orders", 201)
    rows.append(row(sec, address, request, status))
    events.append((sec, {"time": clock(sec), "event": kind, "address": address,
                         "customer": customer}))


# The attacker guesses passwords two times in the night: 206 tries each time.
for start in (2.2, 3.6):
    for i in range(206):
        rows.append(row(start * 3600 + i * 0.4, ATTACKER, "POST /login", 401, "curl/8.5.0"))

# The night has only three other rows with an error.
reader_error(at(0.5, 2), readers[17])
reader_error(at(2.5, 3), readers[288])
reader_error(at(3, 3.5), readers[140])

# The school: many readers behind one address. Some of them forget a password.
for i in range(238):
    reader_error(at(8, 15), SCHOOL)
for i in range(200):
    event(at(8, 15), "login", SCHOOL, 3001 + i)
for i in range(31):
    event(at(9, 15), "order", SCHOOL, 3001 + i * 6)

# Eight busy addresses, and many readers with some errors each.
for address, count in zip(readers[30::60], (96, 83, 71, 64, 57, 49, 42, 36)):
    for i in range(count):
        reader_error(at(6, 24), address)
left = 1900 - len([r for r in rows if r[3] >= 400])
small = readers[5::4]
for i in range(left):
    reader_error(at(5, 24), small[int(rnd.random() ** 2 * len(small))])

# Normal customers: they sign in, and some of them order.
for i in range(900):
    address, customer = pick(readers), 4000 + i
    sec = at(5, 23)
    event(sec, "login", address, customer)
    if rnd.random() < 0.4:
        event(sec + 600, "order", address, customer)

# All other requests are good.
while len(rows) < 12400:
    rows.append(row(at(0, 24) if rnd.random() < 0.1 else at(6, 24),
                    pick(readers), "GET " + pick(PAGES), 200))

write("access.log", "30/Oct/2026", rows)
with open("events.jsonl", "w") as f:
    for _, e in sorted(events, key=lambda e: e[0]):
        f.write(json.dumps(e) + "\n")

# The log of the day before. Your user has no right to read it.
if os.path.exists("access.log.1"):
    os.chmod("access.log.1", 0o600)
write("access.log.1", "29/Oct/2026",
      [row(at(0, 24), pick(readers), "GET " + pick(PAGES), 200) for i in range(500)])
os.chmod("access.log.1", 0)
print("access.log, access.log.1 and events.jsonl are ready")
