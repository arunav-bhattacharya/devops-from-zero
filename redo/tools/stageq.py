#!/usr/bin/env python3
"""stageq.py [lesson ...] [--now] [--status]: the voice of the lesson diagrams, for all lessons in the order of the course.
It waits until the voice lane of the films (filmq.py) has no work, because one voice at a time uses the graphics chip (--now does not wait).
One process makes the takes of all lessons (the model loads one time), and beside it each lesson that has all its takes is heard, cut and written (redo/site/stagevoice.py --build). A bad take is made again, three rounds at most.
A lesson is done when redo/content/stage/<id>/voice.json says the text of its record. So a second start does only what is missing. Log: build/filmq/stage.log."""
import json, os, pathlib, subprocess, sys, time
T = pathlib.Path(__file__).resolve().parents[2]; sys.path.insert(0, str(T / "redo/site")); import stagevoice as V
Q = T / "build/filmq"; Q.mkdir(parents=True, exist_ok=True); FILM = {"d38"}      # the approved sample has its voice
ALL = [l["id"] for t in json.loads((T / "redo/content/course.json").read_text())["tracks"] for l in t["lessons"] if l["id"] not in FILM]
ids = [a for a in sys.argv[1:] if not a.startswith("--")] or ALL
def log(*a): print(time.strftime("%d %H:%M"), *a, flush=True)
def done(i):
    f = T / "redo/content/stage" / i / "voice.json"
    if not f.exists(): return False
    v = json.loads(f.read_text()); return [s["text"] for s in v["steps"]] == V.script(json.loads((T / "redo/content/lessons" / f"{i}.json").read_text())["stage"]) and all((f.parent / s["file"]).exists() for s in v["steps"])
def full(work, takes): return all((work / "takes" / f"{t['id']}.wav").exists() and (p := work / "takes" / f"{t['id']}.txt").exists() and p.read_text() == t["text"] for t in takes)
def films():
    """True while the voice lane of the films still has work."""
    r = subprocess.run([sys.executable, str(T / "redo/tools/filmq.py"), "status"], capture_output=True, text=True).stdout.splitlines()[0].split(); return r[2] != r[4]
if "--status" in sys.argv: d = [i for i in ids if done(i)]; print(f"voice of the diagrams: {len(d)} of {len(ids)}; not yet: {' '.join(i for i in ids if i not in d)}"); sys.exit()
W = {i: V.prepare(i) for i in ids}      # stops here if a text has a digit or a symbol
log(f"{len(ids)} diagrams, {sum(len(t['text'].split()) for w in W.values() for t in w[2])} words")
while "--now" not in sys.argv and films(): time.sleep(30)
for n in range(3):
    todo = [i for i in ids if not done(i)]
    if not todo: break
    log(f"round {n + 1}: {len(todo)} diagrams"); f = open(Q / "stage.log", "a"); p = subprocess.Popen([V.VOICE_PY, str(T / "redo/site/stagevoice.py"), "--tts", *[str(W[i][0]) for i in todo]], stdout=f, stderr=subprocess.STDOUT)
    wait, again = list(todo), []
    while wait:
        i = next((i for i in wait if full(W[i][0], W[i][2])), None)
        if not i:
            if p.poll() is not None and not any(full(W[i][0], W[i][2]) for i in wait): log(f"the voice ended with code {p.returncode}, no takes for {' '.join(wait)}"); break
            time.sleep(4); continue
        wait.remove(i); c = subprocess.run(["nice", "-n", "8", V.ASR_PY, str(T / "redo/site/stagevoice.py"), "--build", str(W[i][0]), str(W[i][1])], stdout=f, stderr=subprocess.STDOUT).returncode
        log(i, "OK" if c == 0 else "a take was bad, it comes again" if c == 3 else f"FAIL {c}"); again += [i] * (c != 0)
    p.wait()
bad = [i for i in ids if not done(i)]; log("all done" if not bad else f"NOT DONE: {' '.join(bad)}"); sys.exit(bool(bad))
