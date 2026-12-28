"""The figure of lesson d35. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A plan checks only the settings that stand in the files | compare | question 3: the same bucket and the same rule by hand, one time without and one time with a policy in the files |

The facts: redo/brief/runs/d35/more.log ("a rule for everybody") and boxes.log (the lab).
"""
from fig2 import compare, figure

ALT = ("Two panels with the files at the left and the real bucket at the right. In the first panel, the files have the block, and a line joins it with the real block. The real bucket also has a policy "
       "for everybody, and no line goes to it. In the second panel, the files have a policy too, and a line joins it with the real policy, so the plan says 1 to change.")


def panel(known):
    def draw(s, x, y):
        s.text(x + 72, y + 14, "In the files", "cap")
        s.text(x + 248, y + 14, "In the cloud", "cap")
        s.card(x + 4, y + 28, 136, 44, "Block", "sky")
        s.card(x + 180, y + 28, 136, 44, "Block", "mint")
        s.line(x + 146, y + 50, x + 174, y + 50, "ln", True)
        if known:
            s.card(x + 4, y + 92, 136, 44, "Policy", "sky")
            s.line(x + 146, y + 114, x + 174, y + 114, "ln", True)
            s.card(x + 180, y + 92, 136, 44, "Policy", "peach", sub="by hand")
            s.card(x + 60, y + 160, 200, 44, "1 to change", "mint")
        else:
            s.card(x + 180, y + 92, 136, 44, "Policy", "acc", sub="by hand")
            s.card(x + 60, y + 160, 200, 44, "No changes.", "stone")
    return draw


PAIR = (("The files have no policy", panel(False)), ("The files have a policy", panel(True)))
SEES = figure("A plan checks only the settings that stand in the files",
              "The same bucket, and the same rule for everybody, written by hand.",
              compare(ALT, 212, *PAIR), compare(ALT, 212, *PAIR, wide=False),
              "From our runs with the practice AWS. The last box of each panel is the answer of `terraform plan`.")
