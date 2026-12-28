"""The figure of lesson d18.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Server 1 asks for one layer, not for seven | sequence | question 4: two parties talk in turns, and the order matters. The film shows the one layer that travels, but not the list that comes first |

The other parts have no figure: the film and the lesson diagram show the picture, and tables have the commands and the numbers.
The numbers: brief/runs/d18/film1.log (server 1 gets 3d2608aa52bf only) and more.log (the list with the sizes).
"""
from fig2 import figure, sequence

SAY = ("Server 1 asks the registry for the content with the digest cce9. The registry sends a list of seven layers. "
       "Six layers are on the server already. So the server asks for one layer, gets 219 bytes, and starts the shop.")
PARTIES = [("Server 1", "sky"), ("Registry", "lilac")]
ROWS = [("call", 0, 1, "the list of sha256:cce9..."),
        ("reply", 1, 0, "a list of 7 layers"),
        ("note", 0, "6 are here already", "acc"),
        ("call", 0, 1, "layer 3d2608aa52bf"),
        ("reply", 1, 0, "219 bytes"),
        ("note", 0, "start the shop: 89", "mint")]
F5 = figure("Server 1 asks for one layer, not for seven",
            "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is the answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "The numbers are from our run. All seven layers together are 44.6 MB on their way.")
