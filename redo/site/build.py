#!/usr/bin/env python3
"""Compile content/ into the site.

  python3 site/build.py            -> web/index.html (+ web/art) for Cloudflare
                                      and build/preview.html (one self-contained file)
  python3 site/build.py --look     -> only the look: the style, script and fonts in web/ are
                                      rebuilt, and the lessons already published there stay as
                                      they are (use it while content/ holds unpublished rewrites)

For a test, REDO_CONTENT and REDO_WEB name other folders for content/ and web/ (then no build/preview.html is written).

Needs: pip install markdown pygments
"""
import base64, hashlib, html, json, os, pathlib, re, sys, urllib.parse, itertools

import markdown
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "site"))
import validate  # noqa: E402  (only lessons that pass the brief are published)
SITE = ROOT / "site"
sys.path.insert(0, str(SITE)); import zshcolor
CONTENT = pathlib.Path(os.environ.get("REDO_CONTENT") or ROOT / "content").resolve()
WEB = pathlib.Path(os.environ.get("REDO_WEB") or ROOT / "web").resolve()
CFG = json.loads((CONTENT / "course.json").read_text())
BRAND, KEY = CFG.get("brand") or CFG["title"], CFG.get("key") or "course-v1"   # the name on the page, and the name of the saved progress in the browser
REPO = CFG.get("repo", "")
FMT = HtmlFormatter(nowrap=True)
ALIAS = {"sh": "bash", "shell": "bash", "console": "bash", "kt": "kotlin", "kts": "kotlin", "txt": "text", "": "text"}


# A terminal has the default theme of oh-my-zsh, robbyrussell: a green arrow (red after a command that failed), the folder in cyan, git:(branch) in blue and red. The commands have
# one plain colour, because the theme does not colour them. A box in bash is a terminal, and a listing in text whose lines begin with "$ " too. site/form.css draws the prompt
# (::before), so it never gets into a copied text. The folder and the branch: "terminal" in course.json; "terminal" in the record of a lesson wins.
TERM = {"dir": "~", "branch": "", "shell": "zsh"}      # shell: the word at the right of the bar. A lesson on a server says bash: "terminal": {"dir": ..., "shell": "bash"}


def is_term(lang, src):
    lang = ALIAS.get((lang or "").lower(), (lang or "text").lower())
    return lang == "bash" and not src.startswith("#!") or lang == "text" and re.search(r"^\$ ", src, re.M) is not None


# the class of each part of a command (site/zshcolor.py finds the parts). The Style menu has the colours: Fast, Standard, Catppuccin, Off
ZCLASS = {"arg0": "z-cmd", "reserved": "z-res", "precommand": "z-pre", "separator": "z-sep", "option": "z-opt", "subcommand": "z-sc", "dir": "z-path z-dir", "quoted": "z-str", "dollar": "z-dol", "variable": "z-var", "path": "z-path", "redirection": "z-red", "globbing": "z-glob",
          "substitution": "z-sub", "comment": "z-com"}


def words(t):      # a long command goes on in the next line at a space, never inside --name
    style, esc = [ZCLASS.get(s, "") for s in zshcolor.marks(t)], lambda x: html.escape(x, quote=False)
    def one(m):
        runs = [(k, "".join(c for _, c in g)) for k, g in itertools.groupby(zip(style[m.start():m.end()], m.group(0)), key=lambda q: q[0])]
        if len(runs) == 1: return f'<span class="w{" " + runs[0][0] if runs[0][0] else ""}">{esc(runs[0][1])}</span>'
        return '<span class="w">' + "".join(f'<span class="{k}">{esc(x)}</span>' if k else esc(x) for k, x in runs) + "</span>"
    # the indent before a long word goes away on a phone (class ind), or the word jumps to the next line and leaves an empty one
    out, last = [], 0
    for m in re.finditer(r"\S+", t):
        gap = t[last:m.start()]; tail = gap[gap.rfind("\n") + 1:] if "\n" in gap else ""
        out.append(gap[:len(gap) - len(tail)] + (f'<span class="ind">{tail}</span>' if tail and len(m[0]) > 32 else tail) + one(m)); last = m.end()
    return "".join(out) + t[last:]


def after_cd(t, at):
    """The folder of the prompt after a command: at is the way from the folder of the box, for example ["work", "nina"]. A real terminal shows the last part."""
    if "(" not in t and len(P := re.split(r"\s*(?:&&|;|\n)\s*", t.strip())) > 1:      # mkdir shop && cd shop
        for q in P: at = after_cd(q, at)
        return at
    m = re.match(r"cd(?:\s+(\"[^\"]+\"|'[^']+'|[^\s;&|]+))?\s*$", t.strip())
    if not m: return at
    for x in (["~"] if not m[1] else m[1].strip("\"'").rstrip("/").split("/") or ["/"]):
        if x in ("", "~"): at = [x or "/"]
        elif x == "..": at = at[:-1] if len(at) > 1 else [""]      # over the folder of the box: its name comes with the next part, or it stays unknown
        elif x not in (".", "-"): at = [y for y in at if y not in ("", "/")] + [x] if not x.startswith("$") else at
    return at


def breaks(t):
    """Does a long line of an answer break on a phone? Yes, but a row of a table with three or more columns (two spaces between them) keeps its form."""
    return len(re.findall(r"\S {2,}(?=\S)", re.sub(r"^[\w.-]+ +\| *", "", t))) < 2      # "web-1  | text" of docker compose is text


def term(src):
    way = [TERM["dir"]]
    marked, out, lines, i, bad = re.search(r"^\$ ", src, re.M) is not None, [], src.rstrip("\n").split("\n"), 0, False
    free = {n for n, t in enumerate(lines) if marked and not t.startswith("$ ") and breaks(t)}      # these lines of the answers break on a phone (class txt)
    while i < len(lines):
        t = lines[i]; i += 1
        if marked and not t.startswith("$ ") or not marked and (not t.strip() or t.startswith("#")):      # an answer, an empty line, a remark
            bad = bad or marked and re.match(r"(error|Error|fatal)\b|.*: (command not found|No such file)", t) is not None
            out.append(f'<span class="tl{" rem" if t.startswith("#") and not marked else " txt" if i - 1 in free else ""}">{html.escape(t, quote=False) or " "}</span>'); continue
        t = t[2:] if marked else t; stop = re.search(r"<<-?\s*['\"]?(\w+)", t)
        while i < len(lines) and (t.rstrip().endswith("\\") or stop and lines[i - 1].strip() != stop.group(1) or (t.count("'") - t.count("\\'")) % 2):      # one command on more lines
            t += "\n" + lines[i]; i += 1
        git = f'<i class="git"><i data-t="{html.escape(TERM["branch"])}"></i></i>' if TERM.get("branch") else ""
        out.append(f'<span class="tl cmd{" bad" if bad else ""}"><i class="ps1"><i class="dir" data-t="{html.escape(way[-1] or "~")}"></i>{git}</i>{words(t)}</span>'); bad = False; old, way = way, after_cd(t, way)
        if marked and i < len(lines) and re.match(r"(bash: |zsh: |-bash: )?(line \d+: )?cd: ", lines[i]): way = old      # the cd failed, so the person stays in the folder
    return "".join(out)


def typed(h):
    """Maple Mono joins some signs that a reader must see as they are typed: ~> of Terraform becomes a wavy arrow, [INFO] in a log becomes a black badge, the minus signs of rw------- and the ======= of a Git conflict become one line. These stay apart; all other joined signs stay."""
    return re.sub(r"~&gt;|={5,}|(?<![\w-])[dl-]?(?:[r-][w-][xsS-]){2}[r-][w-][xtT-](?![\w-])|\[(?:INFO|ERROR|WARN|WARNING|DEBUG|TRACE|FATAL|TODO|FIXME|NOTE|HACK|MARK|EROR)\]", lambda m: f'<span class="apart">{m[0]}</span>', h)


KEYS_SEEN = set()      # of one page: each sign gets its line one time


def keys(src):
    """The line under the first code of a page with a joined sign: Maple Mono draws >= as one sign, and a beginner does not find it on the keyboard. form.css shows the line only with a font that joins the signs."""
    new = [x for x in dict.fromkeys(re.findall(r"(?<![<>=!~+*/|&-])(>=|<=|!=|==)(?![=>])", src or "")) if x not in KEYS_SEEN]; KEYS_SEEN.update(new)
    if not new: return ""
    one = [f"<code>{html.escape(x)}</code> is <kbd>{html.escape(x[0])}</kbd> <kbd>{x[1]}</kbd>" for x in new]
    return f'<p class="keys">On the keyboard, {" and ".join([", ".join(one[:-1]), one[-1]] if len(one) > 1 else one)}, with no space.</p>'


def hl(lang, src):
    return typed(hl_(lang, src))


def hl_(lang, src):
    if is_term(lang, src or ""):
        return term(src)
    lang = ALIAS.get((lang or "").lower(), (lang or "text").lower())
    if lang == "text":      # an answer that stands alone, as in the worked example (form.css: .wr breaks only where no line numbers stand)
        return "\n".join(f'<span class="wr">{html.escape(t, quote=False)}</span>' if len(t) > 36 and breaks(t) else html.escape(t, quote=False) for t in (src or "").rstrip("\n").split("\n"))
    try:
        lex = get_lexer_by_name(lang)
    except Exception:
        lex = get_lexer_by_name("text")
    out = highlight((src or "").rstrip("\n"), lex, FMT)
    return re.sub(r'class="n[cv]">("|&quot;)', r'class="s2">\1', out) if lang in ("hcl", "terraform") else out      # resource "type" "name": both are strings in the IDE


LANG_NAME = {"java": "Java", "kotlin": "Kotlin"}
FENCE = r"```([\w+-]*)([ \t]+[\w./:,-]+)?[ \t]*\n(.*?)```"      # ```yaml web.yaml:6 gives the file of the tab and the line of the caret. "solo" is for a Java or Kotlin sample with no twin

# A code block looks like the editor of IntelliJ IDEA in the theme Islands: a frame, one island, the tab of the file, the numbers of the lines. site/form.css has the colours, app.js
# (isle) makes the same markup for the code of the boxes. The numbers stand in an element of their own, so a selection or the copy button takes only the code.
TAB = {"yaml": "YAML", "html": "HTML", "dockerfile": "Dockerfile", "docker": "Dockerfile", "json": "JSON", "hcl": "Terraform", "terraform": "Terraform", "python": "Python", "ini": "INI", "toml": "TOML",
       "bash": "Script", "go": "Go", "groovy": "Groovy", "sql": "SQL", "xml": "XML", "css": "CSS", "javascript": "JavaScript", "java": "Java", "kotlin": "Kotlin", "promql": "PromQL", "text": "Text"}
COPY = '''<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="a"><rect x="5.5" y="5.5" width="8" height="8" rx="1.8"/><path d="M3.5 10.5 H3.3 A0.8 0.8 0 0 1 2.5 9.7 V3.3 A0.8 0.8 0 0 1 3.3 2.5 H9.7 A0.8 0.8 0 0 1 10.5 3.3 V3.5"/></g><path class="b" d="M3.5 8.5 L6.5 11.5 L12.5 4.5"/></svg>'''


def isle(lang, src, info=""):
    lang = ALIAS.get((lang or "").lower(), (lang or "text").lower()); name, _, at = info.partition(":"); more = {n for x in at.split(",") if (r := re.fullmatch(r"(\d+)(?:-(\d+))?", x.strip())) for n in range(int(r[1]), int(r[2] or r[1]) + 1)}; at = min(more, default=0)      # web.yaml:6 or web.yaml:5,9
    n = len((src or "").rstrip("\n").split("\n")); nums = "\n".join(f"<b>{i}</b>" if i in more else str(i) for i in range(1, n + 1))
    row = f' style="--at:{at - 1}"' if at else ""      # the line of the caret
    return (f'<div class="codebox isle" data-lang="{html.escape(lang)}"><div class="bar"><span class="nm">{html.escape(name or TAB.get(lang, lang))}</span>'
            f'<button class="copy" data-act="copy-code" aria-label="Copy code" title="Copy">{COPY}</button></div>'
            f'<pre{row}><span class="ln" aria-hidden="true">{nums}</span><code>{hl(lang, src)}</code></pre></div>')


def pair_item(lang, inner):
    return f'<div class="pi" data-lang="{lang}"><span class="lg">{LANG_NAME[lang]}</span>{inner}</div>'


def pair(items, side=False):
    """Java and Kotlin versions of one sample; the reader's Java/Kotlin/Both switch picks what shows."""
    tabs = "".join(f'<button data-act="lang" data-lang="{k}">{v}</button>' for k, v in (("java", "Java"), ("kotlin", "Kotlin"), ("both", "Both")))
    return f'<div class="pair{" cols2" if side else ""}"><div class="pairbar" role="group" aria-label="Code language">{tabs}</div>{"".join(items)}</div>'


def md(text):
    """Block Markdown with highlighted fenced code. A ```java fence directly followed by a
    ```kotlin fence (either order) becomes one Java/Kotlin pair."""
    if not text:
        return ""
    blocks = []

    def pre(lang, code, info=""):
        info = (info or "").strip(); info = "" if info == "solo" else info
        if is_term(lang, code):
            return f'<div class="codebox"><div class="bar"><span class="nm">Terminal</span><span class="label">{html.escape(TERM["shell"])}</span></div><pre><code>{typed(term(code))}</code></pre></div>' + keys(code)
        if info or (lang or "text") not in ("text", "txt", "java", "kotlin"):
            return isle(lang, code, info) + keys(code)
        return f'<pre class="code" data-lang="{html.escape(lang or "text")}"><code>{hl(lang, code)}</code></pre>'

    def stash_pair(m):
        a, b = (m.group(1), m.group(3)), (m.group(4), m.group(6))
        items = sorted([a, b], key=lambda x: x[0] != "java")  # Java first
        blocks.append(pair([pair_item(l, pre(l, c)) for l, c in items]))
        return f"\n\nCODEBLOCK{len(blocks) - 1}X\n\n"

    def stash(m):
        blocks.append(pre(m.group(1), m.group(3), m.group(2)))
        return f"\n\nCODEBLOCK{len(blocks) - 1}X\n\n"

    text = re.sub(r"```(java|kotlin)()[ \t]*\n(.*?)```\s*```(?!\1)(java|kotlin)()[ \t]*\n(.*?)```", stash_pair, text, flags=re.S)
    text = re.sub(FENCE, stash, text, flags=re.S)
    out = markdown.markdown(text, extensions=["tables", "sane_lists"], output_format="html")
    out = re.sub(r"<p>CODEBLOCK(\d+)X</p>", lambda m: blocks[int(m.group(1))], out)
    # external links open in a new tab
    out = re.sub(r'<a href="(https?://[^"]+)"', r'<a href="\1" target="_blank" rel="noopener"', out)
    # in a table on a phone, a short word of code stays whole: a line breaks only between the words (also not after the hyphen of "-d")
    keep = lambda m: "<code>" + " ".join(f'<span class="whole">{w}</span>' if len(html.unescape(w)) <= 16 else w for w in m.group(1).split(" ")) + "</code>"
    out = re.sub(r"<code>([^<]*)</code>", lambda m: f"<code>{typed(m[1])}</code>", out)
    out = re.sub(r"<t[dh][^>]*>.*?</t[dh]>", lambda c: re.sub(r"<code>([^<]*)</code>", keep, c.group(0)), out, flags=re.S)
    out = out.replace("<table>", '<div class="tablewrap"><table>').replace("</table>", "</table></div>")
    # format 2 lessons end each part with one next action; the page sets it apart
    out = re.sub(r"<p>Next action: (.)", lambda m: f'<p class="nextact"><span class="label">Next action</span>{m.group(1).upper()}', out)
    return out


def inline(text):
    h = md(text or "").strip()
    m = re.fullmatch(r"<p>(.*)</p>", h, flags=re.S)
    return m.group(1) if m and "<p>" not in m.group(1) else h


def sheet_ids(html):
    """Each topic (h2) of a cheat sheet gets an id, so the sheet page has contents and a search result lands on it."""
    seen = set()
    def one(m):
        base = "cs-" + (re.sub(r"[^a-z0-9]+", "-", re.sub(r"<[^>]+>", "", m.group(1)).lower()).strip("-")[:48] or "topic")
        k, n = base, 2
        while k in seen: k, n = f"{base}-{n}", n + 1
        seen.add(k)
        return f'<h2 id="{k}">{m.group(1)}</h2>'
    return re.sub(r"<h2>(.*?)</h2>", one, html)


def mcq(q, lid=None):
    return {"q": inline(q["q"]), "options": [inline(o) for o in q["options"]], "answer": q["answer"],
            "why": inline(q.get("why", "")), "from": q.get("from")}


def at_prompt(t, f):
    """f() with another folder or shell in the prompt than the lesson: {"dir": "~", "shell": "bash"}. For one step of the worked example."""
    if not t: return f()
    home = dict(TERM); TERM.update(t)
    try: return f()
    finally: TERM.clear(); TERM.update(home)


def code(c):
    if not c or not c.get("src"):
        return None
    if c.get("terminal"):      # one box with another folder or shell than its lesson: "terminal": {"dir": "~", "shell": "zsh"}
        home = dict(TERM); TERM.update(c["terminal"])
        try: return code({k: v for k, v in c.items() if k != "terminal"})
        finally: TERM.clear(); TERM.update(home)
    if c.get("lang") == "md":      # an answer in words: normal text, not a listing
        return {"lang": "md", "html": md(c["src"])}
    out = {"lang": c.get("lang", "text"), "title": c.get("title", ""), "html": hl(c.get("lang"), c["src"]),
           "run": c.get("run", ""), "file": c.get("file", "")}
    if TERM["shell"] != "zsh":
        out["shell"] = TERM["shell"]
    if TERM.get("kube") and KUBE.search(c["src"]) and not re.search(r"kind create cluster|^(\./|bash )start\.sh", c["src"], re.M):
        out["kube"] = TERM["kube"]
    for k in ("on", "in"):      # the copy button gives a form that runs only on this practice server, or only in this folder (safePaste in app.js)
        if c.get(k): out[k] = c[k]
    if c.get("alt"):
        out["alt"] = code(c["alt"])
    return out


KUBE = re.compile(r"(^|[|(;&] *)(kubectl|helm (install|upgrade|rollback|uninstall)|istioctl|linkerd|argocd)\b", re.M)
# the practice cluster of a lesson that a script or a config file names
CLUSTER = {"d48": "bookshop-places", "d56": "train-tickets", "d64": "greenleaf", "d68": "bookshop-final", "d78": "tabletop", "d82": "recipes"}


def context(L):
    """The context of the practice cluster, for the copy button: the boxes after the start of the cluster run only when kubectl talks to it."""
    src = "\n".join(((s.get("try") or {}).get("code") or {}).get("src", "") for s in L.get("sections", []))
    m = re.search(r"kind create cluster[^\n]*--name[ =](\S+)", src); name = CLUSTER.get(L["id"]) or (m and m[1])
    return f"kind-{name}" if name else ""


def guard(L):
    """The first box of a lesson that talks to a cluster: (its number, a warning). If the practice cluster did not start, kubectl still talks to the cluster that the reader used before, perhaps the one at work."""
    for k, s in enumerate(L.get("sections", [])):
        src = ((s.get("try") or {}).get("code") or {}).get("src", "")
        if re.search(r"^(kubectl|helm|istioctl|linkerd|argocd|kind create cluster)\b", src, re.M):
            m = re.search(r"kind create cluster[^\n]*--name[ =](\S+)", src); at = f"It must say <code>kind-{html.escape(m[1])}</code>." if m else "The answer must begin with <code>kind-</code>."
            return k, f"Do you use <code>kubectl</code> at work too? If the practice cluster does not start, <code>kubectl</code> still talks to the cluster that you used before. So look before you go on: <code>kubectl config current-context</code>. {at}"
    return None, ""


def lesson(L, n, track):
    home = {"dir": "~", "branch": "", "shell": "zsh", **CFG.get("terminal", {}), **L.get("terminal", {}), "kube": context(L)}
    secs = []; KEYS_SEEN.clear()
    warn = guard(L)
    for s in L.get("sections", []):
        TERM.update({**home, **s.get("terminal", {})})      # a part can work in its own folder
        t = s.get("try")
        secs.append({
            "h": inline(s["h"]), "html": md(s.get("body", "")),
            # the question of the part (the page shows it in part 1), and the question that the next part answers
            **({"q": inline(s["q"])} if s.get("q") else {}), **({"next": inline(s["next"])} if s.get("next") else {}),
            "figure": {"svg": s["figure"]["svg"], "caption": inline(s["figure"].get("caption", "")),
                       **({"title": inline(s["figure"]["title"]), "lead": inline(s["figure"].get("lead", "")),
                           "phone": s["figure"].get("phone", ""),
                           **({"legend": [{**x, "text": inline(x["text"])} for x in s["figure"]["legend"]]} if s["figure"].get("legend") else {})}
                          if s["figure"].get("title") else {})} if s.get("figure") else None,
            # a UML class diagram of the roles of a pattern (brief/gen/flat.py), before the figure of the part
            "uml": {"title": inline(s["uml"]["title"]), "lead": inline(s["uml"].get("lead", "")), "svg": s["uml"]["svg"],
                    "phone": s["uml"].get("phone", ""), "caption": inline(s["uml"].get("caption", ""))} if s.get("uml") else None,
            "sim": s.get("sim"),
            # a picture that the reader goes into: stops with a view, a text and a command (brief/gen/d38_zoom.py)
            **({"zoom": {**s["zoom"], "title": inline(s["zoom"]["title"]), "lead": inline(s["zoom"]["lead"]), "caption": inline(s["zoom"]["caption"]),
                         "stops": [{**q, "text": inline(q["text"]), "cmd": term(q["cmd"]) if q.get("cmd") else ""} for q in s["zoom"]["stops"]]}} if s.get("zoom") else {}),
            "try": {"title": inline(t.get("title", "")), "minutes": t.get("minutes", 3),
                    "steps": [inline(x) for x in t.get("steps", [])], "code": code(t.get("code")), **({"guard": warn[1]} if warn[0] == len(secs) else {}),
                    "expect": keys((t.get("code") or {}).get("src", "")) + md(t.get("expect", ""))} if t else None,
            "refs": [{"title": inline(r["title"]), "url": r["url"], "kind": r.get("kind", "read")} for r in s.get("refs", [])],
            # optional sidebar: the question a reader is likely to ask at this point, answered in a few lines
            "aside": {"title": inline(s["aside"].get("title", "")), "html": md(s["aside"].get("body", ""))} if s.get("aside") else None,
        })
    TERM.update(home)
    cmp_ = L.get("compare")
    lab = L.get("lab") or {}
    return {
        "id": L["id"], "track": track["id"], "n": n, "title": L["title"], "ready": True,
        **({"format": 2, "before": [{"id": b["id"], "title": validate.TITLES.get(b["id"], ""), "idea": inline(b["idea"])}
                                    for b in L.get("before", [])]} if L.get("format") == 2 else {}),
        "minutes": L.get("minutes", 35), "goal": inline(L.get("goal", "")), "lead": inline(L.get("lead", "")),
        **({"level": inline(L["level"])} if L.get("level") else {}),       # for example "Beginner"; it stands after the minutes
        **({"analogy_part": L["analogy_part"]} if L.get("analogy_part") else {}),   # the part that shows the comparison, counted from 1 (the default is 1)
        "warmup": mcq(L["warmup"]) if L.get("warmup") else None,
        # optional book-style framing: a story that opens the lesson, and a bridge to the next one
        "opening": md(L.get("opening", "")), "closing": md(L.get("closing", "")),
        "sections": secs,
        "analogy": md(L.get("analogy", "")), "world": md(L.get("in_your_world", "")), "mistake": md(L.get("mistake", "")),
        "compare": {"title": inline(cmp_.get("title", "")), "note": md(cmp_.get("note", "")),
                    "head": [inline(x) for x in cmp_["head"]], "rows": [[inline(str(x)) for x in row] for row in cmp_["rows"]]} if cmp_ and "rows" in cmp_ else
                   {"title": inline(cmp_.get("title", "")),
                    "java": {"title": cmp_["java"].get("title", "Java"), "html": hl("java", cmp_["java"]["src"])},
                    "kotlin": {"title": cmp_["kotlin"].get("title", "Kotlin"), "html": hl("kotlin", cmp_["kotlin"]["src"])},
                    "note": md(cmp_.get("note", ""))} if cmp_ else None,
        "worked": {"title": inline(L["worked"].get("title", "")),
                   "steps": [{"say": md(s.get("say", "")), "code": at_prompt(s.get("terminal"), lambda: hl(s.get("lang"), s["code"])) if s.get("code") else "",
                              "lang": s.get("lang", ""),
                              "alt": {"lang": s.get("alt_lang", ""), "html": hl(s.get("alt_lang"), s["alt_code"])} if s.get("alt_code") else None}
                             for s in L["worked"].get("steps", [])]} if L.get("worked") else None,
        "lab": {"title": inline(lab.get("title", "")), "minutes": lab.get("minutes", 12), "files": lab.get("files", []),
                "run": lab.get("run", ""), "runHtml": typed(term(lab["run"])) if lab.get("run") else "", **({"shell": TERM["shell"]} if TERM["shell"] != "zsh" else {}), "steps": [inline(x) for x in lab.get("steps", [])],
                "hints": [inline(x) for x in lab.get("hints", [])], "done": inline(lab.get("done_when", ""))} if lab else None,
        "drill": {"title": inline(L["drill"].get("title", "")), "minutes": L["drill"].get("minutes", 5),
                  "prompt": md(L["drill"].get("prompt", "")),
                  "answer": code(L["drill"]["answer"])} if L.get("drill") else None,
        "recap": [inline(x) for x in L.get("recap", [])],
        "quiz": [mcq(q) for q in L.get("quiz", [])],
        "terms": [{"term": inline(t["term"]), "plain": inline(t["plain"])} for t in L.get("terms", [])],
        "explain": {"prompt": inline(L["explain_back"]["prompt"]), "answer": md(L["explain_back"]["answer"])} if L.get("explain_back") else None,
        "interview": [{"q": inline(x["q"]), "a": md(x["a"])} for x in L.get("interview", [])],
        "commands": [{"cmd": x["cmd"], "what": inline(x["what"])} for x in L.get("commands", [])],
        "deeper": {"minutes": L["deeper"].get("minutes", 10), "html": md(L["deeper"].get("body", ""))} if L.get("deeper") else None,
        "sources": [{"title": inline(s["title"]), "url": s["url"]} for s in L.get("sources", [])],
        # the stage: the lesson in steps, at the top of the page (brief/LESSON2.md). The player reads the record as it is.
        **stage_of(L),
        **listen_of(L),
    }


def stage_of(L):
    """The stage of a lesson, as the player reads it. A stage with audio (content/stage/<id>/voice.json and one MP3 for
    each step, made by site/stagevoice.py) gets stage.voice: the address and the times of each step. main() copies the
    MP3 files to web/stage/<id>/. The text for the voice ("voice" of a beat) is not for the page."""
    S = L.get("stage")
    if not S:
        return {}
    vf = CONTENT / "stage" / L["id"] / "voice.json"
    if vf.exists():
        A = json.loads(vf.read_text())["steps"]
        fits = len(A) == len(S["steps"]) and all((vf.parent / a["file"]).exists() and len(a["beats"]) == len(st["beats"]) for a, st in zip(A, S["steps"]))
        if fits:
            S = dict(S, voice={"v": hashlib.sha1("".join(a["sha"] for a in A).encode()).hexdigest()[:8],
                               "steps": [{"src": f"stage/{L['id']}/{a['file']}", "dur": a["dur"],
                                          "beats": [{"t": b["t"], "d": b["d"], "s": b["s"]} for b in a["beats"]]} for a in A]})
        else:
            print(f"stage of {L['id']}: the audio does not fit the steps, so the page gets no voice (run site/stagevoice.py)", file=sys.stderr)
    S = dict(S, steps=[dict(st, beats=[{k: v for k, v in b.items() if k != "voice"} for b in st["beats"]]) for st in S["steps"]])
    return {"stage": S}


def listen_of(L):
    """Listen to this lesson: content/listen/<id>.audio.json and <id>.mp3, made by site/listenvoice.py from content/listen/<id>.json.
    A track made from an older script is left out, so the page never plays a text that is not the text of the script."""
    d = CONTENT / "listen"; mf, sf = d / f"{L['id']}.audio.json", d / f"{L['id']}.json"
    if not (mf.exists() and sf.exists() and (d / f"{L['id']}.mp3").exists()):
        return {}
    M, S = json.loads(mf.read_text()), json.loads(sf.read_text())
    if M.get("text") != hashlib.sha1(json.dumps(S["chapters"]).encode()).hexdigest()[:10]:
        print(f"listen of {L['id']}: the audio was made from an older script, so the page gets none (run site/listenvoice.py)", file=sys.stderr)
        return {}
    return {"listen": {"src": f"audio/{L['id']}.mp3?v={M['sha']}", "dur": M["dur"], "chapters": M["chapters"]}}


def copy_listen_audio():
    """content/listen/<id>.mp3 -> web/audio/<id>.mp3. An MP3 in web/audio/ with no source is a lesson with no track now."""
    import shutil
    src = CONTENT / "listen"
    have = {f.name for f in src.glob("*.mp3")} if src.exists() else set()
    (WEB / "audio").mkdir(exist_ok=True)
    for f in (WEB / "audio").glob("*.mp3"):
        if f.name not in have:
            f.unlink()
    for n in sorted(have):
        shutil.copyfile(src / n, WEB / "audio" / n)


def copy_stage_audio():
    """The voice of each stage: content/stage/<id>/<step>.mp3 -> web/stage/<id>/<step>.mp3."""
    import shutil
    shutil.rmtree(WEB / "stage", ignore_errors=True)
    for vf in sorted((CONTENT / "stage").glob("*/voice.json")):
        d = WEB / "stage" / vf.parent.name
        d.mkdir(parents=True, exist_ok=True)
        for a in json.loads(vf.read_text())["steps"]:
            if (vf.parent / a["file"]).exists():
                shutil.copyfile(vf.parent / a["file"], d / a["file"])


def with_v(path):
    """The address of a file of web/ with its version: browsers keep a film and its pictures, and a new film has the same names."""
    return f"{path}?v={hashlib.sha1((WEB / path).read_bytes()).hexdigest()[:8]}"


def film_of(v):
    """The film of a lesson as the page needs it, or None when a file is missing."""
    d, slug = WEB / "video/story", v["slug"]
    st = json.loads((d / f"{slug}.json").read_text()) if (d / f"{slug}.json").exists() else {}      # a film in the store (tools/filmstore.py) has its size and its version here, and no file
    lost = [x for x in ("mp4", "jpg", "vtt", "json") if not (d / f"{slug}.{x}").exists() and not (x == "mp4" and st.get("v"))]
    if lost:
        print(f"film {slug}: no {', '.join(lost)} yet, so the page has no film", file=sys.stderr)
        return None
    M = json.loads((d / f"{slug}.json").read_text())
    f = {"lesson": v["lesson"], "slug": slug, "title": inline(v["title"]), "claim": inline(v.get("claim") or M.get("claim", "")), "secs": v.get("secs") or M["secs"],
         "src": f"video/story/{slug}.mp4?v={st['v']}" if st.get("v") else with_v(f"video/story/{slug}.mp4"), "poster": with_v(f"video/story/{slug}.jpg"), "vtt": with_v(f"video/story/{slug}.vtt")}
    # the score that is mixed into the film (web/scores/scores.json has its name), and the film with the voice alone for the note button.
    # That one is no file: site/filmjoin.js (and tools/serve.py) joins it from the film, .voice.bin and .voice.json
    if M.get("score"):
        f["mix"] = M["score"]
    plan = d / f"{slug}.voice.json"
    if plan.exists() and (st.get("vv") or (d / f"{slug}.voice.bin").exists()):
        if json.loads(plan.read_text())["film"] == (st.get("bytes") or (d / f"{slug}.mp4").stat().st_size):
            f["voice"] = f"video/story/{slug}.voice.mp4?v={st.get('vv') or hashlib.sha1((d / f'{slug}.voice.bin').read_bytes()).hexdigest()[:8]}"
        else:
            print(f"film {slug}: .voice.json belongs to another film, so the player has no note button", file=sys.stderr)
    f["listen"] = f"video/story/{slug}.voice.m4a?v={st['lv']}" if f.get("voice") and st.get("lv") else with_v(f"video/story/{slug}.voice.m4a") if f.get("voice") and (d / f"{slug}.voice.m4a").exists() else f["src"]
    P = v.get("parts") or []
    if P and all((d / p["still"]).exists() for p in P):
        f["parts"] = [{"t": p["t"], "end": p["end"], "still": with_v(f"video/story/{p['still']}")} for p in P]
    elif P:
        print(f"film {slug}: a picture of a chapter is missing (run tools/chapters.py), so the page shows no chapters", file=sys.stderr)
    return f


def add_film(l, f):
    """Put the film into the compiled lesson: the film with its chapters, and its voice for "Listen to this lesson"."""
    f = dict(f)
    if f.get("parts") and len(f["parts"]) != len(l["sections"]):
        print(f"film {f['slug']}: {len(f['parts'])} chapters, but the lesson has {len(l['sections'])} parts, so the page shows no chapters (run tools/chapters.py)", file=sys.stderr)
        del f["parts"]
    l["film"] = f
    l.setdefault("listen", {"src": f["listen"], "dur": f["secs"]})


def faults(lp):
    """The errors of a lesson. A lesson that is only half written can also stop the validator: then it is not ready, and the other lessons go on."""
    try: return validate.check_lesson(lp).errors
    except Exception as e: return [f"{lp.name}: {type(e).__name__}: {e}"]


def compile_course():
    C = json.loads((CONTENT / "course.json").read_text())
    out = {"title": C["title"], "tagline": C["tagline"], "repo": REPO, "brand": BRAND, "about": C.get("about", []),
           "eyebrow": C.get("eyebrow", ""), "lede": C.get("lede", ""), "note": C.get("note", ""), "keyCaption": C.get("keyCaption", ""), "weeks": bool(CFG.get("weeks")), "key": KEY, "oldKey": CFG.get("oldKey", ""), "oldIds": CFG.get("oldIds", {}), "setup": md((CONTENT / "setup.md").read_text()) if (CONTENT / "setup.md").exists() else "", "core": C.get("core", []), "tracks": [], "lessons": {}, "order": []}
    vids = {}
    live_p = CONTENT / "videos/_live.json"   # the coordinator lists the videos that are checked and may go live
    live = set(json.loads(live_p.read_text())["live"]) if live_p.exists() else None
    for v in [v for vp in sorted((CONTENT / "videos").glob("[!_]*.json")) for v in json.loads(vp.read_text())["videos"]]:
        if live is not None and v["slug"] not in live:
            continue
        meta = WEB / "video" / f"{v['slug']}.json"
        if (WEB / "video" / f"{v['slug']}.mp4").exists() and meta.exists():
            vids.setdefault(v["lesson"], {})[v["section"]] = {
                "slug": v["slug"], "src": f"video/{v['slug']}.mp4", "poster": f"video/{v['slug']}.jpg", "vtt": f"video/{v['slug']}.vtt",
                "secs": json.loads(meta.read_text())["secs"], "title": inline(v["title"]),
                "voices": {k: f"vvoice/{k}/{v['slug']}.m4a" for k in ("us-f", "in-m")
                           if (WEB / "vvoice" / k / f"{v['slug']}.m4a").exists()}}
        else:
            print(f"video {v['slug']} is listed but not rendered yet", file=sys.stderr)
    # The second version of a video, in the Spotlight style (flat frames, one calm highlight on the object
    # that the voice names). Its files are in web/video/spot/. The Manim version stays next to it.
    spot_p = CONTENT / "videos/_spotlight.json"
    for v in (json.loads(spot_p.read_text())["videos"] if spot_p.exists() else []):
        meta = WEB / "video/spot" / f"{v['slug']}.json"
        if not ((WEB / "video/spot" / f"{v['slug']}.mp4").exists() and meta.exists()):
            print(f"spotlight video {v['slug']} is listed but not rendered yet", file=sys.stderr)
            continue
        # a Spotlight video has its captions in the picture, so it has no caption track
        sp = {"src": f"video/spot/{v['slug']}.mp4", "poster": f"video/spot/{v['slug']}.jpg",
              "secs": json.loads(meta.read_text())["secs"], "title": inline(v["title"])}
        cur = vids.setdefault(v["lesson"], {}).get(v["section"])
        # The Manim version stays as the backup ("replaces" only puts Spotlight first): the reader picks
        # Iso 3D or Manim in the Style menu, under Audio and video
        if cur:
            cur["spot"] = sp
            if v.get("replaces"):
                cur["manim_old"] = True
        else:
            vids[v["lesson"]][v["section"]] = dict(sp, slug=v["slug"], voices={}, only="spot")
    # The film of a lesson: one film with one chapter for each part. content/story/<id>.json has its name, its claim and its chapters
    # (tools/chapters.py writes it), and its files are in web/video/story/. course.json "core": [ids] names the films to watch first.
    films = {}
    for sp_ in sorted((CONTENT / "story").glob("*.json")) if (CONTENT / "story").is_dir() else []:
        f = film_of(json.loads(sp_.read_text()))
        if f:
            films[f.pop("lesson")] = f
    for t in C["tracks"]:
        tp = CONTENT / "tracks" / f"{t['id']}.json"
        T = json.loads(tp.read_text()) if tp.exists() and not validate.check_track(t["id"]).errors else {}
        ids = []
        for i, ref in enumerate(t["lessons"], 1):
            ids.append(ref["id"])
            out["order"].append(ref["id"])
            lp = CONTENT / "lessons" / f"{ref['id']}.json"
            if lp.exists() and faults(lp):
                print(f"skipping {ref['id']}: it does not pass site/validate.py yet", file=sys.stderr)
            elif lp.exists():
                try:
                    out["lessons"][ref["id"]] = lesson(json.loads(lp.read_text()), i, t)
                    for si, v in vids.get(ref["id"], {}).items():
                        if si < len(out["lessons"][ref["id"]]["sections"]):
                            out["lessons"][ref["id"]]["sections"][si]["video"] = v
                    if ref["id"] in films:
                        add_film(out["lessons"][ref["id"]], films[ref["id"]])
                    out["lessons"][ref["id"]]["vid"] = sum(1 for sec in out["lessons"][ref["id"]]["sections"] if sec.get("video"))
                    continue
                except Exception as e:
                    print(f"warning: {ref['id']} failed to compile: {e}", file=sys.stderr)
            out["lessons"][ref["id"]] = {"id": ref["id"], "track": t["id"], "n": i, "title": ref["title"], "ready": False}
        out["tracks"].append({
            "id": t["id"], "lab": t.get("lab", ""), "title": t["title"], "short": t.get("short", ""), "lessons": ids,
            "intro": md(T.get("intro", "")), "cheatsheet": sheet_ids(md(T.get("cheatsheet", ""))),
            "recap": [inline(x) for x in T.get("recap", [])], "quiz": [mcq(q) for q in T.get("quiz", [])],
        })
    # the Video playlist page: every video in the order of the sidebar. It is in the page, because a lesson body loads later
    out["films"] = [dict({k: v for k, v in films[lid].items() if k != "parts"}, lid=lid) for lid in out["order"] if lid in films and "film" in out["lessons"][lid]]
    kp = CONTENT / "key.json"   # the key diagram of the home page: a stage record (references/stage-format.md), one step
    if kp.exists():
        out["keyfig"] = json.loads(kp.read_text())
    out["videos"] = [dict(sec["video"], lid=lid) for lid in out["order"] for sec in out["lessons"][lid].get("sections", []) if sec.get("video")]
    secs = C.get("sections") or []
    if secs:
        flat = [tid for sec in secs for tid in sec["tracks"]]
        assert flat == [t["id"] for t in C["tracks"]], "sections must list every track once, in track order"
        out["sections"] = [{"id": s["id"], "title": s["title"], "short": s.get("short", ""), "tracks": s["tracks"]} for s in secs]
    return out


# the faces, served with the site (web) or inlined (preview), all under the SIL Open Font License:
# Inter for text, titles and every label in a figure (the Origin design system), JetBrains Mono for code.
# Literata and IBM Plex Sans were the faces of the textbook style; the reader can pick them in the Style
# menu. A browser loads a face only when a text uses it. Each other face of the menu comes from Google Fonts.
FONTS = [
    ("Inter", "normal", 400, "inter-400.woff2"), ("Inter", "italic", 400, "inter-400i.woff2"),
    ("Inter", "normal", 500, "inter-500.woff2"), ("Inter", "normal", 600, "inter-600.woff2"), ("Inter", "normal", 700, "inter-700.woff2"),
    ("JetBrains Mono", "normal", 400, "jetbrains-mono-400.woff2"), ("JetBrains Mono", "normal", 600, "jetbrains-mono-600.woff2"),
    # the code font of the films (the owner, 2026-12-27: "Use Maple Mono Normal, signs joined"). The Normal form is on no font service, so the files are ours; the licence stands beside them
    *(("Maple Mono Normal", "normal", w, f"maple-mono-normal-{w}.woff2") for w in (400, 500, 600, 700)),
    ("Literata", "normal", 400, "literata-400.woff2"), ("Literata", "italic", 400, "literata-400i.woff2"),
    ("Literata", "normal", 600, "literata-600.woff2"), ("Literata", "italic", 600, "literata-600i.woff2"),
    ("IBM Plex Sans", "normal", 400, "ibm-plex-sans-400.woff2"), ("IBM Plex Sans", "normal", 500, "ibm-plex-sans-500.woff2"),
    ("IBM Plex Sans", "normal", 600, "ibm-plex-sans-600.woff2"),
]
LOCAL_FONTS = sorted({f[0] for f in FONTS})


def font_css(inline):
    out = []
    for fam, style, weight, f in FONTS:
        src = ("data:font/woff2;base64," + base64.b64encode((SITE / "fonts" / f).read_bytes()).decode()) if inline else f"/fonts/{f}"
        out.append(f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:{weight};font-display:swap;src:url({src}) format('woff2')}}")
    return "".join(out)


# the tab icon is the brand mark: a week done, one lesson more, and the saffron dot that is next
ICON = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#ffffff"/>'
        + "".join(f'<circle cx="{3.5 + c * 4.5}" cy="{3.5 + r * 4.5}" r="1.5" fill="{"#17233f" if c == 0 or (c, r) == (1, 0) else "#f5b400" if (c, r) == (1, 1) else "#c5c8d0"}"/>'
                  for c in range(3) for r in range(3)) + "</svg>")


STAGE_JS = ["bundle.js", "library.js", *sorted(f.name for f in (SITE / "stage").glob("things-*.js")), "player.js"]   # site/stage/, in load order: each things-*.js file, sorted


def page(course, mode, data=None):
    """data: the course JSON already serialised for the page (the --look build reuses the published one)."""
    # form.css is the last one: the form of the page (the site "AI Engineer from zero"), over the older rules of style.css
    css = "".join((SITE / f).read_text() + "\n" for f in ("style.css", "stage/iso.css", "stage/stage.css", "player/player.css", "form.css"))
    # the lesson stage: the engine and the object library of ai-engineer-from-zero, the things of this course, the player
    stage_js = "\n".join((SITE / "stage" / f).read_text() for f in STAGE_JS).replace("</script", "<\\/script")
    style_js = (SITE / "origin-style.js").read_text().replace("</", "<\\/")   # the Style menu of Origin; it puts the saved choices on <html> before the first paint
    js = (SITE / "figtint.js").read_text() + (SITE / "player/player.js").read_text() + "\n" + (SITE / "app.js").read_text()
    data = data or json.dumps(course, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    # Playpen Sans is the default font, as on the model site, and it comes from Google Fonts. Our own files have Inter in the weights 400 to 700, and JetBrains Mono in 400 and 600. The page also uses 350 and 500, as the
    # model site does: these weights are in the variable fonts of Google Fonts. Without a network, the text shows in our own files.
    fonts = (f"<style>{font_css(mode == 'preview')}</style>\n"
             + ('<link rel="preload" href="/fonts/maple-mono-normal-400.woff2" as="font" type="font/woff2" crossorigin>\n' if mode != "preview" else "") +
             '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
             '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,400..800;1,400&family=Playpen+Sans:wght@100..800&display=swap">')
    body = (f'<title>{html.escape(BRAND)}</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n'
            f'<meta name="description" content="{html.escape(course["tagline"])}">\n{fonts}\n<style>{css}</style>\n'
            # the defaults of this course for the Style menu: Playpen Sans at 350, as on the model site, Maple Mono Normal for code, as in the films (the owner, 2026-12-27), and light until the reader picks dark
            f'<script>(function(){{var t;try{{t=JSON.parse(localStorage.getItem({json.dumps(KEY)})||"{{}}").theme}}catch(e){{}}'
            f'window.OriginLocalFonts={json.dumps(LOCAL_FONTS + ["Playpen Sans"])};'
            f'window.OriginDefaults={{text:"Playpen Sans",title:"Playpen Sans",diagram:"Playpen Sans",code:"Maple Mono Normal",weight:350,dweight:350,cmdtheme:"fast",theme:t||"light"}}}})();</script>\n'
            f'<script>{style_js}</script>\n'
            f'<div id="app"></div>\n'
            f'<script type="application/json" id="course">{data}</script>\n'
            f'<script>{stage_js}</script>\n'
            f'<script>{js}</script>\n')
    if mode == "preview":
        return body
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            f'<link rel="icon" href="data:image/svg+xml,{urllib.parse.quote(ICON)}">\n'
            '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="app-180.png">\n'
            + body.replace("</title>", "</title>", 1).split("\n<div id=\"app\">")[0]
            + '\n</head>\n<body>\n<div id="app"></div>\n'
            + body.split('<div id="app"></div>\n', 1)[1]
            + "</body>\n</html>\n")


CORE = {"id", "track", "n", "title", "ready", "minutes", "goal", "lead", "quiz", "terms", "vid", "listen"}


SKIP_KEYS = {"shell", "svg", "phone", "spot", "src", "url", "poster", "vtt", "voices", "sim", "secs", "lang", "answer", "from", "id", "track", "n", "ready", "minutes", "still", "film", "voice", "listen", "slug"}


def plain(x):
    """Every bit of readable text inside a compiled lesson part, without tags, for the search index."""
    import html as H
    out = []
    def walk(v):
        if isinstance(v, str):
            out.append(v)
        elif isinstance(v, dict):
            for k, w in v.items():
                if k not in SKIP_KEYS:
                    walk(w)
        elif isinstance(v, list):
            for w in v:
                walk(w)
    walk(x)
    t = " ".join(out)
    t = re.sub(r"<svg.*?</svg>", " ", t, flags=re.S)
    t = re.sub(r"<button.*?</button>", " ", t, flags=re.S)     # the Java / Kotlin / Both switch
    t = re.sub(r'<span class="ln".*?</span>', " ", t, flags=re.S)      # the numbers of the lines
    t = re.sub(r"</?(span|b|i|em|strong|code|a|mark|sub|sup)\b[^>]*>", "", t)   # inline tags: no space, so code reads as written
    t = re.sub(r"<[^>]+>", " ", t)
    return " ".join(H.unescape(t).split())


def search_index(course):
    """One entry per place a reader can land: a lesson section, a lesson block, a track page part.
    r = route, a = anchor id on that page, k = kind, h = heading, x = text."""
    idx = []
    def add(r, a, k, h, x, v=0):
        x = plain(x)
        if x or h:
            idx.append({"r": r, "a": a, "k": k, "h": plain(h), "x": x, **({"v": 1} if v else {})})
    for t in course["tracks"]:
        tr = f"track-{t['id']}"
        add(tr, "", "Track", t["title"], [t["short"], t["intro"], t["recap"]])
        if t["cheatsheet"]:
            # one entry for each topic of the sheet, on the page of the sheet (#sheets/<track>)
            parts = re.split(r'(?=<h2 id=")', t["cheatsheet"])
            add(f"sheets/{t['id']}", "", "Cheat sheet", t["title"] + ": cheat sheet", parts[0])
            for part in parts[1:]:
                m = re.match(r'<h2 id="([^"]+)">(.*?)</h2>', part)
                if m: add(f"sheets/{t['id']}", m.group(1), "Cheat sheet", f"{t['title']} · {m.group(2)}", part[m.end():])
        if t["quiz"]:
            add(tr, "", "Track quiz", t["title"] + ": track quiz", t["quiz"])
        for lid in t["lessons"]:
            L = course["lessons"][lid]
            if not L["ready"]:
                continue
            secs = L["sections"]
            for i, sec in enumerate(secs):
                extra = []
                if i == 0: extra.append(L["analogy"])
                if i == min(1, len(secs) - 1): extra.append(L["world"])
                if i == len(secs) - 1: extra.append(L["mistake"])
                vid = sec.get("video")
                add(lid, f"s{i}", "Lesson", f"{L['title']} · {sec['h']}",
                    [vid["title"] if vid else "", sec.get("q", ""), sec["html"], sec.get("try"), sec.get("figure"), sec.get("refs"), extra], v=bool(vid or L.get("film")))
            for key, a, k, label in [("compare", "compare", "Comparison", "Comparison"), ("worked", "worked", "Worked example", "Worked example"),
                                     ("lab", "lab", "Lab", "Lab"), ("drill", "drill", "Drill", "From memory"), ("quiz", "quiz", "Quiz", "Quiz"),
                                     ("explain", "explain", "Explain it back", "Explain it back"), ("terms", "terms", "Key terms", "Key terms"),
                                     ("deeper", "deeper", "Go deeper", "Go deeper")]:
                part = L.get(key)
                if key == "terms":
                    part = L.get("terms")
                if part:
                    add(lid, a, k, f"{L['title']} · {label}", [part, L.get("goal") if key == "lab" else ""])
    return idx


def split(course):
    """Web build: keep what practice and the glossary need in the page, and move each
    lesson's body to web/lessons/<id>.json, fetched when the lesson opens."""
    out = dict(course, lessons={})
    bodies = {}
    for lid, l in course["lessons"].items():
        out["lessons"][lid] = {k: v for k, v in l.items() if k in CORE}
        if l["ready"]:
            bodies[lid] = {k: v for k, v in l.items() if k not in CORE}
            out["lessons"][lid]["remote"] = True
    return out, bodies


def copy_fonts():
    (WEB / "fonts").mkdir(exist_ok=True)
    for old in (WEB / "fonts").glob("*.woff2"):  # drop faces the site no longer uses
        if old.name not in {f for *_, f in FONTS}:
            old.unlink()
    for _, _, _, f in FONTS:
        (WEB / "fonts" / f).write_bytes((SITE / "fonts" / f).read_bytes())
    for lic in (SITE / "fonts").glob("*-OFL.txt"):      # the licence goes with the font files
        (WEB / "fonts" / lic.name).write_bytes(lic.read_bytes())


def home_screen():
    """The site can open from the Home Screen of a phone: then a full screen video has no bar of the browser on an iPhone."""
    (WEB / "manifest.webmanifest").write_text(json.dumps({"name": BRAND, "short_name": BRAND, "display": "standalone", "scope": "/", "background_color": "#ffffff", "theme_color": "#ffffff",
                                                          "icons": [{"src": "app-180.png", "sizes": "180x180", "type": "image/png"}]}, indent=1) + "\n")
    (WEB / "app-180.png").write_bytes((SITE / "app-180.png").read_bytes())   # ICON of this file, drawn at 180 px


def look_only():
    """Rebuild the style, script and fonts of the published site and leave its lessons alone:
    the course data already in web/index.html goes back in byte for byte."""
    old = (WEB / "index.html").read_text()
    m = re.search(r'<script type="application/json" id="course">(.*?)</script>', old, flags=re.S)
    if not m:
        sys.exit("web/index.html has no course data; run a full build first")
    copy_fonts()
    home_screen()
    (WEB / "index.html").write_text(page(json.loads(m.group(1)), "web", data=m.group(1)))
    print(f"look only: web/index.html {round((WEB / 'index.html').stat().st_size / 1024)} KB, published lessons unchanged")


def main():
    if "--look" in sys.argv[1:]:
        return look_only()
    course = compile_course()
    ready = sum(1 for l in course["lessons"].values() if l["ready"])
    WEB.mkdir(exist_ok=True)
    import shutil
    shutil.rmtree(WEB / "art", ignore_errors=True)  # the old cover plate is no longer used
    copy_fonts()
    home_screen()
    copy_stage_audio()
    copy_listen_audio()
    core, bodies = split(course)
    les = WEB / "lessons"
    les.mkdir(exist_ok=True)
    for old in les.glob("*.json"):
        if old.stem not in bodies:
            old.unlink()
    for lid, b in bodies.items():
        (les / f"{lid}.json").write_text(json.dumps(b, ensure_ascii=False, separators=(",", ":")))
    (WEB / "index.html").write_text(page(core, "web"))
    (WEB / "search.json").write_text(json.dumps(search_index(course), ensure_ascii=False, separators=(",", ":")))
    if WEB == ROOT / "web":
        (ROOT / "build").mkdir(exist_ok=True)
        (ROOT / "build/preview.html").write_text(page(course, "preview"))
    print(f"{ready}/{len(course['lessons'])} lessons ready; web/index.html {round((WEB / 'index.html').stat().st_size / 1024)} KB")


if __name__ == "__main__":
    main()
