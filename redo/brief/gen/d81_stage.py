"""The lesson diagram of d81, "Rights in the cloud": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d81_stage.py      writes redo/content/stage/d81.stage.json (only the object `stage`)

The map, the same places in each step:
  centre         the check of AWS: it looks at each request
  right, front   the script count-invoices
  right, back    the bucket with the invoices and the list
  left, back     the policy of the role, which the check reads
  left, front    Victor (parts 1 to 3 and 7, 8), or the request log (part 6)

The doctor of the film is not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d81.stage.json"
FRONT = {"at": [0, -8], "phone": [0, -5]}
THINGS = {
    "check": {"kind": "Gate", "at": [0, 0], "phone": [0, 0], "name": "Check", "opts": {"state": "closed"}},
    "victor": {"kind": "Person", **FRONT, "name": "Victor", "opts": person("Victor", hold="laptop")},
    "log": {"kind": "LogStand", **FRONT, "name": "Request log"},
    "bucket": {"kind": "Cabinet", "at": [0, 8], "phone": [0, 5], "name": "Bucket", "tag": "over"},
    "policy": {"kind": "Docs", "at": [-8, 0], "phone": [-5, 0], "name": "Policy", "tag": "over"},
    "script": {"kind": "Form", "at": [8, 0], "phone": [5, 0], "name": "Script"},
}
LINKS = {"give": ["victor", "check"], "write": ["check", "log"], "store": ["check", "bucket"], "ask": ["script", "check"], "read": ["policy", "check"]}
SLOTS = {
    "front": {"wide": [-190, 128], "phone": [-120, 130]},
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
ASK = [("ask", "req")]
THROUGH = [("ask", "req"), ("store", "req", 800)]
ANSWER = lambda ms: [("ask", "back", ms, "back")]
ALL = ["check", "victor", "bucket", "policy", "script"]
JOB = ["give", "store", "ask", "read"]
STEPS = [
    step("One order, and the bucket is empty", ["check", "bucket", "policy", "script"], ["store", "ask", "read"], [
        beat("In the night, the script asks the cloud to delete its own list.", None, ["script"], [], [("right", "delete lists", "mint")], ("policy",)),
        beat("One letter is missing, so the order now says: delete the full bucket.", None, ["script"], ASK, [("right", "delete everything", "danger")], ("policy",)),
        beat("The check looks into the policy, and there everything is allowed.", None, ["policy"], [("read", "req")], [("back", "all rights", "danger")]),
        beat("So the gate opens, and the invoices of a year go.", None, ["bucket"], THROUGH, [("bucket", "0 invoices", "danger")], check=OPEN),
    ], ("insight", "Key idea", "The wrong letter is small. The rights make the damage large.")),

    step("Who, may, do what, with which thing", ALL, JOB, [
        beat("Who? The script asks as a role with the name counter.", None, ["script"], ASK, [("right", "who: counter", "sand")], ("victor",)),
        beat("Do what, and with which thing? It wants to delete the list.", None, ["bucket"], [], [("bucket", "thing: the list", "sand"), ("low", "do what: delete", "sand")], ("victor",)),
        beat("May it? The answer stands only in the policy.", None, ["policy"], [("read", "req")], [("back", "may, or may not", "sand")], ("victor",)),
        beat("Victor gives this policy to the role, so the role is the who.", None, ["victor"], [("give", "req")], [("front", "a policy for counter", "mint")]),
    ], ("tip", "Do this", "Say a right as one sentence with four parts before you write it.")),

    step("The sentence becomes three lines", ALL, JOB, [
        beat("The line Effect says Allow, and this is the word may.", None, ["policy"], [], [("back", "Effect: Allow", "sand")], ("victor", "script")),
        beat("The line Action says what to do: here, delete a file.", None, ["policy"], [], [("back", "Action: delete", "sand")], ("victor", "script")),
        beat("The line Resource names the thing: the files in the folder lists.", None, ["bucket"], [], [("back", "Resource: lists/*", "sand"), ("bucket", "only lists", "mint")], ("victor", "script")),
        beat("A star alone at this place takes each thing in the account.", None, ["bucket"], [], [("back", "Resource: *", "danger"), ("bucket", "everything", "danger")], ("victor", "script")),
    ], ("warn", "The trap", "A bucket and its files have two different names. A wrong one shows no error until the request.")),

    step("No sentence means no", ALL, JOB, [
        beat("Victor takes the policy away, so the role has no sentence.", None, ["victor"], [("give", "req")], [("back", "no policy", "sand")], (), (), ("policy",), off=["read"]),
        beat("The role asks for the names of the invoices, and the check says no.", None, ["check"], ASK + ANSWER(1100), [("right", "access denied", "danger")], ("victor",), off=["read"], check=SHUT),
        beat("Then he writes one sentence: the role may list this bucket.", None, ["policy"], [("read", "req")], [("back", "may list", "mint")], (), ("policy",)),
        beat("The same question passes now, and twelve names come back.", None, ["bucket"], THROUGH + ANSWER(1900), [("right", "12 names", "mint")], ("victor",), check=OPEN),
    ], ("insight", "Key idea", "Nobody has to write a no. Without a yes, the answer is no.")),

    step("A written no wins", ["check", "bucket", "policy", "script"], ["store", "ask", "read"], [
        beat("The role gets two sentences: a yes for everything, and one no.", None, ["policy"], [], [("back", "a yes and a no", "sand")]),
        beat("The script wants to delete an invoice, and both sentences fit.", None, ["script"], ASK, [("right", "delete an invoice", "sand")]),
        beat("The check looks for a no first, and it finds one.", None, ["check"], [("read", "req")] + ANSWER(1100), [("low", "the no wins", "mint"), ("bucket", "12 invoices", "mint")], check=SHUT),
        beat("But a request for the list of users still gets a yes.", None, ["script"], ASK + ANSWER(1100), [("right", "show all users", "danger"), ("low", "answer: yes", "danger")], ("bucket",), check=OPEN),
    ], ("warn", "The trap", "A list of all dangers is never complete. So write down what the job needs.")),

    step("The log shows what the job needs", ["check", "bucket", "log", "script"], ["store", "ask", "write"], [
        beat("The good script runs one time, and each request comes into the log.", None, ["log"], [("ask", "req"), ("write", "req", 800)], [("front", "one line each", "sand")], check=OPEN),
        beat("It asks for names: this is the action list bucket.", None, ["bucket"], THROUGH, [("front", "ListBucket", "mint")], check=OPEN),
        beat("It writes its list: this is the action put object.", None, ["bucket"], THROUGH, [("front", "PutObject", "mint"), ("bucket", "the list comes", "sand")], check=OPEN),
        beat("It deletes this list: this is the action delete object.", None, ["bucket"], THROUGH, [("front", "DeleteObject", "mint"), ("bucket", "the list goes", "sand")], check=OPEN),
    ], ("tip", "Do this", "In a real account, switch on data events for the bucket. Without them, the log has no line for a file.")),

    step("The same wrong letter, and nothing is lost", ALL, JOB, [
        beat("Victor gives the role a short policy with three actions.", None, ["victor"], [("give", "req")], [("back", "3 actions", "mint")]),
        beat("Then he starts the script with the missing letter again.", None, ["script"], ASK, [("right", "delete everything", "danger")], ("victor",)),
        beat("The list goes, but the check refuses each of the twelve invoices.", None, ["check"], [("read", "req")] + ANSWER(1100), [("bucket", "12 invoices", "mint"), ("low", "12 times: denied", "mint")], ("victor",), check=SHUT),
        beat("The script ends with the code one, so somebody sees the fault.", None, ["script"], [], [("right", "exit code 1", "sand")], ("victor",), check=SHUT),
    ], ("insight", "Key idea", "A fault that is loud and small is better than one that is silent and large.")),

    step("More walls, and where to begin", ALL, JOB, [
        beat("The bucket keeps old versions now, so a delete only marks a file.", None, ["bucket"], [], [("bucket", "old versions stay", "mint")], ("script", "victor")),
        beat("A written no for the invoices comes back into the policy.", None, ["policy"], [("read", "req")], [("back", "no delete here", "mint")], ("script", "victor")),
        beat("Strict mode stops the script at a name that has no value.", None, ["script"], [], [("right", "set -u", "mint")], ("victor",)),
        beat("Begin with a role that can delete and runs alone at night.", None, ["script"], [], [("right", "cut this one first", "sand")], ("victor",)),
    ], ("tip", "Do this", "Look for a star at Action and a star at Resource in one policy today.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. In the middle is the check of AWS. The script is at the right in front, the bucket is at the right behind, and the policy is at the left behind. "
           "At the left in front stands Victor, or the request log.",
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
