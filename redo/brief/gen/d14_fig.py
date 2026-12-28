"""The figure of lesson d14.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | Two calls go out, and no call goes in | sequence | question 4: three parties, and the order matters: the call of the agent comes first. The film and the diagram show the places |

The other parts have no figure: they have files, commands and tables. The order comes from the documentation of Session Manager.
"""
from fig2 import figure, sequence

SAY = ("First the agent on the server calls Session Manager, and this connection stays open. Later the laptop of Emma asks Session Manager for a session. "
       "AWS checks her right. Session Manager then tells the agent on the open connection, and the prompt of the server comes back to the laptop. No party calls the server.")
P = [(("Laptop of Emma", "Laptop"), "sky"), (("Session Manager", "AWS"), "peach"), (("Agent on the server", "Agent"), "mint")]
ROWS = [("call", 2, 1, ("I am here, port 443", "I am here")),
        ("note", 1, ("the line stays open", "line open"), "peach"),
        ("call", 0, 1, ("start a session", "session?")),
        ("note", 1, ("right of emma: yes", "emma: yes"), "acc"),
        ("reply", 1, 2, ("open a shell", "a shell")),
        ("reply", 2, 1, ("prompt", "prompt")),
        ("reply", 1, 0, ("prompt", "prompt"))]
F3 = figure("Two calls go out, and no call goes to the server", "Time goes from the top to the bottom. A solid arrow starts a connection. A dashed arrow uses a connection that is open already.",
            sequence(SAY, P, ROWS, True), sequence(SAY, P, ROWS, False),
            "The first arrow begins at the server. So the security group needs no rule for the way in.")
