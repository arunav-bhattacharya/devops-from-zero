"""The figure of lesson d36. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | A task that fails can take the restart away | flow | two runs go through the same stages, and the first one stops before the handler |
"""
from fig2 import Svg, figure

ALT = ("Two runs on web3. Run 1: the certificate is changed, then the next task fails, so the handler does not run. "
       "Run 2: the certificate is ok, the next task is ok, and nothing calls the handler. The service still has no new certificate.")
RUNS = [("Run 1", ("changed", "butter"), ("failed", "peach"), "the run stops here"),
        ("Run 2", ("ok", "mint"), ("ok", "mint"), "nobody calls it")]


def lost(wide):
    if wide:
        s = Svg(700, 252, ALT)
        for x, t in ((191, "Certificate task"), (377, "Service task"), (577, "Handler")):
            s.text(x, 20, t, "lbl")
        for i, (name, a, b, why) in enumerate(RUNS):
            y = 36 + i * 74
            s.text(50, y + 29, name, "lbl")
            s.card(118, y, 146, 48, a[0], a[1]); s.line(269, y + 24, 299, y + 24, "ln", True)
            s.card(304, y, 146, 48, b[0], b[1]); s.line(455, y + 24, 485, y + 24, "ln-r", True)
            s.card(490, y, 174, 48, "no restart", "stone", sub=why)
        s.card(118, 192, 546, 48, "web3 has the file, and the service does not know it", "acc")
        return s.svg()
    s = Svg(340, 372, ALT)
    for i, (name, a, b, why) in enumerate(RUNS):
        x = 6 + i * 170; c = x + 79
        s.text(c, 20, name, "lbl")
        s.card(x, 34, 158, 54, a[0], a[1], sub="certificate task"); s.line(c, 93, c, 117, "ln", True)
        s.card(x, 122, 158, 54, b[0], b[1], sub="service task"); s.line(c, 181, c, 205, "ln-r", True)
        s.card(x, 210, 158, 54, "no restart", "stone", sub=why)
    s.rect(6, 292, 328, 64, "card acc"); s.text(170, 319, "web3 has the file,", "lbl on-acc"); s.text(170, 341, "the service does not know it", "lbl on-acc")
    return s.svg()


LOST = figure("A task that fails can take the restart away",
              "Two runs one after the other on web3. The second one repairs the fault in the playbook, but not the service.",
              lost(True), lost(False),
              "Two runs of `broken.yml` on the practice servers, the second one with the correct name.")
