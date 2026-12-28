#!/bin/bash
# A reader who pastes each box of the page at once into zsh, the shell of a Mac: a real terminal, and the paste as Terminal sends it. HOME is an empty folder. Then the task of the page.
#   redo/tools/m2.sh d59 lab redo/brief/runs/d59/paste.sh LOG
DC=${DOCKER_CONFIG:-$HOME/.docker}; DH=${DOCKER_HOST:-$(docker context inspect -f '{{.Endpoints.docker.Host}}')}
. "$(dirname "$0")/lib.sh"; exec > "$HERE/$1" 2>&1; echo "processors of Docker: $(docker info -f '{{.NCPU}}')"; stop_if_full
export DOCKER_CONFIG=$DC DOCKER_HOST=$DH; mkdir "$W/home" "$W/bin" "$W/wheelhouse-mesh"; cp "$LAB"/* "$W/wheelhouse-mesh/"; D=$(command -v docker); K=$(command -v kind)
printf '#!/bin/bash\na=(); for x in "$@"; do a+=("${x/#container:wheelhouse-/container:%s-}"); done; exec %s "${a[@]}"\n' "$C" "$D" > "$W/bin/docker"
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = wheelhouse ] && x=%s; a+=("$x"); done; exec %s "${a[@]}"\n' "$C" "$K" > "$W/bin/kind"
chmod +x "$W/bin"/*; export PATH=$W/bin:$PATH HOME=$W/home; cd "$W/wheelhouse-mesh"
python3 - "$ROOT/redo/content/lessons/d59.json" <<'P' | clean
import json, os, pty, re, select, sys, time
L = json.load(open(sys.argv[1])); C = lambda w, n="", h="payments": f"kubectl exec {n}deploy/{w} -- curl -sS \\\n  -w '\\n%{{http_code}}\\n' \\\n  -d 'customer=edith&euros=480' {h}/charge"
V = "kubectl exec -n office deploy/report -- curl -sS \\\n  -w '\\n%{http_code}\\n' payments.shop/version"
boxes = [(s["try"]["title"], s["try"]["code"]["src"]) for s in L["sections"]]
boxes.append(("the task", L["lab"]["run"] + "\nkubectl label namespace office istio-injection=enabled\nkubectl rollout restart deployment -n office; kubectl rollout status deployment -n office\nsleep 60\n" + V + "\nprintf '    - from:\\n        - source:\\n            principals:\\n              - cluster.local/ns/office/sa/report\\n      to:\\n        - operation:\\n            methods: [\"GET\"]\\n            paths: [\"/version\"]\\n' >> authorizationpolicy.yaml\nkubectl apply -f authorizationpolicy.yaml; sleep 60\n" + "\n".join([V, C("report", "-n office ", "payments.shop"), C("newsletter"), C("checkout")]) + "\nkind delete cluster --name wheelhouse"))
pid, fd = pty.fork()
if pid == 0:
    os.environ.update(PS1="%1~ $ ", TERM="xterm", COLUMNS="200"); os.execvp("zsh", ["zsh", "-f", "-i"])
import fcntl, struct, termios; fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 50, 200, 0, 0))
def until(mark, limit):
    out, t = b"", time.time()
    while time.time() - t < limit:
        if select.select([fd], [], [], 1)[0]:
            try: out += os.read(fd, 65536)
            except OSError: return out, "the shell ended"
            if mark in out: return out, ""
    return out, f"NOT FINISHED after {limit} s"
time.sleep(2); os.write(fd, b"\r")
for i, (name, src) in enumerate(boxes, 1):
    mark = f"box-{i}-done"; t = time.time()
    os.write(fd, b"\x1b[200~" + src.encode() + b"\x1b[201~\r"); time.sleep(1); os.write(f:=fd, f"echo box-{i}-'done'\r".encode())
    out, bad = until(mark.encode(), 900); x = re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]|\x1b[=>]|\x1b\][^\x07]*\x07", "", out.decode(errors="replace")).replace("\r\n", "\n").replace("\r", "\n")
    x = "\n".join(l.rstrip() for l in x.split("\n") if l.strip() and not 0x2800 <= ord(l.strip()[0]) <= 0x28FF); print(f"\n## box {i}: {name} ({time.time() - t:.0f} s) {bad}\n{x}", flush=True)
    if bad: break
os.write(fd, b"\x03exit\r")
P
cd /; docker ps -a --filter name=dfz-d59 --format '{{.Names}}'; stop_if_full; echo end
