"""The figure of lesson d02.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | The place of a folder on the list decides which git starts | compare | the same list in two versions, and the search stops at another place. The film shows only the second list |

The other parts have no figure: the film and the lesson diagram show the picture, and a table has the numbers.
The two lists and the two versions: redo/brief/runs/d02/film.log and extra.log.
"""
from fig2 import compare, figure

ALT = ("Two lists of folders. In the first one, Homebrew stands at the end: the search for git stops at /usr/bin, the git of Apple, version 2.54.0. "
       "In the second one, Homebrew stands at the start: the search stops there, version 2.56.0.")


def panel(rows, stop):
    def draw(s, x, y):
        for i, (folder, sub) in enumerate(rows):
            top = y + 58 * i
            hue = ("acc" if stop == 0 else "sky") if i == stop else "stone"
            s.card(x + 44, top, 270, 46, folder, hue, "code sm", sub)
        s.line(x + 20, y + 4, x + 20, y + 58 * stop + 23, "ln")
        s.line(x + 20, y + 58 * stop + 23, x + 40, y + 58 * stop + 23, "ln", True)
    return draw


END = [("/usr/local/bin", "no git"), ("/usr/bin", "git 2.54.0, from Apple"), ("/opt/homebrew/bin", "git 2.56.0, not reached")]
START = [("/opt/homebrew/bin", "git 2.56.0, from Homebrew"), ("/usr/local/bin", "not reached"), ("/usr/bin", "git 2.54.0, not reached")]
A, B = ("Homebrew at the end", panel(END, 1)), ("Homebrew at the start", panel(START, 0))
F2 = figure("The place on the list decides which git starts",
            "The shell goes down the list and stops at the first `git`. The two lists have the same folders.",
            compare(ALT, 172, A, B, True), compare(ALT, 172, A, B, False),
            "From two new windows on the test Mac. The figure leaves out the other folders of Apple, which have no `git`.")
