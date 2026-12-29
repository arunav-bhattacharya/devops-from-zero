#!/usr/bin/env python3
"""engine-words.py ENGINE: one way to cut a sentence into words, before the voice (cv.py, an estimate) and after it (hear.py). Without it, cv.py cuts for_each and actions/checkout into two words and hear.py into one,
so a cue on "each" works until the voice is there and then stops the film (found on 28 December 2026: 9 cues in 6 films). engine.sh starts it after each copy of the engine."""
import os, pathlib, sys
p = pathlib.Path(sys.argv[1]) / "engine/cv.py"; s = p.read_text()
a = '''def est(t): w = re.findall(r"[A-Za-z0-9$.,'’]+", t); return [[re.sub(r"[^a-z0-9]", "", x.lower()), round(i * q)] for i, x in enumerate(w)] + [["$end", round(len(w) * q)]]'''
b = '''def est(t): w = [x for x in (re.sub(r"[^a-z0-9]", "", y.lower()) for y in t.replace("-", " ").split()) if x]; return [[x, round(i * q)] for i, x in enumerate(w)] + [["$end", round(len(w) * q)]]      # cut as hear.py cuts it (redo/tools/engine-words.py)'''
if b in s: print("engine: words are cut in one way already"); sys.exit()
if s.count(a) != 1: sys.exit("engine-words.py: this version of cv.py is different, look at est() and at hear.py")
q = p.with_name("cv.py.new"); q.write_text(s.replace(a, b)); os.chmod(q, p.stat().st_mode); os.replace(q, p); print("engine: words are cut in one way now")
