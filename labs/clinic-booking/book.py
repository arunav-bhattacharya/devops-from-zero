"""Books one visit as a patient does: through the Service, with a new connection."""
import urllib.error
import urllib.request

try:
    print(urllib.request.urlopen("http://clinic/book", timeout=10).read().decode().strip())
except urllib.error.HTTPError as fault:
    print(fault.read().decode().strip())
except OSError as fault:
    print("no answer:", fault)
