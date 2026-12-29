"""Lesson d17, "Your first container": one part for each chapter of the film. Run: python3 redo/brief/gen/d17.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3) with labs/nailbox-first, python:3.10-slim, python:3.14-slim and nginx:1.28.
The server is a container of ubuntu:22.04 with the Python of Ubuntu. The commands and the logs: brief/runs/d17/.
The film: videos/story/d17. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d17_fig import F3
D = "https://docs.docker.com/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."

S1 = """Before you copy a program to a server, compare the two Pythons. One command on each computer is enough.

| Computer | `python3 --version` | `python3 app.py` |
|---|---|---|
| Laptop | `Python 3.14.7` | `Nailbox 0.9 on port 8000` |
| Server, Ubuntu 22.04 | `Python 3.10.12` | `ImportError` |

This is the full error on the server. We broke its long last line into two:

```text
Traceback (most recent call last):
  File "/srv/nailbox/app.py", line 5, in <module>
    from datetime import UTC, datetime
ImportError: cannot import name 'UTC' from 'datetime'
    (/usr/lib/python3.10/datetime.py)
```

Read it from the bottom. The last line has three facts: the name that is missing, the library, and the path of this library. The path says `python3.10`, so the error itself tells you which Python the server used.

The documentation of Python says about `datetime.UTC`: added in version 3.11. All tests on the laptop were green, because they ran with 3.14.

A program needs more than its code. Compare these four things too:

- The version of the language, such as Python 3.14.
- The libraries, such as `flask`, and their versions.
- The programs of the system that your code starts, such as `git`.
- The settings, such as the variables of the environment.

Can you give the server a new Python? Do not replace the one of Ubuntu. Programs of Ubuntu need it, for example `unattended-upgrades`, which installs security updates. You can install a second Python beside it, but you must do this again on each server."""

S2 = """A program cannot open a file by itself. It must ask the kernel, because the processor lets only the kernel use the disk and the network. Such a question is a system call. So the kernel can give two processes two answers to the same question. Try it with one path and two images:

```text
$ docker run --rm python:3.10-slim /usr/local/bin/python3 --version
Python 3.10.22
$ docker run --rm python:3.14-slim /usr/local/bin/python3 --version
Python 3.14.11
```

The path is the same, and the kernel is the same. Only the folder in which the kernel looks is different. This is the wall.

A container is a normal process of Linux, and the kernel gives it its own view of the computer. We compared a process on the laptop with a process in a container:

| Question | On the laptop | In a container |
|---|---|---|
| Which number has my process? | `79682` | `1` |
| Which files do I see? | All files of the Mac | Only the files of the image |
| What is the name of the computer? | The name of the laptop | `a321952f5a97`, the ID of the container |
| Is there a folder `/app`? | It depends | `No such file or directory` |

The number of a process is its PID. The first process in a container always has the PID 1.

Two functions of the Linux kernel make this possible. Namespaces give the process its own view: files, processes, network, name. Control groups (cgroups) can limit its memory and its processor time.

A virtual machine is different. It is a program that plays a full computer, with a processor, a disk and a kernel of its own:

| | Container | Virtual machine |
|---|---|---|
| Kernel | The one of the computer | One of its own |
| Start | 0.4 to 0.7 seconds in our runs | It starts a full system first |
| Walls | Good, but all containers share one kernel | Stronger |

An image is the package that a container starts from. It is not the image of a server from [the lesson about AWS](#d14). That one is a full disk with a kernel. This one has only the files of one program, and no kernel. Its name has three parts:

```text
python:3.14-slim
```

- `python` is the name.
- `3.14` is the version. You get the newest 3.14, in our run 3.14.11.
- `slim` is a small form, without tools that most programs do not need.

If you write only `python`, Docker takes the tag `latest`. Then you do not know which version you get tomorrow. The lesson [Images, layers and versions](#d18) shows what a tag can do."""

S3 = """`docker run` has one fixed order: first the options, then the image, then the command for the container.

```text
docker run [options] image [command]
docker run --rm python:3.10-slim python -c "from datetime import UTC"
```

An option after the image name does not go to Docker. It goes to the program in the container. This is a frequent error of the first day.

With `3.10-slim`, the last line is the error of the server. Only the path is different, because this Python is in `/usr/local`:

```text
ImportError: cannot import name 'UTC' from 'datetime'
    (/usr/local/lib/python3.10/datetime.py)
```

With `3.14-slim`, there is no text, and the exit code is 0.

The first run also prints how Docker gets the image. This is a part of the output:

```text
Unable to find image 'python:3.14-slim' locally
3.14-slim: Pulling from library/python
...
Status: Downloaded newer image for python:3.14-slim
```

`Unable to find image` is not an error here. It says only that the image is not on your computer yet.

On a Mac or on Windows, all this runs in a small Linux machine that Docker Desktop starts. So `uname -s` prints `Darwin` on the Mac and `Linux` in the container. This has three effects:

- If Docker Desktop is closed, each command fails. Open the app first.
- The containers share the memory of this machine, and you set its size in Docker Desktop.
- A container cannot open a window of the Mac.

An image is also made for one kind of processor: `arm64` on a new Mac, `amd64` on many servers. The official images have a form for each one, and Docker takes the correct one."""

S4 = """Read `-p` from the left to the right: the port of your computer, a colon, the port in the container.

```text
$ docker run -d --name web -p 8080:80 nginx:1.28
```

The right number is not your choice. It is the port at which the program waits, and nginx waits at 80. The left number is your choice, if no other program uses it.

We tried what happens when a number is wrong:

| Command | What you see |
|---|---|
| No `-p` | The container runs, and `docker port web` prints nothing |
| `-p 8080:8080` with nginx | `Recv failure: Connection reset by peer` |
| `-p 8080:80` for a second container | `Bind for 0.0.0.0:8080 failed: port is already allocated` |
| `-p 8081:80` for a second container | It works. Each container has its own port 80 |

The second line surprises most people. Docker opens port 8080 of the laptop, but nobody waits at port 8080 in the container.

In the first second, a correct start can show the same error, because "running" and "ready to answer" are two things. Docker prints the ID when the container runs. The program in it still has to start, and only then does it answer. So the box waits two seconds with `sleep 2` before it asks.

After the third line, the new container is there with the status `Created`. Remove it with `docker rm` before you use its name again.

Who can reach the port? If you give no address, Docker opens it on all networks of your computer, also on the Wi-Fi of a café. The documentation of Docker calls this insecure by default. For a test on your laptop, add the address `127.0.0.1`:

```text
$ docker run -d --name web -p 127.0.0.1:8080:80 nginx:1.28
24db103db6f877f7049ddf5c2f08d7e972eadb4fce61c23cb7ab0780707b63ea
$ docker port web
80/tcp -> 127.0.0.1:8080
```

On a server, Docker writes its own rules for the network. So the firewall `ufw` of Ubuntu does not stop a port that you open with `-p`."""

S5 = """`docker logs` shows what the program printed. `docker exec` starts a second program in the container. Use them in this order: first the log, then a look inside.

```text
$ docker logs --tail 1 web
192.168.65.1 - - [28/Dec/2026:06:23:12 +0000] "GET / HTTP/1.1" 200 615 ...
```

This is one request, without the end of the line: the address of the visitor, the time, the request, the status 200, and 615 bytes. The address is not the one of your laptop. It belongs to the network of Docker Desktop.

These options help you each day:

| Command | What it does |
|---|---|
| `docker logs web` | All lines since the first start |
| `docker logs --tail 20 web` | The last 20 lines |
| `docker logs -f web` | New lines when they come. Ctrl+C ends the view, not the container |
| `docker logs --since 10m web` | The lines of the last 10 minutes |

Docker can show only what the program prints to the terminal. If a program writes its log to a file, `docker logs` stays empty.

`docker exec` needs a container that runs. This command asks for the system in the container:

```text
$ docker exec web grep PRETTY /etc/os-release
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
```

For more than one question, open a shell in the container with `docker exec -it web sh`. The options `-i` and `-t` connect your keyboard and your terminal. `exit` brings you back, and the container continues.

A small image does not have all tools. `python:3.14-slim` has no `git`, so Docker says: `exec: "git": executable file not found in $PATH`. This is normal, and it keeps the image small."""

S6 = """`docker stop` ends the program, and `docker rm` deletes the container. Between the two, you can still read the log.

| Command | The container after it | Its log and its files |
|---|---|---|
| `docker stop web` | `Exited (0)` | They stay |
| `docker start web` | It runs again, and it is the same one | They stay |
| `docker rm web` | It is gone | They are gone |
| `docker rm -f web` | It is gone, even when it ran before | They are gone |

`docker rm` refuses a container that runs: `container is running: stop the container before removing or force remove`. The option `-f` ends it by force, so the program cannot finish its work.

`docker run` without `-d` ends with the exit code of the program. `docker ps -a` shows the same number for a stopped container. We made each of these numbers:

| Code | Meaning | How we made it |
|---|---|---|
| 0 | The program ended well | `docker stop web` |
| 1 | The program ended with an error of its own | The line with `UTC` and Python 3.10 |
| 125 | Docker did not start the container | A tag that does not exist, or a port in use |
| 126 | The command is there, but it is not a program | The folder `/etc` as the command |
| 127 | The command is not in the image | `pyton` in place of `python` |
| 137 | The program was ended by force | `docker kill` |

With 125, 126 and 127 from Docker, the program did not start. Then `docker ps -a` shows the status `Created`, or no container if the image does not exist. The reason is in the error message of `docker run`.

Why does `docker stop` sometimes need ten seconds? Docker first sends a signal that asks the program to end. If the program ignores it, Docker waits ten seconds and then ends it by force. We tried it with the command `sleep 300`. The status was `Exited (137)`.

A container ends when its first program ends. So `docker run -d python:3.14-slim` ends after one moment with code 0. Its program is Python, and Python has nothing to do there."""

S7 = """Use a container when a program must run on a second computer, or when you want to try a program and not install it.

| Your case | Use |
|---|---|
| A small script, only on your computer | A virtual environment, for example with `uv` |
| An app for a server, or for your team | A container |
| A database or a web server for a test | A container with `--rm` |
| A program that needs a different kernel | A virtual machine |

You meet containers in four places of your work:

- On your laptop, for tests and for tools that you do not want to install.
- In a pipeline that tests your code.
- On a server.
- In Kubernetes, which starts and replaces many of them.

The shop of Nina has no image of its own yet. So we gave its folder to the container:

```bash
docker run -d --name nailbox \\
    -p 8000:8000 \\
    -v "$PWD":/app -w /app \\
    python:3.14-slim python app.py
```

| Part | What it does |
|---|---|
| `-v "$PWD":/app` | The folder of now is the folder `/app` in the container |
| `-w /app` | The program starts in `/app` |
| `python:3.14-slim` | The Python, the same on each computer |
| `python app.py` | The program |

The server needs one installation for this: Docker. After that, each app brings its own files.

The option `-v` is good for work on a laptop. For a server, it has one weak point: the code is still a loose file that you must copy. An image that also has the code is one thing, with one name. The lesson [A Dockerfile that builds in seconds](#d19) makes it.

What does a container not solve? It does not correct your code, and it does not save your data. A program in it can still have old libraries with known faults. It also needs somebody who starts it again when the server fails."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


WEB = "docker run -d --name web -p 8080:80 nginx:1.28"
SHOP = 'docker run -d --name nailbox -p 8000:8000 -v "$PWD":/app -w /app {} python app.py'
T1 = step("Ask your computer for its Python", 3,
    ["Open a terminal in the folder `labs/nailbox-first`. Run the first line of the box, and write the version down.",
     "Run the second line. It is the line that failed on the server.",
     "Run the last line directly after it. It prints the exit code."],
    "With Python 3.11 or newer: no text, and `0`. With an older one: the `ImportError`, and `1`. Both answers are good for this lesson.",
    'python3 --version\npython3 -c "from datetime import UTC"\necho $?')
T2 = step("See the walls of a container", 5,
    ["Open Docker Desktop, and wait until its engine runs. On Linux, it runs already.",
     "Run the first two lines of the box. They print the number of a process, first on your computer, then in a container.",
     "Run the third line. It lists the top folder that the container sees.",
     "Run the last line. The container has a name of its own too."],
    "On your computer a large number, in the container `1`. Then the folders of a small Linux: `bin`, `boot`, `dev` and more. The last line prints 12 letters and digits: the ID of the container. The first run with the image also prints how Docker gets it.",
    'python3 -c "import os; print(os.getpid())"\ndocker run --rm python:3.14-slim python -c "import os; print(os.getpid())"\ndocker run --rm python:3.14-slim ls /\ndocker run --rm python:3.14-slim hostname')
T3 = step("Make the error of the server on your desk", 4,
    ["Run the first line of the box. It tests the line with the Python of the server.",
     "Run the second line, with the newer Python.",
     "Run the third line. You do not have to install this Python.",
     "Run the last line. It lists the images that are on your computer now."],
    "First the `ImportError`, then no text, then `Python 3.13.18` or a newer 3.13. The list shows three images. The column `DISK USAGE` has 204 to 211 MB for each one in a new installation of Docker, and about 145 MB in an older one.",
    'docker run --rm python:3.10-slim python -c "from datetime import UTC"\ndocker run --rm python:3.14-slim python -c "from datetime import UTC"\ndocker run --rm python:3.13-slim python --version\ndocker image ls python')
T4 = step("Open a port, then use it two times", 5,
    ["Do you have a container of your own with the name `web` or `second`? Give it a different name first, for example `docker rename web my-web`, because this lesson deletes both later.",
     "Run the first two lines of the box. They start nginx, wait two seconds with `sleep 2`, and ask for its page.",
     "Open `http://localhost:8080` in your browser. It is the same page.",
     "Run the third line. The second container wants the same port, and it gets an error.",
     "Remove it, and start it with the port 8081.",
     "Run the last two lines. They wait again, ask the second container, and remove it. Let the first one run."],
    "`curl` prints a page with `Welcome to nginx!`. The third line prints `port is already allocated`. With 8081, the answer begins with `HTTP/1.1 200 OK`.",
    f"{WEB}\nsleep 2; curl localhost:8080\ndocker run -d --name second -p 8080:80 nginx:1.28\ndocker rm second\ndocker run -d --name second -p 8081:80 nginx:1.28\nsleep 2; curl -I localhost:8081\ndocker rm -f second")
T5 = step("Find your request in the log", 4,
    ["Run the first line of the box. It asks for a page that does not exist.",
     "Run the second line, and find your request in the log. Look at its status.",
     "Run the last two lines. They look into the container."],
    "`404 Not Found`. The log has a line with `[error]` and a line with `\"GET /tools HTTP/1.1\" 404`. Then `Debian GNU/Linux 13 (trixie)`, and the two files `50x.html` and `index.html`.",
    "curl localhost:8080/tools\ndocker logs --tail 2 web\ndocker exec web grep PRETTY /etc/os-release\ndocker exec web ls /usr/share/nginx/html")
T6 = step("Stop, look, start, remove", 5,
    ["Stop the container, and list all containers. Find its exit code.",
     "Start it again, and look at its log. `grep GET` shows only the requests, and the old ones are still there.",
     "Try to remove it. Docker refuses, because it runs.",
     "Stop it, remove it, and list all containers again."],
    "The status is `Exited (0)`. The log still shows your requests for `/` and for `/tools`. Your browser can add a line for `/favicon.ico`, the small picture of a page. Then `cannot remove container`. After the last line, `web` is not in the list. Other containers of yours can be there.",
    "docker stop web\ndocker ps -a\ndocker start web\ndocker logs web 2>&1 | grep GET\ndocker rm web\ndocker stop web\ndocker rm web\ndocker ps -a")
T7 = step("Start the shop, first with the wrong Python", 5,
    ["Run the first two lines of the box in `labs/nailbox-first`. The start prints an ID, but the shop does not answer, also after two seconds.",
     "Run the next two lines. The status and the log tell you why.",
     "Remove the container, and start the shop with the newer Python.",
     "Ask for the page, and clean up with the last line."],
    "First `Exited (1)`, and a log that ends with the `ImportError`. If the status is still `Up`, wait a second and ask again. Then `Nailbox 0.9 is open`, with the time in UTC.",
    SHOP.format("python:3.10-slim") + "\nsleep 2; curl localhost:8000\ndocker ps -a\ndocker logs nailbox\ndocker rm nailbox\n" + SHOP.format("python:3.14-slim") + "\nsleep 2; curl localhost:8000\ndocker rm -f nailbox")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
RUNREF = D + "reference/cli/docker/container/run/"
SECTIONS = [
    {"h": "Same code, other Python", "steps": [1, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": "The film shows the two computers beside each other. The table has the exact versions.",
     "q": "The tests were green. Why did the server refuse the same code?",
     "next": "Can the program take its own Python with it?",
     "refs": [docs("Python: datetime.UTC, added in version 3.11", "https://docs.python.org/3/library/datetime.html#datetime.UTC"), docs("Ubuntu 22.04: the package python3", "https://packages.ubuntu.com/jammy/python3")]},
    {"h": "What a container is", "steps": [5, 10], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Can the program take its own Python with it?",
     "next": "Which command starts a container, and what does it do?",
     "refs": [docs("Docker: what is a container?", D + "learn/content/what-is-a-container/"), docs("Docker: running containers", D + "engine/containers/run/")]},
    {"h": "The first docker run", "steps": [11, 14], "still": "13.96", "body": S3, "figure": F3, "try": T3,
     "q": "Which command starts a container, and what does it do?",
     "next": "A test ends at once. How do you reach a program that stays?",
     "refs": [docs("Docker: all options of docker run", RUNREF), docs("Docker: images for more than one processor", D + "build/building/multi-platform/")]},
    {"h": "Open a port", "steps": [15, 16], "still": "16.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "A test ends at once. How do you reach a program that stays?",
     "next": "The container is in the background. How do you see what it does?",
     "refs": [docs("Docker: open and connect ports", D + "engine/network/port-publishing/")]},
    {"h": "Look into it", "steps": [17, 18], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "The container is in the background. How do you see what it does?",
     "next": "You do not need it any more. What stays after a stop?",
     "refs": [docs("Docker: docker logs", D + "reference/cli/docker/container/logs/"), docs("Docker: docker exec", D + "reference/cli/docker/container/exec/")]},
    {"h": "Stop, start, remove", "steps": [19, 20], "still": "19.96", "body": S6, "try": T6, "no_figure": "Commands and exit codes have the same properties, so tables say it.",
     "q": "You do not need it any more. What stays after a stop?",
     "next": "Is a container the right tool for each program?",
     "refs": [docs("Docker: docker stop", D + "reference/cli/docker/container/stop/"), docs("Docker: exit codes of docker run", D + "engine/containers/run/#exit-status")]},
    {"h": "When you need a container", "steps": [21, 25], "still": "21.96", "body": S7, "try": T7, "no_figure": "The cases are a table. The film shows the map of all parts.",
     "q": "Is a container the right tool for each program?",
     "next": "You used images of other people. What is in an image, and what does its tag promise? The lesson [Images, layers and versions](#d18) opens one.",
     "refs": [docs("Docker: show a folder to a container", D + "engine/storage/bind-mounts/")]},
]

L = {
    "id": "d17", "format": 2, "title": "Your first container", "minutes": 75, "film": "d17-concept", "terminal": {"dir": "nailbox-first", "branch": ""},
    "lead": "The new version of the shop Nailbox works on the laptop of Nina. On the server, the same code ends with an error, because the server has an older Python. Nina wants the same Python on the two computers.",
    "goal": "By the end, you can start a container from an image, open a port, read its log, look into it, stop it and remove it.",
    "before": [
        {"id": "d02", "idea": "Docker Desktop is on your computer, and `docker version` shows a client and a server."},
        {"id": "d10", "idea": "A program on a network has an address and a port."},
        {"id": "d15", "idea": "A program gives back an exit code at its end, and 0 means good."}],
    "warmup": {
        "q": "Your Mac has Python 3.14. You run `docker run --rm python:3.10-slim python --version`. What does it print?",
        "options": ["Python 3.14, because the container runs on your Mac", "Python 3.10, because the container has the files of its image", "An error, because Python 3.10 is not on your Mac", "The two versions, one after the other"],
        "answer": 1,
        "why": "The program in the container sees only the files of its image, and this image has Python 3.10. Your Mac keeps its own Python. In our run, the answer was `Python 3.10.22`. The part \"The first docker run\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a container with a caravan: the kitchen travels with the cook, and the camp site gives only a place, water and power. This picture stops at one place. A caravan is a full vehicle, but a container is only a process with walls, and it cannot work without the kernel of the computer.",
    "in_your_world": "Developers start a database for a test in a container, and remove it an hour later. A pipeline on GitHub can test one app with three versions of Python, each in its own container. In Kubernetes, each app is a container, and the exit codes of this lesson are the first thing that you read there after a fault.",
    "mistake": "The usual mistake is to trust the ID that `docker run -d` prints. It says only that the container started. If the program ends one moment later, no error comes to your terminal. Run `docker ps` after each start. If the container is not in the list, run `docker ps -a` for the exit code and `docker logs` for the reason.",
    "compare": {
        "title": "Which command answers which question?",
        "head": ["Your question", "Command", "Works with a stopped container"],
        "rows": [["Does it run?", "`docker ps`", "No, it shows only the ones that run"],
                 ["How did it end?", "`docker ps -a`", "Yes"],
                 ["What did it print?", "`docker logs NAME`", "Yes"],
                 ["What is in it?", "`docker exec NAME COMMAND`", "No"],
                 ["Which port leads to it?", "`docker port NAME`", "No, it prints nothing"]],
        "note": "After `docker rm`, none of these commands finds the container. So read the log first."},
    "worked": {
        "title": "The shop does not answer. Why?",
        "steps": [
            {"say": "Nina starts the shop with the wrong image. Docker prints an ID, and all looks good. But `curl` gets no connection.",
             "code": "$ docker run -d --name nailbox -p 8000:8000 \\\n    -v \"$PWD\":/app -w /app python:3.10-slim python app.py\n9497ba2b9fbf5a3b3d18726919e3e4342b805b9a467ae96cba96e89f6e57093a\n$ curl localhost:8000\ncurl: (7) Failed to connect to localhost port 8000 ...", "lang": "text"},
            {"say": "First question: does it run? The status says `Exited (1)`. So the port is not the fault. The program ended, and the 1 says that it ended with an error of its own.",
             "code": "$ docker ps -a --format 'table {{.Names}}\\t{{.Status}}'\nNAMES     STATUS\nnailbox   Exited (1) Less than a second ago", "lang": "text"},
            {"say": "Second question: what did it print? The log is still there, and its last line has the cause and the path of the old Python.",
             "code": "$ docker logs nailbox\nTraceback (most recent call last):\n  File \"/app/app.py\", line 5, in <module>\n    from datetime import UTC, datetime\nImportError: cannot import name 'UTC' from 'datetime'\n    (/usr/local/lib/python3.10/datetime.py)", "lang": "text"},
            {"say": "The image is wrong, not the code. A container cannot change its image, so she removes it and starts a new one with `3.14-slim`.",
             "code": "$ docker rm nailbox\nnailbox\n$ docker run -d --name nailbox -p 8000:8000 \\\n    -v \"$PWD\":/app -w /app python:3.14-slim python app.py\nf11b2e3f7b445a209eaf2d2854b7a43594b53de9814e85416e276c41a8b7b9f5\n$ curl localhost:8000\nNailbox 0.9 is open. Time: 06:23 UTC", "lang": "text"}]},
    "lab": {
        "title": "Make the shop ready for two Pythons", "minutes": 15,
        "files": ["labs/nailbox-first/app.py", "labs/nailbox-first/test_app.py"],
        "run": 'docker run --rm -v "$PWD":/app -w /app python:3.10-slim python -m unittest',
        "steps": ["Copy the folder `labs/nailbox-first`, and work in the copy. Run the command above there. It starts the tests with the Python of the server, and they fail.",
                  "Change `app.py` and `test_app.py`, so that they do not need the name `UTC`. The object `timezone.utc` is the same thing, and Python 3.10 has it.",
                  "Run the tests in `python:3.10-slim` and in `python:3.14-slim`.",
                  "Start the shop with `python:3.10-slim` in the background, with the name `nailbox` and the port 8000. Ask for its page, and read its log.",
                  "Stop it, find its exit code, and remove it."],
        "hints": ["The new import is `from datetime import datetime, timezone`.",
                  "Each `UTC` in the code becomes `timezone.utc`: one place in `app.py`, two places in `test_app.py`. The text `UTC` on the page stays.",
                  "The start command is in the box \"Start the shop, first with the wrong Python\"."],
        "done_when": "The tests print `OK` in the two images, and the stopped shop has the status `Exited (0)`."},
    "drill": {
        "title": "Write the command of the web server", "minutes": 4,
        "prompt": "Close this page. Write the command that starts nginx 1.28 in the background, with the name `web`. Only your own computer can reach it, at port 8080. Write one short reason beside each option. Then compare.",
        "answer": {"lang": "bash", "src": "docker run -d --name web \\\n    -p 127.0.0.1:8080:80 nginx:1.28\n# -d            the terminal is free, and the container stays\n# --name        a name is easier than the ID\n# 127.0.0.1     only this computer can reach the port\n# 8080:80       left my computer, right the container\n# nginx:1.28    a version, so I know what I get"}},
    "recap": ["A program needs more than its code: it needs the correct Python and all its files.",
              "A container is a process with its own files and its own view. It uses the kernel of the computer.",
              "`docker run` gets the image if it is missing, makes a container, and starts the program.",
              "In `-p 8080:80`, left is your computer, and right is the container.",
              "`docker logs` shows what the program printed, and `docker ps -a` shows its exit code.",
              "`docker stop` ends the program. `docker rm` deletes the container, its log and its files."],
    "quiz": [
        {"q": "You run `docker run -d --name api -p 8000:8000 api:2.0`. Docker prints an ID, but the browser gets no answer, and `docker ps` does not show `api`. What do you do first?",
         "options": ["Run the same command again", "Run `docker ps -a` and `docker logs api`", "Change the left port to 8001", "Run `docker exec api sh`"],
         "answer": 1, "why": "The container started and ended at once. Its exit code and its log are still there, and they tell you the cause. The same command again fails, because the name is in use. `docker exec` needs a container that runs."},
        {"q": "An app in a container waits at port 3000. You want to open it in the browser at `localhost:9000`. Which option is correct?",
         "options": ["`-p 9000:3000`", "`-p 3000:9000`", "`-p 9000`", "`-p 3000:3000`"],
         "answer": 0, "why": "The left number is the port of your computer, and the right number is the port in the container. With `3000:9000`, Docker leads to port 9000 in the container, and nobody waits there."},
        {"q": "A teammate puts a tool into a container with `docker exec`, and it works. The next day, a new container from the same image does not have the tool. Why?",
         "options": ["Docker deletes tools in the night", "The tool was installed for a different user", "The change was in the old container, and the image did not change", "The image was full"],
         "answer": 2, "why": "Each new container starts from the image, and an image does not change. A change by hand belongs to one container only. The tool must go into the image."},
        {"q": "You run three commands with `docker run --rm`, and after each one `echo $?`. The numbers are 0, 1 and 127. Which command is not in its image?",
         "options": ["The one with 0", "The one with 1", "None, because each container started", "The one with 127"],
         "answer": 3, "why": "The code 127 means that the command was not found, for example `pyton`. The code 1 is an error of the program itself. The code 0 means that it ended well."},
        {"q": "A pipeline starts a test with `docker run --rm shop:1.0 python -m unittest`. One test fails, and the program ends with 1. What does the pipeline see?", "from": "d15",
         "options": ["0, because Docker itself worked", "1, because `docker run` gives the exit code of the program", "125, because the container ended", "Nothing, because `--rm` removed the container"],
         "answer": 1, "why": "`docker run` ends with the exit code of the program in the container. So the step of the pipeline is red, as it is without a container. In our run, the failed tests of Nailbox gave 1."}],
    "terms": [
        {"term": "Container", "plain": "A process with its own files and its own view of the computer. It starts from an image."},
        {"term": "Image", "plain": "A packed copy of all files that a program needs. It does not change."},
        {"term": "Tag", "plain": "The part of the image name after the colon, for example 3.14-slim."},
        {"term": "Registry", "plain": "A store for images. If the image name shows no registry, Docker asks Docker Hub."},
        {"term": "Docker Engine", "plain": "The program in the background that gets images and starts containers."},
        {"term": "Kernel", "plain": "The core of an operating system. It starts processes and gives them memory."},
        {"term": "Port", "plain": "A number at which a program waits for requests. The option -p joins a port of your computer with one in the container."},
        {"term": "Exit code of a container", "plain": "The number that its first program gives back at its end. 0 means good."}],
    "commands": [
        {"cmd": "docker run --rm python:3.14-slim python --version", "what": "Run one command in a new container, and remove the container after it."},
        {"cmd": "docker run -d --name web -p 8080:80 nginx:1.28", "what": "Start a container in the background, with a name and a port."},
        {"cmd": "docker ps -a", "what": "List all containers, also the stopped ones, with their exit codes."},
        {"cmd": "docker logs --tail 20 web", "what": "Show the last 20 lines that the program printed."},
        {"cmd": "docker exec -it web sh", "what": "Open a shell in a container that runs."},
        {"cmd": "docker port web", "what": "Show which port of your computer leads to the container."},
        {"cmd": "docker stop web", "what": "Ask the program to end. After ten seconds, end it by force."},
        {"cmd": "docker start web", "what": "Start the same container again."},
        {"cmd": "docker rm web", "what": "Remove a stopped container, its log and its files."},
        {"cmd": "docker image ls", "what": "List the images on your computer."}],
    "explain_back": {
        "prompt": "A teammate says: \"A container is a small virtual machine, so it must be slow.\" Explain why this is not correct, and say where a Mac uses a virtual machine for containers.",
        "answer": "A container is a process with walls. It uses the kernel of the computer, so no second system has to start, and it is ready in less than one second. A virtual machine has its own kernel. On a Mac there is one such machine, because a container needs a Linux kernel. Docker Desktop starts it one time, and all containers run in it."},
    "interview": [
        {"q": "What is the difference between an image and a container?",
         "a": "An image is a packed copy of files that does not change. A container is one process that started from it, with its own thin layer for the files that it writes. I can start many containers from one image, and when I remove one, the image stays."},
        {"q": "What does `docker run -d -p 8080:80 nginx:1.28` do?",
         "a": "The command sends the request to Docker Engine. If the image is not on the computer, the engine gets it from Docker Hub. Then it makes a container, joins port 8080 of the computer with port 80 in the container, and starts nginx in the background. I check it with `docker ps`, because the ID says only that the start worked."},
        {"q": "A container stops directly after its start. How do you find the cause?",
         "a": "I run `docker ps -a` and read the exit code. With code 1, the program had an error, so I read `docker logs`. If the status is `Created`, the program did not start, and I read the error message of `docker run`. Code 0 often means that the program had nothing to do. A container ends when its first program ends."}],
    "deeper": {"minutes": 6, "body": """What is the first program of a container, and why does it matter?

It has the PID 1, and Linux treats this process in a special way. The kernel does not end PID 1 for the signal of `docker stop`, unless the program itself handles this signal. This is why `sleep 300` ended with 137 in our run. `app.py` has a line for the signal, so the shop ended with 0:

```python app.py:30
for stop in (signal.SIGINT, signal.SIGTERM):  # Ctrl+C, and `docker stop`
    signal.signal(stop, lambda *_: sys.exit(0))
```

If you cannot change the program, the option `--init` puts a small helper at PID 1. It gives the signals to your program.

Can you see the process of a container from outside? Yes. `docker top web` lists it. In our run, nginx had the PID 118937 in the Linux machine, and PID 1 in its container. It is one process with two numbers.

How strong are the walls? The containers share one kernel, so a fault in the kernel can open them. Do not start an image that you do not trust. Companies that run code of strangers often put each container into a small virtual machine of its own.

Is `docker run -it` different? It connects your keyboard with the program. `docker run -it --rm python:3.14-slim` opens Python, and you can type into it. `exit()` ends Python, and the container goes away."""},
    "sources": [
        {"title": "Docker: running containers", "url": D + "engine/containers/run/"},
        {"title": "Docker: all options of docker run", "url": RUNREF},
        {"title": "Docker: open and connect ports", "url": D + "engine/network/port-publishing/"},
        {"title": "Docker: what is a container?", "url": D + "learn/content/what-is-a-container/"},
        {"title": "Python: datetime.UTC", "url": "https://docs.python.org/3/library/datetime.html#datetime.UTC"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d17.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d17.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (7,): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-first"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
