"""Lesson d19, "A Dockerfile that builds in seconds": one part for each chapter of the film. Run: python3 redo/brief/gen/d19.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, python:3.13-slim) with the small copy of the shop in labs/nailbox-build.
The commands and the logs: brief/runs/d19/ (film, more, mount, task, boxes). The film: videos/story/d19.
The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d19_fig import F5, SLOW2, FAST2, FAST3
D = "https://docs.docker.com/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."

S1 = """Build one time, and read the time at the end of each line. The slow step is there, so you do not have to guess.

This is the first build of the small copy of Nailbox. We cut the lines of Docker itself:

```text
$ docker build -f Dockerfile.slow -t nailbox:slow .
 => [1/4] FROM docker.io/library/python:3.13-slim              0.0s
 => [2/4] WORKDIR /app                                         0.0s
 => [3/4] COPY . .                                             @C@
 => [4/4] RUN pip install -r requirements.txt                 @P@
```

How do you read such a line?

- `[4/4]` is the number of the step, and the number of all steps.
- After it stands the line of the Dockerfile.
- At the end is the time of this step.
- `CACHED` in front of the number means that Docker did not do the step. It used the result of an earlier build.

The base needs no time here, because the image is on the computer already. At the first time, Docker downloads it.

Docker shows only the last lines of a step while it runs, and it hides them at the end. To see the full output of `pip`, add `--progress=plain`.

The copy of the shop is small: three libraries, 83 MB. The eleven minutes of Ines are an example of a large app. The time is different in each project, but the line to look for is frequently the same: the install."""

S2 = """A Dockerfile is a list of steps. Five words are enough for most apps:

| Line | When it works | What it does |
|---|---|---|
| `FROM python:3.13-slim` | Build | Takes a finished image as the base |
| `WORKDIR /app` | Build | Makes the folder, and all lines after it use it |
| `COPY . .` | Build | Brings files from your folder into the image |
| `RUN pip install ...` | Build | Starts a command, and keeps the changed files |
| `CMD ["python", "app.py"]` | Start | Writes down the command for the container |

This is the first Dockerfile of Ines:

```dockerfile Dockerfile.slow:4
FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD ["python", "app.py"]
```

A step that changes files adds a layer. The lesson [Images, layers and versions](#d18) opens such layers. `docker history` shows their sizes. Here the install has 83 MB, and the page and the code have some kilobytes. `CMD` has 0 B, because it changes no file.

Each `RUN` sees only what the lines above it made. We put `RUN pip install` above `COPY`, and the build stopped:

```text
ERROR: Could not open requirements file: [Errno 2]
No such file or directory: 'requirements.txt'
```

`CMD` is only a default. A command after the name of the image replaces it: `docker run --rm nailbox:slow python --version` prints the version of Python and does not start the shop.

Write `CMD` with square brackets. Then your app gets the signal of `docker stop`, and it can stop in the correct way. Without brackets, a shell stands between Docker and the app. In our test, the app then did not get the signal, and Docker had to kill it: exit code 137 in place of 0."""

S3 = """The command has three parts that you type each time:

```bash
docker build -t nailbox:1.0 .
```

| Part | Meaning | Without it |
|---|---|---|
| `-t nailbox:1.0` | Name and version of the image | The image has only an ID |
| `.` | The build context: the folder of now | The build does not start |
| `-f Dockerfile.slow` | A Dockerfile with a different name | Docker takes the file `Dockerfile` |

The build does not happen in your terminal. A program of Docker, the builder, does it, and on a Mac this program is in a small Linux machine. So it cannot see your disk. It gets files only from the build context.

For this reason, `COPY` cannot take a file from outside of the folder. We tried `COPY ../nailbox/app.py .`, and the build stopped:

```text
ERROR: failed to build: failed to solve: ... "/nailbox/app.py": not found
```

Two answers help you here:

1. Give a higher folder as the context, and name the Dockerfile with `-f`: `docker build -f shop/Dockerfile .`
2. Copy the file into the folder before the build.

A finished build is not a tested app. Start a container from the image, and look at the page. Only then did Ines see the wrong word."""

S4 = """When a step is new, Docker does it again, and all steps after it. So the question for each line is: what makes it new?

| Line | It is new when | It is not new when |
|---|---|---|
| `FROM` | The base image is different | The same base |
| `COPY` | The content or the name of a file changed | Only the time of a file changed |
| `RUN` | The text of the line changed | There is a new version on the internet |

We tested the second line: `touch page.html` gives the file a new time, and the next build had `CACHED` on each step.

The third line surprises people. Docker does not know what a command does. It compares only the text. We built an image with `RUN date > /built.txt` two times, with five seconds between. The two images had the same time in the file. So `RUN pip install` with a cached result does not look for new versions, also after a year.

Why must the steps after a new step run too? This is the small example of the film as a real Dockerfile. The last line counts the words of the file, and writes the number into a second file:

```dockerfile Dockerfile:3
FROM python:3.13-slim
COPY words.txt .
RUN wc -w < words.txt > count.txt
```

| `words.txt` | The `COPY` step | The `RUN` step | `count.txt` |
|---|---|---|---|
| hammer saw drill | New | It runs | 3 |
| The same | `CACHED` | `CACHED` | 3 |
| hammer saw drill lamp | New | It runs again | 4 |

The text of the `RUN` line never changed. With its old result, `count.txt` still says 3, and this is wrong. Docker cannot know that `wc` reads the file, because it sees only the text of the line. So it does each later step again.

Now the slow file is clear. `COPY . .` takes the page, the code and the list. One changed letter in `page.html` makes this step new, and `pip install` comes after it:

```text
$ docker build -f Dockerfile.slow -t nailbox:slow .
 => CACHED [2/4] WORKDIR /app                                  0.0s
 => [3/4] COPY . .                                             @C2@
 => [4/4] RUN pip install -r requirements.txt                 @P2@
```"""

S5 = """Copy the list of libraries first, install, and copy the rest last. This is the complete file:

```dockerfile Dockerfile:3
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

After one changed word, the three steps before the last `COPY` are cached:

```text
$ docker build -t nailbox:1.0 .
 => CACHED [2/5] WORKDIR /app                                  0.0s
 => CACHED [3/5] COPY requirements.txt .                       0.0s
 => CACHED [4/5] RUN pip install -r requirements.txt           0.0s
 => [5/5] COPY . .                                             @C3@
```

The file `requirements.txt` comes in two times, and this is correct. The second time it is the same file.

The rule works for each language. Copy the files that name the libraries, install, and then copy the code:

| Language | Copy first | Then run |
|---|---|---|
| Python | `requirements.txt` | `pip install -r requirements.txt` |
| Node | `package.json`, `package-lock.json` | `npm ci` |
| Go | `go.mod`, `go.sum` | `go mod download` |

A new library still makes the install run, for all libraries in the list. Write exact versions there, such as `pillow==13.0.0`. Then a new build today and a new build in a year install the same versions of these libraries.

When you must have a full new build, for example for security updates of the base, use `docker build --pull --no-cache`. Do not use it each day, because then no step is fast."""

S6 = """`COPY . .` takes each file in the folder, also the hidden ones. So write a `.dockerignore` file before your first build:

```text .dockerignore
.git
.venv
.env
```

We looked into the image before and after this file:

```text
$ docker run --rm nailbox:1.0 cat .env
DB_PASSWORD=example
$ docker run --rm nailbox:1.1 cat .env
cat: .env: No such file or directory
```

| Name | What it is | Why it stays out |
|---|---|---|
| `.git` | The history of the code | Large, and it can have old secrets |
| `.venv` | Libraries for your computer | The image installs its own |
| `.env` | Passwords and settings | Each person with the image can read it |

The file also saves time. On the laptop of Ines, `.venv` made the last layer 34 MB large. Without it, the build after one changed word went from @F2@ to @F3@ seconds.

The old image still has the password. Delete it with `docker image rm`. If you sent it to a registry, change the password too, because others can have a copy. The lesson [An image that is ready for the world](#d22) shows how a build can use a secret and not keep it.

A file that `.dockerignore` names does not exist for `COPY`. If `COPY` stops with `not found` and the file is there, look into `.dockerignore`."""

S7 = """Write a Dockerfile for your own code, and take a finished image for the programs of others.

| You need | Use | Example |
|---|---|---|
| A finished program | Its image, no Dockerfile | `docker run redis:8.10.3` |
| A finished program with your own settings | Its image, and a mount for the file | nginx with your configuration |
| Your own app | A Dockerfile | Nailbox |

You meet the order of the steps in three places of your work:

- In a code review. Look for `COPY . .` above an install.
- In a pipeline that builds an image for each change. There, twenty people wait for the same slow step.
- In a file that a tool or an AI assistant wrote for you. It works, and it can still be slow.

Docker can also look at the file itself:

```text
$ docker build --check .
Check complete, no warnings found.
```

This check finds known faults, such as a `CMD` without brackets. It does not find a bad order, because the slow file is correct. We checked the slow file too, and it has no warning. So for the order, only you and the output of the build can help."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


SLOW = "docker build -f Dockerfile.slow -t nailbox:slow ."
RUN = "docker run -d --name nailbox -p 8000:8000 {}"
T1 = step("Find the slow line", 4,
    ["Open a terminal in the folder `labs/nailbox-build`, and run the box.",
     "Read the numbered lines, from `[1/4]` to `[4/4]`.",
     "Write down the line with the longest time."],
    "`[4/4] RUN pip install` has most of the time. The first build can be slower, because Docker downloads the base.",
    SLOW)
T2 = step("Look at the layers and the default command", 4,
    ["Run the first line of the box. It shows each layer with its size, the last step on top.",
     "Find the layer of `pip install`.",
     "Run the second line. A command after the name of the image replaces `CMD`.",
     "Run the last line, and find `CMD` in the settings of the image."],
    "The layer of `pip install` has 83 MB, or about 97 MB in a new installation of Docker, which counts the space on the disk. The second line prints `Python 3.13` and a small number. The last line prints `[\"python\",\"app.py\"]`.",
    "docker history nailbox:slow\ndocker run --rm nailbox:slow python --version\ndocker image inspect nailbox:slow --format '{{json .Config.Cmd}}'")
T3 = step("Start the image, then leave the build context", 5,
    ["Run the first three lines of the box, and read the page with care. `sleep 2` waits two seconds, because the shop does not answer directly after the start.",
     "Run the next line. It writes a small Dockerfile that wants a file from the folder `labs/nailbox`.",
     "Build it, and read the last line of the error.",
     "Run the last line. It deletes the small file."],
    "The page says `Tools for yuor home`. The build stops with `\"/nailbox/app.py\": not found`.",
    RUN.format("nailbox:slow") + "\nsleep 2; curl localhost:8000\ndocker rm -f nailbox\n"
    "printf 'FROM python:3.13-slim\\nCOPY ../nailbox/app.py .\\n' > Dockerfile.out\ndocker build -f Dockerfile.out -t nailbox:try .\nrm Dockerfile.out")
T4 = step("One word, and all libraries again", 6,
    ["Build one time with no change, and count the lines with `CACHED`.",
     "Run the next two lines. They correct the word and build again.",
     "Look at the time of `pip install`.",
     "Run the last two lines. `touch` changes only the time of the file."],
    "No change: 3 lines with `CACHED`. After the new word: 1 line, and `pip install` runs again. After `touch`: 3 lines again.",
    f"{SLOW}\necho '<h1>Tools for your home</h1>' > page.html\n{SLOW}\ntouch page.html\n{SLOW}")
T5 = step("The same change with the good order", 8,
    ["Run the first line. The steps are new, so this build is slow.",
     "Change a word, and build again. Count the lines with `CACHED`.",
     "Add a library to the list, and build again.",
     "Say which step made the install run."],
    "After the changed word: 3 lines with `CACHED`, and the build takes about one second. After the new library: only `WORKDIR` is cached.",
    "docker build -t nailbox:1.0 .\necho '<h1>Good tools for your home</h1>' > page.html\ndocker build -t nailbox:1.0 .\necho 'qrcode==8.3.1' >> requirements.txt\ndocker build -t nailbox:1.0 .")
T6 = step("Find a password in an image, and keep it out", 6,
    ["Run the first three lines. They make a file with a password, build, and read it in the image.",
     "Run the next three lines. They write `.dockerignore`, build version 1.1, and look for the file again.",
     "Run the last three lines. They start the new version, wait two seconds, and show its page."],
    "First `DB_PASSWORD=example`. In version 1.1: `No such file or directory`. The page says `Good tools for your home`.",
    "echo 'DB_PASSWORD=example' > .env\ndocker build -t nailbox:1.0 .\ndocker run --rm nailbox:1.0 cat .env\n"
    "printf '.git\\n.venv\\n.env\\n' > .dockerignore\ndocker build -t nailbox:1.1 .\ndocker run --rm nailbox:1.1 cat .env\n"
    + RUN.format("nailbox:1.1") + "\nsleep 2; curl localhost:8000\ndocker rm -f nailbox")
T7 = step("Check a Dockerfile, and clean up", 3,
    ["Run the first line. It checks the file and builds nothing.",
     "Run the second line. It checks the file of the task below, and prints one warning.",
     "Run the last two lines. They delete the images and the files of the boxes.",
     "Put the page and the list back with `git restore page.html requirements.txt`."],
    "First `no warnings found`. Then the warning `JSONArgsRecommended`, about a `CMD` without brackets.",
    "docker build --check .\ndocker build --check -f Dockerfile.task .\ndocker image rm nailbox:slow nailbox:1.0 nailbox:1.1\nrm .env .dockerignore")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Find the slow step", "steps": [1, 4], "still": "2.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "A build is slow. Which line of its output tells you the reason?",
     "next": "The slow line begins with RUN. What do this word and the other words do?",
     "refs": [docs("Docker: the command docker build", D + "reference/cli/docker/buildx/build/")]},
    {"h": "The lines of a Dockerfile", "steps": [5, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": "Five lines with the same properties are a table. The film shows the layers.",
     "q": "The slow line begins with RUN. What do this word and the other words do?",
     "next": "The file is complete. Which files can the build see?",
     "refs": [docs("Docker: all lines of a Dockerfile", D + "reference/dockerfile/")]},
    {"h": "The first build", "steps": [10, 11], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The file is complete. Which files can the build see?",
     "next": "The second build is much faster than the first one. What did Docker keep?",
     "refs": [docs("Docker: build context", D + "build/concepts/context/")]},
    {"h": "What Docker keeps", "steps": [12, 14], "still": "12.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The second build is much faster than the first one. What did Docker keep?",
     "next": "One changed word costs the full install. Which order prevents this?",
     "refs": [docs("Docker: what makes the cache invalid", D + "build/cache/invalidation/")]},
    {"h": "The right order", "steps": [15, 18], "still": "17.96", "body": S5, "figure": F5, "try": T5,
     "q": "One changed word costs the full install. Which order prevents this?",
     "next": "The last line copies the full folder. What comes with it that nobody wants?",
     "refs": [docs("Docker: make the cache work well", D + "build/cache/optimize/")]},
    {"h": "What stays out", "steps": [19, 20], "still": "19.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "The last line copies the full folder. What comes with it that nobody wants?",
     "next": "Does each program need a Dockerfile?",
     "refs": [docs("Docker: the file .dockerignore", D + "build/concepts/context/#dockerignore-files")]},
    {"h": "When to write a Dockerfile", "steps": [21, 23], "still": "22.96", "body": S7, "try": T7, "no_figure": "Three cases with the same properties are a table.",
     "q": "Does each program need a Dockerfile?",
     "next": "Each new version of the image needs a new container. What happens to the orders in the old one? The lesson [Where the data of a container lives](#d20) shows it.",
     "refs": [docs("Docker: checks for a Dockerfile", D + "build/checks/")]},
]

L = {
    "id": "d19", "format": 2, "title": "A Dockerfile that builds in seconds", "minutes": 80, "film": "d19-concept", "terminal": {"dir": "nailbox-build", "branch": ""},
    "lead": "Ines changes one word in her online shop, and the build takes eleven minutes. It installs all libraries again each time. She wants the same image, but in less than ten seconds.",
    "goal": "By the end, you can write a Dockerfile, find its slow step, put the steps in the right order, and keep secrets out.",
    "before": [
        {"id": "d17", "idea": "`docker run` starts a container, one running copy of an image."},
        {"id": "d18", "idea": "An image is a stack of layers. Each layer has the files that one step added or changed."},
        {"id": "d08", "idea": "Git keeps the history of a project in the folder `.git`."}],
    "warmup": {
        "q": "A Dockerfile copies all files with `COPY . .`, and then installs the libraries. You change one word in a page and build again. What occurs?",
        "options": ["Docker copies only the page, and the install is cached", "Docker copies the files, and installs all libraries again", "Docker downloads the base image again", "Nothing, until you delete the old image"],
        "answer": 1,
        "why": "The copy step is new, because one file is different. Docker then does each step after it again, also the install. The part \"What Docker keeps\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the steps of a build with a suitcase: the shirt that you change each day must lie on top. This picture stops at one place. You can take the jacket out and put the same jacket back. Docker cannot do this. It runs each step after the change again, even when the result is the same.",
    "in_your_world": "You find a Dockerfile in the main folder of most projects that run in containers. A pipeline reads it for each change, and it often starts with an empty cache, because it runs on a new computer each time. So teams store the cache at a place that the pipeline can reach. In Kubernetes, the image from this file is what each Pod starts.",
    "mistake": "The usual mistake is `COPY . .` as the first step after the base. It works, all tests are green, and nobody looks at it again. You see it in the output: after a change of one word, the install has no `CACHED`. Copy the list of libraries on its own line, install, and copy the rest after that.",
    "compare": {
        "title": "What runs again after each change?",
        "head": ["You change", "Slow order", "Good order"],
        "rows": [["Nothing, or only the time of a file", "Nothing", "Nothing"],
                 ["A word in `page.html`", "Copy and install", "Only the last copy"],
                 ["A line in `app.py`", "Copy and install", "Only the last copy"],
                 ["The list of libraries", "Copy and install", "List, install and last copy"],
                 ["The base image", "All steps", "All steps"]],
        "note": "The install is slow, and all other steps are fast. So only the second and the third row make the difference, and these are the changes of each day."},
    "worked": {
        "title": "Say which steps are cached",
        "steps": [
            {"say": "Read this file, and say for each change which steps run again. It has five steps, because `CMD` has no number in the output.",
             "code": "FROM python:3.13-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD [\"python\", \"app.py\"]", "lang": "dockerfile"},
            {"say": "You change a line in `app.py`. Step 3 copies only the list, and the list is the same. Step 4 has the same text, and nothing before it is new. Step 5 copies `app.py`, so it is new. One step runs.",
             "code": " => CACHED [2/5] WORKDIR /app\n => CACHED [3/5] COPY requirements.txt .\n => CACHED [4/5] RUN pip install -r requirements.txt\n => [5/5] COPY . .", "lang": "text"},
            {"say": "You add one library to the list. Step 3 is new, so steps 4 and 5 run too. Docker installs all libraries, not only the new one.",
             "code": " => CACHED [2/5] WORKDIR /app\n => [3/5] COPY requirements.txt .\n => [4/5] RUN pip install -r requirements.txt\n => [5/5] COPY . .", "lang": "text"},
            {"say": "A library gets a new version on the internet, and you change no file. Docker compares only text and files, so nothing is new. All steps are cached, and the image has the old version.",
             "code": " => CACHED [2/5] WORKDIR /app\n => CACHED [3/5] COPY requirements.txt .\n => CACHED [4/5] RUN pip install -r requirements.txt\n => CACHED [5/5] COPY . .", "lang": "text"}]},
    "lab": {
        "title": "Repair a slow Dockerfile", "minutes": 15,
        "files": ["labs/nailbox-build/Dockerfile.task", "labs/nailbox-build/requirements.txt", "labs/nailbox-build/app.py"],
        "run": "docker build -f Dockerfile.task -t nailbox:task .",
        "steps": ["Build the file `Dockerfile.task` with the command above. It also installs `jq`, a small tool that reads JSON.",
                  "Change a word in `page.html`, build again, and count the lines with `CACHED`.",
                  "Change the order of the lines, so that a new word makes only one step new. Copy the list of libraries on its own line.",
                  "Repair the `CMD` line, and write a `.dockerignore` with `.git`, `.venv` and `.env`.",
                  "Build two times, with a changed word between, and count again."],
        "hints": ["Ask for each line: how often does it change? `jq` changes less often than the list of libraries.",
                  "`WORKDIR` must stand above the lines that use the folder. Then `COPY . /app` becomes `COPY . .`",
                  "`docker build --check -f Dockerfile.task .` finds the fault in the `CMD` line."],
        "done_when": "After a changed word, the build shows four lines with `CACHED`, and the check prints `no warnings found`."},
    "drill": {
        "title": "Write the file from memory", "minutes": 4,
        "prompt": "Close this page. Write a Dockerfile for a Python app with the files `requirements.txt` and `app.py`. A change in `app.py` must not start the install. Write one short reason beside each line. Then compare.",
        "answer": {"lang": "dockerfile", "src": "# the base: a small Linux and Python\nFROM python:3.13-slim\n# the folder for all lines after it\nWORKDIR /app\n# only the list, because it changes rarely\nCOPY requirements.txt .\n# the slow step, cached until the list changes\nRUN pip install -r requirements.txt\n# the code, because it changes each day\nCOPY . .\n# the command for the start of a container\nCMD [\"python\", \"app.py\"]"}},
    "recap": ["The output of a build shows the time of each step, so read it before you change a line.",
              "`RUN` works at the build, and `CMD` works at the start of a container.",
              "The build context is the folder at the end of the command, and `COPY` sees nothing outside of it.",
              "Docker makes a changed step again, and all steps after it.",
              "Copy the list, install the libraries, and copy the code last.",
              "`.dockerignore` keeps the history, local libraries and passwords out of the image."],
    "quiz": [
        {"q": "Your Dockerfile has the good order. You correct a word in `app.py`, and `pip install` still runs again. Which change did you also make?",
         "options": ["You started a container from the old image", "You changed the version of one library in the list", "You gave the image a new version with `-t`", "You added a name to `.gitignore`"],
         "answer": 1, "why": "The step that copies the list is new only when the list changed, and the install comes after it. A new name with `-t` changes no step. `.gitignore` is copied only in the last step."},
        {"q": "A security fix for a library came out yesterday. Your list says `stripe`, with no version. You build again, and the image has the old version. Why?",
         "options": ["The registry was not ready", "`COPY` ignored the list", "`pip` cannot get new versions in a container", "The text of the `RUN` line is the same, so Docker used the stored result"],
         "answer": 3, "why": "For `RUN`, Docker compares the text and the steps before it, not the internet. Write the new version into the list. Then the list is new, and the install runs."},
        {"q": "`COPY config.yaml .` stops with `\"/config.yaml\": not found`. The file is in the folder, and the command ends with a dot. Where do you look first?",
         "options": ["In `.dockerignore`", "In `requirements.txt`", "In the base image", "In the build cache"],
         "answer": 0, "why": "A file that `.dockerignore` names is not in the build context, so `COPY` cannot find it. The file on your disk does not help."},
        {"q": "A teammate writes `RUN python app.py` as the last line, because the app must start. What occurs?",
         "options": ["The app starts in each container", "The app starts two times", "The build starts the app and waits for its end, so it does not finish", "Docker changes the line to `CMD`"],
         "answer": 2, "why": "`RUN` starts the command during the build, and a web app does not end by itself. The command for the start of a container belongs in `CMD`."},
        {"q": "Nailbox 1.0 and Nailbox 1.1 have the same base and the same libraries. Only the page is different. What must a server download for version 1.1, if it has version 1.0?", "from": "d18",
         "options": ["The full image", "Only the new layers with the changed files", "Nothing, because the name is the same", "The base image and the page"],
         "answer": 1, "why": "Images share equal layers, and a server gets only those that it does not have. So the good order also makes the way to the server faster: the large layer of the libraries stays the same."}],
    "terms": [
        {"term": "Dockerfile", "plain": "A text file with the steps that make an image."},
        {"term": "Base image", "plain": "The finished image in the line `FROM`. All other steps stand on it."},
        {"term": "Build context", "plain": "The folder that you give to `docker build`. `COPY` can take files only from it."},
        {"term": "Build cache", "plain": "The stored results of earlier steps. Docker uses them when nothing is new."},
        {"term": "Layer", "plain": "The files that one step of the build added or changed."},
        {"term": "Library", "plain": "Finished code of other people that your app uses."},
        {"term": ".dockerignore", "plain": "A file with the names that stay out of the build context."}],
    "commands": [
        {"cmd": "docker build -t nailbox:1.0 .", "what": "Make an image from the Dockerfile in this folder."},
        {"cmd": "docker build -f Dockerfile.slow -t nailbox:slow .", "what": "Use a Dockerfile with a different name."},
        {"cmd": "docker build --progress=plain -t nailbox:1.0 .", "what": "Show the full output of each step."},
        {"cmd": "docker build --pull --no-cache -t nailbox:1.0 .", "what": "Get the base again, and run each step."},
        {"cmd": "docker build --check .", "what": "Look for known faults, and build nothing."},
        {"cmd": "docker history nailbox:1.0", "what": "Show the layers and their sizes."},
        {"cmd": "docker run --rm nailbox:1.0 ls -A", "what": "List the files in the image, also the hidden ones."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our build takes ten minutes, because we have many libraries. We need a faster computer.\" Explain what you look at first, and which change helps.",
        "answer": "First I change one word, build again, and read the output. If the install has no `CACHED`, the order of the steps is wrong: a copy of the code stands above it. I copy the list of libraries on its own line, run the install, and copy the code last. Then the install runs only when the list changes. A faster computer makes the wrong step faster, but it still runs each time."},
    "interview": [
        {"q": "How does the build cache decide if a step runs again?",
         "a": "It goes from top to bottom. For `COPY` it compares the content of the files, and for `RUN` it compares the text of the line. When one step is new, all steps after it run again. So I put the steps that change rarely at the top, and the code at the end."},
        {"q": "What is the difference between `RUN` and `CMD`?",
         "a": "`RUN` starts a command during the build, and its result becomes a layer. `CMD` only stores the command that a container runs at its start. I can replace `CMD` in `docker run`. I write it with square brackets, so that my app gets the stop signal directly."},
        {"q": "Why do you need a `.dockerignore` file?",
         "a": "`COPY . .` takes all files of the folder. Without `.dockerignore`, the image can have the Git history, local libraries and a file with passwords. Each person with the image can read them. The file also makes the build faster, because fewer files go to the builder."}],
    "deeper": {"minutes": 6, "body": """Can the install be faster when the list does change?

Yes, a little. `pip` keeps each downloaded file in a folder of its own, but this folder is in the layer, and a new install starts without it. A cache mount gives one `RUN` step a folder that stays on the builder:

```dockerfile
RUN --mount=type=cache,target=/root/.cache/pip \\
    pip install -r requirements.txt
```

We added one library to the list. The install took 9.5 seconds the first time, and 6.4 seconds with the filled folder. The download is not necessary any more, but `pip` still unpacks all files. The help is larger with a slow network, or with a library that `pip` must compile.

The image also gets smaller, because the downloaded files are not in the layer: 213 MB, and not 227 MB. The option `pip install --no-cache-dir` has the same effect on the size, and it does not make the next install faster. You see it in many Dockerfiles.

What occurs with the old image when you build again with the same name? The name moves to the new image. The old one stays on the disk with no name, and `docker images` can show it as `<none>`. `docker image prune` deletes all images with no name that no container uses. Read its question before you say yes."""},
    "sources": [
        {"title": "Docker: the Dockerfile reference", "url": D + "reference/dockerfile/"},
        {"title": "Docker: what makes the cache invalid", "url": D + "build/cache/invalidation/"},
        {"title": "Docker: optimize the cache", "url": D + "build/cache/optimize/"},
        {"title": "Docker: build context and .dockerignore", "url": D + "build/concepts/context/"}],
}

# the times of the outputs, from brief/runs/d19/film2.log
TIMES = {"@C@": "0.8s", "@P@": "10.8s", "@C2@": "0.3s", "@P2@": "12.1s", "@C3@": "0.5s", "@F2@": f"{FAST2:.1f}", "@F3@": f"{FAST3:.1f}"}
for s in SECTIONS:
    for a, b in TIMES.items():
        s["body"] = s["body"].replace(a, b)

try:
    L["stage"] = json.loads((ROOT / "content/stage/d19.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d19.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-build"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
