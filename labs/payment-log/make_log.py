#!/usr/bin/env python3
"""Make the logs of the practice shop "Bookshop". The logs are the same each time.

    python3 make_log.py             make the folder bookshop with its log files
    python3 make_log.py --new-key   do the work of the service after Max gives it a new key: write 5 new lines

The service does not exist. This script writes the lines that such a service writes.
"""
import os
import random
import sys
import time
from datetime import datetime, timedelta
from pathlib import Path

LINES = 48_000
DAY = datetime(2026, 11, 27)
OUT = Path(__file__).resolve().parent / "bookshop"
LOG = OUT / "payments.log"
rng = random.Random(5521)          # a fixed seed: the same "random" numbers each time
events = []                        # (second of the day, text of the line)


def at(h, m, s=0):
    return h * 3600 + m * 60 + s


def add(second, level, text):
    events.append((second, f"{level} payments {text}"))


def number(low, high):
    return low + int(rng.random() * (high - low + 1))


def line(second, text):
    return f"{DAY + timedelta(seconds=second):%Y-%m-%d %H:%M:%S} {text}"


def good_order(second, order, euro, slow):
    add(second, "INFO", f"order={order} received: {euro} EUR")
    add(second + 1, "INFO", f"order={order} sent to the bank")
    wait = number(1500, 2900) if slow else number(180, 700)
    if slow:
        add(second + 2, "WARN", f"bank is slow: {wait} ms")
    add(second + 2, "INFO", f"order={order} bank says yes in {wait} ms")
    add(second + 2, "INFO", f"order={order} paid: {euro} EUR")
    add(second + 4, "INFO", f"order={order} receipt sent")


def euro():
    return f"{number(6, 89)}.{('00', '50', '90', '95')[number(0, 3)]}"


def make_payments():
    start, stop, end = at(6, 0), at(22, 0, 3), at(24, 12)
    # 1. Lines that come all day, also when nobody can pay
    for s in range(start, end + 1, 4):
        add(s, "INFO", "health check ok")
    for s in range(start, end + 1, 30):
        add(s, "INFO", f"disk {number(40, 43)} percent used")
    queue = list(range(start, end + 1, 10))

    # 2. Two short problems in the daytime. The second try was good
    add(at(11, 17, 42), "WARN", "bank timeout: 3000 ms, second try")
    add(at(16, 5, 9), "WARN", "bank timeout: 3000 ms, second try")

    # 3. Ten in the evening: the key of the bank expires, and the service stops all payments by its own rule
    add(stop, "WARN", "bank login refused: key expired")
    add(stop, "INFO", "all payments stopped")
    first_call = at(22, 8, 7)                            # order 5521, the customer of the story
    late = sorted({number(at(22, 0, 40), at(22, 7, 50)) for _ in range(11)}) + [first_call]
    late += sorted({number(at(22, 8, 30), at(24, 11, 30)) for _ in range(135)})
    trigger = 5521 - late.index(first_call) - 1
    add(stop - 1, "INFO", f"order={trigger} received: 18.50 EUR")
    add(stop, "INFO", f"order={trigger} not started: payments stopped")
    for i, s in enumerate(late):
        order = trigger + 1 + i
        add(s, "INFO", f"order={order} received: {'24.90' if order == 5521 else euro()} EUR")
        add(s, "INFO", f"order={order} not started: payments stopped")
        if order == 5521 or rng.random() < 0.3:          # some customers try two times
            add(s + 95, "INFO", f"order={order} not started: payments stopped")

    # 4. The good orders of the day fill the log up to 48,000 lines
    left = LINES - len(events) - len(queue)
    slow = 40 + (left - 40) % 5
    count = (left - slow) // 5
    seconds = sorted(number(start + 3, at(21, 59, 40)) for _ in range(count - 1)) + [at(21, 59, 59)]
    slow_ones = set(rng.sample(range(count - 1), slow))
    first = trigger - count
    for i, s in enumerate(seconds):
        good_order(s, first + i, euro(), i in slow_ones)
    paid = sorted(s for s, text in events if " paid: " in text)
    done = 0
    for s in queue:
        while done < len(paid) and paid[done] <= s:
            done += 1
        add(s, "INFO", f"queue: 0 waiting, {1300 + done} done")
    events.sort(key=lambda e: e[0])                      # the sort keeps the order of lines in the same second
    assert len(events) == LINES
    LOG.write_text("".join(line(s, text) + "\n" for s, text in events))


def make_others():
    """Small logs of the other parts of the shop. Their age is what find looks at."""
    def write(name, hours_old, texts):
        p = OUT / name
        p.parent.mkdir(exist_ok=True)
        p.write_text("".join(t + "\n" for t in texts))
        t = time.time() - hours_old * 3600
        os.utime(p, (t, t))
    write("shop.log", 0.1, [line(at(22, 8, 7), "INFO shop order=5521 goes to payments"),
                            line(at(22, 8, 8), "INFO shop order=5521 page: please try again later"),
                            line(at(24, 6), "INFO shop health check ok")])
    write("mail.log", 9, [line(at(15, 2, 11), "INFO mail newsletter sent: 1204 customers")])
    write("stock.log", 26, [line(at(-2, 0), "INFO stock count finished: 9310 books")])
    write("old/payments-1126.log", 27, [line(at(-2, 59, 58), "INFO payments health check ok")])


def new_key():
    if not LOG.exists():
        sys.exit("no log: run python3 make_log.py first")
    second = at(24, 13)
    for wait, text in ((1, "INFO payments bank login ok"), (0, "INFO payments all payments open again"),
                       (2, "INFO payments order=5521 sent to the bank"), (1, "INFO payments order=5521 bank says yes in 398 ms"),
                       (0, "INFO payments order=5521 paid: 24.90 EUR")):
        time.sleep(wait)
        second += wait
        with LOG.open("a") as f:
            f.write(line(second, text) + "\n")


if __name__ == "__main__":
    if sys.argv[1:] == ["--new-key"]:
        new_key()
    elif sys.argv[1:]:
        sys.exit(__doc__)
    else:
        OUT.mkdir(exist_ok=True)
        make_payments()
        make_others()
        print(f"made {LOG.relative_to(OUT.parent)}: {LINES} lines")
