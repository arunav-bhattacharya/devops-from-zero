"""Ten customers in each minute: one payment each six seconds. Each payment is one line: the real time, the code, the answer of the shop."""
import os
import time
import urllib.error
import urllib.request

SHOP = os.environ.get("SHOP_URL", "http://bookshop:8000/pay")
n, start = 0, time.time()
while True:
    try:
        with urllib.request.urlopen(SHOP, b"", timeout=5) as a:
            code, text = a.status, a.read().decode().strip()
    except urllib.error.HTTPError as e:
        code, text = e.code, e.read().decode().strip()
    except OSError as e:
        code, text = 0, f"no shop: {e}"
    print(f"{start + n * 6:.0f},{code},{text}", flush=True)
    n += 1
    time.sleep(max(0, start + n * 6 - time.time()))
