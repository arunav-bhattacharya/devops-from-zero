"""The figure of lesson d05. Only one part has a figure:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | The shell empties the file before sort starts | sequence | three parties act in turns, and the order is the cause. The film says only the rule |

Measured: redo/brief/runs/d05 (names.txt has 0 bytes after `sort names.txt > names.txt`).
"""
from fig2 import figure, sequence

SAY = ("The shell opens names.txt to write, and this empties the file. Then the shell starts sort. Sort reads names.txt and gets zero lines, "
       "so it writes nothing back.")
PARTIES = [("Shell", "sky"), ("sort", "mint"), ("names.txt", "lilac")]
ROWS = [("note", 2, "2 names", "lilac"),
        ("call*", 0, 2, ("open for the output: empty it", "empty it")),
        ("call", 0, 1, ("start the tool", "start")),
        ("call", 1, 2, ("read the lines", "read")),
        ("reply", 2, 1, ("no line is left", "no line")),
        ("note", 2, "0 names", "peach")]
F4 = figure("The shell empties the file before sort starts",
            "The command is `sort names.txt > names.txt`. Time goes from the top to the bottom.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "On the test Mac and in Debian, the file had 0 bytes after this command, and no error came.")
