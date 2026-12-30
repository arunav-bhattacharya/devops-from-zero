#!/usr/bin/env python3
"""sitecheck.py URL [lesson ...]: asks the address (preview or live) for each file of the site and compares it with the files here: pages, search, fonts, pictures, captions, the voice of the diagrams, the old videos, and each film
(its first bytes, bytes over a cut of two pieces, its last bytes, the film with the voice alone, the audio file). With lessons, only their files. It prints each difference; the last line is the sum. Code 1: something is wrong."""
import hashlib, json, pathlib, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
T = pathlib.Path(__file__).resolve().parents[2]; WEB = T / "redo/web"; ST = T / "build/films/video/story"; URL = sys.argv[1].rstrip("/"); ONLY = sys.argv[2:]
def ask(path, rng=None, head=False):
    for n in range(4):
        q = urllib.request.Request(URL + path, method="HEAD" if head else "GET", headers={"User-Agent": "site-check", **({"Range": f"bytes={rng}"} if rng else {})})
        try:
            with urllib.request.urlopen(q, timeout=60) as r: return r.status, r.headers, b"" if head else r.read()
        except urllib.error.HTTPError as e:
            if e.code < 500 or n == 3: return e.code, e.headers, b""
        except OSError as e:
            if n == 3: return str(e)[:60], {}, b""
        time.sleep(1 + n)
def mine(p): return not ONLY or any(i in str(p) for i in ONLY)
def small(p):
    s, _, b = ask("/" + str(p.relative_to(WEB)) if p.name != "index.html" else "/"); w = p.read_bytes()
    return [] if s == 200 and b == w else [f"{p.relative_to(WEB)}: {s}, {len(b)} bytes, here {len(w)}"]
def big(p):
    w = p.stat().st_size; f = p.open("rb"); out = []
    for a, b in ((0, 1), (w // 2, w // 2 + 99), (w - 16, w - 1)):
        s, h, x = ask("/" + str(p.relative_to(WEB)), f"{a}-{b}"); f.seek(a)
        if s != 206 or x != f.read(b - a + 1): out.append(f"{p.relative_to(WEB)} bytes {a}-{b}: {s}")
    return out
def film(j):
    J = json.loads(j.read_text()); s = j.stem; P = sorted(ST.glob(f"{s}.mp4.p*")); out = []
    if "bytes" not in J: return [f"{s}: no film in the store"]
    z = [p.stat().st_size for p in P]; n = sum(z)
    if n != J["bytes"]: return [f"{s}: the pieces have {n} bytes, the page says {J['bytes']}"]
    def here(a, b):
        r, o = b"", 0
        for p, k in zip(P, z):
            if a < o + k and b >= o: d = p.open("rb"); d.seek(max(0, a - o)); r += d.read(min(b, o + k - 1) - max(a, o) + 1)
            o += k
        return r
    for a, b in ((0, 1), (z[0] - 8, z[0] + 7), (n - 16, n - 1)):
        c, h, x = ask(f"/video/story/{s}.mp4", f"{a}-{b}")
        if c != 206 or x != here(a, b) or f"/{n}" not in (h.get("Content-Range") or ""): out.append(f"{s}.mp4 bytes {a}-{b}: {c} {h.get('Content-Range') if h else ''}")
    for e in (".voice.mp4", ".voice.m4a"):
        c, h, x = ask(f"/video/story/{s}{e}", "0-1")
        if c != 206 or len(x) != 2: out.append(f"{s}{e}: {c}")
    return out
SKIP = (".mp4", ".bin", ".m4a"); F = [p for p in WEB.rglob("*") if p.is_file() and mine(p) and not p.name.startswith((".", "_")) and p.name != "film-pieces.json" and ".mp4.p" not in p.name and ".wrangler" not in p.parts]
S, L, M = [p for p in F if not p.name.endswith(SKIP)], [p for p in F if p.suffix == ".mp4" and p.parent.name != "story"], [p for p in F if p.name.endswith("-concept.json")]; t = time.time()
with ThreadPoolExecutor(24) as ex: R = [x for f, G in ((small, S), (big, L), (film, M)) for r in ex.map(f, G) for x in r]
print("\n".join(sorted(R)[:60])); print(f"{URL}: {len(S)} files, {len(L)} old videos, {len(M)} films in {time.time() - t:.0f} s: {len(R)} wrong"); sys.exit(bool(R))
