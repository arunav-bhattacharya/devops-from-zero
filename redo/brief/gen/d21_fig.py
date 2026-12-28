"""The figure of lesson d21.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | grep turns the answer of Redis into an exit code | sequence | who says what to whom, two times: Redis answers with words, and Docker reads only a number. The film shows only the numbers |

The other parts have no figure: the film and the lesson diagram show the picture, and a table has the numbers.
The answers and the exit codes come from brief/runs/d21/film.log (step 15) and more.log (part g).
"""
from fig2 import figure, sequence

SAY = ("Docker runs the check. redis-cli sends PING to Redis, and Redis answers LOADING. grep does not find PONG, so the check ends with 1. "
       "Docker repeats the check. Now Redis answers PONG, grep finds it, and the check ends with 0. The container is healthy.")
PARTIES = [("Docker", "stone"), (("The check", "Check"), "sky"), ("Redis", "mint")]
ROWS = [("call", 0, 1, ("run the check", "run")),
        ("call", 1, 2, "PING"),
        ("reply", 2, 1, "LOADING ..."),
        ("reply", 1, 0, ("no PONG: exit code 1", "exit code 1")),
        ("note", 2, ("all orders are in memory", "ready"), "mint"),
        ("call", 0, 1, ("run it again", "run")),
        ("call", 1, 2, "PING"),
        ("reply", 2, 1, "PONG"),
        ("reply*", 1, 0, ("PONG: exit code 0", "exit code 0"))]
F5 = figure("grep turns the answer of Redis into an exit code",
            "Time goes from the top to the bottom. A solid arrow is a question. A dashed arrow is the answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "The first dashed arrow has the exit code 0 if the check is only redis-cli ping. Then Docker says healthy too early.")
