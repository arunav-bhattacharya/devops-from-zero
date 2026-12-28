"""The lesson diagram of d30, "Java in a container: fast builds and a memory limit": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d30_stage.py      writes redo/content/stage/d30.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Daniel, who types the commands
  middle         Docker on the laptop
  right          the build cache (inner) and the image cloudbird (outer)
  below          the container with Java, and Linux, which counts its memory and stops it at the limit

The truck and the bridge of the film are not in the diagram. The results come from redo/brief/runs/d30. Places: as in d29_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d30.stage.json"
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "daniel", "cache", "image", "box", "linux"]
LINK = ["daniel", "cache", "image", "box", "linux"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Docker", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "daniel": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Daniel", "opts": person("Daniel")},
    "cache": {"kind": "Cabinet", "at": [-2, 10], "phone": [-3, 8], "name": "Build cache", "tag": "over", "opts": {"mat": "green"}},
    "image": {"kind": "BigBox", "at": [2, 13], "phone": [0, 10], "name": "Image", "opts": {"label": 0}},
    "box": {"kind": "Container", "at": [1, -11], "phone": [1, -10], "name": "Container", "opts": {"mat": "blue"}},
    "linux": {"kind": "Gauge", "at": [11, -1], "phone": [10, -1], "name": "Linux", "opts": {"value": 0.1, "scale": 1.3}},
}
LINKS = {
    "daniel": ["daniel", "pl"], "cache": ["cache", "pc", "both"], "image": ["pd", "image", "both"], "box": ["p1", "box"], "linux": ["p2", "linux"],
}
SLOTS = {
    "daniel": {"wide": [-210, 40], "phone": [-140, 40]},
    "cache": {"wide": [112, -152], "phone": [92, -150]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "image": {"wide": [210, 20], "phone": [140, 27]},
    "box": {"wide": [-140, 194], "phone": [-126, 190]},
    "linux": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": {}, "links": {}, "beats": out, "callout": list(rule)}


OPEN, SHUT = {"open": 1}, {"open": 0}
V = lambda x: {"value": x}
STEPS = [
    step("No error in the log", [
        beat("Daniel starts the old image, with a limit of 512 MB.", "Daniel starts the old image, with a limit of five hundred twelve megabytes.",
             ["daniel"], [("daniel", "req"), ("image", "back", 700, "back"), ("box", "write", 1400)], [("box", "cloudbird:2.0", "sand")]),
        beat("Docker gives this limit to Linux, and Linux counts the memory.", None,
             ["linux"], [("linux", "msg")], [("linux", "limit: 512 MB", "sand")], linux=V(.2)),
        beat("Many people ask for a boarding pass, and the memory grows.", None,
             ["box", "linux"], [], [("box", "GET /pass 200", "mint")], linux=V(.8)),
        beat("Then the container stops, and its last line is a normal one.", None,
             ["box"], [], [("box", "stopped, no error", "danger")], linux=V(1)),
    ], ("warn", "The trap", "A log has only the lines that the app itself writes.")),

    step("Heap and limit", [
        beat("The start line gives Java a heap of up to 1 GB.", "The start line gives Java a heap of up to one gigabyte.",
             ["box"], [("box", "write")], [("box", "heap: up to 1 GB", "sand")], linux=V(.1)),
        beat("Linux has a different number for the full container: 512 MB.", "Linux has a different number for the full container: five hundred twelve megabytes.",
             ["linux"], [("linux", "msg")], [("linux", "limit: 512 MB", "sand")]),
        beat("Java sees a lot of free space, so old pictures stay.", None,
             ["box"], [], [("box", "no hurry to clean up", "sand")], linux=V(.6)),
        beat("Linux also counts the memory beside the heap, and the limit comes first.", None,
             ["linux"], [], [("linux", "over the limit", "danger")], linux=V(1)),
    ], ("insight", "Key idea", "The heap is only a part of the memory that Linux counts.")),

    step("Exit code 137", [
        beat("At the limit, Linux sends signal 9 to Java: a message that means stop now.", "At the limit, Linux sends signal nine to Java: a message that means stop now.",
             ["linux", "box"], [], [("linux", "signal 9", "danger"), ("box", "stopped", "danger")], linux=V(1)),
        beat("Docker keeps the end of the container: 137, and OOMKilled is true.", "Docker keeps the end of the container: one hundred thirty-seven, and O O M killed is true.",
             ["post"], [], [("post", "137, OOMKilled true", "violet")]),
        beat("Daniel asks for it with docker inspect.", None,
             ["daniel"], [("daniel", "req")], []),
        beat("After a new start, the proof is gone, and the answer is false.", None,
             ["box"], [("box", "write")], [("box", "new start", "sand"), ("post", "0, OOMKilled false", "danger"), ("linux", "limit: 512 MB", "sand")], linux=V(.1)),
    ], ("tip", "Do this", "Look at the exit code before the container starts again.")),

    step("The correct memory line", [
        beat("With no option, Java reads the limit and takes one quarter.", None,
             ["box"], [("linux", "msg"), ("box", "write", 900)], [("linux", "limit: 512 MB", "sand"), ("box", "heap: up to 128 MB", "sand")], linux=V(.1)),
        beat("Daniel sets 75 percent, and the heap gets 384 MB.", "Daniel sets seventy-five percent, and the heap gets three hundred eighty-four megabytes.",
             ["daniel", "box"], [("daniel", "req"), ("box", "write", 900)], [("box", "heap: up to 384 MB", "mint")]),
        beat("128 MB stay free for the other memory of Java.", "One hundred twenty-eight megabytes stay free for the other memory of Java.",
             ["linux"], [], [("linux", "128 MB beside the heap", "mint")], linux=V(.75)),
        beat("With 100 percent, nothing stays free, and Linux stops the container.", "With one hundred percent, nothing stays free, and Linux stops the container.",
             ["linux"], [], [("box", "100 percent: 137", "danger"), ("linux", "over the limit", "danger")], linux=V(1)),
    ], ("insight", "Key idea", "Give Java a part of the limit, not a fixed size.")),

    step("A build that remembers", [
        beat("Daniel changes one word in the code, and builds the image.", None,
             ["daniel"], [("daniel", "req")], [("daniel", "one new word", "sand")]),
        beat("The old build begins from zero, and gets Gradle from the internet again.", None,
             ["post"], [("image", "write", 700)], [("post", "begins from zero", "danger")]),
        beat("The build cache keeps finished work, with a code for its inputs.", None,
             ["cache"], [("cache", "back", 0, "back")], [("cache", "finished work", "mint")], cache=OPEN),
        beat("When the inputs are the same, Gradle takes the result from there.", None,
             ["cache"], [("cache", "back")], [("post", "FROM-CACHE", "mint")]),
    ], ("insight", "Key idea", "A new CI machine has an empty cache. An action brings it back.")),

    step("A small image in two stages", [
        beat("The first stage has all tools of Java, and makes the jar file.", None,
             ["post"], [("cache", "back")], [("post", "stage 1: JDK, Gradle", "sand")], cache=OPEN),
        beat("The second stage begins again, with only the part that runs Java.", None,
             ["post"], [], [("post", "stage 2: JRE", "violet")], cache=SHUT),
        beat("It takes the jar file, and becomes the image.", None,
             ["image"], [("image", "write")], [("image", "cloudbird:2.1", "mint")]),
        beat("The image has 341 MB. The old one has 674 MB.", "The image has three hundred forty-one megabytes. The old one has six hundred seventy-four megabytes.",
             ["image"], [], [("image", "341 MB", "mint")]),
    ], ("tip", "Do this", "Leave the JDK in the first stage. The server only runs the app.")),

    step("The same load, and when you need this", [
        beat("The new image starts with the same limit and gets the same load.", None,
             ["box"], [("daniel", "req"), ("image", "back", 700, "back"), ("box", "write", 1400)], [("box", "cloudbird:2.1", "mint")], linux=V(.3)),
        beat("Java cleans up in time, and all 300 passes arrive.", "Java cleans up in time, and all three hundred passes arrive.",
             ["box", "linux"], [], [("box", "300 passes", "mint"), ("linux", "under the limit", "mint")], linux=V(.78)),
        beat("If the heap itself is too small, the log has an OutOfMemoryError.", "If the heap itself is too small, the log has an out of memory error.",
             ["box"], [], [("box", "OutOfMemoryError", "danger")]),
        beat("A small service needs no option, because a quarter is enough.", None,
             ["box"], [], [("box", "no option: a quarter", "sand")], linux=V(.3)),
    ], ("tip", "Do this", "Ask your own container for its largest heap, and compare it with the limit.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Daniel is at the left, and Docker is on the laptop in the middle. The build cache and the image "
           "are at the right. The container with Java and Linux, which counts the memory, are below.",
    "legend": [["a command", "req"], ["read or take", "back"], ["the limit", "msg"], ["make or start", "write"]],
    "view": {"wide": [-275, -172, 550, 384], "phone": [-207, -186, 414, 396]},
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
