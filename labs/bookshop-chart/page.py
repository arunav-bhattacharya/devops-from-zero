"""Load the first page of the shop one time and print it. python page.py [address]"""
import sys, urllib.request
print(urllib.request.urlopen(f"http://{sys.argv[1] if len(sys.argv) > 1 else 'bookshop'}/", timeout=10).read().decode().strip())
