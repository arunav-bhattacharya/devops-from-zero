"""The lesson diagram of d76, "Release to a few customers first": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d76_stage.py      writes redo/content/stage/d76.stage.json (only the object `stage`)

The map, the same places in each step:
  left           the customers, or Tom
  middle         nginx (step 1: the server; step 7: the shop with its flag)
  right          a dial for the success rate (inner), and a paper (outer): the file, the count, the choice
  below          the shop with the old page (left), the shop with the new page (right)

The restaurant of the film is not in the diagram. The numbers come from redo/brief/runs/d76. Places: see d58_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d76.stage.json"
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "nginx", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "alice": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Alice", "opts": person("Alice", hold="phone")},
    "tom": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Tom", "opts": person("Tom", hold="laptop")},
    "rate": {"kind": "Gauge", "at": [-2, 10], "phone": [-3, 8], "name": "Missing payments", "tag": "over", "opts": {"value": 0.05, "scale": 1.3}},
    "paper": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Log", "opts": {"scale": 1.35, "rows": [{}, {}, {}]}},
    "a": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Old page"},
    "b": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "New page"},
}
LINKS = {"alice": ["alice", "pl", "both"], "tom": ["tom", "pl", "both"], "rate": ["rate", "pc"], "paper": ["pd", "paper"], "a": ["p1", "a", "both"], "b": ["p2", "b", "both"]}
SLOTS = {
    "who": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "paper": {"wide": [210, 20], "phone": [140, 27]},
    "a": {"wide": [-140, 180], "phone": [-126, 175]},
    "b": {"wide": [140, 180], "phone": [126, 175]},
}
# as in the film: slate = the old page, blue = the new one, violet = the flag
FLAG = {"pods": [None, "purple"], "off": False}
OLD, NEW, BAD, OFF = {"pods": [None, "stopped"], "off": False}, {"pods": [None, "blue"], "off": False}, {"pods": [None, "red"], "off": False}, {"pods": [None, None], "off": True}


def rows(*marks):
    return {"rows": [{**({"label": l} if l else {}), **({"mark": m} if m else {})} for l, m in marks]}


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
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": POST + show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


LOW, HIGH = {"value": .08}, {"value": .85}
STEPS = [
    step("A dead button makes no error", ["alice", "paper", "a", "b"], ["alice", "b"], [
        beat("Alice opens the payment page, and the server sends it with the status 200.", "Alice opens the payment page, and the server sends it with the status two hundred.",
             ["alice"], [("alice", "req"), ("alice", "back", 1200, "back")], [("post", "a good answer", "mint")], paper=rows(("1 open", "ok"), ("2 pay", None), ("errors", None))),
        beat("She presses the button, and her old browser does not know one command.", None,
             ["alice"], [], [("who", "it stops here", "danger")]),
        beat("The second request never leaves her phone.", None,
             ["paper"], [], [("who", "nothing is sent", "danger"), ("paper", "no request 2", "danger")]),
        beat("The server counts only what comes to it, so it counts no error.", None,
             ["post"], [], [("post", "errors: 0", "sand")], paper=rows(("1 open", "ok"), ("2 pay", None), ("0 errors", "ok"))),
    ], ("warn", "The trap", "No error can also mean: the request never came."),
        post={"on": "laptop", "name": "Server"}, a=OFF, b=BAD, paper={"name": "Log", **rows(("1 open", None), ("2 pay", None), ("errors", None))}),

    step("Count people, not only errors", ["alice", "rate", "paper", "a", "b"], ["alice", "a", "b"], [
        beat("The success rate says how many of 100 customers get to the end.", "The success rate says how many of one hundred customers get to the end.",
             ["paper"], [], [("paper", "paid : opened", "sand")]),
        beat("Most customers get the old page. They are the old group.", None,
             ["a"], [("alice", "req"), ("a", "req", 900)], [("a", "about 98 of 100 pay", "mint")]),
        beat("A few customers get the new page first. This is the canary.", None,
             ["b"], [("alice", "req"), ("b", "req", 900)], [("b", "about 91 of 100 pay", "danger")], rate=HIGH, b=BAD),
        beat("Only the comparison of the two groups shows that something is wrong.", None,
             ["rate"], [], [("a", "about 98 of 100 pay", "mint"), ("b", "about 91 of 100 pay", "danger")]),
    ], ("insight", "Key idea", "A rollout asks: do you run? A canary asks: did it work for the customer?"),
        a=OLD, b=NEW, rate=LOW, alice={"name": "Customers"}, paper={"name": "Count", **rows(("opened", None), ("paid", None))}),

    step("One customer, one group", ["alice", "paper", "a", "b"], ["alice", "a", "b"], [
        beat("At the first visit, nginx gives the browser a number, as a cookie.", None,
             ["alice"], [("alice", "req"), ("alice", "msg", 1200, "back")], [("who", "cookie: 4703", "violet")]),
        beat("From this number, nginx calculates the group, always in the same way.", None,
             ["post"], [], [("post", "03: new", "violet")], paper=rows(("4703 new", "ok"), ("", None))),
        beat("The payment shows the same cookie, so it goes to the same shop.", None,
             ["b"], [("alice", "req"), ("b", "req", 900)], [("b", "page and payment", "mint")]),
        beat("The number 4761 is above the limit, so this customer gets the old page.", "The number forty-seven sixty-one is above the limit, so this customer gets the old page.",
             ["a"], [("alice", "req"), ("a", "req", 900)], [("who", "cookie: 4761", "violet"), ("post", "61: old", "violet"), ("a", "the old page", "mint")], paper=rows(("4703 new", "ok"), ("4761 old", "ok"))),
    ], ("insight", "Key idea", "The same number always gives the same group. Nobody keeps a list."),
        a=OLD, b=NEW, alice={"name": "Customers"}, paper={"name": "Groups", **rows(("", None), ("", None))}),

    step("Wait until the group is large enough", ["tom", "rate", "paper", "a", "b"], ["tom", "a", "b"], [
        beat("Tom writes two numbers down first: 100 customers, and a limit of 5 points.", "Tom writes two numbers down first: one hundred customers, and a limit of five points.",
             ["paper"], [], [("paper", "before the release", "sand")], paper=rows(("wait 100", "ok"), ("limit 5", "ok"))),
        beat("With 20 customers, one person is 5 points, so chance alone makes large jumps.", "With twenty customers, one person is five points, so chance alone makes large jumps.",
             ["b"], [("b", "req")], [("b", "20: too few", "sand")]),
        beat("With 100 customers, the numbers are calm, and the groups can be compared.", "With one hundred customers, the numbers are calm, and Tom can compare the groups.",
             ["a", "b"], [("a", "req"), ("b", "req", 500)], [("a", "98 of 100", "mint"), ("b", "91 of 100", "danger")], b=BAD),
        beat("The gap is almost 8 points, over the limit, so the new page goes back.", "The gap is almost eight points, over the limit, so the new page goes back.",
             ["rate"], [], [("a", "98 of 100", "mint"), ("b", "over the limit", "danger")], rate=HIGH),
    ], ("warn", "The trap", "A small group jumps by chance. Do not decide too early."),
        a=OLD, b=NEW, rate=LOW, paper={"name": "Plan", **rows(("", None), ("", None))}),

    step("Go back first, then look", ["tom", "rate", "paper", "a", "b"], ["tom", "a", "b"], [
        beat("Tom takes one line out of the file, and nginx reads its settings again.", None,
             ["tom"], [("tom", "msg")], [("post", "reload", "violet")], paper=rows(("5% new", "bad"), ("* old", "ok"))),
        beat("All customers get the old page now, and nobody loses the connection.", None,
             ["a"], [("a", "req")], [("a", "all customers", "mint"), ("b", "it runs, for nobody", "sand")], b=NEW, rate=LOW),
        beat("Then he counts each browser alone: with Safari 12, nobody paid.", "Then he counts each browser alone: with Safari twelve, nobody paid.",
             ["paper"], [], [("paper", "0 of 7 paid", "danger")], paper={"name": "New group", **rows(("Safari 18", "ok"), ("Safari 12", "bad"))}),
        beat("The repaired page starts again with 5 percent, then 25, then 100.", "The repaired page starts again with five percent, then twenty-five, then one hundred.",
             ["b"], [("b", "req")], [("a", "until 100 percent", "sand"), ("b", "5, 25, 100 percent", "mint")], b=NEW),
    ], ("tip", "Do this", "Split the group, for example by browser. The average hides a few customers."),
        a=OLD, b=BAD, rate=HIGH, paper={"name": "Settings", **rows(("5% new", None), ("* old", None))}),

    step("Two other ways with two versions", ["alice", "paper", "a", "b"], ["alice", "a", "b"], [
        beat("In Kubernetes, an HTTPRoute has two weights, for example 95 and 5.", "In Kubernetes, an H T T P route has two weights, for example ninety-five and five.",
             ["post"], [], [("a", "weight 95", "violet"), ("b", "weight 5", "violet")], paper=rows(("95 old", "ok"), ("5 new", "ok"))),
        beat("It chooses for each request, so one customer can get both versions.", None,
             ["alice"], [("alice", "req"), ("b", "req", 800), ("alice", "req", 1600), ("a", "req", 2400)], [("b", "1 open", "sand"), ("a", "2 pay", "danger")]),
        beat("Blue-green has two full shops and one switch before them.", None,
             ["post"], [], [("a", "blue: all customers", "sand"), ("b", "green: only the team", "sand")], post={"name": "Switch"}, paper={"name": "Blue-green", **rows(("blue", "ok"), ("green", None))}),
        beat("The switch sends all customers at one moment, and it can go back.", None,
             ["b"], [("alice", "req"), ("b", "req", 900)], [("a", "waits", "sand"), ("b", "all customers", "mint")], paper=rows(("blue", None), ("green", "ok"))),
    ], ("insight", "Key idea", "A canary changes a few customers. Blue-green changes all at one moment."),
        a=OLD, b=NEW, alice={"name": "Customers"}, post={"name": "HTTPRoute"}, paper={"name": "Weights", **rows(("95 old", None), ("5 new", None))}),

    step("A switch for one part", ["tom", "paper", "a", "b"], ["tom", "paper", "a", "b"], [
        beat("The shop has one version, and an if in its code asks a flag.", None,
             ["post"], [("paper", "msg", 0, "back")], [("post", "pay by invoice?", "violet")]),
        beat("The flag says 5, so 5 percent of the customers see the button.", "The flag says five, so five percent of the customers see the button.",
             ["b"], [("b", "req")], [("b", "with the button", "mint"), ("a", "without it", "sand")]),
        beat("Tom writes a zero, and nobody sees the button. No release, no restart.", None,
             ["paper"], [("paper", "msg", 0, "back")], [("paper", "off", "mint"), ("a", "all customers", "mint"), ("b", "nobody", "sand")], paper=rows(("invoice 0", "ok"), ("", None)), b=OFF),
        beat("Each flag gets an end date, because old switches stay in the code.", None,
             ["paper"], [], [("paper", "then delete it", "sand")], paper=rows(("invoice 0", "ok"), ("end date", "ok"))),
    ], ("warn", "The trap", "Two flags make four ways through the code. Somebody must test each way."),
        post={"on": "laptop", "name": "Shop"}, a={**OLD, "name": "Flag off"}, b={**FLAG, "name": "Flag on"}, paper={"name": "flags.json", **rows(("invoice 5", None), ("", None))}),

    step("Choose by the number of customers", ["alice", "paper", "a", "b"], ["alice", "a", "b"], [
        beat("With 10 customers a day, no group is ever large enough. Test on an old phone.", "With ten customers a day, no group is ever large enough. Test on an old phone.",
             ["paper"], [], [("paper", "10 a day", "sand")], paper=rows(("test", "ok"), ("canary", None), ("flag", None))),
        beat("With 2,000 a day, the new group has 100 customers after one day.", "With two thousand a day, the new group has one hundred customers after one day.",
             ["b"], [("alice", "req"), ("b", "req", 900)], [("paper", "2,000 a day", "sand"), ("b", "100 after one day", "mint")], paper=rows(("test", "ok"), ("canary", "ok"), ("flag", None))),
        beat("When one part needs its own switch, put a flag into the code.", None,
             ["paper"], [], [("paper", "one part", "sand")], paper=rows(("test", "ok"), ("canary", "ok"), ("flag", "ok"))),
        beat("Alice presses the button on her old phone, and the lamp is paid.", None,
             ["alice"], [("alice", "req"), ("alice", "back", 1200, "back")], [("who", "Lamp is paid", "mint")], alice={"name": "Alice"}),
    ], ("tip", "Do this", "Open your newest page on the oldest phone in your home, and press the main button."),
        a=OLD, b=NEW, alice={"name": "Customers"}, paper={"name": "Your choice", **rows(("test", None), ("canary", None), ("flag", None))}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The customers are at the left, and nginx is in the middle. A dial and a paper are at the right. "
           "The shop with the old page and the shop with the new page are below.",
    "legend": [["a request", "req"], ["an answer", "back"], ["a setting or a cookie", "msg"]],
    "view": {"wide": [-275, -136, 550, 334], "phone": [-207, -170, 414, 366]},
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
