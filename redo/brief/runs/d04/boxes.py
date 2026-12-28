"""Run each box of the page as it stands in the lesson file, one after the other, in zsh with the tools of macOS. python3 boxes.py LESSON.json COPY_OF_THE_LAB
less gets no terminal here, so it prints its first lines only. The box with two windows: tail runs in the background while the next line writes."""
import json, os, subprocess, sys
L = json.load(open(sys.argv[1])); lab = os.path.abspath(sys.argv[2]); cwd = lab
env = {"PATH": "/usr/bin:/bin", "HOME": lab}
for n, s in enumerate(L["sections"]):
    cwd = lab if n == 0 else os.path.join(lab, "bookshop")
    print(f"\n== {s['try']['title']}")
    lines = s["try"]["code"]["src"].split("\n")
    for i, c in enumerate(lines):
        print(f"$ {c}")
        if c.startswith("less"): c += " | head -n 3"
        if " -f " in c:
            tail = subprocess.Popen(["zsh", "-f", "-c", "exec " + c], cwd=cwd, env=env, stdout=subprocess.PIPE, text=True); continue
        r = subprocess.run(["zsh", "-f", "-o", "interactivecomments", "-c", c], cwd=cwd, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=30)
        print(r.stdout.rstrip())
        if "--new-key" in c:
            tail.terminate(); print("(the first window)"); print(tail.stdout.read().rstrip())
r = subprocess.run(["zsh", "-f", "-c", L["lab"]["run"]], cwd=cwd, env=env, capture_output=True, text=True); print("\n== the command of the task"); print(r.stdout + r.stderr)
print("\n== the drill"); r = subprocess.run(["zsh", "-f", "-c", L["drill"]["answer"]["src"]], cwd=cwd, env=env, capture_output=True, text=True); print(r.stdout + r.stderr)
