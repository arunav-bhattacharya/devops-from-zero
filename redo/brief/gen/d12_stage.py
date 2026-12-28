"""The lesson diagram of d12, "A small network in the cloud": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d12_stage.py      writes redo/content/stage/d12.stage.json (only the object `stage`)

The map, the same places in each step. Zone a is always at the left, zone b is always at the right.
  top            the load balancer, which is in the two zones
  left, right    the copies of the app (in parts 1 to 3: the buildings of a zone; in part 4: the private subnets)
  below them     the database at the left, its standby at the right
  bottom         Kate with her plan (in part 6: the bucket with the reports)

The houses of the film are not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d12.stage.json"
KATE = {"role": "engineer", "cut": "long", "hair": "#C2A27E", "shirt": "#4C5B7A", "glasses": True, "skin": "light", "face": "right", "hold": "laptop"}
BOX = {"label": 0, "goods": False}
THINGS = {
    "lb": {"kind": "Signpost", "at": [-8, 8], "phone": [-5, 5], "name": "Load balancer", "tag": "over", "opts": {"arms": [{"dir": "V", "on": True}, {"dir": "-U"}]}},
    "appa": {"kind": "Container", "at": [-8, -8], "phone": [-5, -5], "name": "App, zone a", "opts": {"mat": "blue"}},
    "appb": {"kind": "Container", "at": [8, 8], "phone": [5, 5], "name": "App, zone b", "opts": {"mat": "blue"}},
    "old": {"kind": "Container", "at": [-8, 0], "phone": [-5, 0], "name": "Copy 2", "tag": "over", "opts": {"mat": "blue"}},
    "dba": {"kind": "Cylinder", "at": [1, -8], "phone": [1, -5], "name": "Database", "opts": {"rx": 26, "h": 26, "icon": "database"}},
    "dbb": {"kind": "Cylinder", "at": [8, -1], "phone": [5, -1], "name": "Standby", "opts": {"rx": 26, "h": 26, "icon": "database"}},
    "kate": {"kind": "Person", "at": [8, -8], "phone": [5, -5], "name": "Kate", "opts": KATE},
    "low": {"kind": "LinkPoint", "at": [8, -8], "phone": [5, -5]},
    "za": {"kind": "Server", "at": [-8, -8], "phone": [-5, -5], "name": "Zone a", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "zb": {"kind": "Server", "at": [8, 8], "phone": [5, 5], "name": "Zone b", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "pua": {"kind": "BigBox", "at": [-8, 0], "phone": [-5, 0], "name": "public-a", "tag": "over", "opts": BOX},
    "pub": {"kind": "BigBox", "at": [0, 8], "phone": [0, 5], "name": "public-b", "tag": "over", "opts": BOX},
    "pra": {"kind": "BigBox", "at": [-8, -8], "phone": [-5, -5], "name": "private-a", "opts": BOX},
    "prb": {"kind": "BigBox", "at": [8, 8], "phone": [5, 5], "name": "private-b", "opts": BOX},
    "bucket": {"kind": "Cabinet", "at": [8, -8], "phone": [5, -5], "name": "Bucket"},
}
LINKS = {"in_a": ["lb", "appa"], "in_b": ["lb", "appb"], "db_a": ["appa", "dba"], "db_b": ["appb", "dbb"], "copy1": ["dba", "low"], "copy2": ["low", "dbb"],
         "ask_a": ["kate", "za"], "ask_b": ["kate", "zb"], "plan_a": ["kate", "pra"], "plan_b": ["kate", "prb"]}
SLOTS = {
    "a": {"wide": [-200, 88], "phone": [-138, 94]},
    "b": {"wide": [200, 88], "phone": [138, 94]},
    "lb": {"wide": [0, -190], "phone": [0, -168]},
    "low": {"wide": [0, 196], "phone": [0, 168]},
    "mid": {"wide": [0, 20], "phone": [0, 12]},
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


NET = ["lb", "appa", "appb", "dba", "dbb"]
WAYS = ["in_a", "in_b", "db_a", "db_b"]
STEPS = [
    step("Two copies in one zone are lost together", ["lb", "appa", "old", "dba", "kate", "zb"], ["in_a", "db_a"], [
        beat("The load balancer sends each request of the doctors to one of two copies.", None, ["lb"], [("in_a", "req")], [("lb", "two copies", "sand")]),
        beat("But the two copies and the database are in the same zone.", None, ["appa", "old"], [], [("a", "all in zone a", "sand"), ("b", "nothing of Kate", "sand")]),
        beat("Zone a loses its power, and the load balancer has nothing left to use.", None, ["lb"], [], [("a", "no power", "danger"), ("lb", "nothing left", "danger")], ("appa", "old", "dba"), off=["in_a", "db_a"]),
        beat("Kate looks at her plan, and she finds the letter a at each place.", None, ["kate"], [], [("low", "three times zone a", "danger")], ("appa", "old", "dba"), off=["in_a", "db_a"]),
    ], ("warn", "The trap", "Count the zones of your copies, not only the copies.")),

    step("Kate rents in two zones of one region", ["za", "zb", "kate"], ["ask_a", "ask_b"], [
        beat("Kate chooses the region Frankfurt, because her doctors work in Germany.", None, ["kate"], [], [("low", "region: Frankfurt", "sand")]),
        beat("In this region, zone a and zone b each have their own power.", None, ["za", "zb"], [], [("a", "own power", "mint"), ("b", "own power", "mint")]),
        beat("She asks for one server in each zone, and she pays while they run.", None, ["kate"], [("ask_a", "req"), ("ask_b", "req", 900)], [("a", "one server", "mint"), ("b", "one server", "mint")]),
        beat("The provider looks after the buildings, and Kate looks after all that runs there.", None, ["za", "zb"], [], [("low", "her part: apps, data, rights", "sand")]),
    ], ("insight", "Key idea", "One fire or one loss of power does not hit two zones.")),

    step("The slash counts the addresses", ["za", "zb", "kate"], ["ask_a", "ask_b"], [
        beat("Kate needs addresses for her servers in the two zones.", None, ["kate"], [], [("low", "which ones, how many?", "sand")]),
        beat("With slash 24, three numbers are fixed, so 256 addresses are free.", "With slash twenty-four, three numbers are fixed, so two hundred and fifty-six addresses are free.", ["za"], [("ask_a", "req")], [("a", "10.0.1.0/24", "mint")]),
        beat("A different third number makes the next block, with 256 other addresses.", "A different third number makes the next block, with two hundred and fifty-six other addresses.", ["zb"], [("ask_b", "req")], [("b", "10.0.2.0/24", "mint")]),
        beat("Slash 16 fixes only two numbers, so 256 such blocks fit in her network.", "Slash sixteen fixes only two numbers, so two hundred and fifty-six such blocks fit in her network.", ["kate"], [], [("low", "10.0.0.0/16", "mint")]),
    ], ("insight", "Key idea", "A smaller number after the slash makes a larger block.")),

    step("Each subnet belongs to one zone", ["pua", "pub", "pra", "prb", "kate"], ["plan_a", "plan_b"], [
        beat("Kate cuts the large block of the network into small blocks, the subnets.", None, ["kate"], [], [("low", "10.0.0.0/16", "sand")]),
        beat("Two public subnets are for the parts that the internet can reach.", None, ["pua", "pub"], [], [("lb", "10.0.1.0/24 and 10.0.2.0/24", "mint")]),
        beat("Two private subnets are for the app and the database.", None, ["pra", "prb"], [("plan_a", "req"), ("plan_b", "req", 700)], [("a", "10.0.11.0/24", "sand"), ("b", "10.0.12.0/24", "sand")]),
        beat("Her script compares the blocks, and no address is there two times.", None, ["kate"], [], [("low", "plan OK", "mint")]),
    ], ("tip", "Do this", "Check the blocks on paper. You cannot change the size of a block later.")),

    step("Each part has a place in two zones", ["lb", "appa", "appb", "dba", "low"], WAYS + ["copy1", "copy2"], [
        beat("The load balancer stands in the public subnets, and it uses the two copies.", None, ["lb"], [("in_a", "req"), ("in_b", "req", 800)], [("lb", "in two public subnets", "mint")], off=["copy1", "copy2", "db_b"]),
        beat("Each copy goes out to the internet through the NAT gateway of its own zone.", "Each copy goes out to the internet through the nat gateway of its own zone.", ["appa", "appb"], [], [("a", "way out: zone a", "sand"), ("b", "way out: zone b", "sand")], off=["copy1", "copy2", "db_b"]),
        beat("The app talks to one database, and this one is in zone a.", None, ["dba"], [("db_a", "req")], [("low", "one database", "sand")], off=["copy1", "copy2", "db_b"]),
        beat("Each change also goes to the standby in zone b.", None, ["dbb"], [("copy1", "mine"), ("copy2", "mine", 900)], [("low", "the same data in two zones", "mint")], (), ("dbb",), off=["db_b"]),
    ], ("insight", "Key idea", "A route makes a subnet public. Its name does not.")),

    step("Locks for messages, policies for rights", ["lb", "appa", "appb", "dba", "dbb", "bucket"], ["in_a", "in_b", "db_a"], [
        beat("The lock of the load balancer lets all in, but only on port 443.", "The lock of the load balancer lets all in, but only on port four hundred and forty-three.", ["lb"], [], [("lb", "443 from all", "sand")]),
        beat("The lock of the app lets only the load balancer in.", None, ["appa", "appb"], [("in_a", "req"), ("in_b", "req", 700)], [("a", "only the balancer", "sand"), ("b", "only the balancer", "sand")]),
        beat("The lock of the database lets only the app in.", None, ["dba"], [("db_a", "req")], [("mid", "5432 from the app", "sand")]),
        beat("And a policy lets the report program list one bucket and read its files.", None, ["bucket"], [], [("mid", "policy: list and read one bucket", "mint")]),
    ], ("tip", "Do this", "Begin with nothing open, and add only what each part needs.")),

    step("The network costs money when nobody uses it", ["lb", "appa", "appb", "kate"], ["in_a", "in_b"], [
        beat("At night no request comes, but the load balancer still counts each hour.", None, ["lb"], [], [("lb", "16.20 dollars in 30 days", "sand")]),
        beat("The two NAT gateways and the public addresses count each hour too.", "The two nat gateways and the public addresses count each hour too.", ["appa", "appb"], [], [("a", "way out: 32.40", "sand"), ("b", "way out: 32.40", "sand")]),
        beat("A budget sends an email to Kate, but this email stops nothing.", None, ["kate"], [], [("low", "email: near your budget", "danger"), ("mid", "95.40 dollars", "danger")]),
        beat("After a test, she deletes the parts, and only this stops the bill.", None, ["kate"], [], [("mid", "no more cost", "mint"), ("low", "nothing is left", "mint"), ("a", "way out: deleted", "mint"), ("b", "way out: deleted", "mint"), ("lb", "balancer: deleted", "mint")], (), (), ("lb", "appa", "appb"), off=["in_a", "in_b"]),
    ], ("warn", "The limit", "Example prices for US East. Servers, disks and the database are not in them.")),

    step("Zone a is lost, and the app is open", NET + ["low"], WAYS + ["copy1", "copy2"], [
        beat("Zone a loses its power again, with one copy and the database.", None, ["appa", "dba"], [], [("a", "no power", "danger")], (), off=["in_a", "db_a", "copy1", "copy2", "db_b"]),
        beat("The load balancer gets no answer from zone a, so it uses only zone b.", None, ["lb"], [("in_b", "req")], [("lb", "after about one minute", "sand")], ("appa", "dba"), off=["in_a", "db_a", "copy1", "copy2", "db_b"]),
        beat("The standby has the same data, and it becomes the database.", None, ["dbb"], [("db_b", "req")], [("low", "after one to two minutes", "sand")], ("appa", "dba"), off=["in_a", "db_a", "copy1", "copy2"]),
        beat("Then the doctor opens the patient file, and it comes from zone b.", None, ["appb"], [("in_b", "req"), ("db_b", "req", 900), ("db_b", "back", 1900, "back"), ("in_b", "back", 2700, "back")], [("b", "the app is open", "mint")], ("appa", "dba"), off=["in_a", "db_a", "copy1", "copy2"]),
    ], ("insight", "Key idea", "If some hours closed are no problem, one zone and a good backup are enough.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The load balancer is at the top. Zone a with one copy of the app and the database is at the left. "
           "Zone b with the second copy and the standby is at the right. Kate with her laptop is at the bottom.",
    "legend": [["a request", "req"], ["an answer", "back"], ["a change of data", "mine"]],
    "view": {"wide": [-285, -212, 570, 432], "phone": [-207, -190, 414, 380]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
