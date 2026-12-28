"""The values of d48 from the logs of redo/brief/runs/d48/: the digests and the times, for the film, the page and the diagram."""
import pathlib, re
RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d48"
FILM = (RUNS / "film.log").read_text() if (RUNS / "film.log").exists() else ""
one = lambda p, t=FILM: (re.search(p, t, re.M) or [None, "?"])[1]
A, B, N = (one(rf"^{x} (sha256:[0-9a-f]{{64}})$") for x in "ABN")
AGAIN = [one(rf"^again-{n} (sha256:[0-9a-f]{{64}})$") for n in (1, 2, 3)]
s4 = lambda d: d.replace("sha256:", "")[:4]            # the first four signs, for a picture
short = lambda d: d[:13] + "..."                        # sha256: and six signs, for a line of output
sec = lambda p: float(one(rf"^{p} after ([\d.]+) s$") if FILM else 0)
V = {"A4": s4(A), "B4": s4(B), "N4": s4(N), "AS": short(A), "BS": short(B), "NS": short(N), "G1": short(AGAIN[0]), "G2": short(AGAIN[1])}


def part(name):
    """The text of one part of film.log, without the lines [exit 0]."""
    t = FILM.split(f"## {name}")[1].split("\n## ")[0].split("\n", 1)[1]
    return re.sub(r"^\[exit \d+\]\n", "", t, flags=re.M)


if __name__ == "__main__": print(V)
