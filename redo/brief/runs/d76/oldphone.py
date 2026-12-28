import json, subprocess, time, urllib.request as u
d = subprocess.Popen(["chromedriver", "--port=9515"], stdout=subprocess.DEVNULL); time.sleep(3)
def go(m, p, b=None): return json.load(u.urlopen(u.Request("http://localhost:9515" + p, method=m, data=json.dumps(b).encode() if b is not None else None, headers={"Content-Type": "application/json"}), timeout=60))["value"]
s = go("POST", "/session", {"capabilities": {"alwaysMatch": {"goog:loggingPrefs": {"browser": "ALL"}, "goog:chromeOptions": {"args": ["--headless", "--no-sandbox", "--disable-dev-shm-usage"]}}}})
S = "/session/" + s["sessionId"]; print("browser:", s["capabilities"]["browserName"], s["capabilities"]["browserVersion"])
go("POST", S + "/url", {"url": "http://localhost:8000/pay"}); js = lambda t: go("POST", S + "/execute/sync", {"script": t, "args": []})
js("document.querySelector('#pay').click()"); time.sleep(1)
print("text under the button:", repr(js("return document.querySelector('#answer').textContent"))); print("requests after the page:", js("return performance.getEntriesByType('resource').map(e => e.name)"))
for l in go("POST", S + "/se/log", {"type": "browser"}): print(l["level"], l["message"])
d.kill()
