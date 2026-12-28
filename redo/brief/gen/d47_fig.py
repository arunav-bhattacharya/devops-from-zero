"""The figure of lesson d47. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A refresh or a webhook takes the wait away | chart | question 1: five measured times to compare |

The numbers come from brief/runs/d47/wait2.log (no help: pushes 5 to 200 s after the last commit was seen), wait.log (refresh) and after.log (the webhook)."""
import pathlib, re
from fig2 import bars, figure

P = pathlib.Path(__file__).resolve().parents[1] / "runs/d47/wait.log"
if P.exists() and "webhook 3: the" in P.read_text():
    T = {k: float(v) for k, v in re.findall(r"^(normal wait \d|refresh \d|webhook \d): the commit is seen after ([\d.]+) s", P.read_text(), re.M)}
    N = sorted(float(x) for x in re.findall(r"was seen: seen after ([\d.]+) s", P.with_name("wait2.log").read_text())); best = lambda w: sorted(v for k, v in T.items() if k.startswith(w))
    R, H = best("refresh"), sorted(float(x) for x in re.findall(r"^webhook \d: the commit is seen after ([\d.]+) s", P.with_name("after.log").read_text(), re.M))
    mid = (N[len(N) // 2 - 1] + N[len(N) // 2]) / 2
    s = lambda x: f"{x:.0f} s" if x >= 10 else f"{x:.1f} s"
    ROWS = [("No help, shortest", N[0], s(N[0]), "stone"), ("No help, middle", mid, s(mid), "stone"), ("No help, longest", N[-1], s(N[-1]), "stone"), ("Refresh", R[1], s(R[1]), "mint"), ("Webhook", H[1], s(H[1]), "mint")]
    TOP = 60 * (int(N[-1] // 60) + 1); LABEL = "The time from the push to the moment when Argo CD knows the commit: " + ", ".join(f"{a} {c}" for a, _, c, _ in ROWS)
    F7 = figure("A refresh or a webhook takes the wait away", f"Each bar is the time from the push until Argo CD knows the new commit, in seconds. Without help, we pushed {len(N)} commits, each one at another moment between two questions.",
                bars(ROWS, TOP, LABEL, 4), bars(ROWS, TOP, LABEL, 4, wide=False), f"Measured with a kind cluster on two Macs. Refresh and webhook: the middle one of three runs each, on a Mac that also did much other work. The practice Git server sent the webhook.")
else: F7 = None
