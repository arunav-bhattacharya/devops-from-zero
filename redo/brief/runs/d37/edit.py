#!/usr/bin/env python3
"""edit.py NAME: does what a reader types in the editor. Run it in labs/parcelpost/emails."""
import re, sys
G, V, T, S = "group_vars/web.yml", "roles/mail/vars/main.yml", "roles/mail/tasks/main.yml", "site.yml"
def sub(f, a, b):
    s = open(f).read(); n = re.sub(a, b, s, count=1, flags=re.M); assert n != s, (f, a); open(f, "w").write(n)
def add(f, l): open(f, "a").write(l + "\n")
{"port-on": lambda: add(G, "mail_port: 2525"), "port-off": lambda: sub(G, r"^mail_port: 2525\n", ""),
 "repair": lambda: sub(V, r"^mail_host:.*\n", ""),
 "no-host": lambda: sub(G, r"^mail_host:", "#mail_host:"), "host": lambda: sub(G, r"^#mail_host:", "mail_host:"),
 "diff": lambda: sub(T, r"^  notify:", "  diff: false\n  notify:"), "mode": lambda: sub(T, r"^(    dest:.*\n)", r'\1    mode: "0600"\n'),
 "group-10": lambda: add(G, "mail_timeout: 10"), "group-off": lambda: sub(G, r"^mail_timeout: 10\n", ""),
 "play-15": lambda: sub(S, r"^  roles:", "  vars:\n    mail_timeout: 15\n  roles:"), "play-off": lambda: sub(S, r"^  vars:\n    mail_timeout: 15\n", ""),
}[sys.argv[1]]()
