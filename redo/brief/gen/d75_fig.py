"""The figures of lesson d75. The numbers come from redo/brief/runs/d75/numbers.json (made by numbers.py from the logs).

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | A short change waits, and everybody waits behind it | sequence | the order of three parties at one table (question 4). The film shows a line of people at one moment |
| 5 | The old copy makes the two columns different | none | the table with the two rows says it |
| 6 | Small batches let the writers in | bars | three waits on one scale (question 1) |

The other parts have no figure: the film and the diagram show the picture, or a table has the facts.
"""
import json, pathlib
from fig2 import bars, figure, sequence
N = json.loads((pathlib.Path(__file__).resolve().parents[1] / "runs/d75/numbers.json").read_text())

SAY = "A report reads the table for 20 seconds. ALTER TABLE asks for the strong lock and waits. A question of a customer comes later and waits too. When the report ends, ALTER TABLE runs, and then the customer gets the answer."
PARTIES = [("Report", "stone"), (("Table booking", "Table"), "lilac"), (("ALTER TABLE", "ALTER"), "sky"), ("Customer", "peach")]
ROWS = [("call", 0, 1, ("weak lock: yes", "weak: yes")),
        ("call", 2, 1, ("strong lock?", "strong?")),
        ("note", 2, "waits", "stone"),
        ("call", 3, 1, ("weak lock?", "weak?")),
        ("note", 3, ("waits too", "waits"), "acc"),
        ("call", 0, 1, ("the report ends", "ends")),
        ("reply", 1, 2, ("now: some ms", "now")),
        ("reply", 1, 3, "4417")]
F4 = figure("A short change waits, and all others wait behind it",
            "Time goes from the top to the bottom. The question of the customer fits beside the report, but it stands behind ALTER TABLE.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            f"In our run, the slowest answer to a customer needed {N['REPW']} seconds.")

B = [("One UPDATE for all rows", float(N["UPDLOOKN"]), N["UPDLOOKN"] + " s", "stone"), ("Batches of 10,000", float(N["BATLOOKN"]), N["BATLOOKN"] + " s", "mint")]
T = float(N["UPDLOOKN"])
F6 = figure("With batches, a customer waits much less",
            "The slowest write of a customer while the old values come over, in seconds. A shorter bar is better.",
            bars(B, T, "Two bars: the slowest write with one UPDATE and with batches", 0, True), bars(B, T, "Two bars: the slowest write with one UPDATE and with batches", 0, False),
            "Two million rows, on a Mac with 18 cores. This is run 1 of the table.")
