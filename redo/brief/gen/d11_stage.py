"""The lesson diagram of d11, "HTTPS and the server in front": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d11_stage.py      writes redo/content/stage/d11.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Edith, the customer, with her phone
  middle         nginx, the server in front. The clipboard on it is the certificate that it shows: the name and the end date
  right          copy 1 (outer) and copy 2 (inner) of the payment app. Before copy 2 exists, its place is empty
  below left     the disk of the server: the certificate file, with its own end date
  below right    Emma with her laptop, who asks at the door and gives commands. In step 2: the authority

The receptionist of the film is not in the diagram. All dates and numbers come from redo/brief/runs/d11.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d11.stage.json"

EDITH = {"role": "customer", "cut": "bob", "hair": "#D9DBDF", "shirt": "#8E7FA8", "wears": "cardigan", "skin": "light", "face": "right", "hold": "phone"}
EMMA = {"role": "engineer", "cut": "long", "hair": "#8A5A36", "shirt": "#5E86B8", "wears": "jumper", "skin": "light", "face": "left", "hold": "laptop"}
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
LINK = ["edith", "one", "two", "disk", "emma", "auth"]
ALL = POST + LINK

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "nginx", "opts": {"on": "plan"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-5, 3]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "edith": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Edith", "opts": EDITH},
    "two": {"kind": "App", "at": [-2, 10], "phone": [-5, 9], "name": "Copy 2", "tag": "over"},
    "one": {"kind": "App", "at": [2, 13], "phone": [0, 10], "name": "Copy 1"},
    "disk": {"kind": "Form", "at": [1, -11], "phone": [1, -10], "name": "File on the disk", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "emma": {"kind": "Person", "at": [11, -1], "phone": [10, -1], "name": "Emma", "opts": EMMA},
    "auth": {"kind": "ServiceDesk", "at": [11, -1], "phone": [10, -1], "name": "Authority"},
}
LINKS = {
    "edith": ["edith", "pl", "both"], "one": ["pd", "one", "both"], "two": ["pc", "two", "both"], "disk": ["disk", "p1"], "emma": ["p2", "emma", "both"], "auth": ["auth", "p2"],
}
SLOTS = {
    "edith": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "one": {"wide": [210, 20], "phone": [140, 27]},
    "disk": {"wide": [-140, 194], "phone": [-126, 190]},
    "emma": {"wide": [140, 194], "phone": [126, 190]},
}
OLD = {"rows": [{"label": "name", "mark": "ok"}, {"label": "30 Nov", "mark": "bad"}]}
NEXT = {"rows": [{"label": "name", "mark": "ok"}, {"label": "30 Mar", "mark": "ok"}]}   # the renewal of 30 December, 90 days
NEW = {"rows": [{"label": "name", "mark": "ok"}, {"label": "29 Jan", "mark": "ok"}]}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], dim=list(dim))
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    hide = set(hide) | ({"auth"} if "auth" not in hide and "emma" not in hide else set())
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in LINK if i in hide}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Not private", [
        beat("Edith opens the payment page, and nginx shows its certificate.", "Edith opens the payment page, and engine X shows its certificate.",
             ["edith"], [("edith", "req"), ("edith", "mine", 1300, "back")]),
        beat("Its last day was 30 November, so the phone shows a red page.", "Its last day was the thirtieth of November, so the phone shows a red page.",
             ["post"], [], [("post", "ended last night", "danger"), ("edith", "not private", "danger")]),
        beat("A new file came to the disk thirty days ago, and it is good.", None,
             ["disk"], [], [("disk", "good, but not loaded", "sand")]),
        beat("Emma asks the server with curl, and gets the same error as Edith.", None,
             ["emma"], [("emma", "req", 0, "back"), ("emma", "mine", 1300)], [("emma", "the date is over", "danger")]),
    ], ("warn", "The trap", "A good file on the disk is not a good certificate at the door."),
        hide=["two"], post=OLD, disk=NEW),

    step("A text that nobody else can read", [
        beat("The phone and nginx each pick a secret, and send only a result of it.", "The phone and engine X each pick a secret, and send only a result of it.",
             ["edith"], [("edith", "msg"), ("edith", "msg", 1300, "back")], [("edith", "own secret", "violet"), ("post", "own secret", "violet")]),
        beat("From the two results, both calculate the same secret number.", None,
             ["post"], [], [("edith", "the same number", "mint"), ("post", "the same number", "mint")]),
        beat("With this number, they encrypt each message, also the bank number of a customer.", None,
             ["edith"], [("edith", "req"), ("edith", "back", 1300, "back")], [("edith", "encrypted", "mint")]),
        beat("But the phone does not know yet who is at the other end.", None,
             ["post"], [], [("post", "who is this?", "sand")]),
    ], ("insight", "Key idea", "A stranger on the way sees the two results, but not the secret number."),
        hide=["two", "emma", "auth"], post=OLD, disk=NEW),

    step("What HTTPS proves", [
        beat("An authority checks who controls the name, and signs the certificate.", None,
             ["auth"], [("auth", "mine")], [("emma", "it signs", "violet")]),
        beat("The phone of Edith has a list of authorities that it trusts.", None,
             ["edith"], [("edith", "mine", 0, "back")], [("edith", "authority: yes", "mint")]),
        beat("The phone also checks the name and the date, and here the date is over.", None,
             ["post"], [], [("post", "name yes, date no", "danger")]),
        beat("One no is enough, so the phone sends no request for the bill.", None,
             ["edith"], [], [("edith", "no request goes out", "sand")]),
    ], ("insight", "Key idea", "A certificate proves the name. It does not prove that the owner is honest."),
        hide=["two", "emma"], post=OLD, disk=NEW),

    step("The date at the door", [
        beat("Emma asks nginx for its certificate, like a browser.", "Emma asks engine X for its certificate, like a browser.",
             ["emma"], [("emma", "req", 0, "back"), ("emma", "mine", 1300)], [("post", "30 November", "danger")]),
        beat("Then she reads the file on the disk, and it has a different date.", None,
             ["disk"], [], [("disk", "29 January", "mint")]),
        beat("The check of the team read only this file, so it was always green.", None,
             ["disk"], [], [("disk", "the old check looks here", "sand")]),
        beat("Two dates mean one thing: nginx did not load the new file.", "Two dates mean one thing: engine X did not load the new file.",
             ["post"], [], [("post", "the old date", "danger"), ("disk", "the new date", "mint")]),
    ], ("tip", "Do this", "Ask the server for the date. The file can be newer than the door."),
        hide=["two"], post=OLD, disk=NEW),

    step("Load the new certificate", [
        beat("nginx read the old file at its start, and it kept this copy in memory.", "Engine X read the old file at its start, and it kept this copy in memory.",
             ["post"], [], [("post", "the copy in memory", "sand")]),
        beat("Emma sends the reload, and nginx reads the new file from the disk.", "Emma sends the reload, and engine X reads the new file from the disk.",
             ["disk"], [("emma", "msg", 0, "back"), ("disk", "mine", 1300)], [("emma", "nginx -s reload", "violet")]),
        beat("Now the door has the new date, and the page is open for Edith.", None,
             ["post"], [("edith", "req"), ("edith", "mine", 1300, "back")], [("post", "29 January", "mint"), ("edith", "the page opens", "mint")], post=NEW),
        beat("The new check asks the door, and warns fourteen days before the end.", None,
             ["emma"], [("emma", "req", 0, "back"), ("emma", "mine", 1300)], [("emma", "the check asks the door", "mint")]),
    ], ("insight", "Key idea", "A renewal is ready only when the server loaded the new file."),
        hide=["two"], post=OLD, disk=NEW),

    step("One server in front", [
        beat("nginx opens the envelope of Edith, and gives the request to the app.", "Engine X opens the envelope of Edith, and gives the request to the app.",
             ["one"], [("edith", "req"), ("one", "msg", 1300)], [("post", "reverse proxy", "violet")]),
        beat("The app writes the bill, and nginx sends it back to Edith.", "The app writes the bill, and engine X sends it back to Edith.",
             ["edith"], [("one", "back", 0, "back"), ("edith", "back", 1300, "back")], [("edith", "200, the bill", "mint")]),
        beat("Then Emma stops the app for a new version, and nobody is behind nginx.", "Then Emma stops the app for a new version, and nobody is behind engine X.",
             ["one"], [("emma", "msg", 0, "back")], [("emma", "stops the app", "sand")], ["one"]),
        beat("The certificate is good, but Edith gets 502, bad gateway.", "The certificate is good, but Edith gets five hundred and two, bad gateway.",
             ["edith"], [("edith", "req"), ("edith", "back", 1300, "back")], [("edith", "502 bad gateway", "danger")], ["one"]),
    ], ("warn", "The trap", "The server in front can be well, and the app behind it can be gone."),
        hide=["two"], post=NEW, disk=NEW),

    step("Two copies", [
        beat("Emma starts copy 2, and writes the two copies into the settings.", "Emma starts copy two, and writes the two copies into the settings.",
             ["two"], [("emma", "msg", 0, "back")], [("post", "a list with two copies", "sand")]),
        beat("nginx gives one request to copy 1, and the next one to copy 2.", "Engine X gives one request to copy one, and the next one to copy two.",
             ["post"], [("one", "msg"), ("two", "msg", 1300)], [("post", "load balancer", "violet")]),
        beat("When copy 1 stops, nginx gets no connection and takes copy 2.", "When copy one stops, engine X gets no connection and takes copy two.",
             ["two"], [("two", "msg", 900), ("two", "back", 2000, "back")], [("post", "copy 1 is silent", "sand"), ("edith", "200, the bill", "mint")], ["one"]),
        beat("But nginx does not repeat a payment that a copy already got.", "But engine X does not repeat a payment that a copy already got.",
             ["post"], [], [("post", "no second payment", "mint"), ("edith", "502 bad gateway", "danger")], ["one"]),
    ], ("insight", "Key idea", "Two copies cover a stop between two requests, not in the middle of a payment."),
        post=NEW, disk=NEW),

    step("When, dos and don’ts", [
        beat("On the next renewal, the timer brings a new file to the disk.", None,
             ["disk"], [], [("disk", "good until 30 March", "mint")], disk=NEXT),
        beat("The script does the reload too, so nginx has the new date at once.", "The script does the reload too, so engine X has the new date at once.",
             ["post"], [("disk", "mine")], [("post", "loaded", "mint")], post=NEXT),
        beat("The check of Emma asks the door each night, from a different computer.", None,
             ["emma"], [("emma", "req", 0, "back"), ("emma", "mine", 1300)], [("emma", "more than 14 days", "mint")]),
        beat("Edith pays her bill, and she does not see any of this work.", None,
             ["edith"], [("edith", "req"), ("two", "msg", 1100), ("edith", "back", 2400, "back")], [("edith", "bill paid", "mint")]),
    ], ("tip", "Do this", "Read the end date at the door of your own site today."),
        post=NEW, disk=NEW),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Edith with her phone is at the left. nginx is in the middle and holds its certificate, a list with a name "
           "and a date. The two copies of the payment app are at the right. Below are the certificate file on the disk and Emma with her laptop.",
    "legend": [["a request", "req"], ["a certificate", "mine"], ["to the app, or a command", "msg"], ["an answer", "back"]],
    "view": {"wide": [-275, -136, 550, 348], "phone": [-207, -170, 414, 380]},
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
