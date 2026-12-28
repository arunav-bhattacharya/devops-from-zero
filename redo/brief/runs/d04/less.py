"""less in a real terminal (24 lines of 80 letters): the first page, G (the end), g (the start), /refused, q. Run it in a copy of labs/payment-log.
With more words after the name, it starts these words instead, for example: docker run -it ... postgres:18 less payments.log"""
import os, pty, select, sys, time, fcntl, termios, struct, re
pid, fd = pty.fork()
if not pid:
    if sys.argv[1:]: os.execvp(sys.argv[1], sys.argv[1:])
    os.environ.update(TERM="xterm", PATH="/usr/bin:/bin", LESS=""); os.chdir("bookshop"); os.execvp("less", ["less", "payments.log"])
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 24, 80, 0, 0))
def read(t=2.0):
    out = b""
    while select.select([fd], [], [], t)[0]:
        try: b = os.read(fd, 65536)
        except OSError: break
        if not b: break
        out += b
    s = re.sub(r"\x1b[\[\]()][0-9;?]*[A-Za-z=>]?|\x1b[=>M]|[\r\x07]", "", out.decode())
    return [l for l in s.split("\n") if l.strip()]
print("==", "container" if sys.argv[1:] else "Darwin")
for name, key in (("less payments.log", ""), ("G", "G"), ("g", "g"), ("/refused", "/refused\r"), ("/error", "/error\r"), ("q", "\r" + "q")):
    if key: os.write(fd, key.encode())
    L = read(); print(f"\n-- {name}: {len(L)} lines come"); print("\n".join(L[:2] + ["   ..."] + L[-3:] if len(L) > 6 else L))
print("\nexit code", os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1]))
