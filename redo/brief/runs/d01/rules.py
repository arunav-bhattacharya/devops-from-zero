"""The way of a change: work, wait, and what a different release day changes. Run: python3 rules.py
The times are the example of the story. This file only calculates with them."""
from datetime import datetime as D, timedelta as T

H = T(hours=1)
def h(t): return t / H
def dh(t): return f"{t.days} d {t.seconds / 3600:g} h"

FIX = [("write", D(2026, 10, 5, 9), 1), ("review", D(2026, 10, 5, 10), .5), ("test by hand", D(2026, 10, 5, 10, 30), .5), ("deploy", D(2026, 10, 24, 10), 1)]
PHOTO = [("write", D(2026, 10, 13, 9), 2), ("review", D(2026, 10, 14, 11), 1), ("test by hand", D(2026, 10, 15, 12), 1), ("deploy", D(2026, 10, 24, 10), 1)]

for name, way in (("price fix", FIX), ("photo page", PHOTO)):
    print(f"== {name}: starts {way[0][1]:%a %d %b %H:%M}")
    end = way[0][1]
    for step, start, work in way:
        print(f"{step:13} waits {h(start - end):6g} h, work {work:g} h, ends {start + work * H:%a %d %b %H:%M}")
        end = start + work * H
    total, work = end - way[0][1], sum(w for *_, w in way)
    print(f"total {h(total):g} h = {dh(total)}, work {work:g} h, wait {h(total) - work:g} h, work share {100 * work / h(total):.2f}%")
print("fix ready -> live:", dh(D(2026, 10, 24, 11) - D(2026, 10, 5, 11)), "| too much paid:", 900 * 5, "euros")

print("== the same work, another release rule (deploy at 10:00, one hour)")
def next_slot(t, days):
    s = t.replace(hour=10, minute=0)
    while s < t or not days(s): s += T(days=1)
    return s
RULES = {"fourth Saturday": lambda d: d.weekday() == 5 and 22 <= d.day <= 28, "each Saturday": lambda d: d.weekday() == 5, "each day": lambda d: True}
for name, way in (("price fix", FIX), ("photo page", PHOTO)):
    begin, tested = way[0][1], way[2][1] + way[2][2] * H
    for label, days in RULES.items():
        for what, t in (("", tested), (", test two times as fast", tested - way[2][2] / 2 * H)):
            end = next_slot(t, days) + H
            print(f"{name}: {label}{what}: {h(end - begin):g} h = {dh(end - begin)}")
    print(f"{name}: at once, after the test: {h(tested + H - begin):g} h")
print("photo page: review and test on the first day (ready Tue 13:00), fourth Saturday:", h(next_slot(D(2026, 10, 13, 13), RULES["fourth Saturday"]) + H - PHOTO[0][1]), "h")

print("== find one bad change in a pile: tests that you need at most, if you halve the pile")
for n in (1, 2, 8, 40): 
    left, k = n, 0
    while left > 1: left, k = -(-left // 2), k + 1
    print(n, "changes:", k, "tests")
