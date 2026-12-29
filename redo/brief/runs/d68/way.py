"""way.py START TEXT RUNNER-LOG: asks the front page each half second until each of ten answers in a row has the new text. Prints each moment, in seconds from the push."""
import pathlib, re, subprocess, sys, time, urllib.request
t0, text, log = float(sys.argv[1]), sys.argv[2], pathlib.Path(sys.argv[3]); size = log.read_text().count("GREEN"); seen = set(); row = bad = n = 0
def at(what): print(f"{time.time() - t0:6.1f} s  {what}", flush=True)
def once(key, what):
    if key not in seen: seen.add(key); at(what)
def k(*a): return subprocess.run(["kubectl", *a], capture_output=True, text=True).stdout
while time.time() - t0 < 500 and row < 10:
    try: page = urllib.request.urlopen("http://localhost:20681/", timeout=3).read().decode().strip(); n += 1
    except OSError: page = ""; bad += 1
    if page == text: once("new", "the first visitor sees the new text"); row += 1
    else: row = 0
    if log.read_text().count("GREEN") > size: once("green", "the pipeline is green, and its commit is in Git")
    if "green" in seen and "argo" not in seen:
        head = subprocess.run(["git", "ls-remote", "origin", "main"], capture_output=True, text=True).stdout[:40]
        if k("-n", "argocd", "get", "application", "shop", "-o", "jsonpath={.status.sync.revision}") == head: once("argo", "Argo CD has this commit")
    time.sleep(.5)
at(f"ten answers in a row are new ({n} answers, {bad} failed)")
