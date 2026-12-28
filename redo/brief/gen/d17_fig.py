"""The figure of lesson d17.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | The second run does not ask the registry | sequence | question 4: four parties talk in turns, and the order matters. The film shows the three jobs of one run, but not who asks whom, and not the second run in messages |

The other parts have no figure: the film and the lesson diagram show the picture, and tables have the commands and the numbers.
The order of the messages: brief/runs/d17/pull.log (first run with "Unable to find image", next runs without it).
"""
from fig2 import figure, sequence

SAY = ("The docker command sends the request to Docker Engine. The engine does not find the image, asks Docker Hub, and gets it. It makes a container and starts Python. "
       "Python ends with exit code 0. The second time, the engine finds the image and starts a new container at once.")
PARTIES = [(("docker command", "command"), "sky"), (("Docker Engine", "Engine"), "stone"), (("Docker Hub", "Hub"), "lilac"), (("Container", "Python"), "mint")]
ROWS = [("call", 0, 1, ("run python:3.14-slim", "run")),
        ("call", 1, 2, ("image, please", "image?")),
        ("reply", 2, 1, ("the image", "image")),
        ("call", 1, 3, "make it, start Python"),
        ("reply", 3, 0, "exit code 0"),
        ("call", 0, 1, ("the same run", "run")),
        ("note", 1, ("the image is here", "it is here"), "acc"),
        ("call", 1, 3, ("make a new one, start Python", "new one, start Python")),
        ("reply", 3, 0, "exit code 0")]
F3 = figure("The second run does not ask the registry",
            "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is the answer.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "On the test Mac, the first run took 3.3 seconds, and the next three runs took 0.4 to 0.7 seconds. Your times can be different.")
