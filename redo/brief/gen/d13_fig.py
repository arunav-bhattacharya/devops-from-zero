"""The figure of lesson d13.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The script asks two times: first for a card, then for the file | sequence | question 4: three parties, and the order matters. The film shows only the two cards |

The other parts have no figure: they have files, commands and tables, and the diagram shows the places.
The order is a real run: labs/practice-desk-access against moto, with the profile report-reader (redo/brief/runs/d13).
"""
from fig2 import figure, sequence

SAY = ("The script asks AWS for the card of the role, with the keys of the profile learn. AWS checks the trust policy and sends temporary keys for one hour. "
       "With them, the script asks the bucket for the report and gets it. Then it asks to delete the report, and the answer is access denied.")
P = [("report.sh", "sky"), (("AWS, for roles", "Roles"), "peach"), (("Bucket", "Bucket"), "lilac")]
ROWS = [("call", 0, 1, ("take report-reader", "take role")),
        ("note", 1, ("trust policy: kate, yes", "kate: yes"), "peach"),
        ("reply", 1, 0, ("temporary keys, 1 hour", "temporary keys")),
        ("call", 0, 2, ("read the report", "read")),
        ("reply", 2, 0, ("1520 appointments", "the report")),
        ("call", 0, 2, ("delete the report", "delete")),
        ("note", 2, ("no line allows it", "no line"), "acc"),
        ("reply", 2, 0, ("access denied", "denied"))]
F5 = figure("The script asks two times: first for a card, then for the file", "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is an answer.",
            sequence(SAY, P, ROWS, True), sequence(SAY, P, ROWS, False),
            "The delete is a test by hand in the terminal, because `report.sh` only reads. Each request is signed, and each one is checked.")
