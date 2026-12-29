"""Prints one shell script with the boxes of the page, 2 to 8, then the task, in the order of the page. boxes.sh runs it with the names of the test."""
import json, pathlib, shlex, sys
L = json.loads(pathlib.Path(sys.argv[1]).read_text())
def run(c):
    c = c.replace("~/code/devops-from-zero/labs/bookshop-final", "$LAB")
    print("echo " + shlex.quote("$ " + c) + "\n" + c + '\nx=$?; [ $x = 0 ] || echo "[exit $x]"')
print("cd $LAB")
for n, s in enumerate(L["sections"], 1):
    if n == 1: continue
    print(f"echo; echo '## box {n}   '$(date +%H:%M:%S)")
    if n == 3: print("cd $LAB")
    if n == 6: print("""sed -i '' 's/^GREETING = .*/GREETING = "Hello from the Bookshop."/' shop/app.py""")
    for c in s["try"]["code"]["src"].split("\n"): run(c)
print("echo; echo '## the task'; cp $LAB/task/15-protect-limits.sh checks/")
run("./checks/15-protect-limits.sh")
print("""python3 - <<'P'
p = 'deploy/shop/visitors.yaml'; s = open(p).read()
s = s.replace('command: [python, /visitors.py]}', 'command: [python, /visitors.py], resources: {limits: {memory: 50Mi}}}'); open(p, 'w').write(s)
P""")
for c in ("git --no-pager diff", "git add .", 'git commit -qm "Stage fifteen: limits"', "git push -q", "./wait.sh", "./check.sh protect"): run(c)
print("echo; echo '## the drill'; cat > $W/drill.sh <<'P'\n" + L["drill"]["answer"]["src"] + "\nP"); run("bash $W/drill.sh")
