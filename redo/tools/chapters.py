#!/usr/bin/env python3
"""The chapters of a lesson film for the page: one chapter for each part of the lesson.

  python3 redo/tools/chapters.py d38 build/story/d38      LESSON, and the work folder of the film (it has clip/timeline.json)

Run it after the film is published (cv.py ... publish) and before site/build.py. It reads
  content/lessons/<id>.json          sections[].steps [from, to]: the steps of the film that belong to the part, and
                                     sections[].still "9.9": the picture of the chapter is step 9 at 90% of its time
  <work folder>/clip/timeline.json   the start and the end of each step
  web/video/story/<slug>.mp4, .json  the published film
and it writes
  content/story/<id>.json            {slug, lesson, title, claim, secs, parts: [{t, end, still}]}, in seconds, one entry for each part
  web/video/story/<id>-p1.jpg ...    the picture of each chapter, 1280 px wide
  web/video/story/<slug>.voice.m4a   the voice alone, for "Listen to this lesson". Only when <slug>.voice.bin and .voice.json are there
                                     (audio/quiet.py of the plugin concept-video makes them, and cv.py publish calls it).

REDO_CONTENT and REDO_WEB name other folders for a test, as in site/build.py."""
import json, os, pathlib, subprocess, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
from serve import plan_of  # noqa: E402  (the parts of <slug>.voice.mp4)

ROOT = HERE.parent
CONTENT = pathlib.Path(os.environ.get("REDO_CONTENT") or ROOT / "content").resolve()
FILMS = pathlib.Path(os.environ.get("REDO_WEB") or ROOT / "web").resolve() / "video/story"
CUT = .15      # a chapter stops this many seconds before the next step starts, so the next picture does not show


def ffmpeg(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def seconds(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True, check=True).stdout)


def chapters(lid, secs, scenes, D):
    """[{t, end, at}] for each part. The parts must use all steps of the film, in order."""
    out, last, N = [], 0, len(scenes)
    for i, s in enumerate(secs, 1):
        if not (isinstance(s.get("steps"), list) and len(s["steps"]) == 2): sys.exit(f'{lid}: part {i} "{s["h"]}" has no "steps": [from, to]')
        a, b = s["steps"]
        if a != last + 1 or not a <= b <= N: sys.exit(f'{lid}: part {i} "{s["h"]}" has the steps {a} to {b}. It must start with step {last + 1}, and the film has {N} steps')
        last = b
        k, _, f = str(s.get("still") or f"{b}.9").partition("."); k, f = int(k), float("0." + (f or "9"))
        if not a <= k <= b: sys.exit(f'{lid}: the picture of part {i} is from step {k}, but the part has the steps {a} to {b}')
        x, y = scenes[k - 1]["start"], scenes[k - 1]["end"]
        out.append({"t": 0 if a == 1 else round(scenes[a - 1]["start"], 2), "end": round(D, 2) if b == N else round(scenes[b]["start"] - CUT, 2), "at": min(x + (y - x) * f, D - .1)})
    if last != N: sys.exit(f"{lid}: the parts use the steps 1 to {last}, but the film has {N} steps")
    return out


def main():
    if len(sys.argv) != 3: sys.exit(__doc__)
    lid, work = sys.argv[1], pathlib.Path(sys.argv[2]).expanduser().resolve()
    L = json.loads((CONTENT / "lessons" / f"{lid}.json").read_text()); T = json.loads((work / "clip/timeline.json").read_text())
    slug = L.get("film") or T["slug"]; film = FILMS / f"{slug}.mp4"; meta = FILMS / f"{slug}.json"
    if slug != T["slug"]: sys.exit(f'{lid}: the lesson names the film {slug}, but the work folder has {T["slug"]}')
    for f in (film, meta):
        if not f.exists(): sys.exit(f"{f} is not there: publish the film first")
    M, D = json.loads(meta.read_text()), seconds(film)
    if abs(D - T["duration"]) > 1.5: sys.exit(f'{film.name} has {D:.1f} s, but the timeline has {T["duration"]:.1f} s: publish the film again')
    P = chapters(lid, L["sections"], T["scenes"], D)
    for old in FILMS.glob(f"{lid}-p[0-9]*.jpg"): old.unlink()
    for i, p in enumerate(P, 1):
        p["still"] = f"{lid}-p{i}.jpg"
        ffmpeg("-ss", f"{p.pop('at'):.2f}", "-i", film, "-frames:v", 1, "-vf", "scale=1280:-2", "-q:v", 3, "-update", 1, FILMS / p["still"])
    story = {"slug": slug, "lesson": lid, "title": L["title"], "claim": M.get("claim", ""), "secs": M.get("secs") or round(D), "parts": P}
    (CONTENT / "story").mkdir(exist_ok=True); (CONTENT / "story" / f"{lid}.json").write_text(json.dumps(story, indent=1, ensure_ascii=False) + "\n")
    for i, (p, s) in enumerate(zip(P, L["sections"]), 1): print(f'  {i}. {int(p["t"]) // 60}:{int(p["t"]) % 60:02d} to {int(p["end"]) // 60}:{int(p["end"]) % 60:02d}  {s["h"]}')
    voice, parts = FILMS / f"{slug}.voice.m4a", plan_of(str(FILMS / f"{slug}.voice.mp4"))
    if not parts:
        voice.unlink(missing_ok=True); return print("no voice file for this film: the page plays the sound of the film, and the player has no note button")
    with tempfile.TemporaryDirectory() as t:
        q = pathlib.Path(t) / "v.mp4"
        with q.open("wb") as out:
            for f, a, n in parts:
                with open(f, "rb") as src: src.seek(a); out.write(src.read(n))
        ffmpeg("-i", q, "-vn", "-c:a", "copy", "-movflags", "+faststart", voice)
    print(f"{voice.name}: {voice.stat().st_size / 2 ** 20:.1f} MiB")


if __name__ == "__main__": main()
