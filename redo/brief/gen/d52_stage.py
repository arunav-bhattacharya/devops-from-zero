"""The lesson diagram of d52, "Alarms with Prometheus and Alertmanager": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d52_stage.py      writes redo/content/stage/d52.stage.json (only the object `stage`)

The map, the same places in each step: the order disk, Prometheus in the middle left, Alertmanager in the middle right,
the pager, the tickets, and Leo, who writes the rules. The hospital of the film is not in the diagram.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d52.stage.json"
ALL = ["disk", "prom", "am", "leo", "pager", "tickets"]
LINK = ["disk", "am", "leo", "pager", "tickets"]
THINGS = {
    "prom": {"kind": "CommandPost", "at": [0, -6], "phone": [-5, 0], "name": "Prometheus", "opts": {"on": "store"}},
    "am": {"kind": "CommandPost", "at": [0, 6], "phone": [5, 0], "name": "Alertmanager", "opts": {"on": "plan"}},
    "disk": {"kind": "Cylinder", "at": [-10, -6], "phone": [-5, 12], "name": "Order disk", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "leo": {"kind": "Person", "at": [0, -16], "phone": [-12, 0], "name": "Leo", "opts": person("Leo", hold="laptop")},
    "pager": {"kind": "Telephone", "at": [0, 16], "phone": [12, 0], "name": "Pager", "opts": {"state": "down"}},
    "tickets": {"kind": "LetterTray", "at": [10, 6], "phone": [5, -12], "name": "Tickets", "opts": {"letters": 0}},
}
LINKS = {"disk": ["disk", "prom", "end"], "am": ["prom", "am", "end"], "leo": ["leo", "prom", "both"], "pager": ["am", "pager", "end"], "tickets": ["am", "tickets", "end"]}
SLOTS = {
    "disk": {"wide": [-224, -98], "phone": [98, -190]},
    "prom": {"wide": [-84, 140], "phone": [-100, 62]},
    "am": {"wide": [84, 58], "phone": [100, 146]},
    "leo": {"wide": [-224, 210], "phone": [-130, -176]},
    "pager": {"wide": [224, -186], "phone": [136, 180]},
    "tickets": {"wide": [224, 116], "phone": [-98, 210]},
}
NUM, ALARM, RULE, SEE = ("disk", "back"), ("am", "req"), ("leo", "msg"), ("leo", "back", 1200, "back")
CALL, TICKET = ("pager", "req", 900), ("tickets", "req", 900)
QUIET, RING, FULL = {"state": "down"}, {"state": "ring"}, {"mat": "red"}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The disk is full, and the pager is silent", [
        beat("The order disk is full, so the shop cannot save new orders.", None, ["disk"], [], [("disk", "0% free", "danger")]),
        beat("Prometheus asks for the free space, but with an old name.", None, ["prom"], [], [("prom", "old name: no rows", "danger")]),
        beat("No number comes, so no alarm goes to Alertmanager.", None, ["am"], [], [("am", "gets nothing", "danger")]),
        beat("The pager is silent, and it looks like a good day.", None, ["pager"], [], [("pager", "silent", "danger")]),
    ], ("warn", "The trap", "A wrong name gives no error, only silence.")),

    step("A rule is a query with a limit", [
        beat("Prometheus gets the free space of the disk every 15 seconds.", "Prometheus gets the free space of the disk every fifteen seconds.", ["disk"], [NUM], [("disk", "free bytes", "violet")]),
        beat("The rule compares it with the limit: less than 10% free.", "The rule compares it with the limit: less than ten percent free.", ["prom"], [NUM], [("prom", "limit: 10% free", "violet")]),
        beat("A row comes back, and the alarm waits for two minutes.", None, ["prom"], [], [("prom", "pending: 2 minutes", "sand")]),
        beat("The disk is still full after that, so the alarm fires.", None, ["prom"], [ALARM], [("prom", "firing", "danger")]),
    ], ("insight", "Key idea", "No rows: a healthy disk, or a wrong name.")),

    step("A test finds the old name", [
        beat("Leo asks promtool to check the file, and it finds no fault.", None, ["leo"], [RULE, SEE], [("leo", "the form is good", "sand")]),
        beat("Then he writes a test with invented numbers and the real names.", None, ["leo"], [RULE], [("leo", "test: 5% free", "violet")]),
        beat("The old rule finds no number in it, so the test fails.", None, ["prom"], [SEE], [("prom", "FAILED: no alarm", "danger")]),
        beat("Leo repairs the two names, and the same test is green.", None, ["leo"], [RULE, SEE], [("leo", "new names", "mint"), ("prom", "SUCCESS", "mint")]),
    ], ("tip", "Do this", "Copy the names from the exporter.")),

    step("The label decides where the alarm goes", [
        beat("Leo fills the small test disk, and the alarm goes to Alertmanager.", None, ["disk"], [NUM, ("am", "req", 1200)], [("disk", "95 MB written", "danger")]),
        beat("Alertmanager reads the label severity on the alarm.", None, ["am"], [], [("am", "severity: page", "violet")]),
        beat("The label says page, so the pager rings now.", None, ["pager"], [("pager", "req")], [("pager", "DiskAlmostFull", "mint")], pager=RING),
        beat("All other alarms go to the tickets, for the morning.", None, ["tickets"], [], [("tickets", "for the morning", "sand")]),
    ], ("insight", "Key idea", "Prometheus finds. Alertmanager decides."), disk={}),

    step("Two alarms make one message", [
        beat("Two copies of the shop stop, and two alarms fire.", None, ["prom"], [ALARM, ("am", "req", 500)], [("prom", "2 x CopyDown", "danger")]),
        beat("Alertmanager waits 30 seconds and puts them into one group.", "Alertmanager waits thirty seconds and puts them into one group.", ["am"], [], [("am", "1 group", "violet")]),
        beat("One message goes to the tickets, with both alarms in it.", None, ["tickets"], [("tickets", "req")], [("tickets", "1 message, 2 alarms", "mint")], tickets={"letters": 1}),
        beat("With a silence, the same alarms stop here for 30 minutes.", "With a silence, the same alarms stop here for thirty minutes.", ["am"], [ALARM], [("am", "silence: 30 minutes", "sand")]),
    ], ("tip", "Do this", "Make a silence. Do not delete the rule.")),

    step("A second rule asks: is there a number?", [
        beat("The node exporter stops, and no number of the disk comes.", None, ["disk"], [], [("disk", "no number", "danger")]),
        beat("The first rule gets no rows, so it is quiet again.", None, ["prom"], [], [("prom", "DiskAlmostFull: quiet", "danger")]),
        beat("But absent() gives a row when the number is missing.", "But the function absent gives a row when the number is missing.", ["prom"], [ALARM], [("prom", "DiskNumberMissing: rings", "mint")]),
        beat("So a ticket tells Leo that nobody watches the disk.", None, ["tickets"], [TICKET], [("tickets", "1 new ticket", "mint")], tickets={"letters": 1}),
    ], ("insight", "Key idea", "No number is not a good number.")),

    step("In a cluster, a label brings the rule in", [
        beat("On Kubernetes, Leo sends the rule as an object of its own.", None, ["leo"], [RULE], [("leo", "PrometheusRule", "violet")]),
        beat("The cluster takes it, but this Prometheus does not load it.", None, ["prom"], [], [("prom", "label release: missing", "danger")]),
        beat("Leo adds the label release=monitoring, and the rule is there.", "Leo adds the label release, with the value monitoring, and the rule is there.", ["leo"], [RULE, SEE], [("leo", "release=monitoring", "mint"), ("prom", "rule: loaded", "mint")]),
        beat("From here on, the alarm takes the same way as before.", None, ["am"], [ALARM, CALL], [("am", "the same way", "violet")]),
    ], ("warn", "Be careful", "Look at the page Rules after each apply.")),

    step("Now the alarm comes before the damage", [
        beat("On Friday, the order disk has only 9% free.", "On Friday, the order disk has only nine percent free.", ["disk"], [NUM], [("disk", "9% free", "danger")]),
        beat("The rule has the right name, so the alarm goes out.", None, ["prom"], [ALARM], [("prom", "firing", "sand")]),
        beat("The pager rings, one day before a customer sees a fault.", None, ["pager"], [("pager", "req")], [("pager", "rings on Friday", "mint")], pager=RING),
        beat("Leo removes old files, and the shop saves each order.", None, ["leo"], [], [("disk", "enough free", "mint"), ("leo", "old files removed", "mint")], pager=QUIET),
    ], ("tip", "Do this", "Let one important alarm ring today.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i
    s["set"] = {"pager": QUIET, "tickets": {"letters": 0}}

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The order disk gives its numbers to Prometheus. Leo writes the rules for Prometheus. "
           "Prometheus sends alarms to Alertmanager, and Alertmanager sends messages to the pager or to the tickets.",
    "legend": [["an alarm", "req"], ["a number or an answer", "back"], ["a rule", "msg"]],
    "view": {"wide": [-310, -214, 620, 444], "phone": [-212, -210, 424, 440]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
