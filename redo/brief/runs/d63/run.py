#!/usr/bin/env python3
"""run.py (--page | FILE.cmds ...): runs commands in one terminal, in a copy of labs/greenleaf, and prints them with their output. The logs show the names of the lesson.

The computer is shared. So while a command runs, each container, image, network and cluster has the prefix "dfz-d63-", the ports are 20630 to 20632, and ~/keys is a temporary folder.
Each cosign call gets a proxy that does not exist, so it can reach only the registry on this computer: no transparency log and no sign-in.
A cluster needs its place: python3 redo/tools/turn.py kube 2 -- python3 redo/brief/runs/d63/run.py film.cmds > film1.log"""
import fcntl, json, os, pathlib, re, shutil, subprocess, sys, tempfile, time
LOCK = open(pathlib.Path(tempfile.gettempdir()) / "dfz-d63.lock", "w"); fcntl.flock(LOCK, fcntl.LOCK_EX)      # one run at a time, because all runs use the same names
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]; W = pathlib.Path(tempfile.mkdtemp(prefix="d63-")).resolve(); D = W / "greenleaf"
shutil.copytree(TOP / "labs/greenleaf", D, ignore=shutil.ignore_patterns("sbom", "__pycache__", "*.bak", "policy.yaml", "requirements.txt"))
PORT = {"8063": "20630", "5001": "20631", "8000": "20632"}; P = "dfz-d63-"; NET = P + "net"
for f in ["Dockerfile", "Dockerfile.loose", "Dockerfile.other", "cluster.yaml", "hosts.toml", "policy.sh"]:
    p = D / f; p.write_text(p.read_text().replace("internal:8063", "internal:20630").replace("5001", "20631"))
(W / ".curlrc").write_text("-s\n-S\n")
ENV = {"CURL_HOME": str(W), **os.environ, "KUBECONFIG": str(W / "kube"), "KIND_EXPERIMENTAL_DOCKER_NETWORK": NET, "COSIGN_PASSWORD": "practice", "BUILDKIT_PROGRESS": "plain", "TERM": "dumb"}
def there(c):
    c = c.replace("~/keys", str(W / "keys")).replace("5001", "20631").replace("8063:8063", "20630:8063").replace("localhost:8063", "localhost:20630").replace("8000:8000", "20632:8000").replace("localhost:8000", "localhost:20632")
    c = re.sub(r"(?<![\w/.-])(greenleaf|labels|stock):(?=[\d$])", P + r"\1:", c)
    c = c.replace("|greenleaf:|labels:|stock:)", f"|{P})")
    if "docker" in c: c = re.sub(r"(?<=[\s=])(packages|registry|shop)(?=$|\s)", P + r"\1", c); c = re.sub(r" kind (?=dfz)", f" {NET} ", c); c = c.replace("docker build ", "docker build --label dfz=d63 ")
    if "kind " in c: c = re.sub(r"--name greenleaf", f"--name {P}greenleaf", c)
    return re.sub(r"\bcosign (?=sign|verify|attest|tree|generate|download)", "HTTPS_PROXY=http://127.0.0.1:9 HTTP_PROXY=http://127.0.0.1:9 NO_PROXY=localhost,registry.localhost cosign ", c)
def back(o):
    o = o.replace(os.environ.get("USER", "@"), "helen"); o = re.sub(r"\x1b\[[0-9;]*m", "", o).replace(str(W / "keys"), "~/keys").replace(str(D), "<this folder>").replace(str(W), "<temp>")
    for a, b in PORT.items(): o = o.replace(b, a)
    return re.sub(r"/Users/\w+", "~", o.replace("/private/var", "/var").replace(NET, "kind").replace(P, ""))
sh = subprocess.Popen(["bash"], cwd=D, env=ENV, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
def run(c):
    print("$ " + c, flush=True); t = time.time(); sh.stdin.write(there(c) + "\necho \"@@ $?\"\n"); sh.stdin.flush(); out = ""
    for l in sh.stdout:
        if m := re.search(r"@@ (\d+)$", l.rstrip("\n")): out += l[:m.start()]; code = m[1]; break
        out += l
    for f in D.glob("sbom/" + P + "*"): f.rename(f.with_name(f.name.replace(P, "")))
    if c.startswith("kind create") and code != "0": sys.exit("no cluster: " + back(out))
    out = re.sub(r"(    --hash=sha256:[0-9a-f]{64}( \\\\)?\n){4,}", "    ... (many more hashes)\n", out)
    s = time.time() - t; print(back(out).rstrip("\n") + ("\n" if out.strip() else "") + (f"[exit {code}] " if code != "0" else "") + (f"[{s:.1f} s]" if s > 4 else ""), flush=True)
    if "--page" in sys.argv and re.search("apply -f policy|^helm install", c): time.sleep(20)      # the box says: wait
    if re.search(r"docker (run -d|start)", c): time.sleep(3)
def lines(text):
    cmd = ""
    for l in text.splitlines():
        if not cmd and (not l.strip() or l.startswith("#")):
            if l.startswith("## sleep"): time.sleep(int(l.split()[2]))
            elif l.strip(): print("\n" + l, flush=True)
            continue
        cmd += l + "\n"
        if not l.endswith("\\"): run(cmd.rstrip("\n")); cmd = ""
def gone():
    q = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout.split()
    subprocess.run(["kind", "delete", "cluster", "--name", P + "greenleaf", "-q"], env=ENV)
    for n in q("docker", "ps", "-aq", "--filter", f"name={P}"): q("docker", "rm", "-fv", n)
    q("docker", "network", "rm", NET); I = [i for i in q("docker", "images", "--format", "{{.Repository}}:{{.Tag}}") if i.startswith((P, "registry.localhost:20631/"))]
    if I: q("docker", "rmi", "-f", *I)
    q("docker", "image", "prune", "-f", "--filter", "label=dfz=d63"); sh.stdin.close(); shutil.rmtree(W, ignore_errors=True)
def free(): return subprocess.run("docker run --rm nginx:1.28 df -h / | tail -1", shell=True, capture_output=True, text=True).stdout.split()[3]
try:
    print(time.strftime("%Y-%m-%d %H:%M"), "| free:", free())
    for a in sys.argv[1:]:
        if a == "--page":
            L = json.loads((TOP / "redo/content/lessons/d63.json").read_text())
            for i, s in enumerate(L["sections"], 1):
                if i == len(L["sections"]): print("\n## the task, before the clean-up"); lines((HERE / "task.cmds").read_text())
                if s.get("try"): print(f"\n## box {i}: {s['try']['title']}"); lines(s["try"]["code"]["src"])
        else: lines((HERE / a).read_text())
    print("\nfree:", free(), "| end")
finally: gone()
