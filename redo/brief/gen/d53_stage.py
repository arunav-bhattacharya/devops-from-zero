"""The lesson diagram of d53, "A dashboard that you read in one minute": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d53_stage.py      writes redo/content/stage/d53.stage.json (only the object `stage`)

The map, the same places in each step: Iris (or Alice, when somebody builds) at the left, Grafana, Prometheus, the service courses with its store,
and the file of the page, which goes into Grafana. The weather map of the film is not in the diagram.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d53.stage.json"
IRIS = {"role": "engineer", "cut": "long", "hair": "#B4552D", "shirt": "#E4DBC8", "wears": "jumper", "skin": "light", "face": "right", "hold": "phone"}
ALL = ["iris", "alice", "graf", "prom", "app", "store", "file"]
THINGS = {
    "graf": {"kind": "CommandPost", "at": [0, -5], "phone": [-3, 0], "name": "Grafana", "opts": {"on": "app"}},
    "prom": {"kind": "CommandPost", "at": [0, 5], "phone": [7, 0], "name": "Prometheus", "opts": {"on": "store"}},
    "app": {"kind": "Server", "at": [10, 5], "phone": [7, -12], "name": "Courses", "opts": {"units": 3, "a": 50}},
    "store": {"kind": "Cylinder", "at": [10, -5], "phone": [14, -12], "name": "Store", "opts": {"rx": 26, "h": 26, "icon": "database"}},
    "file": {"kind": "Form", "at": [-10, -5], "phone": [-3, 12], "name": "campus.json", "tag": "over", "opts": {"scale": 1.2, "rows": [{"label": "title"}, {"label": "unit"}]}},
    "iris": {"kind": "Person", "at": [0, -16], "phone": [-10, 0], "name": "Iris", "opts": IRIS},
    "alice": {"kind": "Person", "at": [0, -16], "phone": [-10, 0], "name": "Alice", "opts": person("Alice", hold="laptop")},
}
LINKS = {"iris": ["iris", "graf", "both"], "alice": ["alice", "graf", "both"], "ask": ["graf", "prom", "both"], "app": ["app", "prom", "end"], "store": ["app", "store", "both"], "file": ["file", "graf", "end"]}
SLOTS = {
    "iris": {"wide": [-224, 208], "phone": [-126, 10]},
    "graf": {"wide": [-70, 104], "phone": [-10, 72]},
    "prom": {"wide": [70, -118], "phone": [120, 126]},
    "app": {"wide": [210, 104], "phone": [-140, 212]},
    "store": {"wide": [70, 166], "phone": [40, 262]},
    "file": {"wide": [-210, -106], "phone": [100, -190]},
}
OFF = {"mat": "grey"}
ASK, BACK, LOOK, SEE = ("ask", "req"), ("ask", "back", 900, "back"), ("iris", "req"), ("iris", "back", 1500, "back")
BUILD, NUM, NEED, LOAD = ("alice", "msg"), ("app", "back"), ("store", "req"), ("file", "msg")


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, links = [], [i for i, l in LINKS.items() if i not in hide and l[0] not in hide and l[1] not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


IR, AL = ("alice", "file"), ("iris", "file")
STEPS = [
    step("The answer is there, and nobody can read it", [
        beat("The store does not answer, so most pages of the courses fail.", None, ["store"], [NEED], [("store", "no answer", "danger")]),
        beat("Prometheus knows it, because it collects the numbers of the courses.", None, ["prom"], [NUM], [("prom", "errors: 0.917", "violet")]),
        beat("Grafana draws this number as one line of forty-four, with no unit.", None, ["graf"], [ASK, BACK], [("graf", "44 lines, no unit", "danger")]),
        beat("Iris reads for twenty-five minutes, and the answer was there from the start.", None, ["iris"], [LOOK], [("iris", "25 minutes", "danger")]),
    ], ("warn", "The trap", "A right number that nobody understands."), IR),

    step("Grafana asks, and Prometheus answers", [
        beat("Prometheus visits the courses every 15 seconds and keeps the numbers.", "Prometheus visits the courses every fifteen seconds and keeps the numbers.", ["prom"], [NUM], [("prom", "keeps the numbers", "violet")]),
        beat("Iris opens the page, and her browser asks Grafana.", None, ["iris"], [("iris", "req")], [("iris", "opens the page", "sand")]),
        beat("Grafana has no numbers of its own, so it asks Prometheus.", None, ["graf"], [ASK], [("graf", "keeps no numbers", "violet")]),
        beat("The answer comes back, and Grafana draws it for Iris.", None, ["graf"], [("ask", "back", 0, "back"), ("iris", "back", 900, "back")], [("graf", "draws", "mint")]),
    ], ("insight", "Key idea", "Grafana draws. Prometheus remembers."), IR),

    step("One number gets a unit and a limit", [
        beat("Alice makes a panel: one question, and one picture for the answer.", None, ["alice"], [BUILD], [("iris", "a new panel", "violet")]),
        beat("Grafana asks for the error share, and the answer is 0.917.", "Grafana asks for the error share, and the answer is zero point nine one seven.", ["graf"], [ASK, BACK], [("graf", "0.917", "sand")]),
        beat("With the unit percent, the same number says 91.7%.", "With the unit percent, the same number says ninety-one point seven percent.", ["graf"], [("alice", "msg")], [("graf", "91.7%", "violet")]),
        beat("The limit is 5%, so the panel is red now.", "The limit is five percent, so the panel is red now.", ["graf"], [], [("graf", "91.7%, red", "danger")]),
    ], ("tip", "Do this", "Give each number its unit."), AL),

    step("Four numbers say it is broken, a line says since when", [
        beat("The first row shows errors, requests, the time, and one yes or no.", None, ["graf"], [ASK, BACK], [("graf", "4 large numbers", "violet")]),
        beat("Prometheus can visit the courses, so the last number says yes.", None, ["app"], [NUM], [("app", "answers: yes", "mint")]),
        beat("But the courses cannot reach their store, so 91.7% of the requests fail.", "But the courses cannot reach their store, so ninety-one point seven percent of the requests fail.", ["store"], [NEED], [("store", "no answer", "danger")]),
        beat("The second row shows the minute when the line went up.", None, ["iris"], [("iris", "back", 0, "back")], [("iris", "knows since when", "mint")]),
    ], ("insight", "Key idea", "A yes alone is not good news."), IR),

    step("On a long graph, the window must grow", [
        beat("Alice looks at seven days, and Grafana asks for one thousand points.", None, ["alice"], [("alice", "req")], [("iris", "7 days", "sand")]),
        beat("Between two points are ten minutes, and the question looks at one.", None, ["graf"], [ASK], [("graf", "window: 1 minute", "danger")]),
        beat("A fault of four minutes falls into the gap, and the line stays flat.", None, ["prom"], [("ask", "back", 0, "back")], [("prom", "4 minutes, not seen", "danger")]),
        beat("With the rate interval, the window is as wide as the gap.", None, ["graf"], [ASK, BACK], [("graf", "window: 10 min 15 s", "mint"), ("prom", "4 minutes, seen", "mint")]),
    ], ("tip", "Do this", "Write $__rate_interval in each graph."), AL),

    step("A table and a list say where it is broken", [
        beat("The table shows that only the pages with the store fail.", None, ["app"], [NEED], [("app", "/courses: 100% errors", "danger")]),
        beat("The front page needs no store, and it has no errors.", None, ["app"], [NUM], [("app", "front page: 0% errors", "mint")]),
        beat("At the top, Iris chooses one of three services from a list.", None, ["iris"], [LOOK], [("iris", "chooses library", "violet")]),
        beat("Grafana puts this name into each question and asks again.", None, ["graf"], [ASK, BACK], [("graf", "$service = library", "violet"), ("prom", "library: 0% errors", "mint")]),
    ], ("insight", "Key idea", "One page serves all services."), IR),

    step("The page is a file, and Grafana loads it", [
        beat("Alice saves the page as the file campus.json and puts it into Git.", "Alice saves the page as the file campus dot jason and puts it into Git.", ["file"], [], [("file", "in Git", "violet")]),
        beat("Grafana reads the file at its start, with no click.", None, ["graf"], [LOAD], [("graf", "page: loaded", "mint")]),
        beat("Somebody changes the page in the browser, and Grafana does not save it.", None, ["graf"], [("alice", "req")], [("graf", "cannot save", "sand")]),
        beat("The change goes into the file, and it is there in 30 seconds or less.", "The change goes into the file, and it is there in thirty seconds or less.", ["file"], [LOAD], [("file", "new version", "mint"), ("graf", "page: new version", "mint")]),
    ], ("tip", "Do this", "Change the file, not the browser."), ("iris",)),

    step("The next evening, one look is enough", [
        beat("The store stops again, and an alarm calls Iris.", None, ["store"], [NEED], [("store", "no answer", "danger")]),
        beat("She opens the page: it is broken, and it began three minutes ago.", None, ["graf"], [LOOK, SEE], [("graf", "91.7%, red", "danger")]),
        beat("Only the courses are red, so she knows where to repair.", None, ["iris"], [], [("iris", "knows where", "mint")]),
        beat("She starts the store again, and soon the number is green.", None, ["store"], [NEED, NUM, ASK], [("store", "answers", "mint"), ("graf", "0.0%, green", "mint")], store={}),
    ], ("tip", "Do this", "Count the seconds on your page today."), IR),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The service courses needs its store. Prometheus collects the numbers of the courses. "
           "Grafana asks Prometheus and draws the answers for Iris. The file campus.json goes into Grafana.",
    "legend": [["a question", "req"], ["a number", "back"], ["a page or a setting", "msg"]],
    "view": {"wide": [-310, -160, 620, 384], "phone": [-212, -220, 424, 506]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, len(s["title"]), s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
