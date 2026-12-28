"""The lesson diagram of d54, "Logs beside the graphs with Loki": the way of the numbers and the way of the lines in seven steps, one for each part.

    python3 redo/brief/gen/d54_stage.py      writes redo/content/stage/d54.stage.json (only the object `stage`)

The map, the same places in each step, is a ring: the app homework gives numbers to Prometheus and lines to Alloy, Alloy brings the lines to Loki,
and Grafana asks both sides for Alice. The library of the film is not in the diagram.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d54.stage.json"
ALL = ["alice", "graf", "prom", "app", "alloy", "loki"]
THINGS = {
    "graf": {"kind": "CommandPost", "at": [-8, -5], "phone": [-7, 4], "name": "Grafana", "opts": {"on": "app"}},
    "prom": {"kind": "CommandPost", "at": [-8, 5], "phone": [-7, -5], "name": "Prometheus", "opts": {"on": "store"}},
    "app": {"kind": "Container", "at": [8, 5], "phone": [7, -5], "name": "homework", "opts": {"mat": "blue"}},
    "alloy": {"kind": "LetterTray", "at": [8, -5], "phone": [7, 4], "name": "Alloy"},
    "loki": {"kind": "Cabinet", "at": [0, -5], "phone": [0, 4], "name": "Loki"},
    "alice": {"kind": "Person", "at": [-8, -15], "phone": [-7, 14], "name": "Alice", "opts": person("Alice", hold="laptop")},
}
LINKS = {"look": ["alice", "graf", "both"], "askp": ["graf", "prom", "both"], "askl": ["graf", "loki", "both"], "num": ["app", "prom", "end"], "line": ["app", "alloy", "end"], "push": ["alloy", "loki", "end"]}
SLOTS = {
    "alice": {"wide": [-318, 142], "phone": [20, -226]},
    "graf": {"wide": [-196, -112], "phone": [-132, -170]},
    "prom": {"wide": [84, -132], "phone": [-120, 66]},
    "app": {"wide": [196, 122], "phone": [-20, 192]},
    "alloy": {"wide": [46, 184], "phone": [94, 112]},
    "loki": {"wide": [-104, 122], "phone": [-38, 14]},
}
LOOK, SEE = ("look", "req"), ("look", "back", 1600, "back")
ASKP, GETP, ASKL, GETL = ("askp", "req"), ("askp", "back", 800, "back"), ("askl", "req"), ("askl", "back", 800, "back")
NUM, LINE, PUSH = ("num", "back"), ("line", "msg"), ("push", "msg", 700)


def beat(say, voice=None, mark=(), move=(), notes=()):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    return b


def step(title, beats, rule, hide=()):
    out, links = [], [i for i, l in LINKS.items() if l[0] not in hide and l[1] not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": {}, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("One app, two names and two clocks", [
        beat("The app homework fails, and Prometheus counts each failure.", None, ["app"], [NUM], [("app", "error 503", "danger")]),
        beat("In the graph, the errors begin at 17:15, with the name homework.", "In the graph, the errors begin at seventeen fifteen, with the name homework.", ["prom"], [ASKP, GETP], [("prom", "homework, 17:15", "sand")]),
        beat("The app also prints a line, and Docker keeps it under a number.", None, ["app"], [], [("app", "7b96c1d0e2f4, 16:15", "danger")]),
        beat("The two names and the two clocks differ, so nobody finds the line.", None, ["alice"], [LOOK], [("alice", "0 lines", "danger")]),
    ], ("warn", "The trap", "Two right programs that do not fit together.")),

    step("Loki finds by the label and reads the text", [
        beat("Loki keeps all lines with the same labels together, as one stream.", None, ["loki"], [PUSH], [("loki", "3 streams", "violet")]),
        beat("Its list has only the labels, and no words from the lines.", None, ["loki"], [], [("loki", "list: 3 rows", "violet")]),
        beat("A question names the label, so Loki takes one stream of three.", None, ["graf"], [ASKL], [("graf", "homework, 1 hour", "sand")]),
        beat("Then it needs only 3,600 lines, and not 36,000.", "Then it needs only three thousand six hundred lines, and not thirty-six thousand.", ["loki"], [("askl", "back", 0, "back")], [("loki", "reads 3,600 lines", "mint")]),
    ], ("insight", "Key idea", "The label finds. The text is read.")),

    step("Alloy brings the lines and puts the label on", [
        beat("The app only prints its lines, and it does not know Loki.", None, ["app"], [], [("app", "prints a line", "sand")]),
        beat("Alloy asks Docker for the containers and reads each new line.", None, ["alloy"], [LINE], [("alloy", "reads the line", "violet")]),
        beat("It takes the name that Compose wrote, and makes the label service.", None, ["alloy"], [], [("alloy", "service = homework", "mint")]),
        beat("The line goes to Loki, with the same label as in Prometheus.", None, ["loki"], [("push", "msg")], [("loki", "homework", "mint"), ("prom", "homework", "mint")]),
    ], ("tip", "Do this", "Use one word for the label on both sides.")),

    step("Ask for the shelf, then for the fields", [
        beat("The store of homework is stopped, and a hand-in fails.", None, ["app"], [LINE, PUSH], [("app", "error 503", "danger")]),
        beat("Alice asks for the text 503, and gets one good line too.", "Alice asks for the text five oh three, and gets one good line too.", ["alice"], [LOOK, ASKL], [("alice", "student 1503 ?", "sand")]),
        beat("Now she asks Loki to read the names in each line.", None, ["graf"], [ASKL], [("graf", "| json", "violet")]),
        beat("Only lines with a status of 500 or more come back.", "Only lines with a status of five hundred or more come back.", ["loki"], [("askl", "back", 0, "back"), SEE], [("loki", "status >= 500", "mint")]),
    ], ("tip", "Do this", "First the label, then the field.")),

    step("Grafana shows both sides with one clock", [
        beat("Grafana asks Prometheus for the graph, and Loki for the lines.", None, ["graf"], [ASKP, ASKL], [("graf", "one label, one time", "violet")]),
        beat("Both keep the moment as a number, so no time zone is in it.", None, ["prom", "loki"], [], [("prom", "same moment", "violet"), ("loki", "same moment", "violet")]),
        beat("Grafana turns it into the clock of Alice: a quarter past ten.", None, ["graf"], [GETP, GETL], [("graf", "both: 10:15", "mint")]),
        beat("Below the jump stands the reason: no connection to the store.", None, ["alice"], [("look", "back", 0, "back")], [("alice", "the store is stopped", "mint")]),
    ], ("insight", "Key idea", "One label and one moment join the two sides.")),

    step("Two alarms that look after each other", [
        beat("Grafana counts the lines with ConnectionError, every ten seconds.", None, ["graf"], [ASKL, GETL], [("graf", "more than 5: ring", "violet")]),
        beat("The store stops, the count goes to 54, and Alice gets a message.", "The store stops, the count goes to fifty-four, and Alice gets a message.", ["alice"], [("look", "back")], [("alice", "StoreAway", "danger")]),
        beat("Later Alloy stops, and no line comes to Loki.", None, ["alloy"], [], [("alloy", "stopped", "danger"), ("loki", "no new lines", "danger"), ("graf", "count: no answer", "sand")]),
        beat("The second rule counts all lines, and it rings for the silence.", None, ["alice"], [ASKL, ("look", "back", 900)], [("alice", "NoLines", "danger")]),
    ], ("warn", "The trap", "An empty answer is not always good news.")),

    step("Known app, known time: Loki. One rare word: another tool", [
        beat("Alice asks for one hour of homework, and this is 3,600 lines.", "Alice asks for one hour of homework, and this is three thousand six hundred lines.", ["loki"], [ASKL, GETL], [("loki", "3,600 lines", "mint")]),
        beat("Then she looks for a parcel number, with no service and no hour.", None, ["alice"], [LOOK], [("alice", "8841 ?", "sand")]),
        beat("Loki must read the full day: 864,000 lines.", "Loki must read the full day: eight hundred and sixty-four thousand lines.", ["loki"], [ASKL, GETL], [("loki", "864,000 lines", "danger")]),
        beat("If people ask this all day, take a tool with a list of words.", None, ["graf"], [], [("graf", "choose by the question", "violet")]),
    ], ("tip", "Do this", "Compare two names today: graph and log.")),
]
for i, s in enumerate(STEPS): s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor, as a ring. The app homework gives its numbers to Prometheus. Alloy reads the log lines of the app and brings them to Loki. "
           "Grafana asks Prometheus and Loki, and shows both to Alice.",
    "legend": [["a question", "req"], ["a number or an answer", "back"], ["a log line", "msg"]],
    "view": {"wide": [-400, -200, 678, 420], "phone": [-243, -260, 424, 506]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, len(s["title"]), s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
