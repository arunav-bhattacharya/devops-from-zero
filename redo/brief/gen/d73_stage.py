"""The lesson diagram of d73, "The first 30 minutes of an incident": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d73_stage.py      writes redo/content/stage/d73.stage.json (only the object `stage`)

The map, the same places in each step, in three rows of the floor:
  back row     Tom with his repair, the shop, the customers
  middle row   the page incident.md, Nina, Leo
  front row    Sam, Zoe

The fire brigade of the film is not in the diagram. The numbers come from redo/brief/runs/d73. A place is [u, v]: x = 14(u + v), y = 7(u - v).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d73.stage.json"
OLD, BAD = {"pods": [None, "blue"], "off": False}, {"pods": [None, "red"], "off": False}
R = [{}, {}, {}]
THINGS = {
    "tom": {"kind": "Person", "at": [-10, -10], "phone": [-12, -3], "name": "Tom", "opts": person("Tom", hold="laptop")},
    "shop": {"kind": "ClusterNode", "at": [-10, 0], "phone": [-12, 2], "name": "Shop", "tag": "over", "opts": OLD},
    "customers": {"kind": "Person", "at": [-10, 10], "phone": [-12, 12], "name": "Customers", "opts": {"role": "customer", "face": "left", "hold": "phone"}},
    "page": {"kind": "Form", "at": [0, -10], "phone": [3, -11], "name": "incident.md", "tag": "over", "opts": {"scale": 1.25, "rows": R}},
    "nina": {"kind": "Person", "at": [0, 0], "phone": [0, 2], "name": "Nina", "opts": person("Nina", hold="laptop")},
    "leo": {"kind": "Person", "at": [0, 10], "phone": [0, 12], "name": "Leo", "opts": person("Leo", face="left", hold="phone")},
    "sam": {"kind": "Person", "at": [10, -10], "phone": [12, -11], "name": "Sam", "opts": person("Sam", hold="book")},
    "zoe": {"kind": "Person", "at": [10, 0], "phone": [7, 2], "name": "Zoe", "opts": person("Zoe", face="left", hold="none")},
}
ALL = list(THINGS)
LINKS = {"ship": ["tom", "shop"], "fix": ["nina", "shop"], "pay": ["customers", "shop", "both"], "news": ["leo", "customers"], "tell": ["zoe", "nina", "both"], "write": ["sam", "page"]}
SLOTS = {
    "tom": {"wide": [-280, -44], "phone": [-176, 28]},
    "shop": {"wide": [-140, -166], "phone": [-140, -194]},
    "customers": {"wide": [104, -162], "phone": [76, -198]},
    "page": {"wide": [-140, 152], "phone": [-112, 174]},
    "nina": {"wide": [0, -42], "phone": [28, -58]},
    "leo": {"wide": [232, -62], "phone": [170, -136]},
    "sam": {"wide": [96, 156], "phone": [92, 168]},
    "zoe": {"wide": [242, 76], "phone": [140, 128]},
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
        b["dim"] = [t for t in ALL if t not in show]
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def rows(*r):
    return {"rows": [{"label": x.strip("!+"), **({"mark": "bad"} if x.endswith("!") else {"mark": "ok"} if x.endswith("+") else {})} for x in r]}


PAY, NO = [("pay", "req"), ("pay", "back", 1200, "back")], [("pay", "req"), ("pay", "kill", 1200, "back")]
STEPS = [
    step("Twelve people in one call", ALL, ["pay", "ship", "fix"], [
        beat("At 18:02, version 2.4 goes live, and each payment fails.", "At two past six, version two point four goes live, and each payment fails.",
             ["shop"], NO, [("shop", "version 2.4", "danger")]),
        beat("Many people try things at the same time, and nobody says what they do.", None,
             ["tom", "nina"], [("ship", "req"), ("fix", "req", 700)], [("tom", "a guess", "sand"), ("nina", "a guess", "sand")]),
        beat("The customers get no answer, because nobody has the job to speak.", None,
             ["customers"], NO, [("customers", "what is wrong?", "danger")]),
        beat("The next morning, the page has more holes than times.", None,
             ["page"], [], [("page", "no decision, holes", "danger")], page=rows("18:02", "!", "20:04")),
    ], ("warn", "The trap", "Twelve helpers with no roles make twelve plans."), shop=BAD),

    step("Two changes cross", ["tom", "shop", "customers", "page", "nina"], ["pay", "ship", "fix"], [
        beat("At 18:18, Nina puts version 2.3 back, and the payments work.", "At eighteen past six, Nina puts version two point three back, and the payments work.",
             ["nina"], [("fix", "mine")] + PAY, [("nina", "18:18, version 2.3", "mint")], shop=OLD),
        beat("One minute later, Tom ships version 2.5, built on 2.4.", "One minute later, Tom ships version two point five, built on two point four.",
             ["tom"], [("ship", "msg")], [("tom", "18:19, version 2.5", "danger")], shop=BAD),
        beat("The payments fail again, and the graph of five minutes stays high.", None,
             ["customers"], NO, [("shop", "LOWNOTE", "danger")]),
        beat("Only the count of each minute alone shows the good one.", None,
             ["page"], [], [("page", "18:18 was good", "mint")], page=rows("18:18+", "18:19!", "")),
    ], ("insight", "Key idea", "A repair can be right, and a second change can hide it."), shop=BAD),

    step("Is it an incident, and how bad?", ["shop", "customers", "zoe", "page", "sam"], ["pay", "write"], [
        beat("The alarm comes at 18:05, and customers feel the fault.", "The alarm comes at five past six, and customers feel the fault.",
             ["customers"], NO, [("customers", "nobody can pay", "danger")]),
        beat("One yes to three questions is enough: this is an incident.", None,
             ["zoe"], [], [("zoe", "an incident!", "violet")]),
        beat("Nobody can pay, and each minute costs ten orders, so it is level one.", None,
             ["zoe"], [], [("zoe", "level 1", "danger")]),
        beat("The level and its reason stand on the page.", None,
             ["page"], [("write", "write")], [("page", "level 1, because ...", "sand")], page=rows("Level 1+", "Lead", "Worker")),
    ], ("tip", "Do this", "Between two levels, take the higher one."), shop=BAD),

    step("Four roles", ALL, ["tell", "fix", "news", "write"], [
        beat("Zoe leads: she decides, and she types no command.", None,
             ["zoe"], [("tell", "req")], [("zoe", "lead", "violet")]),
        beat("Nina is the worker, and only she changes the shop.", None,
             ["nina"], [("tell", "back", 0, "back"), ("fix", "mine", 900)], [("nina", "worker", "mint")]),
        beat("Leo speaks: he tells the customers what is known, and when more news comes.", None,
             ["leo"], [("news", "ping")], [("leo", "speaker", "sand"), ("customers", "next news at 18:30", "sand")]),
        beat("Sam writes each change with its time on the page.", None,
             ["sam"], [("write", "write")], [("sam", "writer", "sand"), ("page", "facts with a time", "sand")], page=rows("18:06+", "18:07+", "18:09+")),
    ], ("insight", "Key idea", "Four jobs with one name each, said aloud and answered."), shop=BAD),

    step("Stop the damage first", ALL, ["tell", "fix", "pay", "write"], [
        beat("Zoe asks what changed last: version 2.4, at 18:02.", "Zoe asks what changed last: version two point four, at two past six.",
             ["zoe"], [("tell", "req")], [("zoe", "what changed last?", "violet"), ("shop", "version 2.4", "danger")]),
        beat("Nina says it, does it, and says what she sees.", None,
             ["nina"], [("fix", "mine"), ("tell", "back", 1500, "back")], [("nina", "2.3 is back", "mint"), ("shop", "version 2.3", "mint")], shop=OLD),
        beat("Tom has a repair too, but Zoe says: not now.", None,
             ["tom"], PAY, [("tom", "not now", "sand"), ("zoe", "one change at a time", "violet")]),
        beat("After ten good minutes, Zoe says aloud that the incident is over.", None,
             ["page"], [("write", "write")] + PAY, [("zoe", "over at 18:22", "mint"), ("page", "18:22 over", "mint")], page=rows("18:12+", "18:13", "18:22+")),
    ], ("tip", "Do this", "First let customers pay again, and look for the cause later."), shop=BAD, page=rows("18:06+", "18:07+", "18:09+")),

    step("A review with no blame", ["tom", "zoe", "page", "nina", "sam", "leo"], ["write", "tell"], [
        beat("On Thursday, the team reads the timeline of Monday together.", None,
             ["page"], [("write", "write")], [("page", "122 minutes", "danger")], page=rows("18:18+", "18:19!", "20:04+")),
        beat("The quick answer is that Tom was careless.", None,
             ["tom"], [], [("tom", "a person?", "danger")]),
        beat("But with Leo in his place, the same thing happens.", None,
             ["leo"], [], [("leo", "the same call", "sand")]),
        beat("So the cause is in the work around Tom: two people can ship at once.", None,
             ["page"], [], [("page", "a cause that you can change", "mint")]),
    ], ("insight", "Key idea", "If another person makes the same mistake, the person is not the cause.")),

    step("From why to a task", ["tom", "shop", "nina", "sam", "page"], ["ship", "fix", "write"], [
        beat("The team asks why, until it finds things that it can change.", None,
             ["page"], [("write", "write")], [("page", "why? why? why?", "violet")]),
        beat("Each cause gets a task with one name, one date and one check.", None,
             ["page"], [], [("page", "name, date, check", "mint")], page=rows("Tom+", "Nina+", "Sam+")),
        beat("Tom builds the first one: in an incident, the pipeline stops him.", None,
             ["tom"], [("ship", "kill")], [("tom", "STOP", "mint")]),
        beat("Two weeks later, the team does each check, and one task gets a new date.", None,
             ["sam"], [], [("sam", "28 January", "sand")], page=rows("Tom+", "Nina+", "Sam")),
    ], ("tip", "Do this", "A task is done when its check says so."), page=rows("cause", "cause", "cause")),

    step("When less is enough", ["nina", "shop", "customers", "page", "sam", "zoe", "leo"], ["fix", "pay", "write", "tell"], [
        beat("For a small fault of ten minutes, one person repairs and writes the times.", None,
             ["nina"], [("fix", "mine")], [("nina", "alone", "sand")]),
        beat("With two people, one works, and the other one does the rest.", None,
             ["zoe"], [("tell", "req")], [("nina", "works", "mint"), ("zoe", "leads, speaks, writes", "violet")]),
        beat("In a long night, the lead gives the role away by name.", None,
             ["leo"], [], [("zoe", "you lead now", "violet"), ("leo", "yes, I lead", "violet")]),
        beat("An empty page in the repository waits for the next incident.", None,
             ["page"], [], [("page", "ready", "mint")], page=rows("Level", "Lead", "Worker")),
    ], ("tip", "Do this", "Copy incident.md into your repository today.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. In the back row are Tom, the shop and a customer. In the middle row are the page incident.md, Nina and Leo. In the front row are Sam and Zoe.",
    "legend": [["a change that helps", "mine"], ["a change that does damage", "msg"], ["a question or a payment", "req"], ["it is stopped, or it fails", "kill"], ["an answer", "back"], ["news for customers", "ping"], ["a line on the page", "write"]],
    "view": {"wide": [-471, -222, 800, 446], "phone": [-252, -226, 470, 476]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    from d73_values import LOWNOTE
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1).replace("LOWNOTE", LOWNOTE) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
