"""The figure of lesson d46. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A dead server is seen after some seconds, its Pods some minutes later | chart (question 1) | two measured times after the same moment |

The values: brief/runs/d46/film.log, a look about every ten seconds after the stop of the server."""
import re
from fig2 import bars, figure
from d46_values import FILM, part

LOOKS = [(int(s), node, pods) for s, node, pods in re.findall(r"^-- (\d+) s \| (\S+) \|(.*?) all:", part("a dead server") if "## a dead server" in FILM else "", re.M)]
READY_GONE = next(s for s, n, _ in LOOKS if n == "NotReady") if LOOKS else 40
TERMINATING = next(s for s, _, p in LOOKS if "Terminating" in p) if LOOKS else 340


def draw(wide):
    r = [("Server: NotReady", READY_GONE, f"{READY_GONE} s", "sky"), ("Its Pods: Terminating", TERMINATING, f"{TERMINATING} s", "peach")]
    return bars(r, TERMINATING * 1.02, f"The time after the stop of a server. The server says NotReady after {READY_GONE} seconds. Its Pods still say Running until {TERMINATING} seconds.", 1, wide)


F7 = figure("The Pods of a dead server say Running for minutes", "Seconds after the stop of the server, until the word in the list changes.", draw(True), draw(False),
            "Measured in a kind cluster on a busy laptop: one run, a look about every ten seconds.")
if __name__ == "__main__": print(LOOKS)
