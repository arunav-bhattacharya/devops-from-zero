"""The lesson diagram of d06, "Users, permissions and services": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d06_stage.py      writes redo/content/stage/d06.stage.json (only the object `stage`); then run d06.py

The map is a square on one point, the same places in each step:
  left     Victor at his laptop
  top      the thing that starts the job: sudo, or a signal, or systemd
  right    the program that runs, with the name of its user
  bottom   the file that the program writes
  middle   the paper of the step: the log file, the three blocks of letters, the service file, the journal
The way: Victor, starter, program, file. Victor also reads or repairs the file directly.

The theatre belongs to the film only. All numbers come from redo/brief/runs/d06. Places: see d20_stage.py and d05_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d06.stage.json"
THINGS = {
    "victor": {"kind": "Person", "at": [-7, -7], "phone": [-6, -6], "name": "Victor", "opts": person("Victor", hold="laptop")},
    "sudo": {"kind": "Key", "at": [-7, 7], "phone": [-6, 6], "name": "sudo", "tag": "over"},
    "signal": {"kind": "Bell", "at": [-7, 7], "phone": [-6, 6], "name": "kill", "tag": "over"},
    "systemd": {"kind": "Server", "at": [-7, 7], "phone": [-6, 6], "name": "systemd", "tag": "over", "opts": {"units": 2}},
    "job": {"kind": "App", "at": [7, 7], "phone": [6, 6], "name": "sales-report"},
    "file": {"kind": "Docs", "at": [7, -7], "phone": [6, -6], "name": "Report of December"},
    "paper": {"kind": "Form", "at": [0, 0], "phone": [0, 0], "name": "Log file", "tag": "over", "opts": {"rows": [{}, {}, {}]}},
}
LINKS = {"ask": ["victor", "sudo"], "run": ["sudo", "job"], "knock": ["victor", "signal"], "stop": ["signal", "job"], "order": ["victor", "systemd"], "start": ["systemd", "job"],
         "write": ["job", "file"], "fix": ["victor", "file"]}
SLOTS = {
    "victor": {"wide": [-196, 86], "phone": [-150, 92]},
    "top": {"wide": [0, -160], "phone": [0, -150]},
    "right": {"wide": [196, 78], "phone": [158, 80]},
    "file": {"wide": [0, 178], "phone": [0, 164]},
    "mid": {"wide": [0, 62], "phone": [-14, 56]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), add=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def rows(*r):
    return {"rows": [{"label": x.strip("!+"), **({"mark": "bad"} if x.endswith("!") else {"mark": "ok"} if x.endswith("+") else {})} for x in r]}


LETTERS = {"name": "Three blocks", **rows("owner", "group", "others")}
STEPS = [
    step("Nine nights with one error", ["victor", "sudo", "job", "file", "paper"], ["ask", "run", "write"], [
        beat("On the first of the month, Victor starts the report with sudo.", None,
             ["victor"], [("ask", "mine"), ("run", "mine", 1200)], [("victor", "December 1", "sand"), ("right", "runs as root", "danger")]),
        beat("The program makes a new file, and this file belongs to root.", None,
             ["file"], [("write", "mine")], [("file", "owner: root", "danger")]),
        beat("Each night, the job runs as the user report, and it cannot write.", None,
             ["job"], [("write", "msg")], [("victor", "December 1 to 9", "sand"), ("right", "runs as report", "sand"), ("file", "permission denied", "danger")], off=["ask", "run"]),
        beat("The error goes into a log file that nobody reads.", None,
             ["paper"], [], [("mid", "nine errors", "danger")], off=["ask", "run"], paper=rows("!", "!", "!")),
    ], ("warn", "The trap", "The website shows the old file, with no error.")),

    step("One command, three possible users", ["victor", "sudo", "job"], ["ask", "run"], [
        beat("Victor signs in as victor, a normal user with few rights.", None,
             ["victor"], [], [("victor", "user 1001", "sand")]),
        beat("With sudo in front, one command runs as root, the user with all rights.", None,
             ["sudo"], [("ask", "mine"), ("run", "mine", 1200)], [("top", "one command", "sand"), ("right", "runs as root", "danger")]),
        beat("With the option -u and a name, it runs as this user.", "With the option minus u and a name, it runs as this user.",
             ["job"], [("ask", "mine"), ("run", "mine", 1200)], [("top", "sudo -u report", "mint"), ("right", "runs as report", "mint")]),
    ], ("insight", "Key idea", "Each program runs as one user.")),

    step("The first block that fits", ["victor", "job", "file", "paper"], ["write", "fix"], [
        beat("The job wants to write, and Linux reads the three blocks of the file.", None,
             ["job"], [("write", "msg")], [("right", "user: report", "sand"), ("file", "owner: root", "danger")], off=["fix"]),
        beat("The user report is not the owner, and it is not in the group root.", None,
             ["paper"], [], [("mid", "only read", "danger")], off=["fix"], paper=rows("owner", "group", "others!")),
        beat("So Victor gives the file back to report with the command chown.", None,
             ["file"], [("fix", "req")], [("victor", "chown", "violet"), ("file", "owner: report", "mint")], off=["write"]),
        beat("Now the first block fits, and the job writes 828 books.", "Now the first block fits, and the job writes eight hundred and twenty-eight books.",
             ["file"], [("write", "mine")], [("mid", "read, write", "mint"), ("file", "828 books", "mint")], off=["fix"], paper=rows("owner+", "group", "others")),
    ], ("tip", "Do this", "Repair the owner. Do not open the file for all users."), paper=LETTERS),

    step("Ask first, then end it", ["victor", "signal", "job", "file"], ["knock", "stop", "write"], [
        beat("A program that runs is a process, with a number and a user.", None,
             ["job"], [("write", "mine")], [("right", "a number, a user", "sand"), ("file", "grows slowly", "sand")], off=["knock", "stop"]),
        beat("The command kill sends a signal, and the process can clean up first.", None,
             ["signal"], [("knock", "msg"), ("stop", "msg", 1200)], [("top", "please stop", "mint"), ("file", "the half file is gone", "mint")], off=["write"]),
        beat("With kill -9, Linux ends the process directly, and the half file stays.", "With kill minus nine, Linux ends the process directly, and the half file stays.",
             ["signal"], [("knock", "msg"), ("stop", "msg", 1200)], [("top", "kill -9", "danger"), ("right", "exit code 137", "danger"), ("file", "the half file stays", "danger")], off=["write"]),
    ], ("tip", "Do this", "Use kill first. Use kill -9 only when nothing else helps."), job={"name": "year-report"}, file={"name": "Half file"}),

    step("The user stands in a file", ["victor", "systemd", "job", "file", "paper"], ["order", "start", "write"], [
        beat("The service file says what runs, and with which user.", None,
             ["paper"], [], [("mid", "User=report", "violet")]),
        beat("The timer gives the time, and systemd starts the job each night.", None,
             ["systemd"], [("start", "mine")], [("top", "each night at 23:30", "sand"), ("right", "runs as report", "mint")]),
        beat("Victor can also start it by hand, with an order to systemd.", None,
             ["victor"], [("order", "req"), ("start", "mine", 1400)], [("victor", "systemctl start", "violet")]),
        beat("In the two cases, the new file belongs to report.", None,
             ["file"], [("write", "mine")], [("file", "owner: report", "mint")]),
    ], ("insight", "Key idea", "The file decides the user, not the hand that starts the job."), paper={"name": "Service file", **rows("program", "user", "time")}),

    step("A bad night leaves a line", ["victor", "systemd", "job", "file", "paper"], ["order", "start", "write"], [
        beat("The job fails one time, because its file has the wrong owner again.", None,
             ["job"], [("start", "mine"), ("write", "msg", 1200)], [("file", "owner: root", "danger")]),
        beat("systemd writes the reason into its log, the journal.", None,
             ["paper"], [], [("mid", "denied", "danger")], paper=rows("start", "error!", "failed!")),
        beat("Victor asks for the services that failed, and he sees the name.", None,
             ["victor"], [("order", "req")], [("victor", "systemctl --failed", "violet"), ("top", "sales-report: failed", "danger")]),
        beat("If the owner is correct, he asks two more questions: disk and port.", None,
             ["systemd"], [("order", "req")], [("victor", "df and ss", "violet"), ("top", "disk 88% full, port 80 used", "sand"), ("mid", "other error", "sand"), ("file", "owner: report", "mint")]),
    ], ("warn", "The limit", "The journal does not call you. An alarm must do this."), paper={"name": "Journal", **rows("start", "", "")}),

    step("When, dos and don’ts", ["victor", "systemd", "job", "file"], ["order", "start", "write"], [
        beat("For one start, Victor uses sudo with the name of the correct user.", None,
             ["victor"], [], [("victor", "sudo -u report", "sand")], off=["order", "start"]),
        beat("A job for other people gets a service and a user of its own.", None,
             ["systemd"], [("start", "mine")], [("top", "service and timer", "mint"), ("right", "runs as report", "mint")], off=["order"]),
        beat("On the first of January, he starts it through systemd, and the owner is correct.", None,
             ["file"], [("order", "req"), ("start", "mine", 1200), ("write", "mine", 2400)], [("victor", "systemctl start", "violet"), ("file", "owner: report", "mint")]),
    ], ("tip", "Do this", "Run ls -l on the files that your job writes."), file={"name": "Report of January"}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Victor with his laptop is at the left. The thing that starts the job is at the top: sudo, a signal or systemd. "
           "The program is at the right, and the file that it writes is at the bottom. In the middle stands one paper: a log, the permissions or the service file.",
    "legend": [["a program works", "mine"], ["an error or a signal", "msg"], ["an order", "req"]],
    "view": {"wide": [-275, -180, 550, 382], "phone": [-218, -170, 436, 358]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
