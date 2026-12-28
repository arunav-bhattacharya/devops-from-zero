"""The figure of lesson d20.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The name stays, and the address changes | sequence | the order of the messages between three parties, before and after the replacement. The film shows only the picture of one moment |

The other parts have no figure: the film and the lesson diagram show the picture, and a table has the numbers.
The two addresses come from brief/runs/d20/more.log, part j. The table of names is the DNS server of Docker at 127.0.0.11.
"""
from fig2 import figure, sequence

SAY = ("Nailbox asks Docker for the name redis and gets the address 172.24.0.2. It sends the order there. Then a new Redis replaces the old one. "
       "Nailbox asks again, gets the address 172.24.0.4, and finds the same order.")
PARTIES = [("Nailbox", "sky"), (("Docker, list of names", "Docker"), "stone"), ("Redis", "mint")]
ROWS = [("call", 0, 1, ("where is redis?", "redis?")),
        ("reply", 1, 0, "172.24.0.2"),
        ("call", 0, 2, "save 1042 hammer"),
        ("note", 2, ("a new container replaces it", "new container"), "mint"),
        ("call", 0, 1, ("where is redis?", "redis?")),
        ("reply*", 1, 0, "172.24.0.4"),
        ("call", 0, 2, "list the orders"),
        ("reply", 2, 0, "1042 hammer")]
F5 = figure("The name stays, and the address changes",
            "Time goes from the top to the bottom. A solid arrow is a question or an order. A dashed arrow is the answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "The addresses are from one run on the test Mac. A different container took the free address first, so the new Redis got the next one.")
