"""The lesson diagram of d83, "Many accounts, one set of rules": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d83_stage.py      writes redo/content/stage/d83.stage.json (only the object `stage`)

The map, the same places in each step:
  centre         AWS: each request goes through its check
  left, front    Leo at his terminal
  right, back    the live table customers (Frankfurt, then the account production)
  right, front   the test table customers (Ireland, then the account test); in part 8 the logs
  left, back     the top account, which holds the rule (from part 4)

The school of the film is not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d83.stage.json"
RIGHT = {"at": [8, 0], "phone": [5, 0]}
THINGS = {
    "aws": {"kind": "Gate", "at": [0, 0], "phone": [0, 0], "name": "AWS", "opts": {"state": "closed"}},
    "leo": {"kind": "Person", "at": [0, -8], "phone": [0, -5], "name": "Leo", "opts": person("Leo", hold="laptop")},
    "live": {"kind": "Cylinder", "at": [0, 8], "phone": [0, 5], "name": "Live table", "tag": "over", "opts": {"rx": 28, "h": 34, "icon": "database"}},
    "test": {"kind": "Cylinder", **RIGHT, "name": "Test table", "opts": {"rx": 22, "h": 18, "icon": "database"}},
    "logs": {"kind": "Ledger", "at": [8, 0], "phone": [5, 0], "name": "Logs"},
    "top": {"kind": "ServiceDesk", "at": [-8, 0], "phone": [-5, 0], "name": "Top account", "tag": "over"},
}
LINKS = {"ask": ["leo", "aws"], "live": ["aws", "live"], "test": ["aws", "test"], "rule": ["top", "aws"], "log": ["aws", "logs"]}
SLOTS = {
    "front": {"wide": [-190, 128], "phone": [-120, 130]},
    "right": {"wide": [190, 128], "phone": [120, 130]},
    "back": {"wide": [-180, -138], "phone": [-116, -118]},
    "live": {"wide": [180, -138], "phone": [116, -118]},
    "low": {"wide": [0, 172], "phone": [0, 156]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), add=(), remove=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


OPEN, SHUT = {"state": "open"}, {"state": "closed"}
TO_LIVE = [("ask", "req"), ("live", "req", 800)]
TO_TEST = [("ask", "req"), ("test", "req", 800)]
ONE, TWO = ["aws", "leo", "live", "test"], ["aws", "leo", "live", "test", "top"]
L1, L2 = ["ask", "live", "test"], ["ask", "live", "test", "rule"]
STEPS = [
    step("The script hits the live table", ONE, L1, [
        beat("The live table and the test table have the same name, customers.", None, ["live", "test"], [], [("live", "500 reads a second", "mint"), ("right", "1 read a second", "sand")]),
        beat("Leo starts his test script, but his terminal points to the live table.", None, ["leo"], TO_LIVE, [("front", "shop-test.sh", "sand"), ("live", "500 reads a second", "mint")], ("test",), aws=OPEN),
        beat("The script sees an error, goes on, and sets the size to one.", None, ["live"], TO_LIVE, [("front", "one error", "danger"), ("live", "1 read a second", "danger")], ("test",), aws=OPEN),
    ], ("insight", "Key idea", "The size of this table is the number of reads in each second, not the number of rows.")),

    step("One word chooses the table", ONE, L1, [
        beat("Both tables stand in one account, in two regions.", None, ["live", "test"], [], [("live", "Frankfurt", "sand"), ("right", "Ireland", "sand"), ("low", "one account", "sand")]),
        beat("With the word Ireland, the request goes to the test table.", None, ["test"], TO_TEST, [("front", "eu-west-1", "mint"), ("right", "Ireland", "sand")], (), aws=OPEN),
        beat("With the word Frankfurt, the same request goes to the live table.", None, ["live"], TO_LIVE, [("front", "eu-central-1", "danger"), ("live", "Frankfurt", "danger")], (), aws=OPEN),
        beat("AWS says yes both times, because his rights are good for both.", None, ["aws"], [], [("low", "one account, all rights", "danger")], (), aws=OPEN),
    ], ("warn", "The trap", "A variable stays in its window until you close it, also when you forgot it.")),

    step("A second account is a wall", ONE, L1, [
        beat("Now the live table stands in the account production, and the test table in its own.", None, ["live", "test"], [], [("live", "production", "sand"), ("right", "test", "sand")]),
        beat("Leo works in the account test, and sends the wrong word again.", None, ["leo"], [("ask", "req")], [("front", "eu-central-1", "danger")], (), aws=OPEN),
        beat("AWS looks for the table only in the account test.", None, ["test"], TO_TEST, [("front", "eu-central-1", "danger"), ("right", "only in here", "mint")], ("live",), aws=OPEN),
        beat("So the live table keeps its size, with the same name.", None, ["live"], [], [("live", "500, as before", "mint")], ("test",), off=["live"], aws=OPEN),
    ], ("insight", "Key idea", "A region is a place. An account says whose things these are.")),

    step("One family, and one person with roles", TWO, L2, [
        beat("A new account stands above the others, and it makes the account test.", None, ["top"], [("rule", "req"), ("test", "req", 800)], [("back", "makes accounts", "sand"), ("right", "test: new", "mint")]),
        beat("The old account stays where it is, and becomes production.", None, ["live"], [("rule", "req"), ("live", "req", 800)], [("back", "an invitation", "sand"), ("live", "production", "mint")]),
        beat("Leo signs in one time, and takes a role in each account.", None, ["leo"], [("ask", "req")], [("front", "one sign-in", "sand"), ("right", "developer: all", "mint"), ("live", "reader: looks", "mint")]),
        beat("Before each change, he asks AWS for the number of the account.", None, ["aws"], [("ask", "back")], [("front", "who am I?", "sand"), ("low", "444455556666", "mint")]),
    ], ("tip", "Do this", "Move the test out, not the live shop. Test data has no worth, so nothing can get lost.")),

    step("The wall has a door for the admin", ONE, L1, [
        beat("With the role reader, Leo cannot change the live table.", None, ["aws"], [("ask", "req")], [("front", "as reader", "sand"), ("low", "access denied", "mint")], ("test",), aws=SHUT),
        beat("With the role admin, the same script makes it small again.", None, ["live"], TO_LIVE, [("front", "as admin", "danger"), ("live", "1 read a second", "danger"), ("low", "answer: yes", "danger")], ("test",), aws=OPEN),
        beat("A written no in the role stops the script.", None, ["aws"], [("ask", "req")], [("front", "with a guard", "sand"), ("live", "500, as before", "mint"), ("low", "access denied", "mint")], ("test",), aws=SHUT),
        beat("But the admin can delete this no, and then the way is open.", None, ["leo"], TO_LIVE, [("front", "guard deleted", "danger"), ("live", "1 read a second", "danger"), ("low", "answer: yes", "danger")], ("test",), aws=OPEN),
    ], ("warn", "The trap", "A rule that you can remove does not bind you.")),

    step("The rule hangs above the account", TWO, L2, [
        beat("The top account hangs the same no on the account production.", None, ["top"], [("rule", "req")], [("back", "no change by hand", "mint")], ("test",)),
        beat("The admin asks to change the live table.", None, ["leo"], [("ask", "req")], [("front", "as admin", "sand"), ("back", "no change by hand", "mint")], ("test",)),
        beat("Inside, his role says yes. Above, the rule says no.", None, ["aws"], [("rule", "req")], [("front", "inside: yes", "sand"), ("back", "above: no", "mint"), ("low", "answer: no", "mint")], ("test",), aws=SHUT),
        beat("He cannot delete the rule, because it lies in the top account.", None, ["top"], [], [("back", "out of his reach", "mint"), ("live", "500, as before", "mint")], ("test",), aws=SHUT),
    ], ("insight", "Key idea", "A rule above gives no right. It only says what is possible at all.")),

    step("One way through, and its guard", TWO, L2, [
        beat("The pipeline must change the table, so the rule gets an exception.", None, ["top"], [("rule", "req")], [("back", "but not for pipeline", "sand")], ("test", "leo")),
        beat("Now the admin has a way around: he takes the role pipeline himself.", None, ["leo"], TO_LIVE, [("front", "as pipeline?", "danger"), ("back", "but not for pipeline", "sand")], ("test",), aws=OPEN),
        beat("So a second sentence says: nobody changes the role pipeline.", None, ["aws"], [("rule", "req")], [("back", "a guard for the role", "mint"), ("low", "answer: no", "mint")], ("test",), aws=SHUT),
        beat("On a group, the rule also counts for each new live account.", None, ["live"], [("rule", "req"), ("live", "req", 800)], [("back", "group: live", "sand"), ("live", "and the next one", "mint"), ("front", "as admin", "sand"), ("low", "one rule for all", "mint")], ("test", "leo")),
    ], ("tip", "Do this", "For each exception, ask who can become this exception.")),

    step("The logs lie somewhere else", ["aws", "leo", "live", "logs", "top"], ["ask", "live", "rule", "log"], [
        beat("AWS writes one line for each change in each account.", None, ["logs"], [("log", "req")], [("right", "who, what, when", "sand")]),
        beat("The top account sends all these lines to the account logs.", None, ["top"], [("rule", "req"), ("log", "req", 800)], [("back", "one order for all", "sand"), ("right", "account: logs", "mint")]),
        beat("The admin of production cannot delete them there.", None, ["logs"], [("ask", "req")], [("front", "as admin", "sand"), ("low", "access denied", "mint")], (), aws=SHUT),
        beat("No rule from above binds the top account, so keep it almost empty.", None, ["top"], [], [("back", "two people, no shop", "sand"), ("low", "no rule holds at the top", "danger")], ("logs", "leo")),
    ], ("tip", "Do this", "Begin with three accounts: an empty top, production, and test.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. In the middle is AWS with its check. Leo is at the left in front, the live table is at the right behind, and the test table is at the right in front. "
           "From part four, the top account stands at the left behind. In the last part, the logs stand in the place of the test table.",
    "legend": [["a request, a rule or a log line", "req"], ["an answer", "back"]],
    "view": {"wide": [-285, -200, 570, 410], "phone": [-207, -180, 414, 370]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
