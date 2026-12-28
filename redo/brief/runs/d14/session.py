"""session.py FILE.cmds: runs the commands of a file in one bash, in a copy of labs/practice-desk-server, and prints them as a terminal shows them.
"##" is a heading, "\\" at the end continues a command. The lines between "docker exec -it ... bash" and "exit" run in the container.
The containers have the names dfz-d14-... and the practice AWS has port 20140 while a command runs; the print has the names of the lesson."""
import os, re, subprocess, sys
lines, out, cmd, box = open(sys.argv[1]).read().splitlines(), [], "", None
q = lambda s: "'" + s.replace("'", "'\\''") + "'"
def add(c, to):
    to.append(f"printf '%s\\n' {q('$ ' + c)}\neval {q(c)}\n_c=$?; [ $_c = 0 ] || echo \"[exit $_c]\"")
inside = []
for l in lines:
    if not cmd and (not l or l.startswith("##")):
        if l: out.append("echo; echo " + q(l))
        continue
    cmd += l
    if l.endswith("\\"): cmd += "\n"; continue
    if cmd.startswith("docker exec -it"): box = cmd; out.append(f"printf '%s\\n' {q('$ ' + cmd)}"); inside = []
    elif box and cmd == "exit":
        out.append("docker exec -i -u ssm-user practice-desk-rehearsal bash <<'IN_THE_BOX' 2>&1\nexec 2>&1\ncd\ncurl() { command curl -sS \"$@\"; }\n" + "\n".join(inside) + "\necho '$ exit'\nIN_THE_BOX"); box = None
    else: add(cmd, inside if box else out)
    cmd = ""
pre = 'exec 2>&1\nshopt -s expand_aliases\ndocker() { local a=(); for x in "$@"; do a+=("${x//practice-desk-rehearsal/dfz-d14-rehearsal}"); done; command docker "${a[@]}"; }\n[ -f practice/env ] && source practice/env\n'
r = subprocess.run(["bash"], input=pre + "\n".join(out) + "\n", text=True, capture_output=True, timeout=1500, env=os.environ).stdout
r = r.replace(os.getcwd(), "<this folder>").replace("20140", "5050").replace("dfz-d14-", "practice-desk-")
print(re.sub(r"/Users/\w+", "~", r).lstrip("\n"), end="")
