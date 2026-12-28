#!/usr/bin/env python3
"""runbox.py LESSON FOLDER (--page | FILE.cmds) [--names shop,redis] [--ports 8000,5432]: runs commands one after the other and prints them with their output, as a terminal shows them. It is the proof that a box or a film terminal works.

  python3 redo/tools/runbox.py d20 <copy of labs/nailbox> --page --names nailbox,redis,postgres,try --images nailbox --ports 8000     each box (try) of the page, then the commands of the lab
  python3 redo/tools/runbox.py d20 <folder> redo/brief/runs/d20/film.cmds --names nailbox,redis --images nailbox --ports 8000          a list of commands; a line with "##" is a heading, "\\" continues a command

The computer is shared. So each container, volume and network of --names and each image of --images (only those that the lesson builds itself) gets "dfz-<lesson>-" in front while a command runs, and the first port of --ports becomes 20000 + 10 x lesson, the next one 1 more. The print has the names and ports of the lesson again,
and the path of FOLDER becomes <this folder>. Look at the first run with care: a name that is also a normal word can change at a wrong place (then give a different list, or a name that is not a word)."""
import argparse, json, os, pathlib, re, subprocess, sys, tempfile, time
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument("lesson"); a.add_argument("folder"); a.add_argument("file", nargs="?"); a.add_argument("--page", action="store_true"); a.add_argument("--names", default=""); a.add_argument("--images", default=""); a.add_argument("--ports", default=""); a.add_argument("--shell", default="bash"); A = a.parse_args()
P = f"dfz-{A.lesson}-"; N = sorted(filter(None, A.names.split(",")), key=len, reverse=True); PORT = {p: str(20000 + 10 * int(A.lesson[1:]) + i) for i, p in enumerate(filter(None, A.ports.split(",")))}
HOME = tempfile.mkdtemp(prefix="dfz-run-"); pathlib.Path(HOME, ".curlrc").write_text("silent\nshow-error\n")      # curl shows no progress in a terminal, but it does in a file
D = pathlib.Path(A.folder).resolve()


def there(c):
    for n in filter(None, A.images.split(",")): c = re.sub(r"(?<![\w/.-])" + re.escape(n) + r":(?=[\w.]+)(?!/)", P + n + ":", c)
    for n in N: c = re.sub(r"(?<![\w/.-])(name=)?" + re.escape(n) + r"(?=[\s\"',)]|$|:/|-data\b|-net\b)", lambda m: (m[1] or "") + P + n, c)
    for p, q in PORT.items(): c = re.sub(rf"(?<!\d){p}:(\d+)", rf"{q}:\1", c); c = re.sub(rf"(localhost|127\.0\.0\.1):{p}\b", rf"\1:{q}", c)
    return re.sub(r"docker ps( -a)?(?= |$)(?!.*--filter)", lambda m: m[0] + f" --filter name={P}", c)


def back(o):
    for f in ("/host_mnt" + str(D), "/private" + str(D), str(D)): o = o.replace(f, "<this folder>")
    for p, q in PORT.items(): o = o.replace(q, p)
    return re.sub(r"/Users/\w+", "~", o.replace(P, ""))


def run(text):
    cmd = ""
    for line in text.splitlines():
        if not cmd and (not line.strip() or line.startswith("#")):
            if line.strip(): print("\n" + line, flush=True)
            continue
        cmd += line + "\n"
        if line.endswith("\\"): continue
        try: r = subprocess.run([A.shell, "-c", there(cmd)], cwd=D, env={**os.environ, "CURL_HOME": HOME}, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, timeout=110); o, c = r.stdout, r.returncode
        except subprocess.TimeoutExpired as e: o, c = (e.stdout or b"").decode(errors="replace") + "\n[stopped after 110 s]", 0
        if re.match(r"docker (run -d|start|restart|compose up)", cmd): time.sleep(1)      # the time that a person needs for the next command
        print("$ " + cmd.rstrip("\n") + "\n" + back(o).rstrip("\n") + (f"\n[exit {c}]" if c else ""), flush=True); cmd = ""


if A.page:
    L = json.loads((pathlib.Path(__file__).resolve().parents[1] / f"content/lessons/{A.lesson}.json").read_text())
    for i, s in enumerate(L["sections"], 1):
        t = s.get("try") or {}
        if (t.get("code") or {}).get("lang") in ("bash", "sh", "text"): print(f"\n## box {i}: {t['title']}", flush=True); run(re.sub(r"^\$ ", "", t["code"]["src"], flags=re.M))
    if (L.get("lab") or {}).get("run"): print("\n## the lab", flush=True); run(L["lab"]["run"])
elif A.file: run(pathlib.Path(A.file).read_text())
else: sys.exit("give --page or a file")
