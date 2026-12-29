"""The lesson diagram of d80, "Functions and queues": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d80_stage.py      writes redo/content/stage/d80.stage.json (only the object `stage`)

The map, the same places in each step. Order page, mail program, worker and queue are the corners of a square:
  back           Ingrid, and right of her the order page
  right          the mail program
  middle, front  the worker, and at the same place the function (parts 7 and 8)
  left           the queue, and in front of it the queue for failed messages
  right, front   the list of the sent numbers
  far right      Peter, only in part 6, because the alarm calls him

The restaurant of the film is not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d80.stage.json"
INGRID = {"role": "customer", "cut": "short", "hair": "#A4583A", "shirt": "#8A8458", "wears": "shirt", "skin": "light", "legs": "#4A4A50", "face": "right", "hold": "phone"}
THINGS = {
    "ingrid": {"kind": "Person", "at": [-12, 4], "phone": [-9, 3], "name": "Ingrid", "tag": "over", "opts": INGRID},
    "page": {"kind": "Server", "at": [-4, 4], "phone": [-3, 3], "name": "Order page", "tag": "over", "opts": {"units": 2}},
    "mail": {"kind": "PostBox", "at": [4, 4], "phone": [3, 3], "name": "Mail program", "tag": "over", "opts": {}},
    "queue": {"kind": "LetterTray", "at": [-4, -4], "phone": [-3, -3], "name": "Queue", "opts": {"letters": 0}},
    "worker": {"kind": "App", "at": [4, -4], "phone": [3, -3], "name": "Worker", "opts": {}},
    "function": {"kind": "App", "at": [4, -4], "phone": [3, -3], "name": "Function", "opts": {"mat": "green"}},
    "failed": {"kind": "LetterTray", "at": [-4, -11], "phone": [-3, -8], "name": "Failed", "opts": {"letters": 0, "mat": "orange"}},
    "peter": {"kind": "Person", "at": [11, 4], "phone": [8, 3], "name": "Peter", "opts": person("Peter", face="left", hold="phone")},
    "list": {"kind": "Ledger", "at": [12, -4], "phone": [9, -3], "name": "List", "opts": {"rows": 0}},
}
LINKS = {"order": ["ingrid", "page"], "call": ["page", "mail"], "put": ["page", "queue"], "take": ["queue", "worker"], "send": ["worker", "mail"], "side": ["queue", "failed"], "look": ["worker", "list"],
         "ftake": ["queue", "function"], "fsend": ["function", "mail"], "flook": ["function", "list"]}
SLOTS = {
    "back": {"wide": [30, -152], "phone": [24, -134]},
    "right": {"wide": [160, -96], "phone": [104, -92]},
    "left": {"wide": [-200, -20], "phone": [-126, -32]},
    "front": {"wide": [40, 172], "phone": [0, 156]},
    "low": {"wide": [-180, 172], "phone": [-116, 130]},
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


N = lambda k: {"letters": k}
DIRECT = ["ingrid", "page", "mail"]
MAIN = ["ingrid", "page", "mail", "queue", "worker"]
WAY = ["order", "put", "take", "send"]
WORK = ["mail", "queue", "worker"]
STEPS = [
    step("The email is down, and the shop says error", DIRECT, ["order", "call"], [
        beat("Ingrid orders tea, and the page takes her money.", None, ["page"], [("order", "req")], [("back", "order 4711: paid", "mint")], ("mail",)),
        beat("Then the page calls the mail program, but no answer comes.", None, ["mail"], [("call", "req")], [("right", "down", "danger")]),
        beat("So the page says error, and the good payment looks bad too.", None, ["page"], [("order", "back", 0, "back")], [("back", "answer 500", "danger"), ("right", "down", "danger")]),
        beat("Ingrid clicks again, and the shop takes the money a second time.", None, ["ingrid"], [("order", "req")], [("back", "order 4712: paid", "danger"), ("right", "up again", "mint")], ("mail",)),
    ], ("insight", "Key idea", "One small job at the end made the full order look bad.")),

    step("Payment now, email later", DIRECT, ["order", "call"], [
        beat("The payment must be ready before Ingrid gets her answer.", None, ["page"], [("order", "req")], [("back", "now: payment, tea", "mint")], ("mail",)),
        beat("The email can come one minute later, and nobody has a problem.", None, ["mail"], [], [("right", "later: email", "sand")]),
        beat("But this direct call works only when both programs run at one moment.", None, ["page", "mail"], [("call", "req")], [("right", "both at one moment", "danger")]),
    ], ("tip", "Do this", "Ask for each job: does the answer change when this job fails?")),

    step("The page leaves a message and goes on", MAIN, WAY, [
        beat("The page puts a small message into the queue.", None, ["queue"], [("order", "req"), ("put", "req", 800)], [("left", "order 4711", "sand")], ("mail", "worker"), queue=N(1)),
        beat("Ingrid gets her thank you, also while the mail program is down.", None, ["ingrid"], [("order", "back", 0, "back")], [("back", "answer 200", "mint"), ("right", "down", "danger")], ("worker",)),
        beat("Later, the mail program is up, and the worker takes the message.", None, ["worker"], [("take", "req")], [("right", "up again", "mint")], ("ingrid",)),
        beat("It sends the email first, and then it deletes the message.", None, ["mail"], [("send", "req")], [("right", "1 email", "mint"), ("left", "0 messages", "mint")], ("ingrid",), queue=N(0)),
    ], ("insight", "Key idea", "The page needs the queue, but it does not need the mail program.")),

    step("The worker dies, and the message comes back", WORK, ["take", "send"], [
        beat("The worker takes the message, and the queue only hides it.", None, ["queue"], [("take", "req")], [("left", "hidden for 10 s", "sand")], queue=N(1)),
        beat("The email goes out, but the worker dies before the delete.", None, ["worker"], [("send", "req")], [("right", "1 email", "mint"), ("front", "no word: done", "danger")]),
        beat("After ten seconds, the queue shows the same message again.", None, ["queue"], [], [("left", "try 2", "sand")]),
        beat("The next worker takes it, and a second email goes out.", None, ["mail"], [("take", "req"), ("send", "req", 800)], [("right", "2 emails", "danger"), ("left", "0 messages", "sand"), ("front", "done", "mint")], queue=N(0)),
    ], ("warn", "The trap", "The queue cannot see if the worker died before the email or after it.")),

    step("A list makes the second try harmless", WORK + ["list"], ["take", "send", "look"], [
        beat("This worker looks into a list first, and 4711 is not there.", "This worker looks into a list first, and forty-seven eleven is not there.", ["list"], [("take", "req"), ("look", "req", 800)], [("front", "4711: not there", "sand")], queue=N(1)),
        beat("It sends the email, writes 4711 into the list, and then it dies.", "It sends the email, writes forty-seven eleven into the list, and then it dies.", ["worker"], [("send", "req"), ("look", "req", 800)], [("right", "1 email", "mint"), ("front", "4711: sent", "mint")], list={"rows": 1}, queue=N(1)),
        beat("The message comes back, and a new worker finds the number.", None, ["list"], [("take", "req"), ("look", "back", 800, "back")], [("left", "try 2", "sand"), ("front", "4711: is there", "mint")], list={"rows": 1}, queue=N(1)),
        beat("It sends nothing, and only deletes the message.", None, ["queue"], [], [("left", "0 messages", "mint"), ("right", "still 1 email", "mint")], list={"rows": 1}, queue=N(0)),
    ], ("tip", "Do this", "Use a number that belongs to the order, and not to the try.")),

    step("A bad message leaves the circle", WORK + ["failed", "peter"], ["take", "send", "side"], [
        beat("The address of Otto has no at sign, so the email fails.", None, ["mail"], [("take", "req"), ("send", "req", 800)], [("right", "address refused", "danger")], ("failed", "peter"), queue=N(1)),
        beat("The message comes back, and it fails again and again.", None, ["queue"], [("take", "req")], [("left", "try 1, 2, 3", "danger")], ("failed", "peter"), queue=N(1)),
        beat("After three tries, the queue moves it to the side.", None, ["failed"], [("side", "req")], [("left", "0 messages", "mint"), ("low", "1 failed message", "sand")], ("peter",), queue=N(0), failed={"letters": 1, "mat": "orange"}),
        beat("An alarm calls Peter, who reads the message and repairs the address.", None, ["peter"], [], [("low", "1 failed message", "sand"), ("right", "alarm: more than 0", "mint")], ("mail", "worker"), queue=N(0), failed={"letters": 1, "mat": "orange"}),
    ], ("warn", "The trap", "A queue for failed messages that nobody reads is only a slower way to lose work.")),

    step("The cloud starts the function for a message", ["mail", "queue", "function", "list"], ["ftake", "fsend", "flook"], [
        beat("No message is there, so no program runs, and nobody pays for one.", None, ["queue"], [], [("left", "0 messages", "sand"), ("front", "no function runs", "sand")], ("function",), queue=N(0), list={"rows": 1}),
        beat("A message comes, and the cloud starts the function for it.", None, ["function"], [("ftake", "req")], [("left", "1 message", "sand"), ("front", "cold start", "sand")], queue=N(1), list={"rows": 1}),
        beat("The function looks into the same list, and sends the email.", None, ["mail"], [("flook", "req"), ("fsend", "req", 800)], [("right", "email sent", "mint")], queue=N(1), list={"rows": 2}),
        beat("It ends well, so the cloud deletes the message.", None, ["queue"], [], [("left", "0 messages", "mint"), ("front", "ready for the next", "sand")], queue=N(0), list={"rows": 2}),
    ], ("insight", "Key idea", "The cloud takes and deletes. Only the work in the middle is your code.")),

    step("Pay for the work, or pay for the waiting", ["mail", "queue", "function"], ["ftake", "fsend"], [
        beat("Nine thousand emails in a month cost about two cents with a function.", None, ["function"], [("ftake", "req"), ("fsend", "req", 800)], [("front", "function: $0.02", "mint")], queue=N(1)),
        beat("A small server costs about seven dollars, also when it only waits.", None, ["worker"], [], [("front", "server: $7", "sand")], ("queue", "mail"), ("worker",), ("function",), ["ftake", "fsend"], queue=N(0)),
        beat("For work that never stops, the function costs forty-three dollars.", None, ["function"], [("ftake", "req"), ("fsend", "req", 800)], [("front", "function: $43", "danger")], (), ("function",), ("worker",), queue=N(3)),
    ], ("tip", "Do this", "Find one call to a second program in your app, and ask if this work can wait.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. At the back stand Ingrid and the order page. At the right is the mail program. At the left is the queue, and in front of it a second queue for failed messages. "
           "In front stands the worker, and beside it its list of sent numbers. In one step, Peter stands at the far right.",
    "legend": [["a request or a message", "req"], ["an answer", "back"]],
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
