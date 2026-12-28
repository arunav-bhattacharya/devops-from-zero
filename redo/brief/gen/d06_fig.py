"""The figure of lesson d06. Only one part has a figure:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | After kill, a program can clean up. After kill -9, it cannot | sequence | three parties act in turns, and the last turn is missing in the second half. The film does not show signals |

Measured: redo/brief/runs/d06 (boxes.log: "I clean up" and exit code 0, then exit code 137 and a file that stays).
"""
from fig2 import figure, sequence

SAY = ("First, the shell sends kill, the signal TERM, to the process year-report. The process deletes its half file and stops with exit code zero. "
       "In a second run, the shell sends kill minus nine, the signal KILL. Linux ends the process directly, and the half file stays.")
PARTIES = [("Shell", "sky"), ("year-report", "mint"), ("Half file", "lilac")]
ROWS = [("call", 0, 1, ("kill: please stop", "kill")),
        ("call*", 1, 2, ("delete it", "delete")),
        ("reply", 1, 0, ("exit code 0", "code 0")),
        ("note", 2, "gone", "mint"),
        ("call", 0, 1, ("kill -9: end now", "kill -9")),
        ("reply", 1, 0, ("exit code 137", "code 137")),
        ("note", 2, "still there", "peach")]
F4 = figure("After kill, a program can clean up. After kill -9, it cannot",
            "Two runs of the same program. Time goes from the top to the bottom.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "On the practice server, the half file was gone after `kill`, and it was still there after `kill -9`.")
