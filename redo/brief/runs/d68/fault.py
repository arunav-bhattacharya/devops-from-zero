"""fault.py START ring|over: follows the shop, the state of the alarm and the phone from a push, until the phone rings (ring) or until it says OVER and the orders are good (over)."""
import json, subprocess, sys, time, urllib.error, urllib.request
t0, end = float(sys.argv[1]), sys.argv[2]; last = {}; bad = n = 0
def show(key, value):
    if last.get(key) != value: last[key] = value; print(f"{time.time() - t0:6.1f} s  {time.strftime('%H:%M:%S', time.gmtime())} UTC  {key}: {value}", flush=True)
def out(*a): return subprocess.run(["kubectl", *a], capture_output=True, text=True).stdout.strip()
while time.time() - t0 < 600:
    try: code = urllib.request.urlopen("http://localhost:20681/order?customer=felix", data=b"", timeout=4).status
    except urllib.error.HTTPError as e: code = e.code
    except OSError: code = 0
    n += 1; bad += code != 201; show("an order gets", code)
    try: a = json.load(urllib.request.urlopen("http://localhost:20685/api/v1/alerts", timeout=4))["data"]["alerts"]; show("alarm", a[0]["state"] if a else "calm")
    except OSError: pass
    show("Argo CD", out("-n", "argocd", "get", "application", "shop", "-o", "jsonpath={.status.sync.status} {.status.health.status}"))
    phone = out("-n", "watch", "logs", "deployment/phone").splitlines(); show("phone", phone[-1] if phone else "")
    if ("RINGS" if end == "ring" else "OVER") in last["phone"] and (end == "ring" or code == 201): break
    time.sleep(1)
print(f"{n} orders, {bad} failed")
