"""One test payment: it asks the shop in the same copy, and prints the answer."""
import sys, urllib.error, urllib.request

try:
    with urllib.request.urlopen("http://localhost:8000/pay", timeout=5) as r:
        print(r.status, r.read().decode().strip())
except urllib.error.HTTPError as fault:
    sys.exit(f"{fault.code} {fault.read().decode().strip()}")
except OSError as fault:
    sys.exit(f"no answer: {fault}")
