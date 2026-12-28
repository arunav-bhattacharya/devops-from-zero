"""Ask the shop for the price of a delivery, and count the answers.

python delivery.py          one call to http://bookshop
python delivery.py 20       20 calls, each one with a new connection
"""
import collections, sys, urllib.request

number = int(sys.argv[1]) if len(sys.argv) > 1 else 1
answers = collections.Counter()
for _ in range(number):
    try:
        with urllib.request.urlopen("http://bookshop/delivery", timeout=3) as r:
            answers[r.read().decode().strip()] += 1
    except OSError as fault:
        answers[f"no answer: {fault}"] += 1
for text, count in sorted(answers.items()):
    print(text if number == 1 else f"{count:3} times  {text}")
