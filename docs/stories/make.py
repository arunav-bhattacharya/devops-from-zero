#!/usr/bin/env python3
"""docs/stories/make.py: checks the story plans (g1.json to g8.json) and makes docs/STORIES.md and the page build/stories/index.html with its pictures.
usage: uv run -q --with pillow python docs/stories/make.py"""
import collections, html, json, pathlib, re, sys
D = pathlib.Path(__file__).resolve().parent; ROOT = D.parent.parent; OUT = ROOT / "build/stories"
PEOPLE = ROOT / "build/plugins/concept-video/skills/concept-video/assets/people"
C = json.loads((ROOT / "redo/content/course.json").read_text()); PLACES = json.loads((PEOPLE / "places.json").read_text())
S = {s["id"]: s for f in sorted(D.glob("g*.json")) for s in json.loads(f.read_text())}
KEYS = "id title claim picture person picture_note app problem why_silent form panel cure expected wrong promise comparison developer words map steps thread typed chapters measure simpler today changed risk".split()
bad = []
def say(i, t): bad.append(f"{i}: {t}")
order = [(t["title"], [l if isinstance(l, str) else l["id"] for l in t["lessons"]]) for t in C["tracks"]]; ids = [i for _, L in order for i in L]
for i in ids:
    if i == "d38": continue
    s = S.get(i)
    if not s: say(i, "no story"); continue
    for k in KEYS:
        if k not in s: say(i, f"no key {k}")
    if s.get("picture") not in PLACES: say(i, f"picture {s.get('picture')} is not in the set")
    for k in ("claim", "problem", "promise", "cure", "panel", "today", "simpler", "thread"):
        t = s.get(k) or ""; t = t if isinstance(t, str) else json.dumps(t)
        for q in re.split(r"(?<=[.!?:])\s+", t):
            if len(q.split()) > {"problem": 20, "promise": 25, "claim": 25}.get(k, 30): say(i, f"{k}: {len(q.split())} words: {q[:80]}")
        if m := re.search(r"\b(\w+n't|it's|that's|we'll|you'll|he's|she's|they're)\b", t, re.I): say(i, f"{k}: contraction {m[0]}")
    for k in ("problem", "promise"):
        if m := re.search(r"\b(week|day|lesson) \d+\b|Here is|Here are", s.get(k) or "", re.I): say(i, f"{k}: {m[0]}")
    for k in ("expected", "wrong"):
        if len((s.get(k) or "").split()) > 4: say(i, f"{k}: more than 4 words: {s[k]}")
    if not 12 <= len(s.get("steps") or []) <= 22: say(i, f"{len(s.get('steps') or [])} steps")
    if len(s.get("typed") or []) > 4: say(i, "more than 4 typed commands")
prev = None
for i in ids:
    p = S.get(i, {}).get("picture") if i != "d38" else "sam-kitchen"
    if p and p == prev: say(i, "the same picture as the film before")
    prev = p
for k, n in collections.Counter(s["picture"] for s in S.values()).items():
    at = [ids.index(i) for i, x in S.items() if x["picture"] == k and i in ids]      # a picture can come a second time, but far away
    if n > 2 or n == 2 and abs(at[0] - at[1]) < 11: say(k, f"picture used {n} times, too near")
first = collections.Counter(" ".join((s.get("problem") or "").split()[:3]).lower() for s in S.values())
for k, n in first.items():
    if n > 1: say("openings", f"{n} begin with: {k}")
print(f"{len(S)} stories, {len(bad)} hints"); print("\n".join(bad[:int(sys.argv[1]) if len(sys.argv) > 1 else 60]))

# ---- the list as text
md = ["# The stories of the films", "", "One film for each lesson. The film of \"Why Kubernetes\" is made and approved. Each opening has a finished picture, so no new picture and no Higgsfield credits are necessary.", "",
      "The complete plans: `docs/stories/g1.json` to `g8.json`. The first plan: `docs/stories/plan.tsv`. These files are newer and win.", ""]
for title, L in order:
    md += [f"## {title}", ""]
    for i in L:
        if i == "d38": md += ["### Why Kubernetes", "", "Made and approved.", ""]; continue
        s = S.get(i)
        if not s: continue
        c = s["comparison"]; md += [f"### {s['title']} ({i})", "", s["problem"], "", f"- **Claim:** {s['claim']}", f"- **Picture:** {s['picture']}. {s['picture_note']}", f"- **Signs:** \"{s['expected']}\" and \"{s['wrong']}\"",
            f"- **Behind the scene:** {s['panel'] or s['form']} Cure: {s['cure']}", f"- **Comparison:** {c['picture']}", f"- **Example through the film:** {s['thread']}", f"- **Promise:** {s['promise']}"] + ([f"- **Weak point:** {s['risk']}"] if s.get("risk") else []) + [""]
(ROOT / "docs/STORIES.md").write_text("\n".join(md))

# ---- the page
from PIL import Image
(OUT / "img").mkdir(parents=True, exist_ok=True)
for p in {s["picture"] for s in S.values()} & set(PLACES):
    a, b = PLACES[p]["free"]; im = Image.open(PEOPLE / f"places/{p}-2.webp").convert("RGB"); k = im.width / 1280; x0, x1 = (b, 1280) if a == 0 else (0, a); w = x1 - x0
    im = im.crop((int(x0 * k), 0, int(x1 * k), im.height)); r = 360 / im.width; im = im.resize((360, int(im.height * r)), Image.LANCZOS); im.crop((0, 0, 360, min(im.height, 420))).save(OUT / f"img/{p}.webp", quality=70)
NEW = {f"d{n}" for n in range(69, 85)}      # they wait for the yes of the owner, so they stand first; the others are approved
data = [{"t": "The 16 new stories", "l": [{**S[i], "place": title} for title, L in order for i in L if i in NEW and i in S]}] + [{"t": title, "l": [({"id": i, "done": 1, "title": "Why Kubernetes"} if i == "d38" else {**S[i], "yes": 1}) for i in L if i not in NEW and (i == "d38" or i in S)]} for title, L in order if any(i not in NEW for i in L)]
(OUT / "stories.json").write_text("[\n" + ",\n".join(json.dumps(g, ensure_ascii=False) for g in data) + "\n]\n")
import base64
(OUT / "pictures.json").write_text("[\n" + ",\n".join(json.dumps([f.stem, "data:image/webp;base64," + base64.b64encode(f.read_bytes()).decode()]) for f in sorted((OUT / "img").glob("*.webp"))) + "\n]\n")
(OUT / "index.html").write_text((D / "page.html").read_text()); print(f"docs/STORIES.md {len(chr(10).join(md).split())} words; stories.json {(OUT / 'stories.json').stat().st_size // 1024} KB, {len(list((OUT / 'img').glob('*.webp')))} pictures")
