"""Customers who order books: four new orders come in each second.

python orders.py 60        orders for 60 seconds, then wait for the last answer
A customer waits 90 seconds at most, and then gives up.
"""
import http.client, sys, threading, time

seconds = int(sys.argv[1]) if len(sys.argv) > 1 else 60
shop = sys.argv[2] if len(sys.argv) > 2 else "bookshop"
EACH_SECOND, PATIENCE = 4, 90
waited = {}


def customer(number):
    start = time.time()
    try:
        line = http.client.HTTPConnection(shop, timeout=PATIENCE)
        line.request("GET", "/order")
        ok = line.getresponse().read().startswith(b"Ordered")
    except (OSError, http.client.HTTPException):
        ok = False
    waited[number] = time.time() - start if ok else None


begin, all_customers = time.time(), []
for n in range(seconds * EACH_SECOND + 1):
    time.sleep(max(0, begin + n / EACH_SECOND - time.time()))
    all_customers.append(threading.Thread(target=customer, args=(n,), daemon=True))
    all_customers[-1].start()
for c in all_customers:
    c.join()
for s in range(0, seconds + 1, 15):
    w = waited[s * EACH_SECOND]
    print(f"an order after {s:3} s waits {w:5.1f} s" if w else f"an order after {s:3} s: the customer gave up")
