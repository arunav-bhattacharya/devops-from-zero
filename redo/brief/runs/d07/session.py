"""session.py CONTAINER FILE.cmds [user]: runs the commands of a file in one login shell and prints them as a terminal shows them.
A line "##" is a heading, "\\" at the end continues a command. The exit code stands behind a command that fails.
The login is real (su -, with PAM), so PATH is the PATH of a person. Questions of ssh get the practice password."""
import subprocess, sys
box, name, user = sys.argv[1], sys.argv[2], (sys.argv[3:] or ["zoe"])[0]
ASK = "printf '%s\\n' '#!/bin/bash' 'case \"$1\" in *yes/no*) echo yes;; *) echo practice;; esac' > /tmp/ask; chmod 755 /tmp/ask"
subprocess.run(["docker", "exec", box, "bash", "-c", ASK], check=True)
out, cmd = [], ""
for line in open(name):
    line = line.rstrip("\n")
    if not cmd and (not line or line.startswith("##")):
        if line: out.append("echo; echo " + repr(line))
        continue
    cmd += line
    if line.endswith("\\"): cmd += "\n"; continue
    q = cmd.replace("'", "'\\''")
    out.append(f"printf '%s\\n' '$ {q}'\n(exit $_c); eval '{q}' < /dev/null\n_c=$?; [ $_c = 0 ] || echo \"[exit $_c]\"")
    cmd = ""
top = "exec 2>&1\nexport SSH_ASKPASS=/tmp/ask SSH_ASKPASS_REQUIRE=force SYSTEMD_PAGER=cat COLUMNS=110 _c=0\n"
r = subprocess.run(["docker", "exec", "-i", box, "su", "-", user], input=top + "\n".join(out) + "\n", text=True, capture_output=True, timeout=600)
print((r.stdout + r.stderr).replace("dfz-d07-", ""))
