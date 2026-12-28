"""The clean-up job of the ticket service. It deletes old shopping carts.
Each worker needs a connection to the store while it works."""
import json
import os
import threading
import time

from shop import log

PIECE = int(os.environ.get("PIECE", "0"))  # carts in one piece, 0: all
WORKERS = int(os.environ.get("WORKERS", "4"))


def ask(line, *command):
    line.send_command(*command)
    return line.read_response()


def clean(pool, names):
    size = PIECE or len(names) or 1
    for i in range(0, len(names), size):
        line = pool.get_connection()       # take a connection
        try:
            for name in names[i:i + size]:
                cart = json.loads(ask(line, "GET", name))
                if cart["days"] > 30:
                    ask(line, "DEL", name)
        finally:
            pool.release(line)             # give it back


def job(pool):
    start = time.monotonic()
    line = pool.get_connection()
    names = ask(line, "KEYS", "cart:*")
    pool.release(line)
    log("clean-up started", carts=len(names))
    workers = [threading.Thread(target=clean, args=(pool, names[n::WORKERS]))
               for n in range(WORKERS)]
    for w in workers:
        w.start()
    for w in workers:
        w.join()
    log("clean-up done", ms=round((time.monotonic() - start) * 1000))


def start(pool):
    threading.Thread(target=job, args=(pool,), daemon=True).start()
