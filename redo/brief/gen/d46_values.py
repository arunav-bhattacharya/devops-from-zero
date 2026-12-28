"""The real outputs of lesson d46, copied from redo/brief/runs/d46 (film.log). d46.py puts them into the page."""
import pathlib, re, textwrap
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d46"
read = lambda f: (R / f).read_text() if (R / f).exists() else ""
FILM = read("film.log") + "\n" + read("more.log")      # more.log: the moments for the film, in a cluster with one server
MISSING = []


def safe(f):
    """A value that is not in the logs yet becomes @@, and d46.py says so."""
    def g(*a, **k):
        try: return f(*a, **k)
        except (ValueError, KeyError, IndexError) as e: MISSING.append((f.__name__, a[:2], repr(e)[:60])); return "@@"
    return g


def part(head):
    a = FILM.index("## " + head); b = FILM.find("\n## ", a + 3); return FILM[a:b if b > 0 else None]


@safe
def out(head, cmd, nth=0):
    """The output of one command below a heading of the log, without the command."""
    t = part(head); a = -1
    for _ in range(nth + 1): a = t.index("$ " + cmd, a + 1)
    m = re.compile(r"\n(?=\$ |# |## |-- |\[exit|\(the )").search(t, a); r = t[a:m.start() if m else None].rstrip()
    return "\n".join(l.rstrip() for l in r.split("\n")[1:])


@safe
def table(t, *drop, only=None):
    """The columns of a table again, three spaces between them, some columns left out. only: a pattern for the rows."""
    L = [l for i, l in enumerate(t.split("\n")) if l.strip() and (not i or not only or re.search(only, l))]
    R_ = [re.split(r"\s{2,}", l.strip()) for l in L]; keep = [i for i, h in enumerate(R_[0]) if h not in drop]
    W = [max(len(r[i]) for r in R_) for i in keep]
    return "\n".join("   ".join(r[i].ljust(w) for i, w in zip(keep, W)).rstrip() for r in R_)


@safe
def event(t, reason, word=""):
    """The message of the first event with this reason."""
    for l in t.split("\n"):
        p = re.split(r"\s{2,}", l.strip())
        if len(p) >= 5 and p[1] == reason and word in p[4]: return re.sub(r"^spec\.containers\{[\w-]+\}: ", "", p[4])      # newer versions of kubectl write the container in front
    raise KeyError(reason)


def wrap(t, n=76): return "\n".join(textwrap.wrap(t, n, subsequent_indent="", break_long_words=False, break_on_hyphens=False))
