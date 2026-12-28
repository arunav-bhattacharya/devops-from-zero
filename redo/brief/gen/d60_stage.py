"""The lesson diagram of d60, "Do you need a service mesh?": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d60_stage.py      writes redo/content/stage/d60.stage.json (only the object `stage`)

The map, the same places in each step (as in d59, so that a reader finds the things again):
  left           step 1: Nora, the customer. Then the control plane of the mesh, in step 6 Max
  middle         the app of Rowboat, which calls the two others
  right          a paper: the check, the chain, the dates, the route, the bill, the questions
  below          boats and booking (in step 4 the two versions of boats, in step 7 two teams). Orange = the program, purple = its proxy

The village with the traffic light is not in the diagram. All results come from redo/brief/runs/d60. Places: see d38_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d60.stage.json"
# as in the picture cu7-park: a blue-grey headscarf and a light coat. The kit has no headscarf, so long hair and a scarf in the same colour stand for it
NORA = {"role": "engineer", "cut": "long", "hair": "#5C667A", "scarf": "#5C667A", "shirt": "#BDB7AE", "wears": "jumper", "skin": "mid", "face": "right", "hold": "phone"}
POST = ["post", "pl", "pd", "p1", "p2"]
APP, MESH, BAD = {"pods": [None, "on"]}, {"pods": ["on", None, "purple"]}, {"pods": ["on", None, "red"]}
WAIT, MANY = {"pods": ["plan", None, "red"]}, {"pods": ["on", "on", "purple"]}
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "App", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "nora": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Nora", "opts": NORA},
    "max": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Max", "opts": person("Max", hold="laptop")},
    "mesh": {"kind": "Server", "at": [-12, -2], "phone": [-10, 0], "name": "Linkerd", "opts": {"units": 2, "a": 50, "mat": "purple"}},
    "paper": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Check", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "a": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Boats"},
    "b": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "Booking"},
}
LINKS = {"nora": ["nora", "pl", "both"], "max": ["max", "pl"], "mesh": ["mesh", "pl", "both"], "paper": ["pd", "paper"], "a": ["p1", "a", "both"], "b": ["p2", "b", "both"]}
SLOTS = {
    "left": {"wide": [-196, 27], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "paper": {"wide": [210, 20], "phone": [140, 27]},
    "a": {"wide": [-140, 180], "phone": [-126, 175]},
    "b": {"wide": [140, 180], "phone": [126, 175]},
}


def rows(*marks):
    """The paper at the right: (label, mark) for each row. mark: ok, bad or None"""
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


STEPS = [
    step("Healthy programs, and no answer", ["nora", "paper", "a", "b"], ["nora", "a", "b"], [
        beat("Nora asks the app for a boat, and the app runs.", None,
             ["nora"], [("nora", "req")], [("left", "wants a boat", "sand")]),
        beat("The app asks boats and booking, but the calls stop between the proxies.", None,
             ["post"], [("a", "kill"), ("b", "kill", 500)], [("post", "no answer in time", "danger")]),
        beat("All Pods show Running, so the lists of Kubernetes stay green.", None,
             ["a", "b"], [], [("a", "2/2 Running", "mint"), ("b", "2/2 Running", "mint")]),
        beat("Only linkerd check has a cross: the trust anchor is not valid any more.", None,
             ["paper"], [("nora", "back", 0, "back")], [("left", "sorry, no boats", "danger")], paper=rows(("programs", "ok"), ("anchor", "bad"))),
    ], ("warn", "The trap", "A program can run, and still nobody can reach it."),
        a=MESH, b=MESH, paper={"name": "Check", **rows(("programs", None), ("anchor", None))}),

    step("A chain of proofs", ["mesh", "paper", "a", "b"], ["mesh", "a", "b"], [
        beat("Each proxy gets the trust anchor at its start, and believes it with no proof.", None,
             ["a", "b"], [("a", "msg"), ("b", "msg", 400)], [("a", "has the anchor", "violet"), ("b", "has the anchor", "violet")], paper=rows(("anchor", "ok"), ("issuer", None), ("name", None))),
        beat("The anchor signed one helper, the issuer, and the issuer stays in the cluster.", None,
             ["mesh"], [], [("left", "has the issuer", "violet")], paper=rows(("anchor", "ok"), ("issuer", "ok"), ("name", None))),
        beat("The issuer signs a name for each proxy, good for one day.", None,
             ["paper"], [("mesh", "msg")], [("a", "name: boats", "violet"), ("b", "name: booking", "violet")], paper=rows(("anchor", "ok"), ("issuer", "ok"), ("name", "ok"))),
        beat("When a new line opens, both proxies compare the papers with the anchor.", None,
             ["a", "post"], [("a", "req"), ("a", "back", 1100, "back")], [("post", "the papers fit", "mint")]),
    ], ("insight", "Key idea", "A name is only good when it leads back to a valid trust anchor."),
        a=MESH, b=MESH, paper={"name": "Chain", **rows(("anchor", None), ("issuer", None), ("name", None))}),

    step("The last day, and the repair", ["mesh", "paper", "a", "b"], ["mesh", "a", "b"], [
        beat("The anchor ends, and all names under it end at the same second.", None,
             ["paper"], [], [("post", "no paper fits", "danger")], paper=rows(("anchor", "bad"), ("names", "bad")), a=BAD, b=BAD),
        beat("An open line still carries calls, but a new line is refused.", None,
             ["a", "b"], [("a", "req"), ("b", "kill", 700)], [("a", "open line: works", "mint"), ("b", "new line: refused", "danger")]),
        beat("Max gives Linkerd a new anchor and a new issuer.", None,
             ["mesh"], [("mesh", "msg")], [("left", "new for one year", "violet")], paper=rows(("anchor", "ok"), ("names", None))),
        beat("He starts the programs again, and each proxy reads the new anchor.", None,
             ["a", "b"], [("a", "req"), ("b", "req", 500)], [("a", "2/2, new name", "mint"), ("b", "2/2, new name", "mint"), ("post", "boat rented", "mint")], a=MESH, b=MESH, paper=rows(("anchor", "ok"), ("names", "ok"))),
    ], ("tip", "Do this", "Write the last day of the anchor into the calendar of the team."),
        a=MESH, b=MESH, paper={"name": "End dates", **rows(("anchor", None), ("names", None))}),

    step("Three meshes, one route", ["mesh", "paper", "a", "b"], ["a", "b"], [
        beat("The route is good for each call to the service boats, its parent.", None,
             ["paper"], [], [("post", "calls boats", "sand")]),
        beat("It gives 90 parts to the old version and 10 parts to the new one.", "It gives ninety parts to the old version and ten parts to the new one.",
             ["a", "b"], [], [("a", "weight 90", "mint"), ("b", "weight 10", "mint")], paper=rows(("v1 90", "ok"), ("v2 10", "ok"))),
        beat("The proxy of the app reads the route, and shares the calls.", None,
             ["post"], [("a", "req"), ("a", "req", 500), ("a", "req", 1000), ("b", "req", 1500)], [("post", "its proxy decides", "violet")]),
        beat("In a cluster with Istio, the same file gives nearly the same shares.", None,
             ["mesh"], [("a", "req"), ("a", "req", 500), ("b", "req", 1000)], [("left", "same file", "violet")], mesh={"name": "Istio"}),
    ], ("insight", "Key idea", "A route with a service as its parent works in more than one mesh."),
        a={"name": "Boats 1", **MESH}, b={"name": "Boats 2", **MESH}, paper={"name": "Route", **rows(("v1 90", None), ("v2 10", None))}),

    step("What a mesh costs", ["mesh", "paper", "a", "b"], ["mesh", "a", "b"], [
        beat("Each call goes through two proxies, and each hop needs time.", None,
             ["paper"], [("a", "req"), ("a", "back", 1200, "back")], [("a", "two hops more", "sand")], paper=rows(("time", "ok"), ("memory", None), ("people", None))),
        beat("Each proxy holds memory, also when no call comes.", None,
             ["b"], [], [("b", "a few MB each", "sand")], paper=rows(("time", "ok"), ("memory", "ok"), ("people", None))),
        beat("The control plane needs memory too, and frequent updates.", None,
             ["mesh"], [("mesh", "msg")], [("left", "new versions", "sand")]),
        beat("The largest part of the bill is the time of a person.", None,
             ["paper"], [], [("post", "who looks after it?", "danger")], paper=rows(("time", "ok"), ("memory", "ok"), ("people", "ok"))),
    ], ("insight", "Key idea", "The proxies are small. The work around them is not."),
        a=MESH, b=MESH, paper={"name": "Bill", **rows(("time", None), ("memory", None), ("people", None))}),

    step("The decision", ["max", "paper", "a", "b"], ["a", "b"], [
        beat("Max looks for a problem that needs the mesh, and he finds none.", None,
             ["paper"], [], [("left", "3 programs, 1 team", "sand")]),
        beat("He starts the programs again with no proxy, and then he removes Linkerd.", None,
             ["a", "b"], [], [("a", "1/1: no proxy", "sand"), ("b", "1/1: no proxy", "sand")], a=APP, b=APP),
        beat("The time limit in the code stays: two seconds for each call.", None,
             ["post"], [("a", "req"), ("a", "back", 1200, "back")], [("post", "limit: 2 seconds", "mint")], paper=rows(("time limit", "ok"), ("callers", None))),
        beat("A network policy lets only the app call boats and booking.", None,
             ["paper"], [("b", "req"), ("b", "back", 1200, "back")], [("a", "only from the app", "mint"), ("b", "only from the app", "mint")], paper=rows(("time limit", "ok"), ("callers", "ok"))),
    ], ("tip", "Do this", "Take the proxies out first. Then remove the control plane."),
        a=MESH, b=MESH, paper={"name": "What stays", **rows(("time limit", None), ("callers", None))}),

    step("When the answer is yes", ["mesh", "paper", "a", "b"], ["mesh", "a", "b"], [
        beat("A mesh is right when many teams need the same protection.", None,
             ["a", "b"], [("mesh", "msg")], [("a", "Java", "sand"), ("b", "Python", "sand")]),
        beat("It is also right when a customer asks for a proven name in each call.", None,
             ["paper"], [("a", "req")], [("post", "names and encryption", "violet")], paper=rows(("problem", "ok"), ("owner", None), ("date", None))),
        beat("Somebody must have time for it, with a name and a deputy.", None,
             ["mesh"], [("mesh", "msg")], [("left", "has an owner", "mint")], paper=rows(("problem", "ok"), ("owner", "ok"), ("date", None))),
        beat("On the first day, write down when the trust anchor ends.", None,
             ["paper"], [], [("post", "start with one namespace", "mint")], paper=rows(("problem", "ok"), ("owner", "ok"), ("date", "ok"))),
    ], ("tip", "Do this", "Name the problem first. Then measure before and after."),
        a={"name": "Team A", **MANY}, b={"name": "Team B", **MANY}, mesh={"name": "Mesh"}, paper={"name": "You need", **rows(("problem", None), ("owner", None), ("date", None))}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The app of Rowboat is in the middle. The mesh Linkerd is at the left, and a paper is at the right. "
           "The programs boats and booking are below.",
    "legend": [["a call", "req"], ["an answer", "back"], ["a certificate or a rule", "msg"], ["a refused call", "kill"]],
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
