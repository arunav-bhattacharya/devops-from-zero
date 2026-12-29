"""The figure of lesson d82. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | With a reserve, the crowd waits only for the app | chart (question 1) | measured seconds of the same crowd, with and without a reserve, and the documented minutes of a real cloud |

The values are the slowest of seven runs: redo/brief/runs/d82/film.log, more.log and again.log."""
from fig2 import bars, figure
from d82_values import FIG


def draw(wide):
    r = [("Real cloud, no reserve (documentation)", 240, "3 to 4 min", "stone"), ("Test, no reserve", FIG["no"], f"{FIG['no']} s", "stone"), ("Test, with a reserve", FIG["with"], f"{FIG['with']} s", "stone")]
    if not wide: r[0] = ("Real cloud, no reserve", 240, "3 to 4 min", "stone")
    return bars(r, 240, "Seconds until the new copies have a machine and work.", 2, wide)


F6 = figure("With a reserve, the crowd waits only for the app", "The time until four new copies work. In the test, the stand-in waits one minute for a machine. The first row is only the time for the machine.", draw(True), draw(False),
            "Test: the slowest of seven runs in a kind cluster on a Mac with 12 cores. Real cloud: the documentation of the Cluster Autoscaler, for Google Cloud.")
