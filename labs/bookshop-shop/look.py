"""Look at the delivery price in this copy: in the environment, in the file, and on the page."""
import os, urllib.request

print("environment:", os.environ.get("DELIVERY_PRICE", "not set"))
try:
    with open("/settings/DELIVERY_PRICE") as f:
        print("file:       ", f.read().strip())
except FileNotFoundError:
    print("file:        not there")
with urllib.request.urlopen("http://localhost:8000/delivery", timeout=5) as r:
    print("page:       ", r.read().decode().strip())
