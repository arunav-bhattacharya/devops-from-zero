#!/usr/bin/env python3
"""Makes the example files of this folder: two nights with alarms, ten lines to start with, and the list of places.

    python3 make_alarms.py             the nights of the lesson
    python3 make_alarms.py --seed 2    the same faults, with other times

These are not real alarms. We decide the faults here, so we also know the true cause of each line.
"""
import argparse, random

p = argparse.ArgumentParser()
p.add_argument("--seed", type=int, default=41, help="a number: the same number gives the same files")
rnd = random.Random(p.parse_args().seed)

# Who stands where: 60 machines in 8 racks.
RACKS = {
    "rack-1": ["dns-1", "db-1", "db-2", "db-3"],
    "rack-2": [f"mail-{n}" for n in range(1, 7)],
    "rack-3": [f"app-{n}" for n in range(1, 7)],
    "rack-4": [f"app-{n}" for n in range(7, 13)],
    "rack-5": [f"web-{n}" for n in range(1, 6)],
    "rack-6": [f"web-{n}" for n in range(6, 11)],
    "rack-7": [f"web-{n}" for n in range(11, 35)],
    "rack-8": [f"file-{n}" for n in range(1, 5)],
}
PAGES = ["cart", "search", "login", "order", "home", "help", "gifts", "new", "offers", "kids",
         "crime", "travel", "art", "maps", "music", "food", "garden", "health", "school", "account"]
START = 1 * 3600 + 40 * 60      # 01:40:00


def clock(second):
    t = START + second
    return f"{t // 3600:02}:{t // 60 % 60:02}:{t % 60:02}"


def save(name, alarms):
    """alarms: (second, text, cause). The causes go into their own file."""
    alarms = sorted(alarms, key=lambda a: a[0])
    with open(f"{name}.csv", "w") as f:
        f.writelines(f"{clock(s)},{text}\n" for s, text, _ in alarms)
    with open(f"{name}-causes.csv", "w") as f:
        f.writelines(f"{cause}\n" for _, _, cause in alarms)


# Ten alarms of the first night. They have fixed times, so you can calculate with them on paper.
TEN = [
    (2, "web-17 does not answer", "box"),
    (5, "web-21 does not answer", "box"),
    (45, "page check: /cart does not answer", "box"),
    (55, "web-17: disk report is missing", "box"),
    (80, "mail-1: certificate is too old", "certificate"),
    (90, "page check: /search does not answer", "box"),
    (110, "web-30: shop program does not answer", "box"),
    (125, "payment check: bank does not answer", "bank"),
    (130, "mail-2: certificate is too old", "certificate"),
    (152, "network box rack-7 does not answer", "box"),
]

# The first night: the network box of rack-7 is dead. A certificate ends in the same minutes, and the bank does not answer.
night = list(TEN)
have = {text for _, text, _ in TEN}
REPORTS = ["disk report is missing", "memory report is missing", "clock report is missing", "log report is missing",
           "load report is missing", "backup report is missing", "shop program does not answer", "price program does not answer",
           "image program does not answer", "search program does not answer", "stock program does not answer"]
for m in RACKS["rack-7"]:       # the check of a server asks each 15 seconds, so these come first
    if f"{m} does not answer" not in have:
        night.append((rnd.randint(3, 17), f"{m} does not answer", "box"))
rest = [f"{m}: {r}" for m in RACKS["rack-7"] for r in REPORTS if f"{m}: {r}" not in have]
for text in rnd.sample(rest, 271 - 24 - 2):
    night.append((rnd.randint(18, 238), text, "box"))
for k, page in enumerate(PAGES[2:]):
    night.append((30 + 11 * k + rnd.randint(0, 9), f"page check: /{page} does not answer", "box"))
night.append((rnd.randint(150, 200), "too few orders in the last minute", "box"))
for k in range(3, 7):
    night.append((130 + 12 * (k - 2) + rnd.randint(0, 9), f"mail-{k}: certificate is too old", "certificate"))

# The second night: the name server is dead. All racks need it. In rack-4, one machine has a broken disk of its own.
night2 = [(rnd.randint(40, 50), "dns-1 does not answer", "name server")]
for rack in ("rack-1", "rack-2", "rack-3", "rack-4", "rack-5", "rack-6"):
    for m in RACKS[rack]:
        if m != "dns-1":
            for name in rnd.sample(["orders", "prices", "bank", "stock"], 3):
                night2.append((rnd.randint(1, 175), f"{m}: cannot find the name {name}", "name server"))
night2 += [(rnd.randint(60, 80), "app-9: disk has read errors", "broken disk"), (rnd.randint(85, 110), "app-9: disk is read only", "broken disk")]

save("ten", TEN)
save("alarms", night)
save("night2", night2)
with open("places.csv", "w") as f:
    f.writelines(f"{m},{rack}\n" for rack, machines in RACKS.items() for m in machines)
