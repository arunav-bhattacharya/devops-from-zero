"""The figure of lesson d83. Only part 7 has one:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A request needs a yes at each level, from the top of the family down to the role | flow, two rows | the film speaks of "above" and "inside"; the page needs the four levels between them, because the group is one of them |
"""
from fig2 import Svg, figure

ALT = ("Two rows with four levels each: the top of the family, the group live, the account production, the role. "
       "The admin wants to change a table: yes at the top, no at the group, so the answer is no. "
       "The pipeline wants the same: yes at all four levels, so the answer is yes.")
LEVELS = (("Top", "yes to all"), ("Group live", None), ("Account", "yes to all"), ("Role", None))
ROWS = (("The admin changes a table", ("guard: no", "admin: yes"), "Answer: no", 1), ("The pipeline changes a table", ("no does not fit", "pipeline: yes"), "Answer: yes", 0))


def levels(wide):
    if wide:
        s = Svg(700, 210, ALT)
        for r, (who, (group, role), answer, stop) in enumerate(ROWS):
            y = 34 + r * 112
            s.text(6, y - 12, who, "cap sm mute", "start")
            for i, (name, sub) in enumerate(LEVELS):
                x = 4 + i * 144
                hue = "acc" if stop and i == 1 else "mint" if i == 3 else "stone"
                s.card(x, y, 130, 56, name, hue, "lbl", sub=sub or (group if i == 1 else role))
                s.line(x + 130, y + 28, x + 142, y + 28, "ln", True)
            s.card(580, y, 116, 56, answer, "peach" if stop else "mint", "lbl")
        return s.svg()
    s = Svg(340, 672, ALT)
    for r, (who, (group, role), answer, stop) in enumerate(ROWS):
        y = 26 + r * 348
        s.text(60, y - 10, who, "cap sm mute", "start")
        for i, (name, sub) in enumerate(LEVELS):
            hue = "acc" if stop and i == 1 else "mint" if i == 3 else "stone"
            s.card(60, y + i * 62, 220, 48, name, hue, "lbl", sub=sub or (group if i == 1 else role))
            s.line(170, y + i * 62 + 48, 170, y + i * 62 + 60, "ln", True)
        s.card(60, y + 248, 220, 44, answer, "peach" if stop else "mint", "lbl")
    return s.svg()


LEVEL = figure("One no is enough, at each level",
               "The same request from two roles. It goes through four levels, and needs a yes at each one.",
               levels(True), levels(False),
               "The rules of AWS from its documentation, with the rule live-rule.json on the group.")
