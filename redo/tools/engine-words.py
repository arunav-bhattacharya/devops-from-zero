#!/usr/bin/env python3
"""engine-words.py ENGINE: one way to cut a sentence into words, before the voice (cv.py, an estimate) and after it (hear.py). Without it, cv.py cuts for_each and actions/checkout into two words and hear.py into one,
so a cue on "each" works until the voice is there and then stops the film (found on 28 December 2026: 9 cues in 6 films). engine.sh starts it after each copy of the engine."""
import os, pathlib, sys
p = pathlib.Path(sys.argv[1]) / "engine/cv.py"; s = p.read_text()
a = '''def est(t): w = re.findall(r"[A-Za-z0-9$.,'’]+", t); return [[re.sub(r"[^a-z0-9]", "", x.lower()), round(i * q)] for i, x in enumerate(w)] + [["$end", round(len(w) * q)]]'''
b = '''def est(t): w = [x for x in (re.sub(r"[^a-z0-9]", "", y.lower()) for y in t.replace("-", " ").split()) if x]; return [[x, round(i * q)] for i, x in enumerate(w)] + [["$end", round(len(w) * q)]]      # cut as hear.py cuts it (redo/tools/engine-words.py)'''
if b in s: print("engine: words are cut in one way already")
elif s.count(a) != 1: sys.exit("engine-words.py: this version of cv.py is different, look at est() and at hear.py")
else: q = p.with_name("cv.py.new"); q.write_text(s.replace(a, b)); os.chmod(q, p.stat().st_mode); os.replace(q, p); print("engine: words are cut in one way now")
# the alignment of a finished voice (many cores) runs with a low priority, so it does not slow the voice of the next film
s = p.read_text(); a = 'code = subprocess.run([C["python"]["hear"], E / "audio/align.py"'; b = 'code = subprocess.run(["nice", "-n", "12", C["python"]["hear"], E / "audio/align.py"'
if b not in s:
    if s.count(a) != 1: sys.exit("engine-words.py: look at voice() in cv.py")
    q = p.with_name("cv.py.new"); q.write_text(s.replace(a, b)); os.chmod(q, p.stat().st_mode); os.replace(q, p); print("engine: the alignment has a low priority now")
# a take ends at the latest after about three times the length that its text needs: without a limit, the model can speak on for ten minutes (d53, 29 December). The word check finds such a take, and it is made again
q0 = p.with_name("audio") / "speak.py"; s = q0.read_text(); a = 'm.generate(text=j["text"], ref_audio=ref, ref_text=txt)'; b = 'm.generate(text=j["text"], ref_audio=ref, ref_text=txt, max_tokens=150 + 10 * len(j["text"].split()))'
if b not in s:
    if s.count(a) != 1: sys.exit("engine-words.py: look at tts() in speak.py")
    q = q0.with_name("speak.py.new"); q.write_text(s.replace(a, b)); os.chmod(q, q0.stat().st_mode); os.replace(q, q0); print("engine: a take has a limit now")
