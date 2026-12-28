"""run.py FILE [FOLDER]: run the commands of FILE and print each one with its output, as a terminal shows them.

The computer is shared, so each name gets the prefix "dfz-d20-" and port 8000 becomes 20200 while a command runs. The print has the
names of the lesson again. `docker ps -a` shows only the containers of this lesson. Nothing else changes. An empty line or a line with "#" is not a command. "\\" continues a command.
"""
import os, pathlib, re, subprocess, sys, tempfile, time

P = "dfz-d20-"
H = tempfile.mkdtemp(); pathlib.Path(H, ".curlrc").write_text("silent\nshow-error\n")   # curl shows no progress in a terminal, and it does in a file


def there(c):
    c = c.replace("docker ps -a --no-trunc", f"docker ps -a --filter name={P} --no-trunc")   # only the containers of this lesson
    c = re.sub(r"(?<![\w/.-])(nailbox-\w+)", P + r"\1", c)
    c = re.sub(r"(?<![\w/.-])(nailbox|redis|postgres|try)(?=[\s\"',)]|$|:/|-data|:1\.\d)", P + r"\1", c)
    c = re.sub(r"(name=)(nailbox|redis|postgres|try)", r"\1" + P + r"\2", c)
    return re.sub(r"\b8000:8000", "20200:8000", c).replace("localhost:8000", "localhost:20200")


def back(o, folder):
    for f in ("/host_mnt" + str(pathlib.Path(folder).resolve()), str(pathlib.Path(folder).resolve())):
        o = o.replace(f, "<this folder>")
    return o.replace(P, "").replace("20200", "8000")


def run(text, folder):
    cmd = ""
    for line in text.splitlines():
        if not cmd and (not line.strip() or line.startswith("#")):
            if line.strip():
                print("\n" + line, flush=True)
            continue
        cmd += line + "\n"
        if line.endswith("\\"):
            continue
        r = subprocess.run(["bash", "-c", there(cmd)], cwd=folder, env={**os.environ, "CURL_HOME": H}, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=300)
        if re.match(r"docker (run -d|start|restart)", cmd):
            time.sleep(4)   # the time that a person needs for the next command, also on a busy computer
        print("$ " + cmd.rstrip("\n") + "\n" + back(r.stdout, folder).rstrip("\n") + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
        cmd = ""


if __name__ == "__main__":
    run(pathlib.Path(sys.argv[1]).read_text(), sys.argv[2] if len(sys.argv) > 2 else ".")
