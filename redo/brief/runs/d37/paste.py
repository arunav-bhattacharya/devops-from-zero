#!/usr/bin/env python3
"""paste.py FILE: does what a reader does in the editor: the open line of mail_password in group_vars/web.yml goes out, and the locked text of FILE comes in."""
import re, sys
t = open(sys.argv[1]).read(); t = t[t.index("mail_password: !vault"):].split("\n")
lines = [t[0]]
for l in t[1:]:
    if not l.startswith("          "): break
    lines.append(l)
p = "group_vars/web.yml"; s = open(p).read()
open(p, "w").write(re.sub(r"mail_password:.*\n(          .*\n)*", lambda m: "\n".join(lines) + "\n", s))
