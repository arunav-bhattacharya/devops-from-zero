"""way.py: start it directly after `git push`. It asks the front page each half second, and says when a new text comes."""
import time
import urllib.request

start = time.time()


def page():
    try:
        return urllib.request.urlopen("http://localhost:8068/", timeout=3).read().decode().strip()
    except OSError:
        return None


old, asked, lost = page(), 0, 0
print("now:", old)
while time.time() - start < 600:
    new = page()
    asked += 1
    lost += new is None
    if new and new != old:
        print(f"after {time.time() - start:.0f} s: {new}")
        break
    time.sleep(0.5)
print(f"{asked} questions, {lost} with no answer")
