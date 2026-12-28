"""Types lines into a real, interactive bash in a container with no network and no mount, and prints what a person sees. Use: type_lines.py < lines. A line "!n" is an answer to a question (no wait for a prompt)."""
import os, pty, re, select, subprocess, sys, time
N = f"dfz-d03-{os.getpid()}"
pid, fd = pty.fork()
if pid == 0: os.execvp("docker", ["docker", "run", "-it", "--rm", "--network", "none", "--name", N, "--hostname", "bookshop", "-e", "TERM=dumb", "python:3.13-slim", "bash"])
def rd(quiet=.6, most=20):
    o = b""; t0 = last = time.time()
    while time.time() - t0 < most and (time.time() - last < quiet or not o):
        if select.select([fd], [], [], .1)[0]:
            try: b = os.read(fd, 65536)
            except OSError: break
            o += b; last = time.time()
    return o.decode(errors="ignore")
import fcntl, struct, termios; fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 50, 100, 0, 0))
o = rd(1.5)
for l in sys.stdin.read().split("\n"): os.write(fd, (l.lstrip("!") + "\n").encode()); o += rd(1.6 if "sleep" in l else .5)
os.write(fd, b"exit\n"); o += rd(1, 5)
print(re.sub(r"\x1b\[[?0-9;]*[a-zA-Z]", "", o.replace("\r", "")))
subprocess.run(["docker", "rm", "-f", N], capture_output=True)
