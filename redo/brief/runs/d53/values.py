#!/usr/bin/env python3
"""Takes the numbers of the page from film.log, and writes values.txt. Run: python3 redo/brief/runs/d53/values.py"""
import pathlib, re
D = pathlib.Path(__file__).parent; t = (D / "film.log").read_text()
q = re.findall(r"Expr: (sum\(rate\(campus.*)\nStep: (\S+)", t)
p = [float(x) for x in re.findall(r"\$ python3 ask.py 'max_over_time.*\n([\d.]+)", t)]
V = {"Q30": q[0][0], "Q7": q[1][0], "P1": f"{p[0] * 100:g}%", "P2": f"{p[1] * 100:.1f}%", "Q24": re.search(r"30d: Expr: .* / (.*) \| Step", t)[1]}
V.update({k: v for k, v in re.findall(r'^V\["(\w+)"\] = """(.*?)"""$', (D / "hand.txt").read_text(), re.S | re.M)})
(D / "values.txt").write_text("VALUES = " + repr(V) + "\n"); print(V)
