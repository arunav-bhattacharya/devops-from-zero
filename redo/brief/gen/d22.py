"""Lesson d22, "An image that is ready for the world": one part for each chapter of the film. Run: python3 redo/brief/gen/d22.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, python:3.13-slim, trivy 0.77.0, syft 1.58.0) with labs/nailbox-release.
The commands and the logs: brief/runs/d22/ (film, more, secret, boxes). The film: videos/story/d22.
The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d22_fig import F6
D = "https://docs.docker.com/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."

S1 = """If a secret is in a public image, make the secret invalid first. All other work comes after that.

1. Make the token invalid at the place that gave it to you, and get a new one.
2. Look into the log of that place: who used the old token?
3. Delete the image from the registry. This helps only against new downloads.
4. Find out how the secret came in, and repair the build.

The order is important. You cannot delete the copies that other people have. An invalid token has no value, also in a copy.

This is the Dockerfile of `nailbox:1.1`:

```dockerfile Dockerfile.first:3,6
FROM python:3.13-slim
WORKDIR /app
COPY pip.conf /etc/pip.conf
COPY requirements.txt .
RUN pip install -r requirements.txt
RUN rm /etc/pip.conf
COPY app.py .
CMD ["python", "app.py"]
```

The file `pip.conf` tells pip where the private store is. The token stands in the address, after the name `build`:

```ini pip.conf:2
[global]
index-url = http://build:nbx-practice-4711@host.docker.internal:8022/simple/
trusted-host = host.docker.internal
```

In this lab, the store is a small container on your laptop. `host.docker.internal` is the name of your laptop, as a container sees it. The film shows the address of a company in its place.

The token is an invented text. It opens only this store."""

S2 = """An archive is one file with many files in it, and `tar` is the tool that packs and opens it. `docker save` writes an image as such an archive, and each layer in it is an archive too. So you need no special tool to read a deleted file.

The script `open-layers.sh` saves the image, and gives each layer a number from the bottom to the top. Then it looks for a file name in each layer:

```text
$ ./open-layers.sh nailbox:1.1 pip.conf
layer 6: etc/pip.conf
layer 9: etc/.wh.pip.conf
$ tar -xOf layers/6.tar etc/pip.conf
[global]
index-url = http://build:nbx-practice-4711@host.docker.internal:8022/simple/
trusted-host = host.docker.internal
```

The options of `tar`: `-x` takes a file out, `-O` prints it, and `-f` names the archive.

`.wh.pip.conf` is an empty file, a whiteout. It says: the file `pip.conf` below is deleted. Docker obeys this mark when it starts a container. `tar` does not.

`docker history` shows which line made a layer:

| Layer | Line of the Dockerfile | Size |
|---|---|---|
| 1 to 4 | `FROM python:3.13-slim` | 159 MB |
| 6 | `COPY pip.conf /etc/pip.conf` | 12.3 kB |
| 8 | `RUN pip install ...` | 12.2 MB |
| 9 | `RUN rm /etc/pip.conf` | 8.19 kB |

These numbers count the full blocks on the disk, as a new installation of Docker does. The 8.19 kB of the delete are the place for the mark. So a delete also never makes an image smaller. An older installation counts only the bytes of the files: 123 B for `pip.conf`, and 0 B for the delete.

One case is different: a file that comes and goes in the same `RUN` line is in no layer. Docker saves only the result of the full line. This is good for the temporary files of an install. For a secret it is not enough, because the text of the line stays in the history."""

S3 = """Give a secret to the build with `--secret`, and use it in one `RUN` line with a secret mount. This is the full change:

```dockerfile Dockerfile.secret:4
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN --mount=type=secret,id=pipconf,target=/etc/pip.conf \\
    pip install -r requirements.txt
COPY app.py .
CMD ["python", "app.py"]
```

```bash
docker build -f Dockerfile.secret \\
    --secret id=pipconf,src=pip.conf -t nailbox:1.2 .
```

| Part | Meaning |
|---|---|
| `id=pipconf` | The name of the secret. It must be the same in the file and in the command |
| `src=pip.conf` | The file on your laptop |
| `target=/etc/pip.conf` | The place where this `RUN` line sees the file. Without it: `/run/secrets/pipconf` |

`ARG` looks simpler, and it is wrong for a secret. The history shows its value:

```text
$ docker history --no-trunc nailbox:arg | grep -o "RUN |1 TOKEN[^ ]*"
RUN |1 TOKEN=nbx-practice-4711
```

Three details that we tested:

- **A forgotten `--secret` gives a strange error.** pip does not see `pip.conf`, asks the public store, and says `No matching distribution found for nailbox-prices==1.4.0`. Write `type=secret,required=true` in the mount. Then the build says `secret pipconf: not found`.
- A new value of the secret does not make the step new. We built with a wrong token, and the step was `CACHED`. To test a new token, add `--no-cache`.
- The secret mount works also when `.dockerignore` names the file. So write `pip.conf` into it. Then no `COPY` can take the file by accident."""

S4 = """Write two `FROM` lines. The first stage installs, and the second stage becomes the image. This is the complete file:

```dockerfile Dockerfile:6,10
FROM python:3.13-slim AS build
COPY requirements.txt .
RUN --mount=type=secret,id=pipconf,target=/etc/pip.conf \\
    pip install --target=/libs -r requirements.txt

FROM python:3.13-slim
RUN pip uninstall -y pip
RUN useradd --uid 10001 app
WORKDIR /app
COPY --from=build /libs /libs
ENV PYTHONPATH=/libs
COPY app.py .
USER 10001
CMD ["python", "app.py"]
```

`pip install --target=/libs` puts all libraries into one folder, and `PYTHONPATH` tells Python where this folder is. The two lines about the user belong to the next part.

What did it change?

| | `nailbox:1.1` | `nailbox:1.2` |
|---|---|---|
| `DISK USAGE` in `docker images` | 218 MB | 210 MB |
| `pip --version` | `pip 26.2.2` | `executable file not found` |
| The token | In layer 6 | In no layer |

The size is almost the same, because the base is most of the image. An older installation of Docker says 154 MB and 149 MB, because it does not count the packed layers. A compiler is a tool that turns the code into orders for the computer. In a language with a compiler, the first stage has the compiler, and the last stage has only the finished program. There, the image becomes much smaller. The lesson [Java in a container](#d30) builds such an image.

Do two stages also protect a secret? Partly. We copied `pip.conf` into the first stage with `COPY`. The final image had no token, but the first stage had it.

The layers of the first stage stay in the build cache. When a pipeline sends its cache to a registry, the token goes there too. So use the secret mount also in the first stage."""

S5 = """An image with no `USER` line starts its app as root. Ask the image:

```text
$ docker run --rm nailbox:1.1 id
uid=0(root) gid=0(root) groups=0(root)
$ docker run --rm nailbox:1.2 id
uid=10001(app) gid=10001(app) groups=10001(app)
```

Two lines make the difference:

- `RUN useradd --uid 10001 app` makes the user.
- `USER 10001` is for all lines after it, and for the container.

Why is root in a container a risk? A container is a process on the server, and root in it has the number of root on the server. If an attacker gets out of the container through a fault in Docker or in Linux, he can have too many rights there. A normal user is a second wall.

Write `USER` below the lines that install or delete something, because these lines need root. Write the number and not the name. Kubernetes can refuse an image that runs as root, and it can only check a number.

`COPY` gives the files to root, also below `USER`. So the app can read its code and cannot change it:

```text
$ docker run --rm nailbox:1.2 sh -c "echo test >> app.py"
sh: 1: cannot create app.py: Permission denied
```

This can also stop your own app. An app that writes a file into `/app` now gets the same error. Give it a folder of its own:

```dockerfile
RUN mkdir /data && chown app /data
```

We put a volume on `/data`, and the user `app` wrote a file there. A second container read it. The volume took the owner from the folder in the image."""

S6 = """Scan with `--ignore-unfixed` first. Then you see only the faults that you can repair now:

```text
$ trivy image --ignore-unfixed nailbox:1.2
...
Total: 3 (UNKNOWN: 0, LOW: 0, MEDIUM: 3, HIGH: 0, CRITICAL: 0)
```

Under this line comes a table. We show only some of its columns:

| Library | Vulnerability | Installed Version | Fixed Version |
|---|---|---|---|
| Jinja2 | CVE-2024-56201 | 3.1.4 | 3.1.5 |
| Jinja2 | CVE-2024-56326 | 3.1.4 | 3.1.5 |
| Jinja2 | CVE-2025-27516 | 3.1.4 | 3.1.6 |

A name such as `CVE-2025-27516` is the public number of one fault: the year, and a number. CVE is short for Common Vulnerabilities and Exposures. All tools and all people use the same number, so you can search for it. Take the highest version in the last column. Here `jinja2==3.1.6` repairs all three.

Without the option, the scan found 233 more faults, all in the Linux packages of the base. Their status was `affected` or `fix_deferred`: no repair on that day. You cannot repair them with your own Dockerfile. Build again when the base has a new version, with `docker build --pull`.

The old image had 11 faults with a repair. Eight of them were in pip, which has libraries of its own inside. This is the real gain of the smaller image.

What does a clean scan not say?

- It does not know a fault that nobody reported.
- It does not test your own code.
- It finds secrets only in forms that it knows. It said nothing about our token, although it reads all layers. "Go deeper" shows how to add a rule.

`syft nailbox:1.2` prints the list of parts itself: 91 packages, and only `nailbox-prices` comes from the company. The lesson [The software supply chain](#d63) uses this list."""

S7 = """A program is a list of small orders for the processor, and each kind of processor has its own list. We made the order "add two numbers" for the two kinds. On `arm64` it is `20 00 00 0b`, and on `amd64` it is `8d 04 37`. The wrong processor cannot read it, so the program does not start.

Look which platform an image has, before you send it to a server:

```text
$ docker image inspect nailbox:1.2 --format '{{.Os}}/{{.Architecture}}'
linux/arm64
```

| Name | You find it in |
|---|---|
| `linux/arm64` | Macs with an Apple chip, AWS Graviton, Raspberry Pi |
| `linux/amd64` | Most servers, and PCs with Intel or AMD |

The wrong one gives the error `exec format error`. We saw it on the Mac with an image for `amd64`. Above the error, Docker prints a warning with the two platforms. The film leaves it out:

```text
WARNING: The requested image's platform (linux/amd64) does not match
    the detected host platform (linux/arm64/v8) ...
exec /usr/local/bin/python: exec format error
```

We broke the long warning into two lines.

One command builds both and sends them to a registry:

```bash
docker buildx create --name both --driver-opt network=host
docker build --builder both --platform linux/amd64,linux/arm64 \\
    --secret id=pipconf,src=pip.conf \\
    -t localhost:5001/nailbox:1.2 --push .
```

The builder `both` is a container that can build for two platforms at one time. A new Docker Desktop with the containerd image store can do this alone. An older store stops with `Multi-platform build is not supported for the docker driver`. `network=host` is there only because our registry is on the laptop.

The step `pip install` took @ARM@ seconds for `arm64` and @AMD@ seconds for `amd64`, because the Mac imitates the other processor. In two more runs, it took 5 to 7 seconds and 35 to 60 seconds. A pipeline can use a computer of each kind and does not have this wait.

`docker buildx imagetools inspect` shows the two images behind the name. It also lists two entries with the platform `unknown/unknown`. They are notes about the build, and nobody can start them.

Then pull the image from the registry, and open its layers one more time. You test the thing that the others get."""

S8 = """Use the steps that your image needs:

| Your case | Do this |
|---|---|
| A test that never leaves your laptop | One stage is enough |
| The build needs a token or a password | Secret mount |
| The build needs a compiler or other tools | Two stages |
| The image goes to a server | Normal user, scan, right platform |
| The image is public | All of this, and open the layers before the push |

You meet these steps at three places:

- In a code review. Look for `COPY` or `ARG` with a name such as token, key or password.
- In a pipeline. It scans each new image, and it stops when a fault has a repair.
- In a cluster. A rule there can refuse images that run as root.

Docker finds one of the faults itself:

```text
$ docker build --check -f Dockerfile.arg .
Check complete, 1 warning has been found!

WARNING: SecretsUsedInArgOrEnv - https://docs.docker.com/go/dockerfile/...
Do not use ARG or ENV instructions for sensitive data (ARG "TOKEN")
```

This check reads only the names in the file. For `Dockerfile.first`, with `COPY pip.conf` and `rm`, it says `no warnings found`. So no tool replaces the look into the layers."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


SEC = "--secret id=pipconf,src=pip.conf"
T1 = step("Build the image with the token", 5,
    ["Open a terminal in the folder `labs/nailbox-release`.",
     "Do you have a container of your own with the name `registry` or `packages`? Give it a different name first, for example `docker rename registry my-registry`, because this lesson deletes both later.",
     "Run the first command. It starts the private store, and the store wants the token.",
     "Copy the example file, and build the image.",
     "Run the last command. It looks for the file in a container."],
    "The build ends with `naming to docker.io/library/nailbox:1.1 done`. The container says `No such file or directory`.",
    "docker run -d --name packages -p 8022:8022 -e TOKEN=nbx-practice-4711 \\\n    -v \"$PWD/packages\":/srv python:3.13-slim python /srv/store.py\n"
    "cp pip.conf.example pip.conf\ndocker build -f Dockerfile.first -t nailbox:1.1 .\ndocker run --rm nailbox:1.1 cat /etc/pip.conf")
T2 = step("Find the deleted file", 4,
    ["Run the first line, and read the numbers of the two layers. The script needs the tool `jq`. A new macOS has it, and on Linux you install the package `jq`.",
     "Run the second line. If your file is in a different layer, change the number.",
     "Run the last line, and find the step that made the layer."],
    "`layer 6: etc/pip.conf`, then the file with the token `nbx-practice-4711`. The history has the line `COPY pip.conf /etc/pip.conf`.",
    "./open-layers.sh nailbox:1.1 pip.conf\ntar -xOf layers/6.tar etc/pip.conf\ndocker history nailbox:1.1")
T3 = step("Lend the token to one step", 6,
    ["Run the first two commands. They give the token with `ARG`, and find it in the history.",
     "Run the next build. It uses the secret mount.",
     "Run the last two commands. They look in the layers and in the history."],
    "First `TOKEN=nbx-practice-4711`, two times: in the step `ARG` and in the step `RUN`. Then `8 layers, and no pip.conf`, and the last command prints `0`.",
    "docker build -q -f Dockerfile.arg --build-arg TOKEN=nbx-practice-4711 \\\n    -t nailbox:arg .\ndocker history --no-trunc nailbox:arg | grep -o \"TOKEN=nbx[^ ]*\"\n"
    f"docker build -f Dockerfile.secret \\\n    {SEC} -t nailbox:1.2 .\n./open-layers.sh nailbox:1.2 pip.conf\ndocker history --no-trunc nailbox:1.2 | grep -c nbx-practice")
T4 = step("Build in two stages", 5,
    ["Run the first line. It uses the file `Dockerfile` with two stages.",
     "Look into the folder `/libs` of the image.",
     "Ask both images for pip.",
     "Compare the sizes."],
    "`/libs` has `jinja2`, `markupsafe` and `nailbox_prices.py`. The new image says `\"pip\": executable file not found`. The sizes are almost the same.",
    f"docker build {SEC} -t nailbox:1.2 .\ndocker run --rm nailbox:1.2 ls /libs\ndocker run --rm nailbox:1.1 pip --version\ndocker run --rm nailbox:1.2 pip --version\ndocker images nailbox")
T5 = step("Try to change the code", 3,
    ["Run the first two lines, and compare the numbers of the users.",
     "Run the third line. In the old image, the change works, and nothing comes back.",
     "Run the last line. It does the same in the new image."],
    "`uid=0(root)`, then `uid=10001(app)`. The last line prints `Permission denied`.",
    "docker run --rm nailbox:1.1 id\ndocker run --rm nailbox:1.2 id\ndocker run --rm nailbox:1.1 sh -c \"echo test >> app.py\"\ndocker run --rm nailbox:1.2 sh -c \"echo test >> app.py\"")
T6 = step("Scan, repair, scan again", 8,
    ["Install trivy, for example with `brew install trivy`.",
     "Run the first line. The first scan takes longer than the next ones, because trivy downloads its list.",
     "Run the next two lines. They write the new version into the list, and build again.",
     "Run the last line."],
    "First three faults in Jinja2. After the new version: no faults. Trivy can show new ones that people found after our run.",
    f"trivy image --ignore-unfixed nailbox:1.2\nsed -i.bak 's/3.1.4/3.1.6/' requirements.txt\ndocker build {SEC} -t nailbox:1.2 .\ntrivy image --ignore-unfixed nailbox:1.2")
T7 = step("Build for two processors, and look as a stranger", 10,
    ["Run the first two commands. They start a small registry and make the builder.",
     "Build for both platforms. The first time needs one or two minutes.",
     "Look at the platforms behind the name.",
     "Pull the image, and open its layers."],
    "The list has `linux/amd64` and `linux/arm64`. The last command says `9 layers, and no pip.conf`.",
    "docker run -d --name registry -p 5001:5000 registry:3.1.5\ndocker buildx create --name both --driver-opt network=host\n"
    f"docker build --builder both --platform linux/amd64,linux/arm64 \\\n    {SEC} \\\n    -t localhost:5001/nailbox:1.2 --push .\n"
    "docker buildx imagetools inspect localhost:5001/nailbox:1.2 | grep Platform\ndocker pull -q localhost:5001/nailbox:1.2\n./open-layers.sh localhost:5001/nailbox:1.2 pip.conf")
T8 = step("Let Docker check the file, and clean up", 4,
    ["Run the first two lines, and compare the results.",
     "Do the task below now, if you want to do it. It needs the private store.",
     "Run the other lines. They remove the containers, the builder and the images.",
     "Put the list back with `git restore requirements.txt`."],
    "One warning for `Dockerfile.arg`, and `no warnings found` for `Dockerfile.first`.",
    "docker build --check -f Dockerfile.arg .\ndocker build --check -f Dockerfile.first .\n"
    "docker rm -f packages registry\ndocker buildx rm both\ndocker image rm nailbox:1.1 nailbox:1.2 nailbox:arg localhost:5001/nailbox:1.2\nrm -r layers pip.conf requirements.txt.bak")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "The message", "steps": [1, 4], "still": "2.96", "body": S1, "try": T1, "no_figure": "The part is an order of four actions and two files. A list and the files show it.",
     "q": "A secret is in a public image. What do you do first?",
     "next": "The container has no such file. So where did the stranger find it?",
     "refs": [docs("pip: the configuration file", "https://pip.pypa.io/en/stable/topics/configuration/")]},
    {"h": "A delete only hides", "steps": [5, 8], "still": "6.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "The container has no such file. So where did the stranger find it?",
     "next": "The build needs the token. How does it get the token, and keep nothing?",
     "refs": [docs("Docker: docker image save", D + "reference/cli/docker/image/save/"), docs("OCI: layers and whiteouts", "https://github.com/opencontainers/image-spec/blob/main/layer.md")]},
    {"h": "Keep the secret out", "steps": [9, 11], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The build needs the token. How does it get the token, and keep nothing?",
     "next": "The secret is out. What else is in the image that the app does not need?",
     "refs": [docs("Docker: build secrets", D + "build/building/secrets/")]},
    {"h": "Two stages", "steps": [12, 14], "still": "13.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The secret is out. What else is in the image that the app does not need?",
     "next": "The app now has only what it needs. Which user runs it?",
     "refs": [docs("Docker: builds with more than one stage", D + "build/building/multi-stage/")]},
    {"h": "A normal user", "steps": [15, 15], "still": "15.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "The app now has only what it needs. Which user runs it?",
     "next": "Most parts of the image come from other people. Which of them have a known fault?",
     "refs": [docs("Docker: the line USER in good Dockerfiles", D + "build/building/best-practices/#user"), docs("Kubernetes: rules for the user of a container", "https://kubernetes.io/docs/concepts/security/pod-security-standards/")]},
    {"h": "A scan for known faults", "steps": [16, 17], "still": "17.96", "body": S6, "figure": F6, "try": T6,
     "q": "Most parts of the image come from other people. Which of them have a known fault?",
     "next": "The image works on your laptop. Does it also start on the server?",
     "refs": [docs("Trivy: which results to show", "https://trivy.dev/docs/latest/configuration/filtering/")]},
    {"h": "Two processors", "steps": [18, 20], "still": "19.96", "body": S7, "try": T7, "no_figure": FILM,
     "q": "The image works on your laptop. Does it also start on the server?",
     "next": "Do you need all of this for each image?",
     "refs": [docs("Docker: builds for more than one platform", D + "build/building/multi-platform/")]},
    {"h": "When you need this", "steps": [21, 23], "still": "22.96", "body": S8, "try": T8, "no_figure": "Five cases with the same properties are a table.",
     "q": "Do you need all of this for each image?",
     "next": "The review said yes to the line with the token. How do you read a change so that you find such a line? The lesson [Pull requests and code review](#d23) shows it.",
     "refs": [docs("Docker: the check for secrets in ARG and ENV", D + "reference/build-checks/secrets-used-in-arg-or-env/")]},
]

L = {
    "id": "d22", "format": 2, "title": "An image that is ready for the world", "minutes": 90, "film": "d22-concept", "terminal": {"dir": "nailbox-release", "branch": ""},
    "lead": "A stranger finds the token of Helen's company in her public image. Her build deletes the file with the token, so she does not understand how. She wants an image that has only what the app needs.",
    "goal": "By the end, you can open the layers of an image, keep a secret out, build in two stages, scan, and build for two processors.",
    "before": [
        {"id": "d19", "idea": "A Dockerfile is the list of steps that makes an image. `COPY` brings files in, and `RUN` starts a command during the build."},
        {"id": "d18", "idea": "An image is a stack of layers, and a registry keeps images for other computers."},
        {"id": "d20", "idea": "A volume keeps the data of an app outside of the container."}],
    "warmup": {
        "q": "A Dockerfile copies a file with a password, uses it, and deletes it in a later line. A stranger downloads the image. What can the stranger get?",
        "options": ["Only the app, because the file is deleted", "The password, because an earlier layer has the file", "Only the name of the file", "The password, but only from a running container"],
        "answer": 1,
        "why": "Each step makes a layer, and a finished layer never changes. The delete adds a mark that hides the file in a container. The part \"A delete only hides\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the build with a restaurant: the pans and the secret recipe stay in the kitchen, and the guest gets only the plate. This picture stops at one place. A guest cannot see the kitchen from the plate. In an image with one stage, everybody can, because each layer is still there. Only a second stage closes the window between the two.",
    "in_your_world": "Private libraries are common in companies, so many builds need a token: for Python, for npm or for Maven. You see it in the Dockerfile and in the pipeline that builds the image. In a cluster, the user of the image is important, because a rule can refuse images that run as root. Scans run in the pipeline and in the registry.",
    "mistake": "The usual mistake is `COPY` of a secret, then an install, then `RUN rm`. The container is clean, the review says yes, and `docker build --check` has no warning. You see the fault only when you open the layers. Use `RUN --mount=type=secret`, and write the name of the file into `.dockerignore`.",
    "compare": {
        "title": "Four ways to give a secret to a build",
        "head": ["Way", "Where it stays", "Who can read it"],
        "rows": [["`COPY`, then `RUN rm`", "In a layer", "Each person with the image"],
                 ["`ARG`", "In the history", "Each person with the image"],
                 ["`ENV`", "In the settings of the image, and in each container", "Each person with the image, and the app"],
                 ["`RUN --mount=type=secret`", "Only on your laptop", "Only this one step of the build"]],
        "note": "We tested all four. `docker run --rm nailbox:env sh -c 'echo $TOKEN'` printed the token that `ENV` had set."},
    "worked": {
        "title": "Read a Dockerfile as a stranger does",
        "steps": [
            {"say": "A teammate wants to publish this image. Read it, and ask for each line: what goes into a layer, and what goes into the history?",
             "code": "FROM python:3.13-slim\nWORKDIR /app\nCOPY . .\nENV PIP_CONFIG_FILE=/app/pip.conf\nRUN pip install -r requirements.txt && rm pip.conf\nCMD [\"python\", \"app.py\"]", "lang": "dockerfile"},
            {"say": "The delete is in the same `RUN` line as the install. This helps only for files that the same line made. `pip.conf` came in with `COPY`, so it is in an earlier layer.",
             "code": "$ ./open-layers.sh nailbox:task pip.conf\nlayer 6: app/pip.conf\nlayer 7: app/.wh.pip.conf", "lang": "text"},
            {"say": "`ENV` has only the place of the file, and no secret. This line is not a leak. But `COPY . .` takes each file of the folder, also files that come tomorrow.",
             "code": "ENV PIP_CONFIG_FILE=/app/pip.conf", "lang": "dockerfile"},
            {"say": "There is no `USER` line, so the app runs as root. There is one `FROM`, so pip goes out with the image. The task below repairs all of this.",
             "code": "$ docker run --rm nailbox:task id -u\n0", "lang": "text"}]},
    "lab": {
        "title": "Repair an image with a leak", "minutes": 20,
        "files": ["labs/nailbox-release/Dockerfile.task", "labs/nailbox-release/open-layers.sh", "labs/nailbox-release/app.py", "labs/nailbox-release/packages/store.py"],
        "run": "docker build -f Dockerfile.task -t nailbox:task .",
        "steps": ["Start the private store and make `pip.conf`, as in the first box. Then build `Dockerfile.task`, and find the token with `open-layers.sh`.",
                  "Write `pip.conf` into `.dockerignore`, and give the file with a secret mount. Do not look into the finished `Dockerfile`.",
                  "Make two stages, and copy only the libraries and `app.py` into the second one.",
                  "Add a normal user with a number.",
                  "Build again as `nailbox:task`, start the shop, and test it with `curl localhost:8000`."],
        "hints": ["`COPY . .` in the last stage takes all files again. Name the file that the app needs: `COPY app.py .`",
                  "`pip install --target=/libs` puts the libraries into one folder. The second stage needs `ENV PYTHONPATH=/libs`.",
                  "Start the shop with `docker run -d --name nailbox -p 8000:8000 nailbox:task`, and remove it with `docker rm -f nailbox`."],
        "done_when": "`./open-layers.sh nailbox:task pip.conf` finds nothing, `docker run --rm nailbox:task id -u` prints `10001`, and the shop answers `Drill: 89 euros`."},
    "drill": {
        "title": "Write the two halves of a secret mount", "minutes": 4,
        "prompt": "Close this page. Write the `RUN` line that installs `requirements.txt` with the secret `pipconf` at `/etc/pip.conf`. Then write the `docker build` command that gives the file `pip.conf` to it. Compare both with the page.",
        "answer": {"lang": "bash", "src": "# in the Dockerfile\nRUN --mount=type=secret,id=pipconf,target=/etc/pip.conf \\\n    pip install -r requirements.txt\n\n# in the terminal\ndocker build --secret id=pipconf,src=pip.conf -t nailbox:1.2 ."}},
    "recap": ["When a secret is public, make it invalid first.",
              "A delete in a later step hides a file, and the layer below still has it.",
              "A secret mount lends a file to one step, and leaves nothing in the image.",
              "Only the last stage becomes the image, and `USER 10001` takes away rights that the app does not need.",
              "A scan finds known faults, and the last column says which version repairs them.",
              "One name can have an image for each platform. Open the layers before it goes out."],
    "quiz": [
        {"q": "A teammate deletes the public image one minute after the push, because it had a token. Is the token safe again?",
         "options": ["Yes, because the image is gone", "Yes, if nobody started a container", "No, because somebody can have a copy. The token must become invalid", "No, until the registry deletes its log"],
         "answer": 2, "why": "Programs read public registries all the time, and one minute is enough for a download. You cannot see or delete a copy on another computer. Only an invalid token has no value."},
        {"q": "Your build uses a secret mount. Today you forgot the option `--secret`. pip says `No matching distribution found for nailbox-prices`. Why?",
         "options": ["The private store deleted the library", "pip did not see `pip.conf`, so it asked the public store", "The secret is in the wrong layer", "The library needs a different processor"],
         "answer": 1, "why": "Without `--secret`, the mount is empty and the step still runs. pip uses its standard store, and this store does not have the private library. With `required=true`, the build stops with a clear error."},
        {"q": "`docker build --check` has no warning, and the scan finds no secret. Which test can still find a token in the image?",
         "options": ["Start a container and list all files", "Open each layer of the saved image", "Run the scan with `--ignore-unfixed`", "Look at the size of the image"],
         "answer": 1, "why": "The check reads names in the Dockerfile, and the scan knows only some forms of secrets. A container does not show deleted files. The layers have everything that ever went in."},
        {"q": "An image has two stages. A teammate adds a large test tool to the first stage. What occurs with the final image?",
         "options": ["Nothing, because only copied files go into the last stage", "It gets the tool, but not its settings", "It becomes as large as both stages together", "The build stops, because a stage can have only one tool"],
         "answer": 0, "why": "The last stage starts from its own `FROM`. It gets only the files that a `COPY --from` line names. The tool costs time and place on the build computer."},
        {"q": "Nailbox now runs as the user 10001. It kept its orders in the file `/app/orders.txt`, and each new order fails with `Permission denied`. Which repair is correct?", "from": "d20",
         "options": ["Remove the `USER` line", "Start the container again", "Give each person all rights for `/app`", "Make a folder that belongs to the user, put a volume there, and write the orders into it"],
         "answer": 3, "why": "The code in `/app` belongs to root, and this is good. Data needs a place of its own. The user can write there, and the volume keeps the orders when a new container comes."}],
    "terms": [
        {"term": "Token", "plain": "A secret text that a program shows in place of a password."},
        {"term": "Whiteout", "plain": "A mark in a layer that hides a file of a lower layer."},
        {"term": "Secret mount", "plain": "A file that Docker lends to one step of the build. No layer keeps it."},
        {"term": "Build stage", "plain": "A part of a Dockerfile that starts with its own `FROM`. Only the last one becomes the image."},
        {"term": "Root", "plain": "The user with the number 0, who can do everything in a Linux system."},
        {"term": "CVE", "plain": "The public number of one known fault, for example CVE-2025-27516."},
        {"term": "Scan", "plain": "A comparison of the parts of an image with a list of known faults."},
        {"term": "Platform", "plain": "The system and the processor that an image fits, for example linux/amd64."}],
    "commands": [
        {"cmd": "docker history --no-trunc nailbox:1.2", "what": "Show the full text of each step of an image."},
        {"cmd": "./open-layers.sh nailbox:1.2 pip.conf", "what": "Look for a file in all layers (a script of this lab)."},
        {"cmd": "docker build --secret id=pipconf,src=pip.conf -t nailbox:1.2 .", "what": "Lend a file to the build."},
        {"cmd": "docker build --target build -t nailbox:build .", "what": "Build only the first stage, to look into it."},
        {"cmd": "docker run --rm nailbox:1.2 id", "what": "Show which user the container has."},
        {"cmd": "trivy image --ignore-unfixed nailbox:1.2", "what": "Show the known faults that have a repair."},
        {"cmd": "docker image inspect nailbox:1.2 --format '{{.Os}}/{{.Architecture}}'", "what": "Show the platform of an image."}],
    "explain_back": {
        "prompt": "A teammate says: \"The token was in the image only for one step. The next line deletes it, and I looked into the container.\" Explain why the token is still there, and what you change.",
        "answer": "Each step of the build makes a layer, and a finished layer never changes. The delete only adds a mark in a higher layer, so a container does not show the file. A person who saves the image can open the lower layer and read it. First we make the token invalid. Then we give the new one with a secret mount, which leaves nothing in the image."},
    "interview": [
        {"q": "How do you give a build access to a private package store?",
         "a": "With a secret mount. I give the file with `--secret` in the build command, and one `RUN` line mounts it. No layer and no history has it. I do not use `COPY`, `ARG` or `ENV`, because each person with the image can read them."},
        {"q": "What does a build with more than one stage give you?",
         "a": "The tools of the build stay in the first stage, and the last stage gets only the finished files. The image has fewer parts, so it has fewer known faults, and an attacker finds fewer tools. In a language with a compiler, it also becomes much smaller. For a small Python app, the size changes only a little."},
        {"q": "A scan shows 200 faults in your image. What do you do?",
         "a": "First I show only the faults that have a repair. I repair those in my own libraries with a new version. Faults in the base with no repair wait for a new base, so I build again regularly with `--pull`. If the number stays high, I look for a base with fewer parts."}],
    "deeper": {"minutes": 6, "body": """Can a scan find a token of your own company?

Yes, if you tell it the form. Trivy knows the tokens of large services, such as AWS and GitHub. For all others, you write a rule:

```yaml trivy-secret.yaml:6
rules:
  - id: nailbox-token
    category: Nailbox
    title: Token of the package store
    severity: CRITICAL
    regex: nbx-[a-z]+-[0-9]+
    keywords:
      - nbx-
```

```bash
trivy image --scanners secret --secret-config trivy-secret.yaml nailbox:1.1
```

We tested it with an image that copies `pip.conf` and deletes it again. With the standard rules, trivy found nothing. With this rule, it found the token, although the file was deleted: a scan of secrets reads the layers too. So give your tokens one clear beginning, such as `nbx-`. Then a rule is easy.

One surprise came with it. Our first token had the word `example` in it, and trivy did not report it, also not with the rule. A scan leaves some texts out, because they are usually not real secrets.

What is not there after `pip uninstall` in the last stage? pip is gone from the container and from the scan. But its files are still in the layer of the base, as each deleted file. For a tool this is no problem. To have no pip in any layer, take a base without pip."""},
    "sources": [
        {"title": "Docker: build secrets", "url": D + "build/building/secrets/"},
        {"title": "Docker: builds with more than one stage", "url": D + "build/building/multi-stage/"},
        {"title": "Docker: builds for more than one platform", "url": D + "build/building/multi-platform/"},
        {"title": "OCI: layers and whiteouts", "url": "https://github.com/opencontainers/image-spec/blob/main/layer.md"},
        {"title": "Trivy: secrets", "url": "https://trivy.dev/docs/latest/scanner/secret/"}],
}

# the times of the two builds, from brief/runs/d22/film1.log
TIMES = {"@ARM@": "2", "@AMD@": "18"}
for s in SECTIONS:
    for a, b in TIMES.items():
        s["body"] = s["body"].replace(a, b)

try:
    L["stage"] = json.loads((ROOT / "content/stage/d22.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d22.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-release"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
