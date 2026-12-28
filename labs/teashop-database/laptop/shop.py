#!/usr/bin/env python3
"""The shop: it sends one order each 0.2 seconds to the database teashop-db, and says what it feels.

python shop.py 20                20 seconds. After an error, it opens a new connection and sends the same order again
python shop.py 20 --keep         it keeps its first connection, also after an error
python shop.py 20 --new-number   the repeated order gets a new number, so the table cannot see that it is the same one
python shop.py 20 --no-limit     it waits for an answer with no limit
"""
import itertools
import sys
import time

import psycopg

SECONDS = float(sys.argv[1]) if len(sys.argv) > 1 else 20
KEEP, NEW_NUMBER, NO_LIMIT = (o in sys.argv for o in ("--keep", "--new-number", "--no-limit"))
TEAS = itertools.cycle(["Assam", "Sencha", "Rooibos", "Earl Grey"])
# A number that comes a second time changes nothing.
SAVE = "INSERT INTO orders VALUES (%s, %s) ON CONFLICT (number) DO NOTHING"
# After 5 seconds of silence, give up. The first line is for a message that nobody confirms, the second one for an answer that does not come.
LIMIT = {} if NO_LIMIT else dict(
    tcp_user_timeout=5000,
    keepalives_idle=2, keepalives_interval=1, keepalives_count=3)


def connect():
    db = psycopg.connect(autocommit=True, **LIMIT)
    print(f"connected: teashop-db is {db.info.hostaddr}", flush=True)
    return db


def rows():
    return db.execute("SELECT count(*) FROM orders").fetchone()[0]


try:
    db = connect()
except psycopg.Error as error:
    sys.exit(f"no database behind the name teashop-db: {error}")
number, before = db.execute("SELECT max(number) FROM orders").fetchone()[0], rows()
begin = time.time()
good, failed, twice, longest, told = [], 0, 0, 0, False
while time.time() - begin < SECONDS:
    number, tea, asked = number + 1, next(TEAS), time.time()
    while True:
        try:
            if db is None:
                db = connect()
            if db.execute(SAVE, (number, tea)).rowcount == 0:
                twice += 1
                print(f"order {number} was there already", flush=True)
            good.append(number)
            break
        except psycopg.Error as error:
            if not told:
                print(f"order {number}: {str(error).splitlines()[0][:80]}", flush=True)
                told = True
            if KEEP:
                failed += 1
                break
            db = None
            number += NEW_NUMBER
            time.sleep(0.5)
    longest = max(longest, time.time() - asked)
    time.sleep(0.2)

if KEEP:
    print(f"{len(good)} orders saved, {failed} orders lost")
    sys.exit()
there = {n for (n,) in db.execute("SELECT number FROM orders")}
print(f"{len(good)} orders sent, {len(set(good) - there)} lost, {rows() - before} new rows in the table")
print(f"the longest wait of an order: {longest:.1f} s")
