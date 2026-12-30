#!/usr/bin/env python3
"""A note changed, the film did not: move the fingerprint of a finished film, but only with a proof.

samefilm.py d15 d30          compare the files of the film with the last commit, and move the fingerprint if the film is the same
samefilm.py --dry d15        only compare

The same film means: story.json is equal without "limits", and each scenes*.js and parts*.js is equal without comments and spaces (esbuild writes both forms).
The record and the mark of the render must fit the old files. If one thing is different, nothing changes: look at the slides, then record and render."""
import glob, hashlib, json, os, pathlib, re, subprocess, sys, time
T = pathlib.Path(__file__).resolve().parents[2]; S = T / "videos/story"; B = T / "build/story"
h = lambda *b: hashlib.sha256(b"".join(b)).hexdigest()[:16]
E = sorted(glob.glob(os.path.expanduser("~/.npm/_npx/*/node_modules/esbuild/bin/esbuild")), key=os.path.getmtime)
def old(p): return subprocess.run(["git", "show", f"HEAD:{p.relative_to(T)}"], cwd=T, capture_output=True, check=True).stdout
def bare(b): return subprocess.run([E[-1], "--loader=js", "--minify-whitespace", "--legal-comments=none", "--charset=utf8"], input=b, capture_output=True, check=True).stdout
def story(b): d = json.loads(b); d.pop("limits", None); return d
def same(i):
    F = S / i; J = [*sorted(F.glob("scenes*.js")), *sorted(F.glob("parts*.js"))]; A = [F / "story.json", *J]; was = {p: old(p) for p in A}; now = {p: p.read_bytes() for p in A}
    names = subprocess.run(["git", "ls-tree", "--name-only", "HEAD", f"videos/story/{i}/"], cwd=T, capture_output=True, text=True).stdout.split(); gone = {pathlib.Path(n).name for n in names if re.search(r"/(scenes|parts)[^/]*\.js$", n)} ^ {p.name for p in J}
    bad = [f"other files: {sorted(gone)}"] * bool(gone) + (["story.json"] if story(was[A[0]]) != story(now[A[0]]) else []) + [p.name for p in J if was[p] != now[p] and bare(was[p]) != bare(now[p])]
    return h(*[p.name.encode() + was[p] for p in A]), h(*[p.name.encode() + now[p] for p in A]), bad, [p.name for p in A if was[p] != now[p]]
def main():
    if not E: sys.exit("no esbuild here: run wrangler one time (npx wrangler --version)")
    dry = "--dry" in sys.argv; n = 0
    for i in [a for a in sys.argv[1:] if a[:2] != "--"]:
        a, b, bad, ch = same(i); rec = S / "checks" / f"{i}.txt"; q = B / i / "q/render"; t = rec.read_text()
        if bad: n += 1; print(i, "ANOTHER FILM:", ", ".join(bad)); continue
        if a == b: print(i, "no change"); continue
        if f"film: {a}" not in t or not q.exists() or q.read_text() != a: n += 1; print(i, "the record or the render does not fit the last commit: nothing changed"); continue
        if not dry: rec.write_text(t.replace(f"film: {a}", f"film: {b}", 1).rstrip("\n") + f"\nnote: {time.strftime('%Y-%m-%d')} only words outside the film changed ({', '.join(ch)}). samefilm.py compared the files: the same film\n"); q.write_text(b)
        print(i, "the same film,", ", ".join(ch), "changed" + (" (dry)" if dry else f": {a} -> {b}"))
    sys.exit(bool(n))
main()
