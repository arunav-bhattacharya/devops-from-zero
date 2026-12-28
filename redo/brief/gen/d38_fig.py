"""The figures of lesson d38. A figure that shows the same picture as the film is gone (the 120 copies, the loop, the control plane,
the line of time). Two stay, because each one shows something that the film does not:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The answer comes before a container runs | sequence | the order of the messages between four parties |
| 6 | Two of three requests fail for 50 seconds | chart | the measured answers, 15 seconds in each bar |

The numbers of the chart come from brief/runs/d38b/requests.txt (one request after the other, 1 second limit, 0.4 seconds of rest).
"""
import pathlib
from fig2 import Svg, figure, tw

RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d38b"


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
            "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is an answer, or news that the API server sends.",
            request(True), request(False),
            "Measured on the test Mac: with the image on the nodes, three copies were ready after 0.6 s. With a download first, it took 6.0 s.")


def buckets(size=15, end=105):
    t0 = float((RUNS / "t0.txt").read_text()) if (RUNS / "t0.txt").exists() else 1798401232.05
    b = [[0, 0] for _ in range(-1, end // size)]
    for line in (RUNS / "requests.txt").read_text().splitlines():
        p = line.split()
        if len(p) != 2:
            continue
        d = float(p[0]) - t0
        i = 0 if d < 0 else int(d // size) + 1
        if i < len(b):
            b[i][0] += 1
            b[i][1] += p[1] != "200"
    return b


def answers(wide):
    B = buckets()
    W, left, right, top, h = (700, 46, 690, 40, 190) if wide else (340, 48, 336, 58, 190)
    base, n = top + h, len(B)
    step = (right - left) / n
    bw = step * .68
    s = Svg(W, base + 62, "The share of requests with no answer, for each 15 seconds. Before the stop it is 0. After the stop it is 56, 83 and 77 percent, then 20 percent, then almost 0.")
    for v in (0, 50, 100):
        y = base - h * v / 100
        s.text(left - 8, y + 4.5, f"{v}%", "cap sm mute num", "end")
        s.line(left, y, right, y, "axis")
    for i, (a, f) in enumerate(B):
        x, share = left + i * step + (step - bw) / 2, 100 * f / a
        hh = max(3, h * share / 100)
        s.rect(x, base - hh, bw, hh, "bar acc" if i == 2 else "bar peach" if f else "bar mint", rx=2)
        s.text(x + bw / 2, base - hh - 8, f"{share:.0f}%", "cap sm num")
        s.text(x + bw / 2, base + 19, "before" if not i else f"{(i - 1) * 15}-{i * 15} s" if wide else str((i - 1) * 15), "cap sm num" if wide else "cap sm num")
    s.text((left + right) / 2, base + 42, "Seconds after the server stopped", "cap sm mute")
    x = left + 4.55 * step
    s.line(x, top - 14, x, base - h * .2 - 26, "ln")   # it ends above the number of its bar
    if wide:
        s.text(x + 9, top - 4, "53 s: the node is NotReady", "cap", "start")
    else:
        s.text(x + 6, 26, "53 s:", "cap sm", "end")
        s.text(x + 6, 42, "the node is NotReady", "cap sm", "end")
    return s.svg()


F5 = figure("About two of three requests fail for 50 s",
            "The height is the share of requests that got no answer in one second. Two of the three copies ran on the server that stopped at 0.",
            answers(True), answers(False),
            "One run on the test Mac: 34 of 47 requests failed in the first 51 s. In a second run, 29 of 48 failed.")
