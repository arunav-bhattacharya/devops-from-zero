"""The lesson diagram of d69, "300 alarms, one incident": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d69_stage.py      writes redo/content/stage/d69.stage.json (only the object `stage`)

The map, the same places in each step. At the left is the night, at the right is the work of Max:
  lower left     the checks, which ask
  left           the network box of rack-7, and behind it the servers of this rack
  middle         the list of alarms
  upper right    the script group.py, and above it the list of places
  right          Max, and below him the true causes that he wrote by hand

The house of the film is not in the diagram. The numbers come from redo/brief/runs/d69. A place is [u, v]: x = 14(u + v), y = 7(u - v).
The phone has less width, so there the same links make a ring: the night below, the work of Max above.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d69.stage.json"
GREEN, RED = "#7DBB6E", "#D56157"
DEAD, ALIVE = {"leds": [RED]}, {"leds": [GREEN]}

THINGS = {
    "watch": {"kind": "Lens", "at": [0, -10], "phone": [0, -11], "name": "Checks"},
    "box": {"kind": "Server", "at": [-9, -10], "phone": [9, -11], "name": "Network box", "opts": {"units": 1, "a": 30, "mat": "purple", **ALIVE}},
    "rack": {"kind": "Server", "at": [-9, 0], "phone": [9, -2], "name": "24 servers", "tag": "over", "opts": {"units": 3, "a": 38, "mat": "blue", "leds": [GREEN] * 3}},
    "list": {"kind": "NameList", "at": [0, 0], "phone": [0, -2], "name": "Alarms", "opts": {"lines": 3}},
    "script": {"kind": "Funnel", "at": [0, 10], "phone": [0, 6], "name": "group.py", "tag": "over"},
    "places": {"kind": "Form", "at": [-9, 10], "phone": [6, 6], "name": "Places", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}, {}]}},
    "max": {"kind": "Person", "at": [9, 10], "phone": [-9, 6], "name": "Max", "opts": person("Max", face="left", hold="laptop")},
    "truth": {"kind": "Form", "at": [9, 0], "phone": [-9, -3], "name": "True causes", "opts": {"scale": 1.2, "rows": [{"mark": "ok"}, {"mark": "ok"}, {"mark": "ok"}]}},
}
ALL = list(THINGS)
LINKS = {"ask": ["watch", "box", "both"], "pass": ["box", "rack", "both"], "save": ["watch", "list"], "read": ["list", "script"], "look": ["places", "script"], "out": ["script", "max"], "check": ["truth", "max"]}
NIGHT, WORK = ["ask", "pass", "save"], ["read", "out", "check"]
SLOTS = {
    "watch": {"wide": [-150, 158], "phone": [-140, 152]},
    "box": {"wide": [-262, -42], "phone": [72, 182]},
    "rack": {"wide": [-126, -150], "phone": [150, 120]},
    "list": {"wide": [0, 104], "phone": [-44, -10]},
    "script": {"wide": [196, -148], "phone": [110, -122]},
    "places": {"wide": [14, -206], "phone": [160, -64]},
    "max": {"wide": [280, 80], "phone": [-42, -186]},
    "truth": {"wide": [130, 160], "phone": [-140, -84]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        b["dim"] = [t for t in ALL if t not in show]      # the other half of the map stands there, pale
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


N, W = ["watch", "box", "rack", "list"], ["list", "script", "max", "truth"]
ASK, STOP, SAVE = ("ask", "msg"), ("ask", "kill", 900, "back"), ("save", "ping", 1700)
READ, OUTP, CHECK = ("read", "req"), ("out", "back", 1000), ("check", "write", 1800)
STEPS = [
    step("Three hundred alarms", N, NIGHT, [
        beat("The checks ask each server again and again: are you there?", None,
             ["watch"], [ASK, ("pass", "msg", 800)], [("watch", "every 15 seconds", "sand")]),
        beat("Then the network box dies, and no question goes through it.", None,
             ["box"], [ASK, STOP], [("box", "dead at 01:40:00", "danger")], box=DEAD),
        beat("The servers still run, but an alarm comes for each one.", None,
             ["rack"], [SAVE], [("rack", "healthy", "sand"), ("list", "24 alarms in 17 seconds", "danger")], list={"lines": 5}),
        beat("The alarm of the box itself waits for three missed answers, so it is number 187.", "The alarm of the box itself waits for three missed answers, so it is number one hundred and eighty-seven.",
             ["list"], [("save", "ping")], [("box", "alarm at 01:42:32", "danger"), ("list", "line 187 of 300", "danger")], list={"lines": 7, "hot": 5}),
    ], ("insight", "Key idea", "The order of the alarms is not the order of the faults.")),

    step("One cause, many alarms", N, NIGHT, [
        beat("A new network box comes into the rack, and the questions go through again.", None,
             ["box"], [ASK, ("pass", "msg", 800), ("pass", "back", 1600, "back")], [("box", "repaired", "mint")], box=ALIVE),
        beat("293 alarms go away, so the box was their cause.", "Two hundred and ninety-three alarms go away, so the box was their cause.",
             ["list"], [("save", "back")], [("list", "293 are gone", "mint")], list={"lines": 2}),
        beat("Seven alarms stay: six about a certificate, and one about the bank.", None,
             ["list"], [], [("list", "7 stay: other causes", "danger")]),
        beat("One cause with all its alarms is an incident, so this night had three.", None,
             ["list"], [], [("list", "3 incidents", "violet")]),
    ], ("tip", "Do this", "Repair one thing, and look which alarms go away."), box=DEAD, list={"lines": 7}),

    step("The true causes by hand", ["list", "max", "truth"], ["check"], [
        beat("Max takes ten of the alarms, and he reads each one himself.", None,
             ["list"], [], [("list", "10 alarms", "sand")]),
        beat("For each line, he writes the true cause into a second file.", None,
             ["truth"], [("check", "write", 0, "back")], [("truth", "10 true causes", "violet")]),
        beat("The two files stay apart, because the rules must not see the answers.", None,
             ["list", "truth"], [], [("max", "two files", "sand")]),
        beat("Later, the second file shows which alarms are in a wrong group.", None,
             ["truth"], [("check", "write")], [("max", "hidden, split or right", "violet")]),
    ], ("warn", "The trap", "Without your own answers, you cannot count a mistake.")),

    step("Group by time", W, WORK, [
        beat("The script reads all alarms, and it looks only at their times.", None,
             ["script"], [READ], [("script", "less than 60 seconds", "sand")]),
        beat("No pause is long enough, so all 300 alarms are one group.", "No pause is long enough, so all three hundred alarms are one group.",
             ["script"], [READ, OUTP], [("max", "1 group", "sand")]),
        beat("The true causes say that seven alarms in it have a different cause.", None,
             ["truth"], [("check", "write")], [("truth", "7 hidden", "danger")]),
        beat("Max repairs the box, and nobody looks for the second fault.", None,
             ["max"], [], [("max", "the bank is forgotten", "danger")]),
    ], ("warn", "The trap", "The same time is no proof of the same cause."), list={"lines": 7}),

    step("Group by place", W + ["places"], WORK + ["look"], [
        beat("A list says where each machine stands, for example web-17 in rack-7.", "A list says where each machine stands, for example web seventeen in rack seven.",
             ["places"], [("look", "msg")], [("places", "web-17: rack-7", "violet")]),
        beat("Now the script joins only alarms with the same place.", None,
             ["script"], [READ, ("look", "msg", 600), OUTP], [("script", "time and place", "sand"), ("max", "24 groups", "sand")]),
        beat("Nothing is hidden, but 21 alarms with no machine in their text stand outside their group.", "Nothing is hidden, but twenty-one alarms with no machine in their text stand outside their group.",
             ["truth"], [("check", "write")], [("truth", "0 hidden, 21 split", "mint")]),
        beat("With an old list, three alarms go into a wrong group, and no error comes.", None,
             ["places"], [("look", "kill")], [("places", "an old list", "danger"), ("truth", "3 hidden", "danger")]),
    ], ("tip", "Do this", "Make the list from the real system, again and again."), list={"lines": 7}),

    step("Group by equal words", W + ["places"], WORK + ["look"], [
        beat("An alarm with no place gets a second chance: the script compares its words.", None,
             ["script"], [READ], [("script", "words in both / all words", "violet")]),
        beat("With the limit 0.5, the bank goes into the group of the page checks.", "With the limit one half, the bank goes into the group of the page checks.",
             ["truth"], [OUTP, ("check", "write")], [("script", "limit 0.5", "danger"), ("max", "4 groups", "sand"), ("truth", "1 hidden", "danger")]),
        beat("With 0.6, the bank stands alone again.", "With zero point six, the bank stands alone again.",
             ["truth"], [READ, OUTP, CHECK], [("script", "limit 0.6", "mint"), ("max", "5 groups", "mint"), ("truth", "0 hidden, 21 split", "mint")]),
        beat("The first line for Max is now the alarm that names the rack itself.", None,
             ["max"], [("out", "back")], [("max", "network box rack-7", "mint")]),
    ], ("insight", "Key idea", "One hidden fault is worse than twenty more lines."), list={"lines": 7}),

    step("A second night, and AIOps", W + ["places"], WORK + ["look"], [
        beat("In the second night, the name server is dead, and 96 alarms come.", "In the second night, the name server is dead, and ninety-six alarms come.",
             ["list"], [READ], [("list", "96 alarms", "sand")]),
        beat("Machines in six racks need this server, so the script makes six groups.", None,
             ["script"], [("look", "msg"), OUTP], [("max", "6 groups, 1 fault", "danger")]),
        beat("76 alarms are split, and two are hidden.", "Seventy-six alarms are split, and two are hidden.",
             ["truth"], [("check", "write")], [("truth", "2 hidden, 76 split", "danger")]),
        beat("This is AIOps: a program shows a pattern, and a person decides.", None,
             ["max"], [("out", "back")], [("max", "Max decides", "violet")]),
    ], ("insight", "Key idea", "Test the rules with a night that they do not know."), list={"lines": 5}),

    step("When you need it", ALL, NIGHT + WORK + ["look"], [
        beat("With ten alarms in a night, Max reads the list himself, with no script.", None,
             ["list"], [], [("list", "only 10 alarms", "mint")]),
        beat("With a label for the rack on each alarm, the groups of Alertmanager are enough.", None,
             ["watch"], [("save", "ping")], [("watch", "label: rack-7", "violet")]),
        beat("In a storm, Max reads the groups, and the network box stands at the top.", None,
             ["script"], [("read", "req"), ("look", "msg", 500), ("out", "back", 1300)], [("list", "300 alarms", "danger"), ("max", "network box rack-7", "mint")], list={"lines": 7}, box=DEAD),
        beat("Max looks at one box, and not at 24 healthy servers.", "Max looks at one box, and not at twenty-four healthy servers.",
             ["box"], [], [("box", "look here first", "mint"), ("rack", "healthy", "mint")]),
    ], ("tip", "Do this", "Write the place behind each alarm of your busiest ten minutes.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. At the left are the checks, the network box and the 24 servers of its rack. The list of alarms is in the middle. "
           "At the right are the script group.py with its list of places, then Max, and the file with the true causes.",
    "legend": [["a question", "msg"], ["no answer", "kill"], ["an alarm", "ping"], ["alarms to the script", "req"], ["an answer or a group", "back"], ["a true cause", "write"]],
    "view": {"wide": [-368, -222, 710, 412], "phone": [-207, -205, 414, 424]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
