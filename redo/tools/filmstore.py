#!/usr/bin/env python3
"""filmstore.py add <id> ... | list | deploy: the films outside of git.
  add      takes a published film (redo/web/video/story/<id>-concept.mp4) into the store build/films/ as pieces of 8 MiB (site/filmjoin.js joins them), with its voice files. The page keeps the picture, the captions
           and <id>-concept.json, which gets the size and the version of the film. Then the whole film goes away here: the pieces are the film (cat NAME.mp4.p* > NAME.mp4).
  list     the films in the store, with a check of each piece
  deploy   sends the store to Cloudflare (Worker devops-from-zero-films)"""
import hashlib, json, os, pathlib, re, subprocess, sys
T = pathlib.Path(__file__).resolve().parents[2]; WEB = T / "redo/web/video/story"; ST = T / "build/films"; D = ST / "video/story"; PIECE = 8 * 2 ** 20; D.mkdir(parents=True, exist_ok=True)
sha = lambda b: hashlib.sha1(b).hexdigest()[:8]
def listing():
    L = {}
    for p in sorted(D.glob("*.mp4.p[0-9][0-9]")): L.setdefault("/video/story/" + p.name[:-4], []).append(p.stat().st_size)
    (ST / "film-pieces.json").write_text(json.dumps(L)); return L
def add(i):
    s = f"{i}-concept"; f = WEB / f"{s}.mp4"; J = json.loads((WEB / f"{s}.json").read_text())
    if not f.exists(): print(i, "is in the store already" if J.get("v") else "has no film yet"); return
    b = f.read_bytes(); [p.unlink() for p in D.glob(f"{s}.mp4.p*")]
    for k in range(0, len(b), PIECE): (D / f"{s}.mp4.p{k // PIECE:02d}").write_bytes(b[k:k + PIECE])
    assert sha(b"".join(p.read_bytes() for p in sorted(D.glob(f"{s}.mp4.p*")))) == sha(b), "the pieces are not the film"
    J.update(bytes=len(b), v=sha(b))
    for x, k in (("voice.bin", "vv"), ("voice.m4a", "lv")):
        q = WEB / f"{s}.{x}"
        if q.exists(): J[k] = sha(q.read_bytes()); os.replace(q, D / q.name)
    if (WEB / f"{s}.voice.json").exists(): (D / f"{s}.voice.json").write_bytes((WEB / f"{s}.voice.json").read_bytes())
    (WEB / f"{s}.json").write_text(json.dumps(J, ensure_ascii=False)); [p.unlink() for p in (f, T / f"build/story/{i}/{s}.mp4", *WEB.glob(f"{s}.mp4.p*")) if p.exists()]; listing(); print(f"{i}: {len(b) / 2 ** 20:.0f} MiB in {len(b) // PIECE + 1} pieces")
k, a = (sys.argv[1:] or ["list"])[0], sys.argv[2:]
if k == "add": [add(i) for i in a]
elif k == "list":
    L = listing(); n = 0
    for f, z in L.items():
        J = json.loads((WEB / pathlib.Path(f).name.replace(".mp4", ".json")).read_text()); n += sum(z)
        if sum(z) != J.get("bytes"): print("WRONG", f)
    print(len(L), "films,", n // 2 ** 20, "MiB")
elif k == "deploy":
    listing(); r = subprocess.run(["npx", "--yes", "wrangler", "deploy"], cwd=T / "redo/films", capture_output=True, text=True, env={**os.environ, "WRANGLER_HIDE_BANNER": "true"}); print(re.sub(r"[\w.+-]+@[\w.-]+", "<mail>", "\n".join((r.stdout + r.stderr).strip().split("\n")[-8:]))); sys.exit(r.returncode)
