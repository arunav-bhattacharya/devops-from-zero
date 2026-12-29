"""The lesson diagram of d13, "An AWS account with no stored key": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d13_stage.py      writes redo/content/stage/d13.stage.json (only the object `stage`)

The map, the same places in each step:
  centre         IAM, the door of AWS: it checks each request
  left, front    Kate with her laptop
  right, back    the bucket with the reports
  left, back     who must not come in, or only in rare cases: the stranger, the root user in the safe, an old tool
  right, front   what runs: the servers of the strangers (part 1), the budget (part 2), the script (from part 5 on)

The hotel of the film is not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d13.stage.json"
THIEF = {"role": "person", "cut": "short", "hair": "#4A4E57", "shirt": "#5D626C", "legs": "#3C4049", "skin": "mid", "wears": "hoodie", "glasses": "sun", "hold": "laptop", "face": "right"}
AT = {"back_left": {"at": [-8, 0], "phone": [-5, 0]}, "front_right": {"at": [8, 0], "phone": [5, 0]}}
THINGS = {
    "iam": {"kind": "Gate", "at": [0, 0], "phone": [0, 0], "name": "IAM", "opts": {"state": "closed"}},
    "kate": {"kind": "Person", "at": [0, -8], "phone": [0, -5], "name": "Kate", "opts": person("Kate", hold="laptop")},
    "bucket": {"kind": "Cabinet", "at": [0, 8], "phone": [0, 5], "name": "Bucket", "tag": "over"},
    "thief": {"kind": "Person", **AT["back_left"], "name": "Stranger", "tag": "over", "opts": THIEF},
    "root": {"kind": "Vault", **AT["back_left"], "name": "Root user", "tag": "over"},
    "tool": {"kind": "Tool", **AT["back_left"], "name": "Old tool", "tag": "over"},
    "servers": {"kind": "Server", **AT["front_right"], "name": "Servers", "opts": {"units": 3, "a": 48, "mat": "purple"}},
    "budget": {"kind": "Bell", **AT["front_right"], "name": "Budget"},
    "script": {"kind": "Form", **AT["front_right"], "name": "report.sh"},
}
LINKS = {"sign": ["kate", "iam"], "steal": ["thief", "iam"], "start": ["iam", "servers"], "store": ["iam", "bucket"], "ask": ["script", "iam"], "old": ["tool", "iam"]}
SLOTS = {
    "kate": {"wide": [-190, 128], "phone": [-120, 130]},
    "right": {"wide": [190, 128], "phone": [120, 130]},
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
STEPS = [
    step("A copied key opens the door", ["iam", "kate", "thief", "servers"], ["steal", "start"], [
        beat("Kate puts a script on a public page, and an access key is in it.", None, ["kate"], [], [("kate", "key in line 4", "danger")], ("servers",), off=["start"]),
        beat("A stranger copies the key, and the door of AWS opens for it.", None, ["thief"], [("steal", "req")], [("back", "the same key", "danger")], ("servers",), off=["start"], iam=OPEN),
        beat("Then forty servers start, in regions that Kate never opens.", None, ["servers"], [("start", "req")], [("right", "forty servers", "danger")], iam=OPEN),
        beat("Kate deletes the key, and the door stays closed for each copy.", None, ["iam"], [], [("kate", "key deleted", "mint"), ("back", "the copy is dead", "mint"), ("right", "delete these too", "danger")], off=["start"], iam=SHUT),
    ], ("warn", "The trap", "A new place for the script does not help. The copies still work.")),

    step("Root goes into the safe", ["iam", "kate", "root", "budget"], ["sign"], [
        beat("A new account begins with the root user, who can do all things.", None, ["root"], [], [("back", "no list stops it", "danger")], ("kate", "budget"), off=["sign"]),
        beat("Kate gives it a second proof and no key, and puts it into the safe.", None, ["root"], [], [("back", "second proof, no key", "mint")], ("budget",), off=["sign"]),
        beat("A budget sends her an email, but it can come twelve hours late.", None, ["budget"], [], [("right", "an alarm, not a brake", "sand")], off=["sign"]),
        beat("For each day, she makes a normal user with the name kate.", None, ["kate"], [("sign", "req")], [("kate", "user: kate", "mint")], iam=OPEN),
    ], ("tip", "Do this", "Register two second proofs. If you lose one, you still have the other.")),

    step("The terminal gets temporary keys", ["iam", "kate", "root", "budget"], ["sign"], [
        beat("Kate types aws login, and the browser opens.", "Kate types A W S login, and the browser opens.", ["kate"], [("sign", "req")], [("kate", "aws login", "sand")], ("root", "budget")),
        beat("AWS checks her password and her second proof.", "A W S checks her password and her second proof.", ["iam"], [], [("low", "password and second proof", "sand")], ("root", "budget"), iam=OPEN),
        beat("Temporary keys come back, and each one ends after fifteen minutes.", None, ["kate"], [("sign", "back", 0, "back")], [("kate", "keys for 15 minutes", "mint")], ("root", "budget"), iam=OPEN),
        beat("New ones come alone, and after twelve hours at most she signs in again.", None, ["kate"], [], [("low", "12 hours at most", "sand")], ("root", "budget"), iam=SHUT),
    ], ("insight", "Key idea", "An old key in the settings wins over your sign-in. Look at it with aws configure list.")),

    step("The bucket is closed, and one link opens one file", ["iam", "kate", "bucket"], ["sign", "store", "steal"], [
        beat("Kate makes a bucket for the reports, and it is closed for the internet.", None, ["bucket"], [("sign", "req"), ("store", "req", 800)], [("bucket", "closed", "mint")], off=["steal"], iam=OPEN),
        beat("She copies the report into it two times, and the bucket keeps the two.", None, ["bucket"], [("sign", "req"), ("store", "req", 800)], [("bucket", "two versions", "sand")], off=["steal"], iam=OPEN),
        beat("A signed link opens this one file for five minutes.", None, ["bucket"], [("store", "back", 0, "back")], [("bucket", "300 seconds", "sand"), ("low", "a link with a signature", "mint")], off=["steal"], iam=OPEN),
        beat("The same address with no signature gets the answer 403.", "The same address with no signature gets the answer four oh three.", ["iam"], [("steal", "req")], [("back", "403", "danger"), ("low", "no signature", "danger")], (), ("thief",), iam=SHUT),
    ], ("tip", "Do this", "Keep the time of a link short. It works for each person who has it.")),

    step("The role reads, and it cannot delete", ["iam", "kate", "bucket", "script"], ["ask", "store"], [
        beat("The policy has two lines: see the list of files, and read a file.", None, ["iam"], [], [("low", "policy: list and read", "sand")], ("kate",)),
        beat("The script asks for the role, and the trust policy says yes.", None, ["script"], [("ask", "req")], [("right", "take report-reader", "sand")], ("kate",), iam=OPEN),
        beat("It gets temporary keys back, and they end after one hour.", None, ["script"], [("ask", "back", 0, "back")], [("right", "keys for 1 hour", "mint")], ("kate",), iam=OPEN),
        beat("With these keys it can read the report, but a delete is refused.", None, ["iam"], [("ask", "req"), ("store", "req", 800)], [("bucket", "read: yes", "mint"), ("low", "delete: access denied", "danger")], ("kate",), iam=SHUT),
    ], ("insight", "Key idea", "What no line of the policy allows, AWS refuses.")),

    step("The script has a name in place of a key", ["iam", "kate", "bucket", "script"], ["ask", "store", "steal"], [
        beat("Line four of the script has only a name now: report-reader.", None, ["script"], [], [("right", "line 4: a name", "mint")], ("kate",), off=["steal"]),
        beat("The script asks for the report, and the bucket sends it back.", None, ["bucket"], [("ask", "req"), ("store", "req", 800), ("store", "back", 1700, "back"), ("ask", "back", 2500, "back")], [("bucket", "1520 appointments", "mint")], ("kate",), off=["steal"], iam=OPEN),
        beat("A stranger copies the script, but the name opens no door.", None, ["thief"], [("steal", "req")], [("back", "a name, no key", "mint")], ("kate",), ("thief",), iam=SHUT),
        beat("At the end, Kate deletes each old version, and then the bucket.", None, ["kate"], [], [("bucket", "deleted", "mint"), ("kate", "all versions first", "sand")], (), (), ("bucket", "thief"), off=["steal", "store"]),
    ], ("warn", "The trap", "A bucket with old versions is not empty, even when its list is empty.")),

    step("Who needs a way in?", ["iam", "kate", "script"], ["sign", "ask", "old"], [
        beat("A person signs in, and gets keys that end.", None, ["kate"], [("sign", "req")], [("kate", "sign in", "mint")], ("script",), off=["old"], iam=OPEN),
        beat("A program takes a role, on a server in AWS or on GitHub.", None, ["script"], [("ask", "req")], [("right", "take a role", "mint")], off=["old"], iam=OPEN),
        beat("An old tool can need a stored key, so give it few rights.", None, ["tool"], [("old", "req")], [("back", "a key, few rights", "sand")], (), ("tool",), iam=OPEN),
        beat("Look for stored keys in your projects, and delete those that nobody needs.", None, ["kate"], [], [("low", "search for AKIA", "danger")], iam=SHUT),
    ], ("tip", "Do this", "Search the old commits of your repositories too.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. In the middle is IAM, the door of AWS. Kate with her laptop is at the left in front, and the bucket with the reports is at the right behind. "
           "At the left behind stands who must not come in, and at the right in front is what runs, for example the script.",
    "legend": [["a request", "req"], ["an answer", "back"]],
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
