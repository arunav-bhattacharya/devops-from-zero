#!/usr/bin/env python3
"""Puts the alarms of one night into groups, with three simple rules."""
import argparse, csv, os

p = argparse.ArgumentParser()
p.add_argument("file", nargs="?", default="alarms.csv")
p.add_argument("--by", default="time", help="time,place,words")
p.add_argument("--gap", type=int, default=60, help="seconds")
p.add_argument("--like", type=float, default=0.6, help="from 0 to 1")
p.add_argument("--places", default="places.csv")
a = p.parse_args()
places = dict(csv.reader(open(a.places)))


def seconds(clock):
    h, m, s = clock.split(":")
    return int(h) * 3600 + int(m) * 60 + int(s)


def place(words):
    # web-17 gives rack-7, and rack-7 gives rack-7
    for w in words:
        if w in places or w in places.values():
            return places.get(w, w)


def like(one, two):
    # the words in both, divided by all words
    return len(one & two) / len(one | two)


def find(alarm, groups):
    """Gives the group that fits to this alarm, or None."""
    near = [g for g in groups if alarm["at"] - g[-1]["at"] < a.gap]
    if "place" in a.by and alarm["place"]:
        near = [g for g in near if g[0]["place"] == alarm["place"]]
    elif "words" in a.by:
        score = lambda g: max(like(alarm["words"], x["words"]) for x in g)
        near = sorted((g for g in near if score(g) >= a.like), key=score)
    elif "place" in a.by:
        near = []      # no place, so this alarm stays alone
    return near[-1] if near else None


alarms, groups = [], []
for clock, text in csv.reader(open(a.file)):
    words = set(text.replace(":", "").split())
    alarms.append({"at": seconds(clock), "text": text,
                   "words": words, "place": place(words)})
for alarm in alarms:
    group = find(alarm, groups)
    if group is None:
        groups.append(group := [])
    group.append(alarm)

groups.sort(key=len, reverse=True)
for g in groups[:6]:
    # Read first: the alarm that names the place itself, or the oldest one
    top = [x for x in g if "place" in a.by and x["place"] in x["words"]]
    first = (top or g)[0]
    print(f"{len(g):4}  {first['text']}")
if groups[6:]:
    print(f" ...  and {len(groups) - 6} more groups")
print(f"{len(groups)} groups" if len(groups) > 1 else "1 group")

# The check reads the causes that a person wrote. The rules never see them.
answers = a.file.replace(".csv", "-causes.csv")
if os.path.exists(answers):
    for alarm, cause in zip(alarms, open(answers).read().splitlines()):
        alarm["cause"] = cause
    hidden = split = 0
    home = set()      # the causes that have their main group already
    for g in groups:      # the largest group comes first
        causes = [x["cause"] for x in g]
        main = max(causes, key=causes.count)
        hidden += len(g) - causes.count(main)
        split += causes.count(main) if main in home else 0
        home.add(main)
    right = len(alarms) - hidden - split
    print(f"hidden: {hidden}, split: {split}, right: {right}")
