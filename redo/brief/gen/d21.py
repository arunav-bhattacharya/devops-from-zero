"""Lesson d21, "One file for all containers": one part for each chapter of the film. Run: python3 redo/brief/gen/d21.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, Compose 5.1.4, redis:8.10.3, python:3.13-slim) with the shop of labs/nailbox-compose.
The commands and the logs: brief/runs/d21/ (film, more, period, extra, task, boxes). `run.py --page` there runs each box of this page from the record itself.
The film: videos/story/d21. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d21_fig import F5
C = "https://docs.docker.com/compose/"
E = "https://docs.docker.com/engine/"
SPEC = "https://docs.docker.com/reference/compose-file/services/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
LAB = ROOT.parent / "labs/nailbox-compose"
WRONG, RIGHT = (LAB / "compose.yaml").read_text().rstrip(), (LAB / "compose.right.yaml").read_text().rstrip()

S1 = """Two commands find this fault: `docker compose ps -a` shows who ended, and `docker compose logs` shows why.

The option `-a` is necessary. Without it, the list has only the containers that run, so the dead app is not in it. This is the list of the bad start, with three of its columns:

```text
$ docker compose ps -a
NAME              SERVICE   STATUS
nailbox-redis-1   redis     Up 1 second
nailbox-web-1     web       Exited (1) Less than a second ago
```

The number after `Exited` is the exit code of the program. `0` means that it ended with no error. Then ask the service for its words:

```text
$ docker compose logs web
web-1  | Nailbox reads the catalogue
web-1  | Nailbox ends, no catalogue: Redis is loading the dataset in memory
```

Now you know the reason: Redis got the question, and it was not ready.

Which start helps? We tried two ways:

| What you type | What Redis does | The app |
|---|---|---|
| `docker compose down`, then `docker compose up -d` | It reads all orders again | It ends again |
| Only `docker compose up -d`, when Redis is ready | It runs already, and it is ready | It starts |

So the habit "stop all and start all" makes this fault come back each time. The second way opens the shop, but the next full start has the same fault."""

S2 = f"""The format of the file is YAML. Learn it with something small, two tools and their prices:

```yaml tools.yaml:2
hammer:
  price: 12
  colours:
    - red
    - blue
saw:
  price: 20
```

- A line has a name, a colon, a space and a value: `price: 12`.
- Two more spaces at the start: the line belongs to the name above it. So 12 is the price of the hammer.
- A dash begins one entry of a list.

Use two spaces for each level, and no tabs. One wrong space is an error. We wrote a Compose file with three spaces before `restart`, where four are right:

```text
services:
  redis:
    image: redis:8.10.3
   restart: always
```

Compose refused it:

```text
yaml: while parsing a block mapping at line 1, column 3:
line 3, column 4: did not find expected key
```

The words are hard, but the number helps. The fault is in line 4, directly after the line that the message names. So look at this line and at the next one, and count the spaces.

Now the shop. Write one service for each container, and declare each volume one time. This is the full file of Kate:

```yaml compose.yaml:11
{WRONG}
```

Each option of the long commands has a line:

| `docker` command | `compose.yaml` |
|---|---|
| `docker build .` | `build: .` |
| `-p 8000:8000` | `ports:` |
| `-e REDIS_HOST=redis` | `environment:` |
| `-v nailbox-data:/data` | `volumes:` in the service |
| `docker volume create` | `volumes:` at the end of the file |
| `docker network create` | No line, because Compose makes a network |
| `--name redis` | The name of the service |

A service in this file is one entry: a name, and all that its container needs. On a Linux server, the same word means a program that always runs. In a text about servers, look which one it is.

All things of one file are a project. The first line, `name: nailbox`, gives its name. Without this line, Compose takes the name of the folder. The name stands in front of each thing:

- The containers are `nailbox-web-1` and `nailbox-redis-1`.
- The network is `nailbox_default`.
- The volume is `nailbox_orders`.

This volume is not the volume `nailbox-data` of the commands by hand. So the orders of a shop that you started by hand are not in the new project."""

S3 = """Five commands are enough for a normal day. Type them in the folder of the file:

| Command | What it does |
|---|---|
| `docker compose up -d` | Makes and starts what is not there yet |
| `docker compose ps -a` | Shows each container of the project and its state |
| `docker compose logs -f web` | Follows the output of one service |
| `docker compose exec redis redis-cli` | Runs a program in a container that runs |
| `docker compose down` | Removes the containers and the network |

You can type `up` as often as you want. Compose compares the file with the containers. We changed only the service `redis` in the file. Compose made a new container for Redis, and the app continued to run. This file has the health check of a later part, so the word is `Healthy` and not `Started`:

```text
$ docker compose up -d
 ✔ Container nailbox-redis-1 Healthy     15.5s
 ✔ Container nailbox-web-1   Running      0.0s
```

There is one trap. Compose builds an image only if the image is not there. After a change in `app.py`, `docker compose up -d` starts the old code, and it says nothing about it. Add `--build`:

```bash
docker compose up -d --build
```

`run` and `exec` look the same, but they are not. `exec` goes into a container that runs. `run --rm` makes one more container of a service, for one job, and removes it at the end. The script `fill.py` needs `run`, because it is a job and not a part of the shop."""

S4 = """The short form of `depends_on` waits for the start of a container, and for nothing more.

Do you want to see what Compose understands? `docker compose config` prints the file with all details. The short form `- redis` becomes this:

```yaml
depends_on:
  redis:
    condition: service_started
```

`service_started` is one of three conditions:

| Condition | Compose waits until |
|---|---|
| `service_started` | The container runs. Use it for a service that is ready at once |
| `service_healthy` | The health check is good. Use it for a database or a queue |
| `service_completed_successfully` | The container ended with exit code 0. Use it for a job that must be done first |

How large is the gap between started and ready? Redis writes it into its log. With an empty database, it was 0.06 seconds. With two million orders, it was from 3 to 13 seconds on our test Mac, because other programs used the same computer. The start of the film has about eight seconds, and this is a shorter run:

```text
$ docker compose logs redis | grep "only file"
redis-1  | ... * DB loaded from append only file: 5.549 seconds
```

This is why the fault is silent. The file is the same on each day, and only the data grows. A test with an empty database never shows it."""

S5 = f"""Add a check that reads the answer, and let the app wait for `service_healthy`. This is the full file `compose.right.yaml`. New are the condition under `depends_on`, the part `healthcheck`, and the two lines with `restart`:

```yaml compose.right.yaml:12
{RIGHT}
```

`CMD-SHELL` runs the line in a shell, and the sign `|` needs a shell. Exit code 0 is good, and 1 is bad.

Why is `redis-cli ping` alone not enough? We typed it while Redis read its data:

```text
$ docker compose exec redis redis-cli ping
(error) LOADING Redis is loading the dataset in memory
$ echo $?
0
```

With this weak check, Redis was `healthy` after 2.7 seconds, and the app ended with code 1. With `grep PONG`, Redis was `healthy` after 9.1 seconds, and the page opened.

The three numbers decide how long Compose waits:

| Line | Meaning |
|---|---|
| `interval: 2s` | The time between two checks |
| `timeout: 3s` | A check that needs longer is bad |
| `retries: 30` | So many bad checks in a row make the container unhealthy |

Without these lines, Docker takes 30 seconds, 30 seconds and 3. With `retries: 3` and `interval: 2s`, Redis had too little time, and Compose stopped with an error:

```text
dependency failed to start: container nailbox-redis-1 is unhealthy
```"""

S6 = """A restart policy starts a container again. It does not make your app wait, and it does not protect your data.

The line `restart: unless-stopped` stands in the two services. Docker Engine obeys it, also when no Compose command runs. You can choose from four values:

| Value | Program ends with an error | You stop it yourself |
|---|---|---|
| `"no"`, the default | Stays down | Stays down |
| `on-failure` | Starts again | Stays down |
| `always` | Starts again | Stays down until Docker starts again |
| `unless-stopped` | Starts again | Stays down |

We shut Redis down with the policy in the file. Docker started it again, and it read its orders. For these seconds, the page said `no database at redis`. Then it worked, and nobody typed a command.

Is a restart policy for the app a cure for the bad start too? We tried it with the short form of `depends_on`. The app ended four times, started again each time, and was there at the fifth start. This works, but the log is full of errors, and a real fault looks the same. Use the health check for the start, and the policy for later.

When you stop the shop, one letter decides about your data:

| Command | Containers, network | Volume |
|---|---|---|
| `docker compose stop` | The containers stop, and stay there | Stays |
| `docker compose down` | Removed | Stays |
| `docker compose down -v` | Removed | Deleted |

`down -v` asks no question. After it, our page said `orders: 0`."""

S7 = """Compose is for more than one container on one computer. Count the containers, and then count the computers:

| You have | Use |
|---|---|
| One container, no database | `docker run` |
| Two or more containers, one computer | `compose.yaml` |
| Tests in a pipeline that need a database | `compose.yaml`, and `down -v` at the end |
| One small server, and a short stop is allowed | `compose.yaml` with restart policies |
| Many servers, or no stop is allowed | A system such as Kubernetes |

You meet the file in three places of your work:

- In the main folder of a new project. Look for `compose.yaml` first, because it shows which parts the app needs. Older projects have `docker-compose.yml`, and Compose reads it too.
- In a pull request that adds a service. Look for its health check and its volume.
- In the script of a pipeline. There, `docker compose up -d --wait` ends only when all services run and all checks are good.

What must not be in the file? No password that works. The file is in Git, and each person with the repository can read it."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


READY = "until curl -s localhost:8000 | grep orders; do sleep 1; done"
T1 = step("Make the fault of Kate", 8,
    ["Open a terminal in the folder `labs/nailbox-compose`. Run the first line of the box: it builds the image and starts the shop.",
     "Run the next line. It writes two million orders, and it can need one minute.",
     "Remove the containers, and start all again.",
     "Wait three seconds. Then look at the list and at the log."],
    "`web` has the state `Exited (1)`, and its last line ends with `Redis is loading the dataset in memory`. Redis needs about 530 MB of memory for this. If your computer has little memory, use `fill.py 500000`.",
    "docker compose up -d --build\ndocker compose run --rm web python fill.py\ndocker compose down\ndocker compose up -d\nsleep 3\ndocker compose ps -a\ndocker compose logs web")
T2 = step("Find each thing of the project", 5,
    ["Open `compose.yaml` in your editor, and find the two services.",
     "Run the first line of the box. It waits until Redis is ready. Then start the app with the second line.",
     "Run the next three lines. Compare each name with the file.",
     "Run the last line. It asks for the address of the name `redis`."],
    "The services `redis` and `web`, the network `nailbox_default`, the volume `nailbox_orders`, and one line with an address and the name `redis`. Your address can be different.",
    "until docker compose exec redis redis-cli ping | grep PONG; do sleep 1; done\ndocker compose up -d\ndocker compose config --services\ndocker network ls --filter name=nailbox_\ndocker volume ls --filter name=nailbox_\ndocker compose exec web getent hosts redis")
T3 = step("Use the commands of a normal day", 5,
    ["Run the first line of the box. All is there, so Compose changes nothing.",
     "Ask Redis for the number of orders.",
     "Remove the project with `down`.",
     "Look for the containers, and then for the volume."],
    "Two times `Running`, then `(integer) 2000000`. After `down`, the list of containers is empty, and the volume `nailbox_orders` is still there.",
    "docker compose up -d\ndocker compose exec redis redis-cli llen orders\ndocker compose down\ndocker compose ps -a\ndocker volume ls --filter name=nailbox_")
T4 = step("Measure the gap", 5,
    ["Run the first two lines of the box, one directly after the other. Only Redis starts, and it is not ready.",
     "Run the third line. It asks each second, and it ends at the first `PONG`.",
     "Read the time in the log.",
     "Start the app now, and open the page."],
    "First `(error) LOADING Redis is loading the dataset in memory`, later `PONG`. The log shows your number of seconds. The page shows `orders: 2000000`. If the second line says `PONG`, your computer was faster than you.",
    'docker compose up -d redis\ndocker compose exec redis redis-cli ping\nuntil docker compose exec redis redis-cli ping | grep PONG; do sleep 1; done\ndocker compose logs redis | grep "only file"\ndocker compose up -d\nsleep 1\ncurl localhost:8000')
T5 = step("Make the app wait", 8,
    ["Change `compose.yaml` in your editor: the long form of `depends_on`, the health check, and the two lines with `restart`.",
     "Compare your file with the first line of the box. No output means that the two files are the same.",
     "Run the next line. It copies the correct file, so you continue with the same text.",
     "Remove the containers, and start all with one command. Look at the line of Redis.",
     "Look at the list, and open the page."],
    "The command `up` waits at Redis, 9 seconds in our run. Then it shows `Healthy`, and after it `Started` for the app. The page shows `orders: 2000000`.",
    "diff compose.yaml compose.right.yaml\ncp compose.right.yaml compose.yaml\ndocker compose down\ndocker compose up -d\ndocker compose ps\nsleep 1\ncurl localhost:8000")
T6 = step("Stop the database, and type nothing", 6,
    ["Run the first two lines of the box. They shut Redis down and ask for the page.",
     "Run the third line. It asks each second until the page has the orders.",
     "Look how often Docker started Redis again.",
     "Remove the project, start it, and ask for the page one more time."],
    "First `no database at redis`. After Redis is ready, `orders: 2000000`. The number of restarts is `1`. After `down` and `up`, all orders are there.",
    f"docker compose exec redis redis-cli shutdown\ncurl localhost:8000\n{READY}\ndocker inspect nailbox-redis-1 --format '{{{{.RestartCount}}}}'\ndocker compose down\ndocker compose up -d\n{READY}")
T7 = step("Look for the short form", 4,
    ["Run the two lines of the box. They remove all things of this lesson.",
     "Now go to a folder with your own projects. Run this line there, it only reads: `grep -rn -A 2 \"depends_on\" --include=\"*compose*.y*ml\" .`",
     "It finds each `depends_on` in a Compose file. For each result, find the condition. A line such as `- redis` is the short form."],
    "The box removes the containers, the network, the volume and the image. With `grep` in the folder of the lab, you see `condition: service_healthy`.",
    'docker compose down -v\ndocker image rm nailbox-web')

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Started, and not there", "steps": [1, 3], "still": "3.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Docker says started, and the browser finds no page. Where do you look first?",
     "next": "One command started two containers. What stands in the file behind it?",
     "refs": [docs("Docker Compose: the command ps", "https://docs.docker.com/reference/cli/docker/compose/ps/")]},
    {"h": "One file, two services", "steps": [4, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": "The film builds the file line by line. The table has the two forms side by side.",
     "q": "One command started two containers. What stands in the file behind it?",
     "next": "The file is there. Which commands do you type each day?",
     "refs": [docs("Compose file: services", SPEC), docs("Docker Compose: the name of a project", C + "how-tos/project-name/")]},
    {"h": "Up, look, down", "steps": [10, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The file is there. Which commands do you type each day?",
     "next": "The start order was in the file. Why was it not enough?",
     "refs": [docs("Docker Compose: networks and names", C + "how-tos/networking/"), docs("Docker Compose: the command run", "https://docs.docker.com/reference/cli/docker/compose/run/")]},
    {"h": "Started is not ready", "steps": [12, 14], "still": "14.96", "body": S4, "try": T4, "no_figure": "The film shows the line of time. The three conditions have the same properties, so a table says it.",
     "q": "The start order was in the file. Why was it not enough?",
     "next": "Who can tell Compose that Redis is ready?",
     "refs": [docs("Docker Compose: control the start order", C + "how-tos/startup-order/")]},
    {"h": "The health check", "steps": [15, 18], "still": "18.96", "body": S5, "figure": F5, "try": T5,
     "q": "Who can tell Compose that Redis is ready?",
     "next": "The start is safe. What happens when Redis stops at noon?",
     "refs": [docs("Dockerfile: HEALTHCHECK, its numbers and exit codes", "https://docs.docker.com/reference/dockerfile/#healthcheck"), docs("Redis: the program redis-cli", "https://redis.io/docs/latest/develop/tools/cli/")]},
    {"h": "Stop and restart", "steps": [19, 21], "still": "20.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "The start is safe. What happens when Redis stops at noon?",
     "next": "Is this file enough for each app?",
     "refs": [docs("Docker: start containers automatically", E + "containers/start-containers-automatically/"), docs("Docker Compose: the command down", "https://docs.docker.com/reference/cli/docker/compose/down/")]},
    {"h": "When Compose is enough", "steps": [22, 25], "still": "22.96", "body": S7, "try": T7, "no_figure": "The five cases have the same properties, so a table says it.",
     "q": "Is this file enough for each app?",
     "next": "The shop starts in the correct order. But what is in its image? The lesson [An image that is ready for the world](#d22) looks into it.",
     "refs": [docs("How Compose works", C + "intro/compose-application-model/")]},
]

L = {
    "id": "d21", "format": 2, "title": "One file for all containers", "minutes": 85, "film": "d21-concept", "terminal": {"dir": "nailbox-compose", "branch": ""},
    "lead": "Kate shows her shop Nailbox to a customer. Docker says started, and the page is not there. The app asked the database too early, and ended. Kate wants one file that starts all parts in the correct order.",
    "goal": "By the end, you can write one file for an app and its database, make the app wait, and find why a start fails.",
    "before": [
        {"id": "d20", "idea": "A volume keeps data outside of a container, and in a network of your own the name of a container is its address."},
        {"id": "d18", "idea": "`docker build` makes an image from the Dockerfile of a folder."},
        {"id": "d15", "idea": "Each program ends with an exit code. Zero means that all is good."}],
    "warmup": {
        "q": "The file says that the app depends on the database, in the short form. The database needs eight seconds to read its data. When does Compose start the app?",
        "options": ["After the eight seconds", "When the container of the database runs, in less than a second", "At the same moment as the database", "Never, because the database is not healthy"],
        "answer": 1,
        "why": "The short form of `depends_on` waits only until the container runs. In our run, the app started about one second after the command, and it ended with an error. The part \"Started is not ready\" has the measured times."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the Compose file with the score of an orchestra, and the health check with the sign of a player: I am ready. This picture stops at one place. A conductor leads until the last note. Compose only starts the parts and ends, and then Docker Engine alone looks after them.",
    "in_your_world": "Many repositories have a `compose.yaml` in the main folder, so a new developer starts the app and its database with one command. A pipeline uses the same file: it starts the database, waits until it is healthy, runs the tests, and removes all with `down -v`. On one small server, the file runs the real shop.",
    "mistake": "The usual mistake is a health check that never says no. It runs a program that ends with zero also when the database is not ready. The state `healthy` comes too early, and the fault is still there. Test your check: start the database alone with much data, and run the check by hand in the first seconds. It must end with 1.",
    "compare": {
        "title": "Which start did what, with two million orders?",
        "head": ["What stands in the file", "Redis in the output", "The app"],
        "rows": [["`depends_on` in the short form", "Started, 0.7 s", "Exited (1)"],
                 ["`service_healthy`, check `redis-cli ping`", "Healthy, 2.7 s", "Exited (1)"],
                 ["`service_healthy`, check with `grep PONG`", "Healthy, 9.1 s", "Started, 9.2 s"],
                 ["The same check, but `retries: 3`", "Unhealthy, 7.3 s", "Not started"]],
        "note": "One run for each line, on a Mac with other work at the same time. We started each of the first three files three more times, and the app did the same. If your computer reads the data in less than two seconds, the weak check can look good."},
    "worked": {
        "title": "From one long command to one service",
        "steps": [
            {"say": "Kate starts Redis with this command. Take it apart from left to right. The word after `--name` becomes the name of the service. The network needs no line.",
             "code": "docker run -d --name redis \\\n    --network nailbox-net \\\n    -v nailbox-data:/data redis:8.10.3 \\\n    redis-server --appendonly yes", "lang": "bash"},
            {"say": "The image and the words after it are the next two lines. `command` replaces the standard command of the image.",
             "code": "redis:\n  image: redis:8.10.3\n  command: redis-server --appendonly yes", "lang": "yaml"},
            {"say": "The option `-v` becomes a line under `volumes`. The name on the left must also stand at the end of the file. Without this, Compose stops with an error about an undefined volume.",
             "code": "redis:\n  image: redis:8.10.3\n  command: redis-server --appendonly yes\n  volumes:\n    - orders:/data", "lang": "yaml"},
            {"say": "Two things were not in the command: how to know that Redis is ready, and what to do when it ends. They are the last lines.",
             "code": "redis:\n  image: redis:8.10.3\n  command: redis-server --appendonly yes\n  volumes:\n    - orders:/data\n  healthcheck:\n    test: [\"CMD-SHELL\", \"redis-cli ping | grep PONG\"]\n    interval: 2s\n    timeout: 3s\n    retries: 30\n  restart: unless-stopped", "lang": "yaml"}]},
    "lab": {
        "title": "Let a job run before the shop opens", "minutes": 15,
        "files": ["labs/nailbox-compose/app.py", "labs/nailbox-compose/fill.py"],
        "run": "cd ~/code/devops-from-zero/labs/nailbox-compose\ndocker compose down -v",
        "steps": ["Start with the correct file of the box \"Make the app wait\", and with no data: run the commands above.",
                  "Add a third service with the name `fill`. It has the same `build` and `environment` as `web`, and the command `python fill.py 1000`. It waits until Redis is healthy.",
                  "Let `web` wait for two things: Redis is healthy, and `fill` ended with no error.",
                  "Start all with one command, and look at `docker compose ps -a`.",
                  "Save one order with `curl -d \"1001 pliers\" localhost:8000/orders`. Type `docker compose up -d` again, and look at the number of orders. What occurred, and why?"],
        "hints": ["The condition for a job is `service_completed_successfully`.",
                  "A job must not have a restart policy, because it is correct that it ends.",
                  "The script deletes the list of orders at its start. Compose starts a job again at each `up`, because its container does not run."],
        "done_when": "After `down -v` and one `up -d`, the page shows `Nailbox, tools: 3, orders: 1000`, and `fill` has the state `Exited (0)`."},
    "drill": {
        "title": "Write the two halves of the wait", "minutes": 4,
        "prompt": "Close this page. Write the lines that make `web` wait until `redis` is ready: the lines in the service `web`, and the lines in the service `redis`. Then compare.",
        "answer": {"lang": "yaml", "src": "web:\n  depends_on:\n    redis:\n      condition: service_healthy    # wait for the check\n\nredis:\n  healthcheck:\n    # grep ends with 1 if PONG is not there\n    test: [\"CMD-SHELL\", \"redis-cli ping | grep PONG\"]\n    interval: 2s\n    timeout: 3s\n    retries: 30                     # about one minute"}},
    "recap": ["`docker compose ps -a` shows which container ended, and `docker compose logs` shows why.",
              "A Compose file has one service for each container, and it declares the volumes.",
              "`up` makes what is not there, and `down` removes the containers and the network.",
              "The short form of `depends_on` waits until the container runs, not until its program can answer.",
              "A health check ends with zero only when the service is ready, and `service_healthy` waits for it.",
              "A restart policy starts a container again. The app must ask the database again itself."],
    "quiz": [
        {"q": "Your app waits with `condition: service_healthy`. In the first seconds, it still finds a database that is not ready. `docker compose ps` says `healthy`. Where is the fault?",
         "options": ["In the start order", "In the check: it ends with zero too early", "In the network of the project", "In the restart policy of the app"],
         "answer": 1, "why": "Docker believes the exit code of the check. If the check only sees that the program answers, an error is good enough for it. Let the check read the answer."},
        {"q": "You correct a word in `app.py` and type `docker compose up -d`. The page shows the old word. What do you type?",
         "options": ["`docker compose down -v`", "`docker compose restart web`", "`docker compose up -d --build`", "`docker compose logs web`"],
         "answer": 2, "why": "The code is in the image, and Compose builds an image only when it is not there. `--build` makes a new image, and then Compose replaces the container. `down -v` also deletes your data."},
        {"q": "`web` and `redis` are two services of one file. The app uses the address `localhost:6379` and finds nothing. What is the correct address?",
         "options": ["`redis:6379`", "`nailbox:6379`", "`127.0.0.1:6379`", "The address needs `ports:` in the service redis first"],
         "answer": 0, "why": "All services of a file are in one network, and the name of the service is the address. In the container of the app, `localhost` is this container. `ports:` opens a port for your computer, and the app does not need it."},
        {"q": "At noon, the database ends for ten seconds and comes back because of its restart policy. The app stays broken until you restart it by hand. What must change?",
         "options": ["`depends_on` needs a longer time", "The database needs a second volume", "The health check needs more retries", "The app must connect again after an error"],
         "answer": 3, "why": "`depends_on` and the health check work at the start. Later, only the app can help itself. Nailbox opens a new connection for each request, so it finds the database again."},
        {"q": "The page after `docker compose down` and `docker compose up -d` shows all orders. Why are they still there?", "from": "d20",
         "options": ["They are in the image", "They are in a volume, and `down` does not remove it", "They are in the writable layer of the container", "Compose saves them in `compose.yaml`"],
         "answer": 1, "why": "`down` removes the containers with their writable layers. The orders are in the volume `nailbox_orders`, outside of the containers. Only `down -v` deletes it."}],
    "terms": [
        {"term": "YAML", "plain": "A form of text for settings. A line has a name and a value, and the spaces show what belongs together."},
        {"term": "Compose file", "plain": "The file `compose.yaml`. It says which containers and volumes an app needs."},
        {"term": "Service", "plain": "One entry in the Compose file: a name, and all that its container needs."},
        {"term": "Project", "plain": "All things that Compose makes from one file. They have the same name in front."},
        {"term": "depends_on", "plain": "The start order: which service must be there before this one starts."},
        {"term": "Health check", "plain": "A small command that Docker repeats in a container, to know if the program in it is ready."},
        {"term": "Exit code", "plain": "The number with which a program ends. Zero is good, and each other number is an error."},
        {"term": "Restart policy", "plain": "The rule that tells Docker when to start a container again after its program ended."}],
    "commands": [
        {"cmd": "docker compose up -d", "what": "Make and start all that the file says, in the background."},
        {"cmd": "docker compose up -d --build", "what": "The same, with a new image from the code of now."},
        {"cmd": "docker compose up -d --wait", "what": "The same, and end only when all services run and are healthy."},
        {"cmd": "docker compose ps -a", "what": "List the containers of the project, also those that ended."},
        {"cmd": "docker compose logs -f web", "what": "Follow the output of one service."},
        {"cmd": "docker compose exec redis redis-cli ping", "what": "Run a program in a container that runs."},
        {"cmd": "docker compose run --rm web python fill.py", "what": "Run one job in an extra container of a service."},
        {"cmd": "docker compose config", "what": "Print the file as Compose understands it, or its error."},
        {"cmd": "docker compose down", "what": "Remove the containers and the network. The volumes stay."},
        {"cmd": "docker compose down -v", "what": "Remove the volumes too, with all data in them."}],
    "explain_back": {
        "prompt": "A teammate says: \"We have `depends_on` in the file, so the app never starts before the database is ready.\" Explain in three or four sentences when this is wrong, and what is missing.",
        "answer": "In its short form, `depends_on` waits only until the container of the database runs. The program in it can still read its data, and this time grows with the data. So the app can ask too early, although the order was correct. The database needs a health check that ends with zero only when it can answer, and the app needs the condition `service_healthy`."},
    "interview": [
        {"q": "What is the difference between `docker run` and Docker Compose?",
         "a": "`docker run` starts one container, and I give all options in the command. A Compose file describes all containers, volumes and networks of an app, and it is in Git beside the code. `docker compose up` compares the file with what is there, and makes only the difference. I take it when an app has two or more containers on one computer."},
        {"q": "How do you make an app wait for its database in Compose?",
         "a": "I give the database a health check, and the app gets `depends_on` with the condition `service_healthy`. The check must test the answer and not only the connection. For example, `redis-cli ping` ends with zero while Redis still loads, so I look for `PONG`. I also let the app try again, because the condition helps only at the start."},
        {"q": "Is Docker Compose good for production?",
         "a": "It can be enough for a small app on one server, with restart policies, exact image versions and backups. It has a clear limit: it knows only one computer. When this computer dies, all is down, and a new version means a short stop. If the app must stay open, I choose a system for many servers, such as Kubernetes, or a service of a cloud."}],
    "deeper": {"minutes": 6, "body": """How do you change one value without a change in the file?

Write a variable with a default into `compose.yaml`:

```yaml
image: redis:${REDIS_VERSION:-8.10.3}
```

Compose looks for the value in three places. We checked the order with `docker compose config`:

| Where the value is | What we saw |
|---|---|
| In no place | `redis:8.10.3`, the default |
| In a file `.env` beside `compose.yaml` | `redis:8.10.2` from `.env` |
| In `.env` and in the shell | `redis:8.10.1` from the shell |

A value in `.env` goes into the Compose file, not into the container. A container gets it only through `environment` or `env_file`. Keep `.env` out of Git if it has a password in it.

How do you add something only for your laptop? Write a second file, `compose.override.yaml`. Compose reads it after the first one and puts the two together. We opened the port of Redis in this way, and the main file stayed as it was. `docker compose -f compose.yaml up -d` ignores the second file, so a pipeline gets only the main file.

What if a database needs minutes, and you still want to find a dead one quickly? Give the check a start time:

```yaml
healthcheck:
  test: ["CMD-SHELL", "redis-cli ping | grep PONG"]
  interval: 2s
  retries: 3
  start_period: 60s
  start_interval: 1s
```

In the first 60 seconds, a bad answer does not count. After the first good answer, or after this time, three bad answers in a row are enough for `unhealthy`. In this time, Docker asks each `start_interval`, and its default is 5 seconds. With the lines above, our two million orders loaded with no error, although `retries` was only 3."""},
    "sources": [
        {"title": "Docker Compose: control the start order", "url": C + "how-tos/startup-order/"},
        {"title": "Compose file: services", "url": SPEC},
        {"title": "Dockerfile: HEALTHCHECK", "url": "https://docs.docker.com/reference/dockerfile/#healthcheck"},
        {"title": "Docker: start containers automatically", "url": E + "containers/start-containers-automatically/"},
        {"title": "Redis: the program redis-cli", "url": "https://redis.io/docs/latest/develop/tools/cli/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d21.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d21.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-compose"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
