"""The search without quotes, in a real terminal with zsh: grep gets no file and waits for the keyboard. After 4 seconds this script presses Ctrl+C. Run it in the folder bookshop."""
import os, pty, select, time
pid, fd = pty.fork()
if not pid: os.execvpe("zsh", ["zsh", "-f", "-c", "grep -E refused|expired|timeout payments.log"], {"PATH": "/usr/bin:/bin", "TERM": "xterm"})
t = time.time(); out = b""; done = False
while time.time() - t < 4:
    if select.select([fd], [], [], .2)[0]:
        try: out += os.read(fd, 4096)
        except OSError: break
print(out.decode().replace("\r", "")); print("after 4 seconds, still there:", os.waitpid(pid, os.WNOHANG) == (0, 0)); os.write(fd, b"\x03"); os.waitpid(pid, 0)
