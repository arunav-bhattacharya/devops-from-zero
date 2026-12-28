"""Does zsh ask before "rm" with a star alone? An empty temporary folder with four empty folders, and a false "rm" first in PATH that only prints its arguments: nothing is deleted. The answer is n."""
import os, pty, select, tempfile, time, pathlib, re
W = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d03-")); B = W / "bin"; S = W / "bookshop"; B.mkdir(); S.mkdir()
(B / "rm").write_text('#!/bin/sh\necho "FALSE RM GETS: $@"\n'); (B / "rm").chmod(0o755)
for d in ("app", "config", "logs", "photos"): (S / d).mkdir()
pid, fd = pty.fork()
if pid == 0:
    os.chdir(S); os.execve("/bin/zsh", ["zsh", "-f", "-i"], {"PATH": f"{B}:/usr/bin:/bin", "PS1": "$ ", "TERM": "dumb", "HOME": str(W)})
def rd(t):
    o = b""; end = time.time() + t
    while time.time() < end:
        if select.select([fd], [], [], .1)[0]:
            try: o += os.read(fd, 4096)
            except OSError: break
    return o.decode(errors="ignore")
o = rd(1.5)
for l in ("which rm\n", "echo $ZSH_VERSION\n", "rm -rf logs/old *\n", "n", "rm -rf logs/old*\n", "rm -rf app config\n", "echo none*\n", "exit\n"): os.write(fd, l.encode()); o += rd(1.8)
print(re.sub(r"\x1b\[[?0-9;]*[a-zA-Z]", "", o.replace("\r", "").replace(str(W), "/tmp/x").replace("/private/tmp/x", "/tmp/x")))
