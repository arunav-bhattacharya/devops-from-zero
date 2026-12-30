#!/usr/bin/env python3
"""engine-signs.py ENGINE: the place of a tick or a cross on one line of text (js/kit.js, cues).
The engine tests each place with a square of 34 units, but the lines of a terminal stand 26 units apart. So a longer line above blocks each place at the right, and the sign goes to the left, on the edge of the window. A text that leaves at the word of the sign counted as an obstacle too (found on 29 December 2026: 62 signs in 40 films, see redo/tools/signplace.cjs).
Now a sign that would stand at the left of a line goes directly to the right of its words, inside the window, if this place is free. All other signs stay where they were. engine.sh starts it after each copy of the engine."""
import os, pathlib, sys
p = pathlib.Path(sys.argv[1]) / "engine/js/kit.js"; s = p.read_text()
a = "|| [B[2] + 20, my], R = Math.min(18, (B[3] - B[1]) / 2);"
b = "|| [B[2] + 20, my], R = Math.min(18, (B[3] - B[1]) / 2); if (bw === 1e9 && at[0] < B[0] + 4) { var stays = leaf.filter(function (t) { return seen(t, b) && !chain(t).some(function (p) { return +p.dataset.off === b && +p.dataset.offwait <= w + 60; }); }).map(box); at = [[B[2] + 14, my], [B[2] + 24, my]].concat(only && T[2] - B[2] < 170 ? [[T[2] + 24, my]] : []).filter(function (q) { return q[0] + 16 < (row ? row[2] : 1258) && stays.every(function (z) { return q[0] + 14 < z[0] || q[0] - 14 > z[2] || my + 10 < z[1] || my - 10 > z[3]; }); })[0] || at; }"
if b in s: print("engine: the signs stand beside their line already"); sys.exit()
if s.count(a) != 1: sys.exit("engine-signs.py: this version of kit.js is different, look at cues()")
q = p.with_name("kit.js.new"); q.write_text(s.replace(a, b)); os.chmod(q, p.stat().st_mode); os.replace(q, p); print("engine: the signs stand beside their line now")
