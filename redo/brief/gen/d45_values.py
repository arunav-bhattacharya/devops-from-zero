"""The real outputs of lesson d45, copied from redo/brief/runs/d45 (film.log, names.log). d45.py puts them into the page."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d45"
FILM = (R / "film.log").read_text() if (R / "film.log").exists() else ""


def part(head):
    if not FILM: return "@@ periodSeconds: @@"
    a = FILM.index("## " + head); b = FILM.find("\n## ", a + 3); return FILM[a:b if b > 0 else None]
def out(head, cmd, nth=0, show=True):
    """One command and its output below a heading of the log."""
    if not FILM: return "$ " + cmd + "\n@@\n@@ periodSeconds: @@"
    t = part(head); a = -1
    for _ in range(nth + 1): a = t.index("$ " + cmd, a + 1)
    m = re.compile(r"\n(?=\$ |# (?=six|one)|## |\[exit|deployment \")").search(t, a); r = t[a:m.start() if m else None].rstrip()
    return r if show else r.split("\n", 1)[1]
def cut(t): return "\n".join(l.rstrip() for l in t.split("\n"))
def waits(head, nth=0): return [1, 15, 30, 45, 60] if not FILM else [float(x) for x in re.findall(r"waits\s+([\d.]+) s", out(head, "kubectl exec customers -- python orders.py", nth))]
def history(t):
    """Three of the six columns, so that a line fits the page."""
    if not FILM: return "@@"
    L = t.split("\n"); r = [L[0], f"{'REVISION':<10}{'STATUS':<13}DESCRIPTION"]
    for l in L[2:]:
        m = re.match(r"(\d+)\s+.*?\s(superseded|deployed|failed|pending-\w+)\s+\S+\s+(.*)", l); r.append(f"{m[1]:<10}{m[2]:<13}{re.sub(r'^2[.]\d ', '', m[3]).strip()}")
    return "\n".join(r)
def table(t, drop=()):
    """The columns of a table again, two spaces between them, some columns left out."""
    L = t.split("\n"); R = [re.split(r"\s{2,}|\t", l.strip()) for l in L[1:]]; keep = [i for i, h in enumerate(R[0]) if h not in drop]
    W = [max(len(r[i]) for r in R) for i in keep]; return "\n".join([L[0]] + ["  ".join(r[i].ljust(w) for i, w in zip(keep, W)).rstrip() for r in R])
