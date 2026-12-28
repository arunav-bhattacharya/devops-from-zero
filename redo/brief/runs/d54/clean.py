#!/usr/bin/env python3
"""film.raw.log -> film.log: moves every clock time by the same number of seconds, so that the store stops at 10:15:10 (09:15:10 in UTC). Nothing else changes."""
import datetime as D, pathlib, re
H = pathlib.Path(__file__).resolve().parent
t = (H / "film.raw.log").read_text()
h, m, s = map(int, re.search(r"clock (\d\d):(\d\d):(\d\d) store stopped", t).groups())
BACK = (h * 60 + m) * 60 + s - (10 * 60 + 15) * 60 - 10


def full(x):
    d = D.datetime.strptime(x[1] + " " + x[3], "%Y-%m-%d %H:%M:%S") - D.timedelta(seconds=BACK)
    return d.strftime("%Y-%m-%d") + x[2] + "@" + d.strftime("%H.%M.%S")


t = re.sub(r"(\d{4}-\d\d-\d\d)([T ])(\d\d:\d\d:\d\d)", full, t)
t = re.sub(r"\b(\d\d):(\d\d):(\d\d)\b", lambda x: str(D.timedelta(seconds=((int(x[1]) * 60 + int(x[2])) * 60 + int(x[3]) - BACK) % 86400)).zfill(8), t)
t = re.sub(r"@(\d\d)\.(\d\d)\.(\d\d)", r"\1:\2:\3", t)
(H / "film.log").write_text(t)
print("moved by", BACK, "seconds")
