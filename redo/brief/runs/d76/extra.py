"""extra.py: facts of the page that the film does not show. Runs in the copy of the lab, nginx on port 20760."""
import collections, pathlib, re, subprocess, threading, time, urllib.request as u, urllib.error
G = pathlib.Path("nginx/groups.conf")
def sh(*a): r = subprocess.run(a, capture_output=True, text=True); return (r.stdout + r.stderr).strip()
def reload(): t = sh("docker", "compose", "exec", "nginx", "nginx", "-t"); sh("docker", "compose", "exec", "nginx", "nginx", "-s", "reload"); time.sleep(1.5); return t
def conf(lines, by="$visitor"): G.write_text("split_clients %s $group {\n%s\n}\n" % (by, "\n".join("    " + l for l in lines))); return reload()
def ask(cookie=None, method="GET"):
    r = u.urlopen(u.Request("http://localhost:20760/pay", data=b"" if method == "POST" else None, headers={"Cookie": cookie, "User-Agent": "x"} if cookie else {}), timeout=10)
    return "new" if "Pay now" in r.read().decode() else "old", (r.headers["Set-Cookie"] or "")
print("first answer, Set-Cookie:", ask()[1]); c = ask()[1].split(";")[0]
print("with the cookie, Set-Cookie again:", repr(ask(c)[1]))
print("same cookie, 20 requests:", collections.Counter(ask(c)[0] for _ in range(20)))
people = [f"visitor={i}" for i in range(2000)]
def all_(): return {p: ask(p)[0] for p in people}
five = all_(); print("5%:", collections.Counter(five.values()))
conf(["25%  new;", "*    old;"]); tw = all_(); print("25%:", collections.Counter(tw.values()), "of the first new ones, still new:", sum(tw[p] == "new" for p in people if five[p] == "new"), "of", sum(v == "new" for v in five.values()))
print("0% :", conf(["0%  new;", "*    old;"])[-200:])
print("only *:", conf(["*    old;"])[-120:]); print(collections.Counter(all_().values()))
print("100% and *:", conf(["100%  new;", "*    old;"])[-120:]); print(collections.Counter(all_().values()))
conf(["5%   new;", "*    old;"], "$request_id"); a, b = all_(), all_()
print("chosen for each request, not for each customer: new", collections.Counter(a.values()), "changed the version between two requests:", sum(a[p] != b[p] for p in people), "of 2000")
conf(["5%   new;", "*    old;"])
# a reload while customers come
ends, stop = collections.Counter(), threading.Event()
def many():
    while not stop.is_set():
        try: ask(); ends["good"] += 1
        except Exception as e: ends[repr(e)[:80]] += 1
T = [threading.Thread(target=many) for _ in range(20)]; [t.start() for t in T]
for i in range(10): conf(["5%   new;", "*    old;"] if i % 2 else ["*    old;"])
stop.set(); [t.join() for t in T]; print("10 reloads under load:", dict(ends))
t0 = time.time(); sh("docker", "compose", "exec", "nginx", "nginx", "-s", "reload"); print(f"one reload command: {time.time() - t0:.2f} s")
print("a restart in place of a reload:"); ends.clear(); stop.clear(); T = [threading.Thread(target=many) for _ in range(20)]; [t.start() for t in T]; time.sleep(1); sh("docker", "compose", "restart", "nginx"); time.sleep(2); stop.set(); [t.join() for t in T]; print({k: v for k, v in ends.items()})
print("memory:"); print(sh("docker", "stats", "--no-stream", "--format", "{{.Name}} {{.MemUsage}}"))
