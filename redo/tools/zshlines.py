#!/usr/bin/env python3
"""zshlines.py DIR: the colours of the commands of a film. It reads DIR/commands.txt (one command after the other, an empty line between them) and writes DIR/parts-lines.js, which videos/story/term.js uses.
site/zshcolor.py finds the parts of a command, so a command has the same colours in a film and on the page (site/form.css, the theme Fast)."""
import itertools, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "site")); import zshcolor
GREEN, YELLOW, CYAN, MAGENTA = "#3FD36B", "#E9CF5E", "#3CCFE0", "#D392F0"
COL = {"arg0": GREEN, "precommand": GREEN, "subcommand": YELLOW, "reserved": YELLOW, "quoted": YELLOW, "dollar": CYAN, "option": CYAN, "variable": "#87D75F", "globbing": "#5C9DFF", "substitution": MAGENTA, "path": MAGENTA,
       "dir": MAGENTA + '" text-decoration="underline', "comment": "#808792"}
esc = lambda x: x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
F = pathlib.Path(sys.argv[1]); M = {}
for c in (F / "commands.txt").read_text().strip("\n").split("\n\n"):
    m, i = zshcolor.marks(c), 0
    for n, l in enumerate(c.split("\n")):
        z = m[i:i + len(l)]; i += len(l) + 1
        runs = ((k, esc("".join(x for _, x in g))) for k, g in itertools.groupby(zip(z, l), key=lambda q: q[0]))
        M[("$ " if n == 0 else "") + esc(l)] = "".join(f'<tspan fill="{COL[k]}">{t}</tspan>' if k in COL else t for k, t in runs)
(F / "parts-lines.js").write_text("// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py\nObject.assign(KIT.LINES, " + json.dumps(M, ensure_ascii=False, indent=1) + ");\n")
print(f"{F / 'parts-lines.js'}: {len(M)} lines")
