#!/usr/bin/env python3
"""hearall.py [lesson ...] [--list] [--here]: the full sound check of finished films (each step, not one in three) on the second Mac, one film at a time with a low priority (its efficiency cores alone are too slow: no film in 19 minutes).
--here: on this Mac, two films at a time. Without names: all films of the store whose last check heard less than 80 % of their words. The film goes there from the pieces, hear.py listens, and the answer comes back: build/filmq/<id>.hear.log. The last lines are the sum."""
import json, os, pathlib, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
T = pathlib.Path(__file__).resolve().parents[2]; Q = T / "build/filmq"; ST = T / "build/films/video/story"; D = "dfz-mirror/devops-from-zero"; SSH = ["ssh", "-o", "BatchMode=yes", "-o", "ServerAliveInterval=15", "mac2"]
def heard(p):
    m = re.findall(r"words heard (\d+) of (\d+) = ([\d.]+)%", p.read_text(errors="ignore")) if p.exists() else []; return (int(m[-1][0]), int(m[-1][1]), float(m[-1][2])) if m else (0, 0, 0.)
def total(i): return sum(len(l.split()) for s in json.loads((T / f"videos/story/{i}/story.json").read_text())["steps"] for l in s["lines"])
def stamp(i): return max(p.stat().st_mtime for p in ST.glob(f"{i}-concept.mp4.p*"))
def full(i): h = Q / f"{i}.hear.log"; return h.exists() and h.stat().st_mtime > stamp(i) and heard(h)[1] > .8 * total(i) or heard(Q / f"{i}.render.log")[1] > .8 * total(i)
def here(i):
    t = time.time(); W = T / f"build/story/{i}"; f = W / "hear.mp4"; f.write_bytes(b"".join(p.read_bytes() for p in sorted(ST.glob(f"{i}-concept.mp4.p*"))))
    r = subprocess.run(["nice", "-n", "5", pathlib.Path.home() / ".cache/afz-redo/asr-venv/bin/python", T / "build/engine/engine/audio/hear.py", "listen", W, f], capture_output=True, text=True, env={**os.environ, "CV_HEAR": "1", "HF_HUB_OFFLINE": "1"}); f.unlink()
    (Q / f"{i}.hear.log").write_text(r.stdout + r.stderr); h = heard(Q / f"{i}.hear.log"); print(time.strftime("%H:%M"), i, f"{h[0]} of {h[1]} words = {h[2]} %" if h[1] else "FAIL", f"{time.time() - t:.0f} s", flush=True); return i, h
def one(i):
    t = time.time(); P = sorted(ST.glob(f"{i}-concept.mp4.p*")); F = f"{D}/build/story/{i}/hear.mp4"; W = f"{D}/build/story/{i}"
    subprocess.run([*SSH, f"mkdir -p {W}/clip"], check=True); subprocess.run(["rsync", "-a", str(T / f"build/story/{i}/clip/timeline.json"), f"mac2:{W}/clip/"], check=True); subprocess.run(f"cat {' '.join(map(str, P))} | {' '.join(SSH)} 'cat > {F}'", shell=True, check=True)
    r = subprocess.run([*SSH, f"export PATH=/opt/homebrew/bin:$PATH CV_HEAR=1 HF_HUB_OFFLINE=1; cd {D} && nice -n 10 ~/.cache/afz-redo/asr-venv/bin/python build/engine/engine/audio/hear.py listen build/story/{i} build/story/{i}/hear.mp4; c=$?; rm -f build/story/{i}/hear.mp4; exit $c"], capture_output=True, text=True)
    (Q / f"{i}.hear.log").write_text(r.stdout + r.stderr); h = heard(Q / f"{i}.hear.log"); print(time.strftime("%H:%M"), i, f"{h[0]} of {h[1]} words = {h[2]} %" if h[1] else "FAIL", f"{time.time() - t:.0f} s", flush=True); return i, h
A = [a for a in sys.argv[1:] if a[:2] != "--"]; have = sorted({p.name[:3] for p in ST.glob("d??-concept.mp4.p00")}); todo = A or [i for i in have if not full(i)]
print(f"{len(have)} films in the store, {len(todo)} need the full check: {' '.join(todo)}", flush=True)
if "--list" not in sys.argv:
    with ThreadPoolExecutor(2 if "--here" in sys.argv else 1) as ex: R = list(ex.map(here if "--here" in sys.argv else one, todo))
    low = [f"{i} {h[2]}" for i, h in R if h[2] < 93]; print("under 93 %:", ", ".join(low) or "none")
