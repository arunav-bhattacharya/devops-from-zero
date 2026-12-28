#!/usr/bin/env python3
"""hidden.py NAME TEXT -- command: runs `ansible-vault encrypt_string --prompt`, types NAME and the hidden TEXT when it asks, and prints what the terminal shows."""
import os, pty, sys, time
i = sys.argv.index("--"); pid, fd = pty.fork()
if pid == 0: os.execvp(sys.argv[i + 1], sys.argv[i + 1:])
buf = b""; todo = [(b"no name): ", sys.argv[1]), (b"(hidden): ", sys.argv[2])]
while True:
    try: d = os.read(fd, 4096)
    except OSError: break
    if not d: break
    buf += d
    if todo and todo[0][0] in buf: time.sleep(0.7); os.write(fd, todo.pop(0)[1].encode() + b"\n")
print(buf.decode().replace("\r\n", "\n"), end=""); os.waitpid(pid, 0)
