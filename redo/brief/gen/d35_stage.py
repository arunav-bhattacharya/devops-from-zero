"""The lesson diagram of d35, "Terraform on a real cloud": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d35_stage.py      writes redo/content/stage/d35.stage.json (only the object `stage`)

The map is near the one of d13, the same places in each step:
  centre         the door of AWS: it checks each request
  left, front    Peter with his laptop
  right, back    the bucket with the invoices
  left, back     who comes from outside: the stranger (parts 1, 3), the job on GitHub (parts 2 and 4 to 8)
  right, front   the state, from part 4 on

The night guard of the film is not in the diagram. The facts: redo/brief/runs/d35 and the notes of d35.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d35.stage.json"
THIEF = {"role": "person", "cut": "short", "hair": "#4A4E57", "shirt": "#5D626C", "legs": "#3C4049", "skin": "mid", "wears": "hoodie", "glasses": "sun", "hold": "laptop", "face": "right"}
AT = {"back_left": {"at": [-8, 0], "phone": [-6, 0]}, "front_right": {"at": [8, 0], "phone": [6, 0]}}
THINGS = {
    "aws": {"kind": "Gate", "at": [0, 0], "phone": [0, 0], "name": "AWS", "opts": {"state": "closed"}},
    "peter": {"kind": "Person", "at": [0, -8], "phone": [0, -6], "name": "Peter", "opts": person("Peter", hold="laptop")},
    "bucket": {"kind": "Cabinet", "at": [0, 8], "phone": [0, 6], "name": "Invoices", "tag": "over"},
    "thief": {"kind": "Person", **AT["back_left"], "name": "Stranger", "tag": "over", "opts": THIEF},
    "job": {"kind": "Server", **AT["back_left"], "name": "GitHub job", "tag": "over", "opts": {"units": 2, "a": 48, "mat": "purple"}},
    "state": {"kind": "Ledger", **AT["front_right"], "name": "State"},
}
LINKS = {"sign": ["peter", "aws"], "steal": ["thief", "aws"], "ask": ["job", "aws"], "store": ["aws", "bucket"], "book": ["aws", "state"]}
SLOTS = {
    "peter": {"wide": [-190, 128], "phone": [-120, 130]},
    "state": {"wide": [190, 128], "phone": [120, 130]},
    "back": {"wide": [-180, -138], "phone": [-116, -118]},
    "bucket": {"wide": [180, -138], "phone": [116, -118]},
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
ALL = ["aws", "peter", "job", "bucket", "state"]
FOUR = ["sign", "ask", "store", "book"]
STEPS = [
    step("Two changes by hand open a bucket", ["aws", "peter", "thief", "bucket"], ["sign", "steal", "store"], [
        beat("Somebody turns the block off, and writes a rule for everybody.", None, ["bucket"], [], [("bucket", "block off, all may read", "danger")], ("peter", "thief"), off=["sign", "steal"], aws=OPEN),
        beat("A stranger asks for an invoice, and AWS gives it.", "A stranger asks for an invoice, and A W S gives it.", ["thief"], [("steal", "req"), ("store", "req", 700)], [("back", "reads each invoice", "danger")], ("peter",), off=["sign"], aws=OPEN),
        beat("In his files, Peter finds no line about this bucket.", None, ["peter"], [], [("peter", "git log: nothing", "sand")], off=["sign"], aws=OPEN),
        beat("He turns the block on again, and the door is closed.", None, ["aws"], [("sign", "req")], [("bucket", "block on", "mint"), ("back", "forbidden", "mint")], aws=SHUT),
    ], ("warn", "The trap", "What stands in no file, no review and no plan can see.")),

    step("Terraform compares, and somebody starts it", ["aws", "peter", "job", "bucket"], ["sign", "ask", "store"], [
        beat("The files of Peter say which settings the bucket must have.", None, ["peter"], [], [("peter", "the files: closed", "sand")], ("job",), off=["ask"], aws=OPEN),
        beat("With terraform plan, he compares them with the real bucket.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "the real settings", "sand")], ("job",), off=["ask"], aws=OPEN),
        beat("With terraform apply, he makes the bucket equal to the files.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "as the files say", "mint")], ("job",), off=["ask"], aws=OPEN),
        beat("Later, a job on GitHub does the same work for him.", None, ["job"], [("ask", "req")], [("back", "the same files", "sand")], aws=OPEN),
    ], ("insight", "Key idea", "Terraform never looks by itself. A person or a job must start it.")),

    step("A new bucket, closed by the code", ["aws", "peter", "thief", "bucket"], ["sign", "steal", "store"], [
        beat("Peter signs in, and his terminal gets temporary keys.", None, ["peter"], [("sign", "back", 0, "back")], [("peter", "user/peter", "mint")], ("thief", "bucket"), off=["steal", "store"], aws=OPEN),
        beat("Terraform makes the bucket, with its block and its versions.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "4 added", "mint")], ("thief",), off=["steal"], aws=OPEN),
        beat("He puts one practice invoice into the bucket.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "2207.txt", "sand")], ("thief",), off=["steal"], aws=OPEN),
        beat("A stranger asks for the same file, and gets the answer 403.", "A stranger asks for the same file, and gets the answer four oh three.", ["thief"], [("steal", "req"), ("steal", "msg", 900, "back")], [("back", "403 Forbidden", "mint")], aws=SHUT),
    ], ("tip", "Do this", "Test the refusal too, not only the right way.")),

    step("One state for the laptop and the job", ALL, FOUR, [
        beat("The state lies on the laptop, so the job does not know the bucket.", None, ["job"], [], [("back", "wants to build it again", "danger"), ("peter", "terraform.tfstate", "sand")], ("state",), off=["ask", "store", "book"]),
        beat("Peter makes a second bucket, and copies the state into it.", None, ["state"], [("sign", "req"), ("book", "req", 700)], [("state", "init -migrate-state", "mint"), ("peter", "a copy, and yes", "sand"), ("back", "can read it now", "mint")], off=["ask", "store"], aws=OPEN),
        beat("His next run puts a lock beside the state.", None, ["state"], [("sign", "req"), ("book", "req", 700)], [("state", "invoices.tfstate.tflock", "sand")], off=["ask", "store"], aws=OPEN),
        beat("The job finds this lock, stops, and changes nothing.", None, ["job"], [("ask", "req"), ("ask", "msg", 900, "back")], [("back", "state lock: stop", "danger")], off=["store"], aws=OPEN),
    ], ("insight", "Key idea", "One state for all, and one writer at a time.")),

    step("The job borrows a role with a pass", ALL, FOUR, [
        beat("GitHub gives the job a signed pass, with its repository on it.", None, ["job"], [], [("back", "teashop/invoices", "sand")], ("peter",), off=["ask", "store", "book"]),
        beat("AWS compares the pass with the trust policy of the role.", "A W S compares the pass with the trust policy of the role.", ["aws"], [("ask", "req")], [("low", "trust policy: equal", "mint")], ("peter",), off=["store", "book"]),
        beat("The job gets temporary keys for this role, and they end after one hour.", None, ["job"], [("ask", "back", 0, "back")], [("back", "keys for one hour", "mint")], ("peter",), off=["store", "book"], aws=OPEN),
        beat("With the role for the plan, it reads the settings and no invoice.", None, ["bucket"], [("ask", "req"), ("store", "req", 700)], [("bucket", "settings yes, files no", "mint")], ("peter",), off=["book"], aws=OPEN),
    ], ("warn", "The trap", "Strangers get real passes too. The repository in the policy keeps them out.")),

    step("Check, plan, and then a second yes", ALL, FOUR, [
        beat("The scan and the test read only the files, so they need no cloud.", None, ["job"], [], [("back", "scan and test: green", "mint")], ("bucket", "state"), off=["ask", "store", "book"]),
        beat("Then the job makes a plan, and the reviewer reads it.", None, ["job"], [("ask", "req"), ("store", "req", 700)], [("back", "1 to add", "sand")], off=["book"], aws=OPEN),
        beat("After the merge, the job waits until a second person says yes.", None, ["job"], [], [("back", "waits for a yes", "sand")], off=["ask", "store", "book"], aws=SHUT),
        beat("The apply changes the bucket, and writes the state.", None, ["bucket", "state"], [("ask", "req"), ("store", "req", 700), ("book", "req", 700)], [("back", "a yes, then apply", "mint"), ("bucket", "1 added", "mint"), ("state", "new state", "mint")], aws=OPEN),
    ], ("tip", "Do this", "Put the cheap checks first. They need no sign-in.")),

    step("The night job finds the open door", ALL, FOUR, [
        beat("On the website, Peter turns the four switches off, as a test.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "block off", "danger")], ("job", "state"), off=["ask", "book"], aws=OPEN),
        beat("At night, the job compares the real bucket with the files.", None, ["job"], [("ask", "req"), ("store", "req", 700)], [("back", "exit code 2", "danger")], aws=OPEN),
        beat("The job turns red, and Peter gets an email.", None, ["peter"], [], [("peter", "email: night failed", "sand")], off=["ask", "store", "book"], aws=OPEN),
        beat("He reads the plan, and the next apply turns the block on.", None, ["bucket"], [("ask", "req"), ("store", "req", 700)], [("bucket", "1 changed: block on", "mint"), ("back", "apply", "mint")], aws=OPEN),
    ], ("warn", "The trap", "A plan does not see a rule or a bucket that stands in no file.")),

    step("How much of this do you need?", ALL, FOUR, [
        beat("Alone, you need only your laptop and a private bucket for the state.", None, ["peter", "state"], [("sign", "req"), ("book", "req", 700)], [("peter", "one person", "sand")], ("job",), off=["ask", "store"], aws=OPEN),
        beat("With a second person, the job on GitHub does the apply.", None, ["job"], [("ask", "req"), ("store", "req", 700)], [("back", "two or more people", "sand")], aws=OPEN),
        beat("At the end of a test, empty the bucket before you destroy it.", None, ["bucket"], [("sign", "req"), ("store", "req", 700)], [("bucket", "empty it first", "sand")], ("job",), off=["ask", "book"], aws=OPEN),
        beat("For real invoices, let Terraform refuse to destroy the bucket.", None, ["bucket"], [], [("bucket", "prevent_destroy", "mint")], ("job",), off=["ask", "book"], aws=SHUT),
    ], ("tip", "Do this", "Look at one bucket today. All four switches must be on.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The door of AWS is in the middle. Peter is in front at the left, and the job on GitHub or a stranger is behind him. "
           "The bucket with the invoices is at the back on the right, and the state is in front on the right.",
    "legend": [["a request", "req"], ["keys come back", "back"], ["a refusal", "msg"]],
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
