"""One look at the page of the cookbook: it asks the shop in the same copy, and prints the answer."""
import urllib.request

with urllib.request.urlopen("http://localhost:8000/cookbook", timeout=5) as r:
    print(r.read().decode().strip())
