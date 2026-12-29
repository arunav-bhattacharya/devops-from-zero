"""Plays the visitors of the shop: each second, one of them orders a book. It prints only what changes."""
import time
import urllib.error
import urllib.request

last = None
while True:
    try:
        with urllib.request.urlopen("http://bookshop/order?customer=visitor", data=b"", timeout=5) as answer:
            state = f"{answer.status}"
    except urllib.error.HTTPError as fault:
        state = f"{fault.code}"
    except OSError:
        state = "no answer"
    if state != last:
        print(time.strftime("%H:%M:%S"), "orders get:", state)
        last = state
    time.sleep(1)
