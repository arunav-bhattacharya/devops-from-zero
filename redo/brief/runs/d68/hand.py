"""hand.py: after a scale to zero by hand, asks for one order each half second, until ten good ones in a row."""
import subprocess, time, urllib.error, urllib.request
t0 = time.time(); last = None; row = bad = n = 0
def k(*a): return subprocess.run(["kubectl", "-n", "shop", *a], capture_output=True, text=True).stdout.strip()
while time.time() - t0 < 120 and (row < 10 or time.time() - t0 < 15):
    try: code = urllib.request.urlopen("http://localhost:20681/order?customer=felix", data=b"", timeout=4).status
    except urllib.error.HTTPError as e: code = e.code
    except OSError: code = 0
    n += 1; row = row + 1 if code == 201 else 0; bad += code != 201
    state = (k("get", "deployment", "redis", "-o", "jsonpath={.spec.replicas} wanted, {.status.readyReplicas} ready"), code)
    if state != last: print(f"{time.time() - t0:6.1f} s  redis: {state[0]}; an order gets {code}", flush=True); last = state
    time.sleep(.5)
print(f"{n} orders, {bad} failed")
