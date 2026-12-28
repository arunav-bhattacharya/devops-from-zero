#!/usr/bin/env python3
"""paste.py LESSON MINUTES: pastes each box of the page at once into zsh (a pty), then the task with its bundle. Started by paste.sh."""
import json, os, pty, re, select, subprocess, sys, time
L = json.load(open(sys.argv[1])); MIN = sys.argv[2]; TASK = len(sys.argv) > 3      # a third word: only the task


def shell():
    pid, fd = pty.fork()
    if pid == 0:
        os.environ.update(TERM="xterm", PS1="$ ", COLUMNS="200")
        os.execvp("zsh", ["zsh", "-f", "-i"])
    time.sleep(2)
    return fd


def paste(fd, box, limit=600):
    t = time.time()
    os.write(fd, b"\x1b[200~" + (box + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r")
    out, end = b"", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536)
            if b"BOX_END_2" in out: break
    ok = b"BOX_END_2" in out
    s = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", out.decode(errors="replace"))
    s = s.split("BOX_END_$((1+1))", 1)[-1]
    skip = r"(clusterrole|role|service|secret|customres|validating|mutating|namespace/linkerd|cronjob|configmap/l|deployment.apps/l|√|\s*•|\s*✓|  File|    )"
    print(f"\n== {'finished' if ok else 'NOT FINISHED'} after {time.time()-t:.0f} s\n" + "\n".join(l[:170] for l in s.splitlines() if l.strip() and not re.match(skip, l)), flush=True)
    if not ok: os.write(fd, b"\x03"); time.sleep(1)
    return s


fd = shell(); end = 0
for n, s in enumerate([] if TASK else L["sections"], 1):
    c = s["try"]["code"]
    if c["lang"] != "bash": continue
    src = c["src"].replace('"20 minutes"', f'"{MIN} minutes"')
    if n == 3:
        w = max(0, end + 60 - time.time()); print(f"\n[wait {w:.0f} s: until one minute after the end]", flush=True); time.sleep(w)
    print(f"\n#### box {n}: {s['try']['title']}", flush=True)
    if n == 1: end = time.time() + int(MIN) * 60 + 60
    paste(fd, src)

print("\n#### the task: the first box again, with the folder old and two days", flush=True)
paste(fd, L["lab"]["run"])
two = subprocess.Popen(["bash", "-c", "while sleep 1; do curl -s localhost:8600/rent; done > rents.txt"])      # the second terminal
U = "linkerd upgrade --identity-trust-anchors-file {} | kubectl apply -f - | tail -1\nlinkerd check | tail -1\nkubectl rollout restart deployment\nkubectl rollout status deployment --timeout=200s\nfor i in $(seq 60); do [ $(kubectl get pods --no-headers | wc -l) = 6 ] && break; sleep 2; done; echo \"$((i*2)) s until only six Pods are there\"\nsort rents.txt | uniq -c"
time.sleep(10)
paste(fd, './certificates.sh new "1 year"\ncat old/ca.crt new/ca.crt > both.crt\n' + U.format("both.crt"))
paste(fd, U.format("both.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key"))
paste(fd, U.format("new/ca.crt") + "\nsleep 15\nsort rents.txt | uniq -c\nlinkerd check --proxy | grep -E 'anchor|CA'\nlinkerd check --proxy | tail -1")
print("\n#### the short way: all at once, with --force and a valid old anchor", flush=True)
paste(fd, ': > rents.txt\n./certificates.sh other "1 year"\n' + U.format("other/ca.crt --force --identity-issuer-certificate-file other/issuer.crt --identity-issuer-key-file other/issuer.key") + "\nsleep 15\nsort rents.txt | uniq -c")
two.kill()
paste(fd, "kind delete cluster --name rowboat")
