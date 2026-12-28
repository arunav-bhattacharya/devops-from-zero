"""One call from this copy to an address: python ask.py http://search"""
import sys, urllib.error, urllib.request

url = sys.argv[1]
try:
    with urllib.request.urlopen(url, timeout=5) as r:
        print(r.status, r.read().decode().strip())
except urllib.error.URLError as fault:
    why = getattr(fault.reason, "strerror", None) or fault.reason
    sys.exit(f"no answer from {url}: {why}")
except OSError as fault:
    sys.exit(f"no answer from {url}: {fault}")
