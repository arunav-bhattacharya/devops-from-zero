"""Lesson d18, "Images, layers and versions": one part for each chapter of the film. Run: python3 redo/brief/gen/d18.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3) with labs/nailbox-price, python:3.13-slim and registry:3.1.5.
The two servers are containers of docker:29.5.3-dind, each with its own Docker Engine. The commands and the logs: brief/runs/d18/.
The film: videos/story/d18. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d18_fig import F5
D = "https://docs.docker.com/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
DIG = "docker buildx imagetools inspect --format '{{.Manifest.Digest}}' localhost:5001/nailbox:"

S1 = """The price of the drill is one line of code. All images of this lesson come from this small file:

```python price.py:3
\"\"\"The price rule of the shop Nailbox.\"\"\"

OFFER = 20


def price(list_price):
    return list_price - OFFER
```

The list price is 99 euros. With `OFFER = 20` the shop says 79, and with `OFFER = 10` it says 89.

When two servers show different things, people often compare the name of the image. This check proves nothing. These are the facts of the two servers:

| Question | Server 1 | Server 2 |
|---|---|---|
| Image name | `latest` | `latest` |
| Price | 79 euros | 89 euros |
| When did this image come? | Monday | Thursday |

The full name in `docker ps` is `registry.nailbox.example/nailbox:latest`, on the two servers.

You can make the same fault on one computer. There, Docker has a small help for you. When the name moved to a new image, `docker ps` shows the ID of the old image and not its name:

```text
IMAGE            NAMES
nailbox:latest   server2
b6285b4e58ef     server1
```

This is a part of the output. An ID in the column `IMAGE` says: at this moment, this container has no image name on this computer. On two servers you do not get this help, because each server knows only its own images.

The builds in the boxes have the option `--provenance=false`. It leaves out a note about the build, so you get the same list of layers as we did."""

S2 = """An image has two things: layers with files, and a small file with settings. A step of the Dockerfile that changes files makes a layer. A step such as `CMD` changes only the settings.

```dockerfile Dockerfile
FROM python:3.13-slim
WORKDIR /app
COPY app.py .
COPY price.py .
CMD ["python", "app.py"]
```

`docker history nailbox:latest` shows one line for each step, the last step first. We left out six lines with settings of the base, and we shortened the text of the steps:

| Step | Size | From |
|---|---|---|
| `CMD ["python" "app.py"]` | 0B | Nina |
| `COPY price.py .` | 109B | Nina |
| `COPY app.py .` | 869B | Nina |
| `WORKDIR /app` | 0B | Nina |
| `RUN`: short names for Python | 36B | Base |
| `RUN`: Python itself | 39MB | Base |
| `RUN apt-get update`, and more | 3.72MB | Base |
| `debian.sh`: a small Linux | 101MB | Base |

A size of `0B` has two possible reasons. `CMD` makes no layer. `WORKDIR` makes a layer with a folder in it, and a folder has no bytes of its own. For the exact number, count the layers: `docker image inspect --format '{{len .RootFS.Layers}}' nailbox:latest` prints 7, and 4 for `python:3.13-slim`.

Docker has two ways to store images, and the newer one counts the space on the disk. There, the same small file has `12.3kB` in this list and not `109B`, and Python has `43.8MB`.

On its way to a server, each layer is packed and compressed. So all seven layers have 44.6 MB there, and not 144 MB. The layer with `price.py` has 219 bytes. The file has only 109 bytes, but the layer also has its name, its rights and its time.

What does a delete cost? We built the same shop in three ways:

| How the 20 MB file goes away | Files in `/app` | Size of the image |
|---|---|---|
| It was never there | 2 | 144 MB |
| `COPY photos.zip .`, then `RUN rm photos.zip` | 2 | 164 MB |
| Made and deleted in one `RUN` step | 2 | 144 MB |

So clean up in the same step that makes the file. A file that comes with `COPY` cannot get smaller later, so do not copy it. The lesson [A Dockerfile that builds in seconds](#d19) has the file `.dockerignore` for this.

Can a person get the deleted file back? Yes, and it needs no special tool. We saved the image with `docker save` and looked into its layers:

```text
app/.wh.photos.zip              0 bytes
app/photos.zip         20,000,000 bytes
```

This is the list in short form. The first line is the mark that hides the file. The second line is the file itself, in the layer below. With a password it is the same. If a password was in a layer one time, change the password."""

S3 = """A full image name has up to four parts. When you leave a part out, Docker fills it in:

| Part | Example | If you leave it out |
|---|---|---|
| Registry | `localhost:5001` | Docker Hub, `docker.io` |
| Path and name | `nailbox`, `team/nailbox` | On Docker Hub, a name alone gets `library/` in front |
| Tag | `:1.1` | `:latest` |
| Digest | `@sha256:cce9...` | Docker takes the image of the tag |

So `nginx` means `docker.io/library/nginx:latest`.

`docker push` looks at the first part of the name and sends the image there. This is the reason for `docker tag` before each push to a new address. `docker tag` copies nothing.

The registry of the film needs no sign-in, because only your laptop can reach it. For a registry of a company, use `docker login` with its address first.

What does Docker do when the name is on the computer already? We tried it on server 1, which had the image of Monday:

| Command | Does it ask the registry? | Which image runs after it? |
|---|---|---|
| `docker run nailbox:latest` | No, the name is there | The old one: 79 |
| `docker pull nailbox:latest` | Yes | The old one: 79. The container did not change |
| `docker run --pull always nailbox:latest` | Yes | The new one: 89 |

The table has short names, without the address of the registry.

The second line is a frequent trap. `docker pull` changes what is on the disk. A container keeps the image that it started from. You must remove it and start a new one.

`--pull always` is not the full answer. It gets the image that has the label at this moment. A server that starts one hour later can get a different one."""

S4 = """SHA-256 is a calculation. It reads any number of bytes and gives 256 bits, and people write them as 64 characters: `0` to `9` and `a` to `f`. One changed digit in `price.py` gives a different result:

```text
$ shasum -a 256 price.py
19437ed4b358eef9b1307e708d6e08122b94558a642e1aabe31deacbc87db619  price.py
```

This was the file with `OFFER = 20`. And this is the same file with `OFFER = 10`:

```text
$ shasum -a 256 price.py
8c80db262e40f0cca170cabdc23ed747a63b59ac88463801069a348827080842  price.py
```

The list of the layers is a small text file, the manifest. This is a part of the one for the new shop, with two of its seven layers:

```json manifest
{
   "schemaVersion": 2,
   "config": {
      "size": 6422,
      "digest": "sha256:9b2d42f3b3a2aeb516b7ab231b4f6713..."
   },
   "layers": [
      {
         "size": 31516338,
         "digest": "sha256:fea7d73563aaea6ecb39998adc821871..."
      },
      {
         "size": 219,
         "digest": "sha256:3d2608aa52bfffc9c5677c61a9d1f140..."
      }
   ]
}
```

The digest of the image is the SHA-256 of this text, no more. We checked it: the manifest from the registry, given to `shasum`, printed the same `cce9aceb19a9...` as the last line of `docker push`.

So the chain is closed. A changed file changes its layer. A changed layer changes the manifest, and the manifest changes the digest.

Do not mix up these three numbers:

| Number | What it names | Where you see it |
|---|---|---|
| Digest of a layer | One layer | `docker pull`, the manifest |
| Digest of the image | The manifest, so all of it | The last line of `docker push`, `docker images --digests` |
| ID of the image | The settings, or the manifest in newer installations | `docker build -q`, `docker images` |

Does the same code always give the same digest? No. An image also has the times of its files and of its build. We built the same folder again with `--no-cache`, and the digest was different. So build an image one time, and give the same image to the test and to all servers.

`docker images --digests` shows no digest for an image that you built and did not push, if your Docker keeps images in the older form (`overlay2`). New installations of Docker Engine 29 or later use a different store, and they show one."""

S5 = """With a digest, the server asks for one content, and only the missing layers travel.

@@FIG@@

This is the command on a server. The digest must have all 64 characters:

```bash
docker run -d --name nailbox -p 8000:8000 \\
registry.nailbox.example/nailbox@sha256:cce9aceb19a9c71d4fc1318354db712403edfcf5341b4e2292198cfd4501a1fb
```

We also tried names that are wrong:

| Name after `localhost:5001/nailbox` | What Docker says |
|---|---|
| `@sha256:cce9aceb19a9` | `invalid reference format` |
| `@sha256:` with 64 zeros | `manifest unknown` |
| `:2.0`, a tag that nobody pushed | `manifest unknown` |

The exit code was 125 each time, so no container started. A wrong digest gives an error and not a different shop. This is what you want.

You can write the tag and the digest together: `nailbox:1.1@sha256:cce9...`. The tag is then only a note for people, and Docker takes the content of the digest. We gave the tag `1.2` with the digest of version 1.1. The shop of 1.1 started, and `docker ps` showed `nailbox:1.2`. So change the two parts together, or let a tool do it.

A way back needs two things: the digest of the old version, and the image in the registry. Many teams tell their registry to delete images with no tag, for example after 14 days. A build that moved a tag away from the old image also puts the old image in danger. With one tag for each version, this does not occur."""

S6 = """A tag that moves is not bad. The question is who depends on it.

The name of an image often stands in a compose file, `compose.yaml`. This file is a list of all containers of an app, and each one has a line `image:`. There you write the version and the digest. The lesson [One file for all containers](#d21) builds such a file.

| Your case | Use | Reason |
|---|---|---|
| A test on your laptop | `nailbox:latest` | You built it one minute ago |
| The base in a Dockerfile | `python:3.13-slim` | You get corrections with each new build |
| The same, when each build must be equal | `python:3.13-slim@sha256:...` | A tool must bring the updates |
| A server with customers | `nailbox:1.1@sha256:...` | The same content each time |

How do teams name their versions?

| Tag | Good for | Weak point |
|---|---|---|
| `1.1`, `1.2` | People, release notes | Somebody must count |
| The short commit of Git, `3f2c1ab` | You find the code at once | Nobody sees which one is newer |
| `1.1-3f2c1ab` | The two together | Long |

A fixed digest has one cost: security updates do not come alone. Tools such as Dependabot and Renovate open a pull request when a new digest is there. You test it, and then you merge it.

Can a registry stop a moved tag? Some can. Docker Hub has immutable tags: a push with a tag that exists is refused. Other registries have the same function. Switch it on for your versions. Then two builds can never have the same version.

In Kubernetes you write the same name into the plan, and the same rule is true: only the digest counts for the pull. The lesson [Why Kubernetes](#d38) shows where this line stands."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


TO = lambda n: f"sed -i.bak 's/OFFER = .*/OFFER = {n}/' price.py"
BUILD = "docker build -q --provenance=false -t nailbox:latest ."
REG = "docker run -d --name registry -p 127.0.0.1:5001:5000 registry:3.1.5"
PUSH = "docker tag nailbox:latest localhost:5001/nailbox:latest\ndocker push localhost:5001/nailbox:latest"
RUN = "docker run -d --name {} -p {}:8000 localhost:5001/nailbox@$(cat {})"
T1 = step("Make two prices with one name", 5,
    ["Copy the folder `labs/nailbox-price` to a place of your own, and keep its name. Open a terminal in the copy. Run the first two lines of the box: a build and a container.",
     "Run the next three lines. `sed` changes the offer to 10 in `price.py`. Then you build again with the same name.",
     "Ask the two containers for the price. `sleep 2` waits two seconds first, because the shop does not answer directly after the start of its container.",
     "Run `docker ps`, and look at the column `IMAGE`. Then remove the two containers."],
    "`Drill: 79 euros` and `Drill: 89 euros`. The column `IMAGE` has `nailbox:latest` for `server2`, and a short ID for `server1`.",
    f"{BUILD}\ndocker run -d --name server1 -p 8001:8000 nailbox:latest\n{TO(10)}\n{BUILD}\ndocker run -d --name server2 -p 8002:8000 nailbox:latest\nsleep 2; curl localhost:8001\ncurl localhost:8002\ndocker ps\ndocker rm -f server1 server2")
T2 = step("Find a file that is deleted", 5,
    ["Run the first line of the box, and find your own steps at the top.",
     "Run the next two lines. They make a file of 20 MB and build with `Dockerfile.photos`, which copies the file and deletes it.",
     "Look for the file, first in the container, then in the history.",
     "Compare the sizes, and remove the image and the file."],
    "`ls` prints only `app.py` and `price.py`. The history has a line `COPY photos.zip` with `20MB`. The image `nailbox:photos` is 20 MB larger than `nailbox:latest`, or 40 MB in a new installation of Docker, which also counts the packed layer.",
    "docker history nailbox:latest\nhead -c 20000000 /dev/urandom > photos.zip\ndocker build -q --provenance=false -f Dockerfile.photos -t nailbox:photos .\ndocker run --rm nailbox:photos ls\ndocker history nailbox:photos\ndocker image ls nailbox\ndocker image rm nailbox:photos\nrm photos.zip")
T3 = step("Watch the label move", 6,
    ["Run the first two lines of the box. The offer is 20 again, as on Monday.",
     "Do you have a container of your own with the name `registry`? Give it a different name first, for example `docker rename registry my-registry`, because this lesson deletes it later.",
     "Start the registry, and push the image to it.",
     "Ask the registry which digest has the tag `latest`, and keep the answer in `old.txt`.",
     "Change the offer to 10, build, and push the same name again. Read the output of this push.",
     "Ask for the digest one more time. Then list the tags."],
    "The second push says `Layer already exists` six times and `Pushed` one time. The two digests are different, and the registry has only one tag: `{\"name\":\"nailbox\",\"tags\":[\"latest\"]}`.",
    f"{TO(20)}\n{BUILD}\n{REG}\n{PUSH}\n{DIG}latest > old.txt\ncat old.txt\n{TO(10)}\n{BUILD}\n{PUSH}\n{DIG}latest\ncurl localhost:5001/v2/nailbox/tags/list")
T4 = step("Calculate the digest yourself", 4,
    ["Run the first line of the box. It prints the manifest from your registry. Count the layers.",
     "Run the second line. It gives this text to `shasum`. On Linux, the program is `sha256sum`.",
     "Run the last line. It asks the registry for the digest."],
    "The last two lines print the same 64 characters.",
    "docker buildx imagetools inspect --raw localhost:5001/nailbox:latest\ndocker buildx imagetools inspect --raw localhost:5001/nailbox:latest | shasum -a 256\n" + DIG + "latest")
T5 = step("Start two servers with one digest", 6,
    ["Run the first three lines of the box. The new build gets the version 1.1, and its digest goes into `new.txt`.",
     "Start two containers with this digest. The part `$(cat new.txt)` puts the text of the file into the command.",
     "Wait two seconds, and ask both for the price.",
     "Start the old digest from `old.txt`. No tag leads to this image.",
     "Remove the three containers."],
    "`Drill: 89 euros` two times. Then `Drill: 79 euros` from the old digest.",
    f"docker tag nailbox:latest localhost:5001/nailbox:1.1\ndocker push localhost:5001/nailbox:1.1\n{DIG}1.1 > new.txt\n" + RUN.format("server1", 8001, "new.txt") + "\n" + RUN.format("server2", 8002, "new.txt") + "\nsleep 2; curl localhost:8001\ncurl localhost:8002\n" + RUN.format("old", 8003, "old.txt") + "\nsleep 2; curl localhost:8003\ndocker rm -f server1 server2 old")
T5["code"]["terminal"] = {"dir": "nailbox-price", "shell": "zsh"}
T6 = step("Look for names that can move", 4,
    ["Run the first line of the box. It lists each image name in the files of this folder. Run it in a project of your own too.",
     "Run the second line. It shows the digest of the base on your computer.",
     "Run the third line. It asks Docker Hub for the digest that the tag has now.",
     "Remove the registry."],
    "Two lines with `FROM python:3.13-slim`. If the two digests are different, the tag moved after your last pull.",
    "grep -rnE '^FROM|image:' .\ndocker images --digests python\ndocker buildx imagetools inspect --format '{{.Manifest.Digest}}' python:3.13-slim\ndocker rm -fv registry")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
LAYERS = D + "engine/storage/drivers/"
PULL = D + "reference/cli/docker/image/pull/"
SECTIONS = [
    {"h": "Two prices, one name", "steps": [1, 4], "still": "2.96", "body": S1, "try": T1, "no_figure": "The film shows the two servers beside each other. The table has the facts.",
     "q": "Two servers say the same image name. Why do they show two prices?",
     "next": "The name was the same, and the content was not. What is in an image?",
     "refs": [docs("Docker: docker ps", D + "reference/cli/docker/container/ls/")]},
    {"h": "What is in an image", "steps": [5, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "The name was the same, and the content was not. What is in an image?",
     "next": "Where does the name of an image live, and who can move it?",
     "refs": [docs("Docker: images and layers", LAYERS), docs("Docker: docker history", D + "reference/cli/docker/image/history/")]},
    {"h": "A tag is a label", "steps": [9, 12], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Where does the name of an image live, and who can move it?",
     "next": "Which name cannot move?",
     "refs": [docs("Docker: docker tag, and the parts of a name", D + "reference/cli/docker/image/tag/"), docs("Docker: the option --pull", D + "reference/cli/docker/container/run/")]},
    {"h": "What a digest is", "steps": [13, 14], "still": "14.96", "body": S4, "try": T4, "no_figure": "The film shows the calculation. The part has the real text of the manifest.",
     "q": "Which name cannot move?",
     "next": "How do you start this exact content on each server?",
     "refs": [docs("Docker: pull an image by its digest", PULL), docs("Docker: the image store of new installations", D + "engine/storage/containerd/")]},
    {"h": "The same content on each server", "steps": [15, 18], "still": "17.96", "terminal": {"dir": "nailbox", "shell": "bash"}, "body": S5.replace("@@FIG@@\n\n", ""), "figure": F5, "try": T5,
     "q": "How do you start this exact content on each server?",
     "next": "Is this work necessary each time?",
     "refs": [docs("Docker: pull an image by its digest", PULL)]},
    {"h": "When, dos and don’ts", "steps": [19, 23], "still": "19.96", "body": S6, "try": T6, "no_figure": "The cases are a table. The film shows the map of all parts.",
     "q": "Is this work necessary each time?",
     "next": "You packed small changes with a finished list of steps. How do you write this list, so that the build is fast? The lesson [A Dockerfile that builds in seconds](#d19) shows it.",
     "refs": [docs("Docker: fix the version of a base image", D + "build/building/best-practices/"), docs("Docker Hub: immutable tags", D + "docker-hub/repos/manage/hub-images/immutable-tags/"), docs("Kubernetes: image names and digests", "https://kubernetes.io/docs/concepts/containers/images/")]},
]

L = {
    "id": "d18", "format": 2, "title": "Images, layers and versions", "minutes": 75, "film": "d18-concept", "terminal": {"dir": "nailbox-price", "branch": ""},
    "lead": "The shop Nailbox shows two prices for one drill: 79 and 89 euros. Its two servers run an image with the same name. Nina wants the same content on each server, and a proof for it.",
    "goal": "By the end, you can look into an image, give it a version, read its digest, and start exactly the same content on each server.",
    "before": [
        {"id": "d17", "idea": "`docker run` starts a container from an image, and an image name has a tag after the colon."},
        {"id": "d02", "idea": "Docker Desktop is on your computer, and `docker version` shows a client and a server."},
        {"id": "d08", "idea": "Git names each commit with a long number, and a branch is a name that moves."}],
    "warmup": {
        "q": "On Monday you start `shop:latest` on a server. On Thursday, a teammate pushes a new build with the same name. You remove the container, and you start `shop:latest` again on the same server. What runs?",
        "options": ["The new build, because latest means the newest one", "The old build, because the name is on the server already", "Nothing, because the name is there two times", "The two builds, one after the other"],
        "answer": 1,
        "why": "`docker run` asks the registry only when the image name is missing on the computer. In our run, the server started the image of Monday again, with no message. The part \"A tag is a label\" has the table."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a tag with the sign on an office door: the sign stays, and the person behind it can change. A digest is the fingerprint of one person. This picture stops at one place. You see at once that a new person sits there, but two images with the same tag look equal.",
    "in_your_world": "In a pipeline, each build gets a version, and the pipeline writes the digest into the deploy file. In Kubernetes, this line stands in the plan of each app. A person who looks for a fault asks first for the digest of what runs, because the same tag can mean two builds.",
    "mistake": "The usual mistake is to push a correction with the version that exists already. Some servers get the new image, and some keep the old one, and all of them say the same version. Give the correction a new number, even when it is only one letter. Numbers cost nothing.",
    "compare": {
        "title": "Tag or digest?",
        "head": ["Question", "Tag", "Digest"],
        "rows": [["Example", "`nailbox:1.1`", "`nailbox@sha256:cce9...`"],
                 ["Who makes it?", "A person or a pipeline", "It comes from the content"],
                 ["Can it move?", "Yes, with each push", "No"],
                 ["Can people read it?", "Yes", "No, it has 64 characters"],
                 ["If the content is missing", "You get what has the label now", "You get an error"]],
        "note": "Use the two together: the tag tells people what it is, and the digest decides what starts."},
    "worked": {
        "title": "Nina pulled the new image, and the price is still 79",
        "steps": [
            {"say": "On server 1, Nina gets the new image with `docker pull`. Docker says that it downloaded a newer one. But the shop still shows the old price.",
             "code": "$ docker pull registry.nailbox.example/nailbox:latest\nlatest: Pulling from nailbox\nDigest: sha256:cce9aceb19a9...\nStatus: Downloaded newer image for ...\nregistry.nailbox.example/nailbox:latest\n$ curl localhost:8000\nDrill: 79 euros", "lang": "text"},
            {"say": "She asks two questions. From which image did the container start? And which image has the label now?",
             "code": "$ docker inspect --format '{{.Image}}' nailbox\nsha256:1da069bce6f6d9685ec2a24f56e04537172185e8954e3c77e62f028aba0a5374\n$ docker image inspect --format '{{.Id}}' registry.nailbox.example/nailbox:latest\nsha256:cce9aceb19a9c71d4fc1318354db712403edfcf5341b4e2292198cfd4501a1fb", "lang": "text"},
            {"say": "The two numbers are different. So the new image is on the disk, and the container still uses the old one. A container never changes its image. She removes it and starts a new one.",
             "code": "$ docker rm -f nailbox\nnailbox\n$ docker run -d --name nailbox -p 8000:8000 \\\n    registry.nailbox.example/nailbox:latest\n@@ID@@\n$ curl localhost:8000\nDrill: 89 euros", "lang": "text"},
            {"say": "The price is correct now, but only for today. The next push can move the label again. So she writes the digest into the command, as in the part \"The same content on each server\"."}]},
    "lab": {
        "title": "Release 1.2, and survive a moved tag", "minutes": 20,
        "files": ["labs/nailbox-price/price.py", "labs/nailbox-price/Dockerfile", "labs/nailbox-price/app.py"],
        "run": REG,
        "steps": ["Work in your copy of `labs/nailbox-price`, and start the registry with the command above. Set the offer to 10, and push the build as `localhost:5001/nailbox:1.1`. Then set the offer to 15, and push it as `1.2`.",
                  "Write a file `versions.txt` with one line for each version: the version, a space, the digest.",
                  "Start `server1` at port 8001 with the digest of 1.2.",
                  "Now make the fault: set the offer to 50, and push this build as `1.2` too. Start `server2` at port 8002 with the tag `1.2`, and `server3` at port 8003 with the digest from your file. Compare the three prices.",
                  "Go back: start `server1` again with the digest of 1.1. Then remove all containers and the registry."],
        "hints": ["The command for the digest is in the box \"Watch the label move\". Change the tag at its end.",
                  "`grep '^1.2' versions.txt | cut -d' ' -f2` prints the digest of version 1.2.",
                  "If `curl` says `Connection reset by peer`, the shop is not ready yet. Wait two seconds."],
        "done_when": "`server1` and `server3` say 84 euros, and `server2` says 49 euros. After the way back, `server1` says 89 euros."},
    "drill": {
        "title": "Name the parts", "minutes": 4,
        "prompt": "Close this page. Write the full name of an image: the shop Nailbox, version 1.1, in the registry `registry.nailbox.example`, with a digest that starts with cce9. Write one short line beside each part. Which part decides what starts? Then compare.",
        "answer": {"lang": "md", "src": "`registry.nailbox.example/nailbox:1.1@sha256:cce9...`\n\n- `registry.nailbox.example`: the store. If it is missing, Docker takes Docker Hub.\n- `nailbox`: the name of the image.\n- `:1.1`: the tag, for people. It can move.\n- `@sha256:cce9...`: the digest, with 64 characters. This part decides what starts."}},
    "recap": ["An image is a stack of layers, and each layer has the files that one step added or changed.",
              "A file that a later step deletes is only hidden. It still goes with the image.",
              "A tag is a label. Each push with the same tag moves it, and nobody gets a message.",
              "`docker run` does not ask the registry when the name is on the computer already.",
              "A digest comes from the content. Start servers with it, and keep it in Git."],
    "quiz": [
        {"q": "A Dockerfile has the lines `COPY key.pem .`, then `RUN ./build.sh`, then `RUN rm key.pem`. You push the image. Who can read the key?",
         "options": ["Nobody, because the last step deleted it", "Each person who can pull the image", "Only a person with a shell in the container", "Only the owner of the registry"],
         "answer": 1, "why": "The key is in the layer of the `COPY` step, and the last step only hides it. A person can save the image and open this layer. Make a new key, and give the build a secret in a different way."},
        {"q": "Two servers run `shop:3.0`. One has a fault, and the other one has not. What do you compare first?",
         "options": ["The digest of the image on the two servers", "The size of the image", "The name in `docker ps`", "The date of the Dockerfile"],
         "answer": 0, "why": "The same tag can lead to two contents, and the digest shows it. The name is equal on both servers, so it proves nothing. Two builds can also have the same size: in our run, both were 203 MB on the servers."},
        {"q": "You ran `docker pull shop:latest` on a server, and it got a newer image. The app still has the old version. Why?",
         "options": ["The registry was too slow", "The digest did not change", "A pull works only for a stopped container", "The container keeps the image that it started from"],
         "answer": 3, "why": "`docker pull` changes the images on the disk, not the containers. Remove the container and start a new one."},
        {"q": "Your image has 145 MB. You change one small file in the last `COPY` step, build, and push. What goes to the registry?",
         "options": ["All 145 MB", "Nothing, because the name is the same", "The layer of this step, and a new list of layers", "Only the changed line of the file"],
         "answer": 2, "why": "The layers below did not change, so the push says `Layer already exists`. The changed step makes a new layer with the full file. The list of the layers is new too, and so is the digest."},
        {"q": "You start `docker run -d --name shop shop@sha256:...` with a digest that is not in the registry. What does `docker ps -a` show for `shop`?", "from": "d17",
         "options": ["`Exited (1)`", "No container, because Docker had no image to start from", "`Exited (0)`", "`Up`, with the newest image"],
         "answer": 1, "why": "Docker found no content with this digest, so it made no container. `docker run` itself ends with 125 and the message `manifest unknown`. It never takes a different image."}],
    "terms": [
        {"term": "Layer", "plain": "The files that one step of the build added, changed or deleted. It does not change after the build."},
        {"term": "Base image", "plain": "The finished image in the line FROM. Your own layers lie on top of it."},
        {"term": "Tag", "plain": "A label on an image, for example 1.1. It can move to other content."},
        {"term": "latest", "plain": "The tag that Docker uses when you give no tag. It does not mean the newest image."},
        {"term": "Registry", "plain": "A store for images. It keeps the layers, the lists of layers, and the tags."},
        {"term": "Manifest", "plain": "The list of the layers and settings of one image."},
        {"term": "Digest", "plain": "A number that is calculated from the content. The digest of an image is the SHA-256 of its manifest."}],
    "commands": [
        {"cmd": "docker history nailbox:latest", "what": "Show the steps of an image with their sizes, the last step first."},
        {"cmd": "docker tag nailbox:latest localhost:5001/nailbox:1.1", "what": "Give an image a second name. Nothing is copied."},
        {"cmd": "docker push localhost:5001/nailbox:1.1", "what": "Send an image to its registry. The last line has the digest."},
        {"cmd": "docker images --digests", "what": "List the images of this computer with their digests."},
        {"cmd": "docker inspect --format '{{.Image}}' nailbox", "what": "Show from which image a container started."},
        {"cmd": DIG + "1.1", "what": "Ask the registry which digest a tag has now."},
        {"cmd": "docker run -d --name nailbox localhost:5001/nailbox@sha256:<digest>", "what": "Start exactly this content."},
        {"cmd": "docker run --pull always nginx:1.28", "what": "Ask the registry before the start, even when the name is there."},
        {"cmd": REG, "what": "Start a small registry that only your computer can reach."}],
    "explain_back": {
        "prompt": "A teammate says: \"Both servers run shop:latest, so they are equal.\" Explain in three or four sentences why this is not correct, and what to compare.",
        "answer": "The word latest is a tag, and a tag is only a label. Each push with the same tag moves the label to a new image. A server that has an image with this name already does not ask the registry again, so it keeps the old one. Compare the digests with `docker images --digests`: only the same digest means the same content."},
    "interview": [
        {"q": "What is the difference between a tag and a digest?",
         "a": "A tag is a name that people choose, such as 1.1, and each person who can push can move it to a different image. A digest is the SHA-256 of the manifest, so it always means the same content. I give each build a version for people, and I deploy the digest."},
        {"q": "Why do image layers matter in your daily work?",
         "a": "Layers that did not change are not built, stored or sent again. In a test with a small Python app, a new version sent one layer of 219 bytes, and the full image had 44.6 MB. They also have a danger: a file that a later step deletes is still in its layer, so a secret must never go into one."},
        {"q": "Two servers run the same tag and behave differently. What do you do?",
         "a": "I read the digest on both servers. If the digests are different, the tag moved between two pulls. Then I choose the correct digest, and I start both servers with it. If they are equal, the image is not the cause, and I compare the settings and the data."}],
    "deeper": {"minutes": 6, "body": """Why did the build of Monday get the same digest again, when Nina built it on Thursday?

Docker kept the result of each step. The file `price.py` had its old content again, so Docker took the old layers, with their old times. A build on a different computer, or with `--no-cache`, makes new layers with new times, and so a new digest.

Can one digest be good for an Intel server and for a new Mac? Yes. For many images, the tag leads to an index: a list with one manifest for each kind of processor. Your computer takes the correct one. Look at a real one:

```text
$ docker buildx imagetools inspect python:3.13-slim
Name:      docker.io/library/python:3.13-slim
MediaType: application/vnd.oci.image.index.v1+json
Digest:    sha256:8ecf205d1da0963036b80808e1d91b2a92c6eb305ecf9e663b5b4934e33d0f1f
```

Below these lines come eight platforms, for example `linux/amd64` and `linux/arm64/v8`, each with a digest of its own. Write the digest of the index into your files, the one at the top. Then the same line is correct on each processor.

The image of this lesson is only for the processor of your own computer. A server with a different one cannot start it.

Is a digest also a signature? No. It proves that the content is the same one. It does not prove who made it. For this, there are signed images, and the tool Cosign makes them."""},
    "sources": [
        {"title": "Docker: images and layers", "url": LAYERS},
        {"title": "Docker: pull an image by its digest", "url": PULL},
        {"title": "Docker: docker tag, and the parts of a name", "url": D + "reference/cli/docker/image/tag/"},
        {"title": "Docker: fix the version of a base image", "url": D + "build/building/best-practices/"},
        {"title": "Kubernetes: image names and digests", "url": "https://kubernetes.io/docs/concepts/containers/images/"}],
}
log = (ROOT / "brief/runs/d18/film3.log").read_text()
L["worked"]["steps"][2]["code"] = L["worked"]["steps"][2]["code"].replace("@@ID@@", [l for l in log.splitlines() if len(l) == 64 and " " not in l][-1])

try:
    L["stage"] = json.loads((ROOT / "content/stage/d18.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d18.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 5): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-price"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
