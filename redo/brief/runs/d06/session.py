"""session.py CONTAINER FILE.cmds [user]: runs the commands of a file in one bash on the practice server and prints them as a terminal shows them.
A line "##" is a heading, "\\" at the end continues a command. The exit code stands behind a command that fails."""
import subprocess, sys
box, name, user = sys.argv[1], sys.argv[2], (sys.argv[3:] or ["victor"])[0]
out, cmd = [], ""
for line in open(name):
    line = line.rstrip("\n")
    if not cmd and (not line or line.startswith("##")):
        if line: out.append("echo; echo " + repr(line))
        continue
    cmd += line
    if line.endswith("\\"): cmd += "\n"; continue
    q = cmd.replace("'", "'\\''")
    out.append(f"printf '%s\\n' '$ {q}'\neval '{q}'\n_c=$?; [ $_c = 0 ] || echo \"[exit $_c]\"")
    cmd = ""
r = subprocess.run(["docker", "exec", "-i", "-e", "SYSTEMD_PAGER=cat", "-e", "COLUMNS=110", "-u", user, "-w", "/home/" + user, box, "bash"], input="exec 2>&1\n" + "\n".join(out) + "\n", text=True, capture_output=True, timeout=300)
print((r.stdout + r.stderr).replace(box, "bookshop"))
