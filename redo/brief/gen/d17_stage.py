"""The stage of lesson d17, "Your first container": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d17_stage.py      writes redo/content/stage/d17.stage.json (only the object `stage`)

The film tells the story (videos/story/d17/STORYBOARD.md). The stage shows where each part is and what moves between the parts.
The caravan belongs to the film only.

The map is a square on one point, the same places in each step:
  left     Nina with her laptop
  top      the container
  right    the image (in step 1: a customer of the shop)
  bottom   the server, or the registry Docker Hub in the step about docker run
  middle   the bin for removed containers

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis. The outputs are measured (redo/brief/runs/d17).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d17.stage.json"
THINGS = {
    "nina": {"kind": "Person", "at": [-7, -7], "phone": [-5, -5], "name": "Nina", "opts": person("Nina", hold="laptop")},
    "box": {"kind": "Container", "at": [-7, 7], "phone": [-5, 5], "name": "Container", "tag": "over", "opts": {"mat": "blue"}},
    "image": {"kind": "BigBox", "at": [7, 7], "phone": [5, 5], "name": "Image", "opts": {"label": 0}},
    "server": {"kind": "Server", "at": [7, -7], "phone": [5, -5], "name": "Server", "opts": {"units": 2, "a": 56}},
    "hub": {"kind": "Server", "at": [7, -7], "phone": [5, -5], "name": "Docker Hub", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "guest": {"kind": "Person", "at": [7, 7], "phone": [5, 5], "name": "Customer", "opts": person("Alice", face="left", hold="phone")},
    "bin": {"kind": "Bin", "at": [0, 0], "phone": [0, 0], "name": "Removed"},
}
LINKS = {"copy": ["nina", "server"], "cmd": ["nina", "box"], "start": ["image", "box"], "pull": ["hub", "image"], "ship": ["image", "server"], "visit": ["guest", "server"]}
SLOTS = {
    "nina": {"wide": [-196, 86], "phone": [-140, 86]},
    "box": {"wide": [0, -160], "phone": [0, -140]},
    "image": {"wide": [196, 88], "phone": [140, 86]},
    "low": {"wide": [0, 220], "phone": [0, 192]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), add=(), remove=(), off=(), **sets):
    b = {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
         "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Same code, other Python", ["nina", "server", "guest"], ["copy", "visit"], [
        beat("The shop works on the laptop of Nina, and all tests are green.", None,
             ["nina"], [], [("nina", "Python 3.14", "mint")]),
        beat("She copies the file of the shop to the server.", None,
             ["server"], [("copy", "mine")], [("nina", "Python 3.14", "mint")]),
        beat("But the server starts it with its own Python, and this Python is older.", None,
             ["server"], [], [("low", "Python 3.10", "sand")]),
        beat("The old Python does not know the name UTC, so the shop ends with an error.", "The old Python does not know the name U T C, so the shop ends with an error.",
             ["server"], [("copy", "back", 0, "back")], [("low", "cannot import name 'UTC'", "danger"), ("image", "the shop is closed", "danger")]),
    ], ("insight", "Key idea", "A program needs more than its code. It also needs the right Python and its files.")),

    step("What a container is", ["nina", "image", "box", "server"], ["start"], [
        beat("An image is a packed copy of files: a small Linux, Python and libraries.", None,
             ["image"], [], [("image", "it does not change", "violet")]),
        beat("Docker makes a container from it, and starts one program in the container.", None,
             ["box"], [("start", "msg")], [("image", "it does not change", "violet")]),
        beat("This program asks the kernel for each file, and the kernel shows only its own files.", None,
             ["box"], [], [("box", "own files, own Python", "mint")]),
        beat("The container has no kernel of its own, so it uses the kernel of the server.", None,
             ["server"], [], [("box", "own files, own Python", "mint"), ("low", "one kernel for all", "sand")]),
    ], ("insight", "Key idea", "A container is a process with walls, not a second computer.")),

    step("The first docker run", ["nina", "box", "image", "hub"], ["cmd", "start", "pull"], [
        beat("Nina asks Docker to run one line with the Python of the image.", None,
             ["nina"], [("cmd", "req")], [("nina", "docker run --rm", "sand")]),
        beat("The image is not on her laptop, so Docker gets it from Docker Hub.", None,
             ["hub"], [("pull", "mine")], [("low", "only the first time", "violet")]),
        beat("Then Docker makes a container, and the line runs in it.", None,
             ["box"], [("start", "msg")], [("box", "Python 3.10 or 3.14", "sand")]),
        beat("With 3.10 the error of the server comes, and with 3.14 the line works.", "With three ten the error of the server comes, and with three fourteen the line works.",
             ["nina"], [("cmd", "back", 0, "back")], [("nina", "found on her desk", "mint"), ("box", "3.10: error, 3.14: good", "mint")]),
    ], ("tip", "Do this", "Test your code with the Python of the server before you copy it there.")),

    step("Open a port", ["nina", "box", "image"], ["cmd", "start"], [
        beat("The web server nginx runs in the container, and it waits at port 80.", "The web server nginx runs in the container, and it waits at port eighty.",
             ["box"], [("start", "msg")], [("image", "nginx:1.28", "violet"), ("box", "port 80", "sand")]),
        beat("The container has its own network, so a request from the laptop does not come in.", None,
             ["box"], [], [("box", "port 80 is closed outside", "danger")], off=["cmd"]),
        beat("With the option -p, port 8080 of the laptop leads to port 80 in the container.", "With the option minus p, port eight thousand and eighty of the laptop leads to port eighty in the container.",
             ["box"], [], [("nina", "port 8080", "mint"), ("box", "8080 leads to 80", "mint")]),
        beat("Now a request goes in, and the page comes back.", None,
             ["nina"], [("cmd", "req"), ("cmd", "back", 1200, "back")], [("nina", "Welcome to nginx!", "mint"), ("box", "8080 leads to 80", "mint")]),
    ], ("insight", "Key idea", "Left is the port of your computer. Right is the port in the container.")),

    step("Look into it", ["nina", "box", "image"], ["cmd", "start"], [
        beat("The web server is in the background, so Docker keeps the lines that it prints.", None,
             ["box"], [], [("box", "the log of web", "sand")], off=["start"]),
        beat("Nina asks for the log, and she finds her request with the status 200.", "Nina asks for the log, and she finds her request with the status two hundred.",
             ["nina"], [("cmd", "back", 0, "back")], [("nina", "GET / 200", "mint"), ("box", "docker logs web", "sand")], off=["start"]),
        beat("With docker exec, she starts a second program in the same container.", None,
             ["box"], [("cmd", "req")], [("box", "docker exec web", "sand")], off=["start"]),
        beat("It finds Debian, a Linux that came with the image and is not on her Mac.", None,
             ["image"], [("start", "msg")], [("image", "Debian 13", "violet"), ("nina", "a Mac", "sand")]),
    ], ("warn", "The trap", "Do not repair a container with docker exec. The next one starts from the image again.")),

    step("Stop, start, remove", ["nina", "box", "image", "bin"], ["cmd", "start"], [
        beat("Nina stops the container, and its program ends with exit code 0.", "Nina stops the container, and its program ends with exit code zero.",
             ["box"], [("cmd", "req")], [("box", "Exited (0)", "sand")], off=["start"]),
        beat("The container is not gone, so docker start brings the same one back.", None,
             ["box"], [("cmd", "req")], [("box", "the same container", "mint")], off=["start"]),
        beat("After docker rm, the container is gone, with its log and its files.", None,
             ["bin"], [("cmd", "req")], [("box", "removed", "danger")], ("box",), off=["start"]),
        beat("The image is still there, and a new container starts clean.", None,
             ["image"], [("start", "msg")], [("image", "still here", "mint"), ("box", "new and clean", "mint")], box={"mat": "green"}),
    ], ("insight", "Key idea", "Stop ends the program. Remove deletes the container.")),

    step("When you need a container", ["nina", "box", "image", "server"], ["cmd", "start", "ship"], [
        beat("For a small script on one computer, a virtual environment is enough.", None,
             ["nina"], [], [("nina", "a script: no container", "sand")], ("box", "image", "server"), off=["cmd", "start", "ship"]),
        beat("When a program goes to a second computer, take a container.", None,
             ["box"], [("start", "msg")], [("nina", "code for a server", "sand"), ("box", "Python 3.14", "mint")], ("server",), off=["ship", "cmd"]),
        beat("The server gets the same image, and its own Python 3.10 does not matter any more.", "The server gets the same image, and its own Python three ten does not matter any more.",
             ["server"], [("ship", "mine")], [("low", "the same image", "mint"), ("box", "Python 3.14", "mint")], off=["cmd"]),
        beat("So the shop finds the same Python on the laptop and on the server.", None,
             ["nina", "server"], [], [("nina", "Python 3.14", "mint"), ("low", "Nailbox 0.9 is open", "mint"), ("box", "Python 3.14", "mint")], off=["cmd"]),
    ], ("tip", "Do this", "Use the same image for your test and for the server.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Nina with her laptop is at the left. The container is at the top, the image is at the right, "
           "and the server is at the bottom. In the first step, a customer is at the right. In one step, the registry Docker Hub is at the bottom. A bin for removed containers is in the middle of one step.",
    "legend": [["a command or a request", "req"], ["files", "mine"], ["an answer", "back"], ["a start", "msg"]],
    "view": {"wide": [-273, -180, 550, 420], "phone": [-205, -160, 414, 372]},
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
