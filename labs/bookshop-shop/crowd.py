"""A crowd of customers: each one opens the page of the signed book again and again.

python crowd.py 150        150 customers for 60 seconds
python crowd.py 150 120    150 customers for 120 seconds
python crowd.py 45 60 gifts    another shop: its Service has the name gifts
"""
import collections, http.client, sys, threading, time

people = int(sys.argv[1]) if len(sys.argv) > 1 else 45
seconds = int(sys.argv[2]) if len(sys.argv) > 2 else 60
shop = sys.argv[3] if len(sys.argv) > 3 else "bookshop"
count, times, lock, begin = collections.Counter(), [], threading.Lock(), time.time()


def customer(number):
    time.sleep(number / people)                           # not all in the same moment
    while time.time() < begin + seconds:
        start = time.time()
        try:
            line = http.client.HTTPConnection(shop, timeout=10)
            line.request("GET", "/signed-book")
            answer = line.getresponse()
            good = answer.status == 200 and b"Signed" in answer.read()
        except (OSError, http.client.HTTPException):
            good = False
        with lock:
            count["books" if good else "white pages"] += 1
            if good:
                times.append(time.time() - start)
        if not good:
            time.sleep(1)                                 # then the customer loads the page again


threading.stack_size(256 * 1024)
for n in range(people):
    threading.Thread(target=customer, args=(n,), daemon=True).start()
print(f"{people} customers", flush=True)
while time.time() < begin + seconds:
    time.sleep(5)
    with lock:
        middle = sorted(times)[len(times) // 2] if times else 0
        print(f"{time.time() - begin:4.0f} s {count['books']:6} books {count['white pages']:5} white pages {middle:6.1f} s for a page", flush=True)
        count.clear(); times.clear()
