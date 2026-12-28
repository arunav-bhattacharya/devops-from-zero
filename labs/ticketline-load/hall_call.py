"""One call to the door system of the hall. It gives back the code for a seat."""
import os
import urllib.request

HALL = os.environ.get("HALL", "http://hall:9000")


def ask_hall(seat):
    with urllib.request.urlopen(f"{HALL}/code/{seat}", timeout=10) as answer:
        return answer.read().decode()
