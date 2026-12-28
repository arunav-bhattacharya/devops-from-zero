"""The figure of lesson d74.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | Postgres says saved only after the line is in the journal | sequence | the order of the writes between the app, the memory and the two places on the disk. The film shows the places, not the order of the messages |

The other parts have no figure: the film and the lesson diagram show the picture, and the tables have the numbers.
Source of the order: https://www.postgresql.org/docs/18/wal-intro.html, and brief/runs/d74/film.log (look.sh).
"""
from fig2 import figure, sequence

SAY = ("The app sends a new medicine to Postgres. Postgres changes the table in its memory and writes one line into the journal on the disk. Only then it answers: saved. "
       "The file of the table gets the change later, at the next checkpoint.")
PARTIES = [(("App", "App"), "sky"), ("Postgres", "butter"), (("The journal", "Journal"), "lilac"), (("The table file", "Table"), "stone")]
ROWS = [("call", 0, 1, ("save: Magnesium", "save")),
        ("call*", 1, 2, ("one line at the end", "one line")),
        ("reply", 2, 1, ("on the disk", "on disk")),
        ("reply", 1, 0, "saved"),
        ("note", 1, ("a crash here loses nothing", "a crash: safe"), "mint"),
        ("call", 1, 3, ("later: many changes at one time", "later: many changes"))]
F4 = figure("Postgres says saved only after the line is in the journal",
            "One new medicine. Time goes from the top to the bottom. A solid arrow is a call, and a dashed arrow is an answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "The order comes from the documentation of Postgres 18. The box below lets you see it on your disk.")
