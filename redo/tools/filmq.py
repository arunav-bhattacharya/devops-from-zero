#!/usr/bin/env python3
"""filmq.py voice|time|render|status|stop [lesson ...]: makes the films of the course in lanes that run side by side, in the order of the course.
  voice    the voice of each film, one at a time (graphics chip)
  time     the time of each word, the pauses, the check of the pictures with the real times (processor)
  render   each film with a closed check (videos/story/checks/<id>.txt fits its files): render, listen, publish, then the large work files go
  status   one line for each state;   stop   each lane ends after its film
A step is done when build/story/<id>/q/<step> has the fingerprint of the words (voice, time) or of the film (render). So a change of a sentence starts it again, and old takes with the same words are used again. Logs: build/filmq/."""
import hashlib, json, os, pathlib, re, shutil, subprocess, sys, time
T = pathlib.Path(__file__).resolve().parents[2]; Q = T / "build/filmq"; Q.mkdir(parents=True, exist_ok=True); CV = T / "build/engine/engine/cv.py"; S = T / "videos/story"; B = T / "build/story"; HAVE = {"d38"}      # the approved sample
ALL = [l["id"] for t in json.loads((T / "redo/content/course.json").read_text())["tracks"] for l in t["lessons"] if l["id"] not in HAVE]; ENV = {**os.environ, "NODE_PATH": os.path.expanduser("~/.cache/explainer-video/node_modules")}
h = lambda *b: hashlib.sha256(b"".join(b)).hexdigest()[:16]
def words(i): s = json.loads((S / i / "story.json").read_text()); return h(json.dumps([[x["lines"] for x in s["steps"]], s.get("say"), s.get("pace"), json.loads((S / "cv.json").read_text()).get("say")], sort_keys=True).encode())
def film(i): F = S / i; return h(*[p.name.encode() + p.read_bytes() for p in [F / "story.json", *sorted(F.glob("scenes*.js")), *sorted(F.glob("parts*.js"))]])
def closed(i): p = S / "checks" / f"{i}.txt"; m = re.search(r"^film: (\w+)", p.read_text(), re.M) if p.exists() else None; return bool(m) and m[1] == film(i)
def mark(i, k): p = B / i / "q" / k; return p.read_text() if p.exists() else ""
def ok(i, k): return mark(i, k) == (film(i) if k == "render" else words(i))
def failed(i, k): return mark(i, k + ".bad") == film(i) + words(i)
def cv(i, k, *a):
    with open(Q / f"{i}.{k}.log", "a") as f: f.write(f"\n==== {time.strftime('%d %H:%M:%S')} {' '.join(a)}\n"); f.flush(); return subprocess.run([sys.executable, str(CV), str(S / i), *a], stdout=f, stderr=subprocess.STDOUT, env=ENV, cwd=T).returncode
def tidy(i):
    """After the publish: the chapters for the page, the film into the store (build/films), and the large work files go. The takes of the voice and the clips stay: a repair needs only its own step again."""
    W = B / i
    with open(Q / f"{i}.render.log", "a") as f:
        for a in (["redo/tools/chapters.py", i, str(W)], ["redo/tools/filmstore.py", "add", i]):
            c = subprocess.run([sys.executable, *a], stdout=f, stderr=subprocess.STDOUT, env=ENV, cwd=T).returncode
            if c: return c
    [shutil.rmtree(W / d, ignore_errors=True) for d in ("part", "stills", "voice/segs", "voice/pool")]; [p.unlink() for p in [*W.glob("motion*.png"), *W.glob("frames*.png")]]; return 0
def lane(k, ids):
    (Q / f"{k}.pid").write_text(str(os.getpid()))
    while not (Q / "stop").exists():
        todo = [i for i in ids if not ok(i, k) and not failed(i, k)]; now = next((i for i in todo if k == "voice" or k == "time" and ok(i, "voice") or k == "render" and ok(i, "time") and closed(i)), None)
        if not todo: print(k, "all done"); return
        if not now or shutil.disk_usage(T).free < 6 * 2 ** 30: time.sleep(15); continue
        t0 = time.time(); w, f = words(now), film(now); (Q / f"{k}.now").write_text(now); (B / now / "q").mkdir(parents=True, exist_ok=True)
        c = cv(now, k, *{"voice": ["voice"], "time": ["time", "check"], "render": ["render", "listen", "publish"]}[k]); last = (Q / f"{now}.{k}.log").read_text().split("\n==== ")[-1]
        if k == "time": c = int("FAULT" in last or "Traceback" in last or "[err] no error" not in last or ", 0 too late" not in last)      # small hints of check are for the person who closes the film
        if k == "render" and not c: c = tidy(now)
        if c == 0: (B / now / "q" / k).write_text(f if k == "render" else w); r = "OK"
        else: (B / now / "q" / f"{k}.bad").write_text(f + w); r = "FAIL"
        with open(Q / "done.log", "a") as g: g.write(f"{time.strftime('%d %H:%M')} {k:6} {now} {r} {time.time() - t0:.0f} s\n")
        (Q / f"{k}.now").unlink(missing_ok=True)
def status():
    for k in ("voice", "time", "render"):
        d = [i for i in ALL if ok(i, k)]; b = [i for i in ALL if not ok(i, k) and failed(i, k)]; n = (Q / f"{k}.now"); print(f"{k:7} done {len(d)} of {len(ALL)}  now {n.read_text() if n.exists() else '-'}  failed {' '.join(b) or '-'}")
    print("checks closed:", sum(closed(i) for i in ALL), "| free disk", shutil.disk_usage(T).free // 2 ** 30, "GB"); print("".join((Q / "done.log").read_text().splitlines(True)[-6:]) if (Q / "done.log").exists() else "")
k, ids = (sys.argv[1:] or ["status"])[0], sys.argv[2:] or ALL
if k == "stop": (Q / "stop").touch()
elif k == "status": status()
elif k in ("voice", "time", "render"): (Q / "stop").unlink(missing_ok=True); lane(k, ids)
else: sys.exit(__doc__)
