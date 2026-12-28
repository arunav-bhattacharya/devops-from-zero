"""Orders one book with a voucher, as a customer does. The exit code is 0 only if the voucher counts."""
import sys
import urllib.request

try:
    text = urllib.request.urlopen("http://bookshop/order?voucher=BOOK10", timeout=10).read().decode().strip()
except OSError as fault:
    text = f"no answer: {fault}"
print(text)
sys.exit(0 if text.startswith("Voucher counted") else 1)
