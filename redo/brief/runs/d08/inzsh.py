"""Run commands one after the other in a real terminal (a pseudo terminal with zsh), as the reader sees them, and print them with their output.
    python3 inzsh.py HOME FOLDER < commands      one command on each line, "# text" is a title, "# at 10" is the time of the next commit. HOME is a temporary folder, so no Git settings of the computer count.
The dates of new commits are fixed with GIT_AUTHOR_DATE and GIT_COMMITTER_DATE (one hour more for each commit)."""
import os, pty, re, subprocess, sys
HOME, cwd = os.path.realpath(sys.argv[1]), sys.argv[2]; hour = 12
for c in sys.stdin.read().split("\n"):
    if not c.strip(): continue
    if c.startswith("# at "): hour = int(c[5:]) - 1; continue
    if c.startswith("# "): print("\n" + c); continue
    if c.startswith("cd "): cwd = c[3:].replace("~", HOME); print("$ " + c); continue
    if re.search(r"git (commit|revert)", c): hour += 1
    d = f"2026-10-06T{hour}:00:00+0000"; out = b""
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(cwd.replace("~", HOME)); os.execve("/bin/zsh", ["zsh", "-f", "-c", c], {"HOME": HOME, "PATH": os.environ["PATH"], "TERM": "xterm", "GIT_PAGER": "cat", "GIT_CONFIG_NOSYSTEM": "1", "GIT_AUTHOR_DATE": d, "GIT_COMMITTER_DATE": d, "LC_ALL": "en_US.UTF-8"})
    while True:
        try: b = os.read(fd, 4096)
        except OSError: break
        if not b: break
        out += b
    code = os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1])
    t = re.sub(r"\x1b\[[?0-9;]*[a-zA-Z]", "", out.decode(errors="replace").replace("\r", "")).replace(HOME, "~").rstrip("\n")
    print("$ " + c + (f"   [exit {code}]" if code else "") + ("\n" + t if t else ""))
