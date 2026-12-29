#!/usr/bin/env python3
"""rightplace.py COPYFOLDER [lesson ...]: a reader who follows the steps, in the right folders, with false tools that always succeed (docker, kind, kubectl, aws, terraform ...). Does a box with a guard ("in", "on", the cluster) refuse to run?
COPYFOLDER has the texts of the copy button (copybox.cjs). Each lesson gets one zsh for all its boxes, a temporary home and a copy of labs/. Nothing real is touched."""
import glob, json, os, pathlib, re, shutil, subprocess, sys, tempfile
T = pathlib.Path(__file__).resolve().parents[2]; C = pathlib.Path(sys.argv[1]); ids = sys.argv[2:] or sorted(p.stem for p in (T / "redo/content/lessons").glob("d*.json"))
FAKE = "docker kind helm istioctl linkerd argocd aws terraform tflint checkov trivy cosign syft gh curl ollama uv uvx python3 python node npm java gradle gradlew ansible ansible-playbook ansible-vault ansible-galaxy ansible-lint ssh ssh-keygen ssh-copy-id scp open brew k6 psql redis-cli sudo systemctl journalctl crontab sleep pytest actionlint kyverno conftest promtool amtool logcli dig nc openssl".split()
sys.path.insert(0, str(T / "redo/site")); src = (T / "redo/site/build.py").read_text(); CL = eval(re.search(r"^CLUSTER = (\{.*\})$", src, re.M)[1]); n = bad = 0
for i in ids:
    L = json.loads((T / f"redo/content/lessons/{i}.json").read_text()); all_ = "\n".join(((s.get("try") or {}).get("code") or {}).get("src", "") for s in L["sections"]); m = re.search(r"kind create cluster[^\n]*--name[ =](\S+)", all_); ctx = "kind-" + (CL.get(i) or (m and m[1]) or "x")
    W = pathlib.Path(tempfile.mkdtemp(prefix="dfz-right-")); H = W / "home"; R = H / "code/devops-from-zero"; B = W / "bin"; R.mkdir(parents=True); B.mkdir(); shutil.copytree(T / "labs", R / "labs", symlinks=True, ignore=shutil.ignore_patterns("node_modules", ".git", ".venv", "practice")); (R / "content").mkdir()
    for f in FAKE: (B / f).write_text("#!/bin/sh\nexit 0\n"); (B / f).chmod(0o755)
    (B / "kubectl").write_text(f'#!/bin/sh\n[ "$1 $2" = "config current-context" ] && echo {ctx}\nexit 0\n'); (B / "kubectl").chmod(0o755)
    (H / ".gitconfig").write_text("[user]\nname=R\nemail=r@example.com\n[init]\ndefaultBranch=main\n[protocol \"file\"]\nallow=always\n"); S = [f"cd {R}"]; k = 0
    for q in L["sections"]:
        t = q.get("try")
        if not t: continue
        k += 1; f = C / f"{i}-{k}.sh"; g = re.findall(r"[Oo]pen (?:the folder )?`(labs/[\w./-]+)`|(?:[Gg]o (?:back )?(?:in)?to|[Ss]tay in|[Oo]pen|folder) (?:the folder )?`([~\w./-]+/?)`", " ".join(t["steps"]))
        S.append(f"echo '@@{k}'")
        for a, b in g[:2]:
            d = a or b; S.append(f'[ -d "{R}/{d}" ] && cd "{R}/{d}" || {{ [ -d {d if d.startswith("~") else chr(34) + d + chr(34)} ] && cd {d if d.startswith("~") else chr(34) + d + chr(34)}; }} 2>/dev/null')
        if f.exists():
            on = (t.get("code") or {}).get("on"); S.append(f"hostname() {{ echo {on or 'mac'}; }}"); S.append(f'export AT="$PWD"; source {f} < /dev/null; echo "@at $AT -> $PWD"')
    p = W / "all.zsh"; p.write_text("\n".join(S) + "\n")
    try: r = subprocess.run(["zsh", "-f", str(p)], cwd=R, env={"HOME": str(H), "PATH": f"{B}:/usr/bin:/bin", "TERM": "dumb", "TMPDIR": str(W), "GIT_CONFIG_NOSYSTEM": "1", "GIT_PAGER": "cat"}, capture_output=True, text=True, errors="ignore", timeout=90); o = r.stdout + r.stderr
    except subprocess.TimeoutExpired as e: o = (e.stdout or b"").decode(errors="ignore") + "\n@@time"
    for part in re.split(r"^@@", o, flags=re.M)[1:]:
        h = part.split("\n", 1)[0]; n += 1
        if "Nothing ran" in part: bad += 1; print(i, "part", h, "|", next(l for l in part.split("\n") if "Nothing ran" in l)[:120], "|", (re.findall(r"@at (.*)", part) or ["?"])[0].replace(str(H), "~").replace("/private", "")[:110])
        if h == "time": print(i, "stopped after 90 s")
    shutil.rmtree(W, ignore_errors=True)
print(f"{n} boxes, {bad} refuse to run")
