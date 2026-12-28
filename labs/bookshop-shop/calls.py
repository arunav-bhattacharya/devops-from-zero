"""Ask the price service many times, and count which copy answers.

python calls.py             one call to http://prices
python calls.py 20          20 calls, each one with a new connection
python calls.py 20 one      20 calls through one connection
python calls.py 1 HOST      one call to another name, for example prices.default
"""
import collections, http.client, sys

number = int(sys.argv[1]) if len(sys.argv) > 1 else 1
word = sys.argv[2] if len(sys.argv) > 2 else ""
host = word if word not in ("", "one") else "prices"
copies, line = collections.Counter(), None
try:
    for _ in range(number):
        if line is None or word != "one":
            line = http.client.HTTPConnection(host, timeout=3)
        line.request("GET", "/cookbook")
        answer = line.getresponse()
        text = answer.read().decode().strip()
        copies[answer.headers["X-Copy"]] += 1
except OSError as fault:
    sys.exit(f"no answer from {host}: {fault}")
print(text)
if number > 1:
    for copy, count in sorted(copies.items()):
        print(f"{count:3} answers from {copy}")
