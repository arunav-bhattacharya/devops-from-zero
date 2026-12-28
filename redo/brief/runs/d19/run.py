"""run.py FILE.cmds FOLDER MARK: run the commands of FILE in FOLDER (a copy of labs/nailbox-build), and print them as a terminal shows them.

    uv run --with pyte python run.py film.cmds /tmp/copy r1

The computer is shared, so each image and container gets "dfz-d19-" in front while it runs, and port 8000 is 20190. MARK goes into a LABEL after
FROM, so tidy.sh finds the images again (a LABEL is no step in the output of a build). It does not separate the cache: cache.py does. "docker build" in a line
after "#new" runs with --no-cache, as on a computer that never made this image: other lessons also have the step WORKDIR /app. The print has the names of
the lesson. A build runs in a terminal of 110 columns, and the print is its last picture. "##" is a heading, "\\" continues a command.
"""
import fcntl, os, pathlib, pty, re, struct, subprocess, sys, tempfile, termios, time
import pyte
P, W = "dfz-d19-", 110
HOME = tempfile.mkdtemp(); pathlib.Path(HOME, ".curlrc").write_text("silent\nshow-error\n")   # curl shows no progress in a terminal, but it does in a file
FILE, D, MARK = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]).resolve(), sys.argv[3]


def there(c):
    c = re.sub(r"(?<![\w/.-])nailbox(?=:\w)", P + "nailbox", c)
    c = re.sub(r"(--name |rm -f |docker images |docker logs |docker stop |docker exec |docker inspect |-d --name )nailbox(?![\w:])", r"\1" + P + "nailbox", c)
    return c.replace("8000:8000", "20190:8000").replace("localhost:8000", "localhost:20190")


def back(o):
    o = o.replace("/private" + str(D), "<this folder>").replace(str(D), "<this folder>").replace(P, "").replace("20190", "8000")
    return re.sub(r"/Users/\w+", "~", o)


def term(cmd):
    """Run cmd in a terminal, and return its last picture and its exit code."""
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(D); os.environ["TERM"] = "xterm-256color"; time.sleep(0.2); os.execvp("bash", ["bash", "-c", cmd])
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 60, W, 0, 0))
    screen = pyte.Screen(W, 60); stream = pyte.ByteStream(screen)
    while True:
        try: b = os.read(fd, 65536)
        except OSError: break
        if not b: break
        stream.feed(b)
    code = os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1])
    return "\n".join(l.rstrip() for l in screen.display).rstrip(), code


def mark():
    for f in D.glob("Dockerfile*"):
        t = f.read_text()
        if "LABEL run=" not in t: f.write_text(re.sub(r"^(FROM python.*)$", rf"\1\nLABEL run={MARK}", t, count=1, flags=re.M))


cmd, new = "", False
for line in FILE.read_text().splitlines():
    if not cmd and (not line.strip() or line.startswith("#")):
        new = new or line.startswith("#new")
        if line.startswith("##"): print("\n" + line, flush=True)
        continue
    cmd += line + "\n"
    if line.endswith("\\"): continue
    mark(); c = there(cmd.rstrip("\n"))
    if new and cmd.startswith("docker build"): c, new = c.replace("docker build", "docker build --no-cache"), False
    if cmd.startswith("docker build") and "--check" not in cmd and "progress" not in cmd: o, code = term(c)
    else:
        r = subprocess.run(["bash", "-c", c], cwd=D, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, env={**os.environ, "CURL_HOME": HOME}); o, code = r.stdout, r.returncode
    if cmd.startswith("docker run -d"): time.sleep(1)
    print("$ " + cmd.rstrip("\n") + "\n" + back(o).rstrip("\n") + (f"\n[exit {code}]" if code else ""), flush=True); cmd = ""
