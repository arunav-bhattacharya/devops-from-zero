"""The six figures of lesson d38. brief/gen/d38.py imports F0..F5 (see brief/LESSON2.md, "Choose the figure").

| Part | Claim (the title) | Kind | Reason |
|---|---|---|---|
| 1 | One dead server takes 6 copies with it | a grid of machines | the reader must see how much one machine holds |
| 2 | The controller sees 2, wants 3, and makes 1 | a loop | the text has four steps that start again |
| 3 | Each part talks only to the API server | an isometric star | the parts have a place, and one of them is the middle |
| 4 | A new container, or a new Pod with a new name | two cases next to each other | two repairs that look equal and are not |
| 5 | The answer comes before a container runs | a sequence | the order of the messages in time is the point |
| 6 | Kubernetes waits 5 minutes before it acts | a step chart | a number that changes with the time |
| 7 | (no figure) | - | a choice between three ways: the table of the comparison shows it |

The numbers of the lost node are in brief/runs/d38/nodeloss.json. d38.py reads the same file, so the text and the
drawing always agree. NR = NotReady, TM = the old Pods are deleted, RD = three copies are ready, in seconds after the stop.
"""
import json, math, pathlib
from fig2 import Svg, compare, figure, iso, tw

RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d38"

# ------------------------------------------------------------------ F0: 20 servers, 120 copies


def servers(wide):
    cols, rows, cw, ch, gx, gy = (10, 2, 60, 46, 8.8, 12) if wide else (4, 5, 70, 46, 12, 10)
    W = 700 if wide else 340
    x0, y0 = (W - cols * cw - (cols - 1) * gx) / 2, 4
    bottom = y0 + rows * ch + (rows - 1) * gy
    s = Svg(W, round(bottom + 39), "Twenty servers of the same size, with six copies on each. One server is dead, and its six copies are gone.")
    dead = (rows - 1) * cols + (cols // 2 - 1)
    q, g = 11, 5
    for i in range(20):
        x, y = x0 + (i % cols) * (cw + gx), y0 + (i // cols) * (ch + gy)
        s.rect(x, y, cw, ch, "card acc" if i == dead else "card")
        for k in range(6):
            sx, sy = x + (cw - 3 * q - 2 * g) / 2 + (k % 3) * (q + g), y + (ch - 2 * q - g) / 2 + (k // 3) * (q + g)
            s.rect(sx, sy, q, q, "bar stone" if i == dead else "bar mint", rx=2)
    xd = x0 + (dead % cols) * (cw + gx) + cw / 2
    s.line(xd, bottom + 5, xd, bottom + 16, "ln")
    s.text(xd if wide else W / 2, bottom + 33, "This server is dead: 6 copies are gone", "lbl" if wide else "cap sm")
    return s.svg()


F0 = figure("One dead server takes 6 copies with it",
            "Each card is a server, and each small square is one copy of an app.",
            servers(True), servers(False),
            "An example, not a measurement: 40 apps with 3 copies each are 120 copies. On 20 servers, that is 6 copies for each server.")

# ------------------------------------------------------------------ F1: the loop


def pods(s, x, y, w, gap):
    """The three places for a Pod: the new one, and the two that run."""
    for k, t in enumerate(("new", "Pod", "Pod")):
        s.card(x + k * (w + gap), y, w, 34, t, "ghost" if not k else "mint", "cap")


def loop(wide):
    story = ("You write the desired state, 3 replicas. The actual state is 2 ready replicas. The controller reads the two states, "
             "and it makes 1 Pod. Then the actual state counts one Pod more.")
    if wide:
        s = Svg(700, 170, story)
        s.card(10, 8, 200, 56, "Desired state", "lilac", sub="spec.replicas = 3")
        s.card(277, 8, 146, 56, "Controller", "mint", sub="compares the two")
        s.card(490, 8, 200, 56, "Actual state", "lilac", sub="status.readyReplicas = 2")
        for a, b in ((271, 217), (429, 483)):
            s.line(a, 40, b, 40, "ln", True)
            s.text((a + b) / 2, 30, "reads", "cap sm")
        s.card(10, 122, 200, 34, "You write the result", "sky", "cap")
        s.card(277, 122, 146, 34, "makes 1 Pod", "acc")
        pods(s, 490, 122, 58, 13)
        s.line(110, 116, 110, 71, "ln", True)
        s.line(350, 70, 350, 115, "ln", True)
        s.line(429, 139, 483, 139, "ln", True)
        s.line(590, 116, 590, 71, "ln", True)
        s.text(600, 98, "the count", "cap sm", "start")
        return s.svg()
    s = Svg(340, 304, story)
    s.card(8, 8, 154, 56, "Desired state", "lilac", sub="replicas = 3")
    s.card(178, 8, 154, 56, "Actual state", "lilac", sub="readyReplicas = 2")
    s.card(94, 116, 152, 52, "Controller", "mint", sub="compares the two")
    for x, tx, an in ((120, 111, "end"), (220, 229, "start")):
        s.line(x, 110, x, 71, "ln", True)
        s.text(tx, 95, "reads", "cap sm", an)
    s.line(170, 174, 170, 192, "ln", True)
    s.card(94, 199, 152, 34, "makes 1 Pod", "acc")
    s.line(200, 239, 200, 255, "ln", True)
    s.card(8, 262, 154, 34, "You write this", "sky", "cap")
    pods(s, 178, 262, 46, 8)
    s.line(35, 256, 35, 71, "ln", True)
    s.line(305, 256, 305, 71, "ln", True)
    return s.svg()


F1 = figure("The controller sees 2, wants 3, and makes 1",
            "The controller reads the two states again and again. It acts only when they are different.",
            loop(True), loop(False),
            "Measured on the test Mac: we deleted one copy three times, and 3 copies were ready again after 0.9 s, 0.6 s and 0.9 s.")

# ------------------------------------------------------------------ F2: the parts of the cluster (brief/gen/iso/d38.js)
_s = iso("d38", "3parts")
F2 = figure("Each part talks only to the API server",
            "An arrow goes from the part that starts the call. No arrow joins two of the outer parts.",
            _s["svg"], _s["phone"],
            "The controller manager runs the controllers. A large cluster has more nodes, and each node has its own kubelet.",
            legend=_s["legend"])

# ------------------------------------------------------------------ F3: who repairs what


def nodes(gone):
    """The same two nodes. gone=False: the container of the Pod starts again. gone=True: the Pod itself is replaced."""
    def draw(s, x, y):
        for k, name in enumerate(("devops-worker2", "devops-worker")):
            nx = x + k * 164
            s.rect(nx, y, 156, 118, "card stone")
            s.text(nx + 78, y + 21, name, "cap sm")
            here = (k == 1) == gone
            if here:
                s.rect(nx + 12, y + 32, 132, 74, "card acc" if gone else "card sky")
                s.text(nx + 78, y + 53, "Pod xpjw5" if gone else "Pod b4sq7", "lbl on-acc" if gone else "lbl")
                s.card(nx + 24, y + 65, 108, 30, "RESTARTS 0" if gone else "RESTARTS 1", "mint", "cap sm")
            elif gone:
                s.rect(nx + 12, y + 32, 132, 74, "card ghost")
                s.text(nx + 78, y + 65, "Pod b4sq7", "cap on-acc")   # dark ink in the two themes: the node keeps its light tint
                s.text(nx + 78, y + 83, "is gone", "cap on-acc")   # dark ink in the two themes: the node keeps its light tint
        s.text(x + 160, y + 141, "A controller makes a new Pod" if gone else "The kubelet starts it again", "cap")
    return draw


def repair(wide):
    return compare("The same two nodes, two times. First, the container of Pod b4sq7 stops, and it starts again in the same Pod with RESTARTS 1. "
                   "Second, Pod b4sq7 is gone, and a new Pod with the name xpjw5 is on a different node.",
                   150, ("The container stops: the same Pod", nodes(False)), ("The Pod is gone: a new Pod, a new name", nodes(True)), wide)


F3 = figure("A new container, or a new Pod with a new name",
            "Each large box is a node. The green box is the container in the Pod.",
            repair(True), repair(False),
            "The names are the last five characters of real Pods on the test Mac. The scheduler picks the node of a new Pod: a different node, as here, or the same one.")

# ------------------------------------------------------------------ F4: one request


def request(wide):
    """Four parties, as fig2.sequence draws them. The third party has two lines in its name, so its column is wider."""
    if wide:
        W, cols, head = 700, [(85, 150), (262, 150), (438, 150), (615, 150)], 46
    else:
        W, cols, head = 340, [(39, 62), (120, 80), (215, 90), (301, 62)], 46
    X, sm = [c for c, _ in cols], "cap" if wide else "cap sm"
    rows = [("call", 0, 1, "send a Deployment" if wide else "send"),
            ("note", 1, "store it in etcd", "lilac"),
            ("acc", 1, 0, "created"),
            ("reply", 1, 2, "a new Deployment" if wide else "news"),
            ("call", 2, 1, "3 Pods with a node" if wide else "3 Pods"),
            ("reply", 1, 3, "a Pod for your node"),
            ("note", 3, "start containers", "mint"),
            ("call", 3, 1, "the container runs")]
    y, draw, gaps = head + 8.0, [], []
    for kind, i, *r in rows:
        if kind == "note":
            w = tw(r[0], sm) + 18
            x = min(max(X[i], w / 2 + 4), W - w / 2 - 4)
            draw.append(lambda s, a=(x - w / 2, y + 6, w, 30, r[0], r[1], sm): s.card(*a))
            gaps.append((x - w / 2, y + 6, x + w / 2, y + 36))
            y += 44
            continue
        j, t = r
        way, acc = 1 if X[j] > X[i] else -1, kind == "acc"
        w = tw(t, sm) + (16 if acc else 0)
        x, ly = (X[i] + X[j]) / 2, y + (42 if acc else 27)
        if acc:
            draw.append(lambda s, a=(x - w / 2, y + 7, w, 27, t, "acc", sm): s.card(*a))
        else:
            draw.append(lambda s, a=(x, y + 19, t, sm): s.text(*a))
        gaps.append((x - w / 2 - 2, y + 5, x + w / 2 + 2, ly - 3))
        draw.append(lambda s, a=(X[i] + 3 * way, ly, X[j] - 4 * way, ly, "ln" if kind == "call" else "ln-r", True): s.line(*a))
        y = ly + 7
    s = Svg(W, round(y + 12), "kubectl sends a Deployment to the API server. The API server stores it and answers created. After that, the controllers "
            "make three Pods, the scheduler picks the nodes, and the kubelet starts the containers.")
    for x in X:
        top = head
        for a, b in sorted((g[1], g[3]) for g in gaps if g[0] < x < g[2]):
            if a > top:
                s.line(x, top, x, a, "axis")
            top = max(top, b)
        s.line(x, top, x, y + 8, "axis")
    c = "lbl" if wide else "lbl sm"
    for (x, w), lines, hue in zip(cols, (["kubectl"], ["API server"], ["Controllers,", "scheduler"], ["kubelet"]), ("sky", "stone", "mint", "mint")):
        s.rect(x - w / 2, 4, w, head - 4, "card " + hue)
        for k, t in enumerate(lines):
            s.text(x, 4 + (head - 4) / 2 + 4.5 + (k - (len(lines) - 1) / 2) * 16, t, c)
    for d in draw:
        d(s)
    return s.svg()


F4 = figure("The answer comes before a container runs",
            "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is an answer, or news through a watch.",
            request(True), request(False),
            "Measured on the test Mac: 3 copies were ready 6.0 s after the command. The nodes needed most of this time to get the image.")

# ------------------------------------------------------------------ F5: the clock of the lost node


def clock(n, wide):
    nr, tm, rd = n["NR"], n["TM"], n["RD"]
    assert 0 < nr < tm <= rd, "the times of nodeloss.json are not in order"
    W, left, right, unit, top = (700, 34, 690, 34, 60) if wide else (340, 24, 332, 34, 78)
    end = max(360, rd) + 25
    X = lambda t: left + (right - left) * t / end
    base = top + 3 * unit
    s = Svg(W, base + 44, f"The number of ready copies in time. It is 3 at the start, 1 after {nr} seconds, and 3 again after {rd} seconds.")
    for v in range(4):
        s.text(left - 9, base - v * unit + 4.5, str(v), "cap sm mute num", "end")
        if v:
            s.line(left, base - v * unit, right, base - v * unit, "axis")
    for a, b, v in ((0, nr, 3), (nr, rd, 1), (rd, end, 3)):
        s.rect(X(a), base - v * unit, X(b) - X(a), v * unit, "bar mint", rx=0)
    s.text((X(nr) + X(tm)) / 2, base - unit / 2 + 4.5, "1 copy is ready", "cap")
    y = base - 2 * unit - 15                       # the wait, on the open space above the one copy
    s.card(X(nr) + 5, y, X(tm) - X(nr) - 10, 30, f"Kubernetes waits {tm - nr} s", "acc")
    marks = [(nr, f"{nr} s: NotReady", "start", 30 if wide else 50), (tm, f"{tm} s: Kubernetes deletes 2 Pods", "end", 30 if wide else 32), (rd, f"{rd} s: 3 are ready", "end", 14)]
    near = X(rd) - X(tm) < 6                       # two marks at almost one place share one line
    for t, words, an, my in marks:
        if near and t == tm:
            t = rd
        else:
            s.line(X(t), my - 9, X(t), base - unit if t == tm else base - 3 * unit, "ln")
        s.text(X(t) + (7 if an == "start" else -7), my, words, "cap sm" if not wide else "cap", an)
    for m in range(end // 60 + 1):
        s.line(X(m * 60), base, X(m * 60), base + 5, "ln")
        s.text(X(m * 60), base + 19, str(m), "cap sm num")
    s.text((left + right) / 2, base + 37, "Minutes after the stop", "cap sm mute")
    return s.svg()


def _f5():
    n = json.loads((RUNS / "nodeloss.json").read_text())
    return figure(f"Kubernetes waits {round((n['TM'] - n['NR']) / 60)} minutes before it acts",
                  "The height is the number of ready copies that the Deployment shows. Two of the three copies ran on the node that stopped at 0.",
                  clock(n, True), clock(n, False),
                  f"One run on the test Mac. In the first {n['NR']} s, Kubernetes still counts 3, but the two copies are already dead.")


F5 = _f5()
