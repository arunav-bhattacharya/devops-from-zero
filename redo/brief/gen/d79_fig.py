"""The figure of lesson d79.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | The shop finds the new copy only when it asks for the name again | sequence | the order of the messages between four parties during the gap. The film shows the shop and the watcher in two windows, and nowhere the four in one order |

The other parts have no figure: the film and the lesson diagram show the picture, and the tables have the numbers.
Source: brief/runs/d79/film-laptop.log (the shop and the watcher of the same run).
"""
from fig2 import figure, sequence

SAY = ("The shop sends an order to db1 and gets an error. In the same seconds, the watcher asks db1 three times and gets no answer. It turns db1 off, tells db2 to take over, and gives db2 the name. "
       "The shop tries again each half second. After the change of the name, its new connection reaches db2, and the order is saved.")
PARTIES = [("Shop", "sky"), ("Watcher", "lilac"), ("db1", "stone"), ("db2", "mint")]
ROWS = [("note", 2, ("db1 dies", "dies"), "peach"),
        ("call", 0, 2, ("order", "order")),
        ("reply", 2, 0, ("error", "error")),
        ("call", 1, 2, ("there? three times", "there? x3")),
        ("call", 1, 2, ("off", "off")),
        ("call", 1, 3, ("take over, and get the name", "take over, name")),
        ("call*", 0, 3, ("new connection, same order", "same order")),
        ("reply", 3, 0, "saved")]
F6 = figure("The shop finds db2 only over a new connection",
            "One order during the change. Time goes from the top to the bottom. A solid arrow is a call, and a dashed arrow is an answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "Order of the messages: from the outputs of the shop and the watcher in one run. The box below shows both.")
