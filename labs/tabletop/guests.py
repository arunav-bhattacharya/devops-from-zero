#!/usr/bin/env python3
"""Guests who order all the time: five orders each second. It counts the lost ones.

python3 guests.py 60      for 60 seconds. Ctrl+C ends it earlier.
Each sign is one second:  . all orders got an answer    X at least one order was lost
"""
import sys
import threading
import time
import urllib.request

seconds = int(sys.argv[1]) if len(sys.argv) > 1 else 60
URL = "http://127.0.0.1:8078/order"
EACH_SECOND = 5
good, lost = [0] * seconds, [0] * seconds


def order(second):
    try:
        with urllib.request.urlopen(URL, timeout=2) as answer:
            answer.read()
        good[second] += 1
    except Exception:  # an error, or no answer after two seconds: the guest gets no lunch
        lost[second] += 1


def show(second):
    print("X" if lost[second] else ".", end="\n" if second % 60 == 59 else "", flush=True)


begin, threads, done = time.monotonic(), [], 0
try:
    for n in range(seconds * EACH_SECOND):
        time.sleep(max(0, begin + n / EACH_SECOND - time.monotonic()))
        second = n // EACH_SECOND
        threads.append(threading.Thread(target=order, args=(second,)))
        threads[-1].start()
        while done < second - 2:  # after two seconds, each order has its answer or is lost
            show(done)
            done += 1
except KeyboardInterrupt:
    pass
for t in threads:
    t.join()
for s in range(done, seconds):
    if good[s] + lost[s]:
        show(s)
print(f"\norders: {sum(good) + sum(lost)}   lost: {sum(lost)}   seconds with a lost order: {sum(1 for x in lost if x)}")
