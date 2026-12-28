"""The answers of the client between two marks of film.sh."""
import collections, pathlib, sys
D = pathlib.Path(sys.argv[1]); M = [(float(l.split(" ", 1)[0]), l.split(" ", 1)[1].strip()) for l in (D / "marks.txt").read_text().splitlines()]
R = sorted((float(l.split()[0]), l.split()[1]) for l in (D / "client.txt").read_text().splitlines() if len(l.split()) == 2)
for (a, n), (b, _) in zip(M, M[1:]):
    r = [x for x in R if a <= x[0] < b]; c = collections.Counter(x[1] for x in r); bad = [x[0] - a for x in r if x[1] != "200"]
    print(f"{n:45} {b - a:6.1f} s  {dict(c)}" + (f"  not 200 from {bad[0]:.1f} to {bad[-1]:.1f} s" if bad else ""))
