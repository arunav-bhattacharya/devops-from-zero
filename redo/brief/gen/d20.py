"""Lesson d20, "Where the data of a container lives": one part for each chapter of the film. Run: python3 redo/brief/gen/d20.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, redis:8.10.3, python:3.13-slim) with the shop of labs/nailbox.
The commands and the logs: brief/runs/d20/ (film, more, boxes). boxes.py there runs each box of this page from the record itself.
The film: videos/story/d20. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d20_fig import F5
D = "https://docs.docker.com/engine/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."

S1 = """`docker restart` keeps the files of a container. `docker rm` deletes them, and an update always needs a remove.

Nailbox keeps its orders in the file `/app/orders.txt`. No setting tells Docker about this file. We saved order 1042, and then we tried each command:

| Command | The container after it | The order |
|---|---|---|
| `docker restart nailbox` | The same one | It is there |
| `docker stop nailbox`, then `docker start nailbox` | The same one | It is there |
| `docker rm -f nailbox`, then `docker run ...` | A new one, with the same name | It is gone |

The name deceives you. After the last line, `docker ps` shows a container with the name `nailbox`, as before. But its ID is different, and it is empty:

```text
$ curl localhost:8000/orders
no orders
```

Why does an update need a remove? A container belongs to one image, and you cannot give it a different one. So each new version is a new container. These actions also replace the container:

- You change a port, a variable or a mount.
- `docker compose up` finds a new image or a new setting.
- You start a container with `--rm`, and it stops.

A test with a restart does not find this fault. Test with a remove, before the first customer comes."""

S2 = """`docker diff` shows each file that a container added, changed or deleted after its start. Use it on a container before you remove it.

```text
$ docker diff nailbox
C /app
A /app/orders.txt
```

`A` means added, `C` means changed, and `D` means deleted. The folder `/app` changed because a file came into it.

These files are in the writable layer. The layers of the image are below it, and they are read-only. We started two containers from the image `nailbox:1.0`, and sent an order to one of them:

| | Container `nailbox` | Container `try` |
|---|---|---|
| Layers of the image | The same 8 layers | The same 8 layers |
| `docker diff` | `/app/orders.txt` | Nothing |
| Writable layer, from `docker ps -s` | 12.3 kB | 4.1 kB |

The line `1042 hammer` has only 12 bytes with its line end. A new installation of Docker counts the full blocks on the disk, so an empty layer already has 4.1 kB. An older one prints `12B` and `0B`. `docker images` says 211 MB for the image, but the two containers share it on the disk.

Do you have a container with data in its writable layer now? Copy the data out while the container exists. `docker cp` also works with a stopped container:

```bash
docker cp nailbox:/app/orders.txt .
```

After `docker rm`, no command of Docker gets the file back."""

S3 = """Do you need a database, or is a file in the volume enough? Both live longer than the container. The difference comes when two orders arrive in the same second:

| | A file that the app writes new each time | A database |
|---|---|---|
| Order 1 arrives | The app reads the list | It writes order 1 |
| Order 2 arrives | It reads the same old list | Order 2 waits, and then it is written |
| The end | The last writer wins, and one order is lost | Both orders are there |

One person who writes notes needs only a file. Many customers at the same time need a database.

A volume is storage that Docker keeps outside of all containers. A mount gives it a folder in one container. The option `-v` makes the two together:

```text
-v nailbox-data:/data
```

The left side is the name of the volume. The right side is the folder in the container. If the app writes to a different folder, the volume stays empty, and you get no error.

You can see the mount from outside. This is a part of the output:

```text
$ docker inspect redis --format '{{json .Mounts}}'
[{"Type":"volume","Name":"nailbox-data", ... "Destination":"/data", ...}]
```

Some facts save you an hour:

- `docker run` makes a volume that does not exist, with no question. So a wrong letter in the name gives you an empty volume.
- An empty volume gets the files that the image has in this folder. A volume with files hides them.
- `docker volume rm` refuses while a container uses the volume, also a stopped one: `volume is in use`.
- On a Mac, the path of `docker volume inspect` is in the Linux machine of Docker Desktop. You do not find it in the Finder.

Some images ask for a volume themselves. `postgres:18` does this. If you give no name, Docker makes an anonymous volume with a name of 64 characters. In our run, it stayed after `docker rm -f`, and `docker rm -f -v` deleted it. `redis:8.10.3` asks for nothing, so its data is in the writable layer.

Redis has one more trap. With its standard settings, it keeps new orders in memory and writes them to the disk later. We saved an order and ran `docker rm -f redis`. The order was gone, although there was a volume. The option `--appendonly yes` writes each change to a file in `/data`."""

S4 = """Make one network for each app, and use the name of the container as the address.

Each container has its own `localhost`. We started Redis and tried Nailbox in three ways. The variable `REDIS_HOST` gives it the address of the database:

| Network | `REDIS_HOST` | Answer when we ask for the list |
|---|---|---|
| Default network | `localhost` | `no database at localhost` |
| Default network | `redis` | `no database at redis` |
| `nailbox-net` | `redis` | `no orders`: the database answers, and it is empty |

The default network has the name `bridge`. A container goes there if you do not use `--network`. Containers on it reach each other only by address, not by name.

In a network that you make, Docker runs a small DNS server for the containers. It has the address `127.0.0.11`, and it knows the name of each container on this network:

```text
$ docker exec nailbox grep nameserver /etc/resolv.conf
nameserver 127.0.0.11
```

You do not have to start a container again to put it into a network. `docker network connect nailbox-net redis` does it while Redis runs.

Which ports must you open? Only the port for people:

- `-p 8000:8000` opens Nailbox for your computer.
- Redis has no `-p`. Nailbox reaches its port 6379 in the network, and nobody outside does.

This is also a protection. This Redis has no password, so an open port gives each person on your network all orders."""

S5 = """You can replace the database container in seconds, because three things stay: the volume, the network and the name.

This is the test of the film. Between the two commands, the shop has no database:

```text
$ docker rm -f redis
redis
$ curl localhost:8000/orders
no database at redis
$ docker run -d --name redis \\
    --network nailbox-net \\
    -v nailbox-data:/data redis:8.10.3 \\
    redis-server --appendonly yes
1e330443c6918b49378cd237a51bdd56987cf7e44064fc313b5cf7a9c2304879
$ curl localhost:8000/orders
1042 hammer
```

Each part of the long command has one job:

| Part | Without it |
|---|---|
| `--name redis` | Nailbox does not find the database |
| `--network nailbox-net` | The name does not work |
| `-v nailbox-data:/data` | The database is new and empty |
| `--appendonly yes` | A sudden stop can lose the newest orders |

An app must also help. Nailbox opens a new connection for each request, so it asks for the name each time. An app that keeps the first address for hours does not find the new container.

Do not give one volume to two databases at the same time. The two programs write to the same files, and they do not know about each other. Remove the old container first, then start the new one."""

S6 = """Pack the volume into one file, copy the file to a different computer, and unpack it one time as a test.

Docker has no command `docker volume backup`. You use a helper container: it mounts the volume, does one job, and goes away because of `--rm`. The image `redis:8.10.3` has the program `tar`, and it is on your computer already.

```bash
docker run --rm \\
    -v nailbox-data:/data:ro \\
    -v "$PWD":/backup redis:8.10.3 \\
    tar czf /backup/orders.tgz -C /data .
```

The command has two mounts of two kinds:

| Mount | Kind | Job |
|---|---|---|
| `nailbox-data:/data:ro` | Volume, read-only | The data to pack |
| `"$PWD":/backup` | Bind mount: your folder of now | The place for the file |

A name on the left side means a volume. A path on the left side means a bind mount.

Stop the database before you pack. If it writes at the same moment, the file can have one half of a change. Our file had about 520 bytes, with one order in it.

The way back is the same command with `tar xzf`, into an empty volume. We removed the container and the volume, unpacked the file into a new volume, and started Redis. The list showed `1042 hammer` again.

A shop that cannot stop needs a different way. Databases have their own backup programs, such as `pg_dump` for Postgres, and they work while the database runs."""

S7 = """An app that writes nothing important needs no volume. For all others, choose the storage by what must stay:

| Storage | Restart | `docker rm` | Use it for |
|---|---|---|---|
| Writable layer | Stays | Gone | Files that you can lose |
| Volume | Stays | Stays | A database, uploads |
| Bind mount | Stays | Stays | Code that you edit, a backup file |
| tmpfs, only in memory | Gone | Gone | Short secrets, temporary files |

You meet this question in four places of your work:

- In a pull request that adds a database to `compose.yaml`. Look for its volume.
- In the settings of a test pipeline. There, a database with no volume is correct, because each test must start empty.
- Before each update by hand, with `docker inspect`.
- In the cleanup of a full disk.

The last one is dangerous. `docker volume prune -a` deletes each volume that no container uses, also the ones with a name. If you removed a database container to replace it, its volume is on this list.

A volume has one more limit: it belongs to one computer. If the container starts on a different server, the volume there is empty. For this reason, many teams rent a database as a service."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


RUN = "docker run -d --name nailbox -p 8000:8000 nailbox:1.0"
REDIS = "docker run -d --name redis --network nailbox-net -v nailbox-data:/data redis:8.10.3 redis-server --appendonly yes"
T1 = step("Lose an order", 6,
    ["Open a terminal in the folder `labs/nailbox`. Run the first two lines of the box: they make the image and start the shop.",
     "Run the next line. `sleep 2` waits two seconds, because the shop does not answer directly after a start. Then `curl` saves one order.",
     "Restart the container, and ask for the list.",
     "Replace the container with the next two lines.",
     "Run the last line, and compare the two lists."],
    "After the restart: `1042 hammer`. After the replacement: `no orders`. If `curl` still shows an error, wait two seconds and run it again.",
    f'docker build -t nailbox:1.0 .\n{RUN}\nsleep 2; curl -d "1042 hammer" localhost:8000/orders\ndocker restart nailbox\nsleep 2; curl localhost:8000/orders\ndocker rm -f nailbox\n{RUN}\nsleep 2; curl localhost:8000/orders')
T2 = step("Save the file before the container goes", 4,
    ["Run the first line of the box. The shop of the first box gets a new order.",
     "Run `docker diff`, and find the file with the orders.",
     "Copy the file into your folder, and print it.",
     "Remove the container. The file in your folder stays."],
    "`docker diff` prints `C /app` and `A /app/orders.txt`. The file has one line: `1042 hammer`.",
    'curl -d "1042 hammer" localhost:8000/orders\ndocker diff nailbox\ndocker cp nailbox:/app/orders.txt .\ncat orders.txt\ndocker rm -f nailbox')
VF = "docker run -d --name nailbox -p 8000:8000 -v {}:/data -e ORDERS_FILE=/data/orders.txt nailbox:1.0"
T3 = step("Give the shop a volume, then a wrong one", 6,
    ["Run the first two lines of the box. The shop now writes its file to `/data`, and a volume is there.",
     "Replace the container, wait two seconds, and ask for the list. The order is there.",
     "Replace the container again. This time, the name of the volume is wrong by one letter.",
     "Ask for the list, and look at the volumes.",
     "Run the last two lines. They remove the container and the two volumes."],
    "First `1042 hammer`. With the wrong name: `no orders`, and no error. The list of volumes shows `nailbox-file` and `nailbox-fil`.",
    VF.format("nailbox-file") + '\nsleep 2; curl -d "1042 hammer" localhost:8000/orders\ndocker rm -f nailbox\n' + VF.format("nailbox-file") + "\nsleep 2; curl localhost:8000/orders\ndocker rm -f nailbox\n"
    + VF.format("nailbox-fil") + "\nsleep 2; curl localhost:8000/orders\ndocker volume ls --filter name=nailbox\ndocker rm -f nailbox\ndocker volume rm nailbox-file nailbox-fil")
T4 = step("Connect the shop and its database", 6,
    ["Do you have a container of your own with the name `redis`? Give it a different name first, for example `docker rename redis my-redis`, because this lesson deletes it later.",
     "Run the first three lines of the box. They make the volume and the network, and start Redis.",
     "Start the shop with the address `localhost`, wait two seconds, and ask for the list.",
     "Remove the shop. Start it again in the network, with the address `redis`.",
     "Ask for the list again."],
    "With `localhost`: `no database at localhost`. With the name: `no orders`. The first `docker run` with Redis is slower if Docker must get the image.",
    f"docker volume create nailbox-data\ndocker network create nailbox-net\n{REDIS}\ndocker run -d --name nailbox --network nailbox-net -p 8000:8000 -e REDIS_HOST=localhost nailbox:1.0\nsleep 2; curl localhost:8000/orders\n"
    "docker rm -f nailbox\ndocker run -d --name nailbox --network nailbox-net -p 8000:8000 -e REDIS_HOST=redis nailbox:1.0\nsleep 2; curl localhost:8000/orders")
T5 = step("Replace the database", 4,
    ["Save order 1042 with the first line of the box.",
     "Remove the container of the database, and ask for the list.",
     "Start a new Redis with the same volume, network and name.",
     "Ask for the list again, two seconds after the start of Redis. You did not touch the shop."],
    "First `no database at redis`. After the new start: `1042 hammer`.",
    f'curl -d "1042 hammer" localhost:8000/orders\ndocker rm -f redis\ncurl localhost:8000/orders\n{REDIS}\nsleep 2; curl localhost:8000/orders')
T6 = step("Pack the volume, lose it, get it back", 8,
    ["Stop Redis, and pack the volume with the second line of the box. It writes `orders.tgz` into your folder.",
     "Look into the file with `tar tzf`.",
     "Remove the container and the volume. Now Docker has no order.",
     "Make a new volume, and unpack the file into it.",
     "Start Redis, wait two seconds, and ask for the list."],
    "`tar tzf` shows `dump.rdb` and the folder `appendonlydir` with three files. The last line shows `1042 hammer`.",
    'docker stop redis\ndocker run --rm -v nailbox-data:/data:ro -v "$PWD":/backup redis:8.10.3 tar czf /backup/orders.tgz -C /data .\ntar tzf orders.tgz\ndocker rm -f redis\ndocker volume rm nailbox-data\n'
    f'docker volume create nailbox-data\ndocker run --rm -v nailbox-data:/data -v "$PWD":/backup:ro redis:8.10.3 tar xzf /backup/orders.tgz -C /data\n{REDIS}\nsleep 2; curl localhost:8000/orders')
T7 = step("Find a container with no mount", 3,
    ["Run the first line of the box. It shows each container on your computer and its mounts.",
     "Find the containers with nothing after the name. Does one of them keep data that you need?",
     "Run the last four lines. They remove all things of the boxes, and the task starts from zero."],
    "`redis: nailbox-data`, and `nailbox:` with nothing after it. For the shop this is correct, because its orders are in Redis.",
    "docker ps -a --no-trunc --format '{{.Names}}: {{.Mounts}}'\ndocker rm -f nailbox redis\ndocker volume rm nailbox-data\ndocker network rm nailbox-net\nrm -f orders.txt orders.tgz")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Restart is not remove", "steps": [1, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Why did the orders of Adam survive each restart, and not the first update?",
     "next": "Where was the file, and can you save it before the container goes?",
     "refs": [docs("Docker: storage, and the writable layer", D + "storage/")]},
    {"h": "What only the container has", "steps": [5, 7], "still": "7.96", "body": S2, "try": T2, "no_figure": "The film shows the layers. The table compares two containers.",
     "q": "Where was the file, and can you save it before the container goes?",
     "next": "Which place lives longer than the container?",
     "refs": [docs("Docker: images, containers and layers", D + "storage/drivers/")]},
    {"h": "A volume and its mount", "steps": [8, 10], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Which place lives longer than the container?",
     "next": "The database is in a container of its own. How does the shop find it?",
     "refs": [docs("Docker: volumes", D + "storage/volumes/"), docs("Redis: persistence", "https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/")]},
    {"h": "Two containers, one network", "steps": [11, 14], "still": "14.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The database is in a container of its own. How does the shop find it?",
     "next": "What does the shop see when the database container is replaced?",
     "refs": [docs("Docker: bridge networks", D + "network/drivers/bridge/")]},
    {"h": "Replace the database", "steps": [15, 17], "still": "17.96", "body": S5, "figure": F5, "try": T5,
     "q": "What does the shop see when the database container is replaced?",
     "next": "The volume survives the container. What survives the disk?",
     "refs": [docs("Docker: networks and names", D + "network/")]},
    {"h": "A volume is not a backup", "steps": [18, 19], "still": "19.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "The volume survives the container. What survives the disk?",
     "next": "Does each app need all this?",
     "refs": [docs("Docker: back up, restore or move a volume", D + "storage/volumes/#back-up-restore-or-migrate-data-volumes"), docs("Docker: bind mounts", D + "storage/bind-mounts/")]},
    {"h": "When you need a volume", "steps": [20, 23], "still": "21.96", "body": S7, "try": T7, "no_figure": "The four kinds of storage have the same properties, so a table says it.",
     "q": "Does each app need all this?",
     "next": "You start two containers, a volume and a network with four commands now. Can one file do it? The lesson [One file for all containers](#d21) writes it.",
     "refs": [docs("Docker: tmpfs mounts", D + "storage/tmpfs/")]},
]

L = {
    "id": "d20", "format": 2, "title": "Where the data of a container lives", "minutes": 85, "film": "d20-concept", "terminal": {"dir": "nailbox", "branch": ""},
    "lead": "Adam has a small online shop, Nailbox. Its first update works, and 1,042 orders are gone. They were in a file in the old container. Nina, who wrote the shop, wants the next update to keep them.",
    "goal": "By the end, you can keep data in a volume, connect two containers by name, replace each of them, and get a backup back.",
    "before": [
        {"id": "d17", "idea": "`docker run` starts a container from an image, and `docker rm` removes it."},
        {"id": "d18", "idea": "An image is a stack of read-only layers, and many containers can use the same image."},
        {"id": "d10", "idea": "A program on a network has an address and a port, and DNS turns a name into an address."}],
    "warmup": {
        "q": "A container writes orders to a file. You run `docker restart`, and later `docker rm -f` and `docker run` with the same name and image. When is the file gone?",
        "options": ["After the restart", "After the remove and the new start", "After each of the two", "Never, because the name is the same"],
        "answer": 1,
        "why": "A restart starts the same container again, with its files. A remove deletes its writable layer. The new container has the same name, but it starts empty. The part \"Restart is not remove\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a container with a locker in a swimming pool, and a volume with a safe at home. This picture stops at one place: the staff of a pool keep lost things for more than one day. `docker rm` keeps nothing, not for one second.",
    "in_your_world": "Developers run Postgres in a container on their laptop, with a named volume, so an update of the database keeps their test data. In a pipeline, the same database has no volume, because each run must start empty. In Kubernetes the rule is the same: a Pod is replaced often, so its data is in a volume outside of it.",
    "mistake": "The usual mistake is a volume on the wrong folder. The container starts, the app works, and the volume stays empty. Write one record, and look at `docker diff`: if your data file is in its list, the file is in the writable layer. Correct the right side of `-v`, and test with a remove.",
    "compare": {
        "title": "Which command deletes what?",
        "head": ["Command", "Writable layer", "Volume with a name", "Volume with no name"],
        "rows": [["`docker restart`", "Stays", "Stays", "Stays"],
                 ["`docker rm -f`", "Deleted", "Stays", "Stays, and no container uses it"],
                 ["`docker rm -f -v`", "Deleted", "Stays", "Deleted"],
                 ["`docker volume rm NAME`", "Stays", "Deleted, if no container uses it", "Deleted, if no container uses it"]],
        "note": "A container with the option `--rm` also deletes its volumes with no name when it stops."},
    "worked": {
        "title": "Where does each file land?",
        "steps": [
            {"say": "Read four commands, and say for each one if order 1042 lives longer than the container. Nailbox writes to `/app/orders.txt`, if the variable `ORDERS_FILE` gives no other path. This command has no mount. The file lands in the writable layer, and it dies with the container.",
             "code": "docker run -d --name nailbox nailbox:1.0", "lang": "bash"},
            {"say": "Now a volume is there, at `/data`. But the app still writes to `/app`. The volume stays empty, and the file dies with the container. No command prints an error.",
             "code": "docker run -d --name nailbox \\\n    -v nailbox-file:/data nailbox:1.0", "lang": "bash"},
            {"say": "Here the two sides agree: the volume is at `/data`, and the app writes to `/data/orders.txt`. The file lands in the volume, and it stays.",
             "code": "docker run -d --name nailbox \\\n    -v nailbox-file:/data \\\n    -e ORDERS_FILE=/data/orders.txt nailbox:1.0", "lang": "bash"},
            {"say": "The left side is a path now, so this is a bind mount. The file lands in the folder `shop-data` on your computer. It stays, and you can open it with your editor.",
             "code": "docker run -d --name nailbox \\\n    -v \"$PWD/shop-data\":/data \\\n    -e ORDERS_FILE=/data/orders.txt nailbox:1.0", "lang": "bash"}]},
    "lab": {
        "title": "Do the update of Adam, and keep each order", "minutes": 15,
        "files": ["labs/nailbox/app.py", "labs/nailbox/Dockerfile"],
        "run": RUN,
        "steps": ["Start from the shop of Adam: run the command above in `labs/nailbox`. Send three orders: `1040 saw`, `1041 drill` and `1042 hammer`.",
                  "Make the new version: `docker build --build-arg VERSION=1.1 -t nailbox:1.1 .`",
                  "Save the orders out of the old container, and remove it. Start Redis with a volume and a network.",
                  "Start `nailbox:1.1` in the network, and send each saved order to it.",
                  "Replace each of the two containers one time. Then open `localhost:8000`."],
        "hints": ["The orders are in `/app/orders.txt`. `docker cp` copies a file out of a container.",
                  "This line sends each line of the file: `while read -r o; do curl -d \"$o\" localhost:8000/orders; done < orders.txt`",
                  "To clean up, use the last four lines of the box \"Find a container with no mount\"."],
        "done_when": "`curl localhost:8000` shows `Nailbox 1.1, orders: 3`, also after you replaced the two containers."},
    "drill": {
        "title": "Write the command of the database", "minutes": 4,
        "prompt": "Close this page. Write the full `docker run` command for a Redis that lives longer than its container, and that the shop finds by name. Write one short reason beside each option. Then compare.",
        "answer": {"lang": "bash", "src": "docker run -d --name redis \\\n    --network nailbox-net \\\n    -v nailbox-data:/data redis:8.10.3 \\\n    redis-server --appendonly yes\n# --name        the shop finds this name\n# --network     the network in which the name works\n# -v            the volume, at the folder of Redis\n# --appendonly  each change goes to a file in this folder"}},
    "recap": ["`docker restart` keeps the files of a container, and `docker rm` deletes them.",
              "The files that an app writes are in the writable layer, which belongs to one container.",
              "A volume lives outside of all containers, and a mount gives it a folder in one of them.",
              "In a network that you make, a container finds another one by its name. `localhost` is only the container itself.",
              "With the same volume, network and name, a new database container continues with the old data.",
              "A volume is on one disk. Pack it, copy the file to a different computer, and test the way back."],
    "quiz": [
        {"q": "You start a database with `-v shop-data:/data`. It works. After an update, the database is empty, and `docker volume ls` shows `shop-data` and `shopdata`. What occurred?",
         "options": ["The update deleted the volume", "The new command has a different volume name", "The volume was full", "The two containers used one volume"],
         "answer": 1, "why": "Docker makes a volume that does not exist, with no error. The old data is still in `shop-data`. Start the container again with the correct name."},
        {"q": "A web app and a Postgres run in two containers on one network of your own. The app uses the address `localhost:5432` and finds no database. What do you change?",
         "options": ["Open port 5432 with `-p`", "Put the two containers on the default network", "Use the name of the Postgres container as the address", "Restart the Postgres container"],
         "answer": 2, "why": "In the container of the app, `localhost` is this container. In a network that you make, the name of the container is an address. An open port on your computer does not change that."},
        {"q": "`docker diff shop` prints `A /app/uploads/cat.jpg`. The photos of the customers are in this folder. What does the output tell you?",
         "options": ["The photos are in the writable layer, and a remove deletes them", "The photos are safe in a volume", "The photos are a part of the image", "The photos are on your computer in `/app/uploads`"],
         "answer": 0, "why": "`docker diff` lists the changes in the writable layer. A file in a volume is not in this list. Copy the photos out with `docker cp`, then give the folder a volume."},
        {"q": "A teammate says: we need no backup, because all data is in a volume. Which answer is correct?",
         "options": ["Correct, because a volume lives longer than each container", "Correct, if the volume has a name", "Wrong, because a restart empties a volume", "Wrong, because a dead disk or a wrong delete also takes the volume"],
         "answer": 3, "why": "A volume protects data from the end of a container. It is still one copy on one disk. A backup is a second copy on a different computer."},
        {"q": "You start ten containers from one image of 151 MB, and none of them writes a file. How much more space do the ten containers need on the disk?", "from": "d18",
         "options": ["About 1,510 MB", "About 151 MB for each running container", "Almost nothing", "It depends on the size of the volume"],
         "answer": 2, "why": "All containers share the read-only layers of the image. Each one adds only its own writable layer, and this layer is almost empty here."}],
    "terms": [
        {"term": "Writable layer", "plain": "The thin layer on top of the image, for the files that one container writes. It goes away with the container."},
        {"term": "Volume", "plain": "Storage that Docker keeps outside of all containers. It stays when a container goes."},
        {"term": "Mount", "plain": "The connection between a storage outside and a folder in a container."},
        {"term": "Bind mount", "plain": "A mount of a folder of your own computer."},
        {"term": "Anonymous volume", "plain": "A volume with no name of yours. Docker gives it a random name of 64 characters."},
        {"term": "Container network", "plain": "A private network that Docker makes. Containers on it can talk to each other."},
        {"term": "Name of a container", "plain": "The name from `--name`. In a network that you make, it is also the address."}],
    "commands": [
        {"cmd": "docker diff nailbox", "what": "List the files that the container added, changed or deleted."},
        {"cmd": "docker cp nailbox:/app/orders.txt .", "what": "Copy a file out of a container."},
        {"cmd": "docker volume create nailbox-data", "what": "Make a volume with a name."},
        {"cmd": "docker volume ls", "what": "List the volumes on this computer."},
        {"cmd": "docker volume inspect nailbox-data", "what": "Show when Docker made the volume, and where it is."},
        {"cmd": "docker inspect redis --format '{{json .Mounts}}'", "what": "Show the mounts of one container."},
        {"cmd": "docker network create nailbox-net", "what": "Make a network in which names work."},
        {"cmd": "docker network connect nailbox-net redis", "what": "Put a container that runs into a network."},
        {"cmd": "docker network inspect nailbox-net", "what": "Show the containers on a network and their addresses."},
        {"cmd": "docker volume rm nailbox-data", "what": "Delete a volume and all its data."}],
    "explain_back": {
        "prompt": "A teammate says: \"The data of my container is safe. I restarted it ten times, and all was there.\" Explain why this test is not enough, and which test is.",
        "answer": "A restart starts the same container again, and its writable layer stays. So this test always passes. An update removes the container, and its writable layer goes with it. The correct test is: write one record, remove the container with `docker rm -f`, start a new one with the same command, and look for the record. If it is gone, the data folder needs a volume."},
    "interview": [
        {"q": "What is the difference between a volume and a bind mount?",
         "a": "The two put storage from outside into a folder of a container. Docker makes and keeps a volume, and I use its name. A bind mount is a folder of my computer, and I use its path. I take a volume for the data of a database. I take a bind mount for code that I edit, or for a file that must come out of a container."},
        {"q": "Two containers run on the same computer. How does one find the other?",
         "a": "I make a network with `docker network create` and start the two containers with `--network`. Docker has a DNS server in this network, so the name of a container is its address. The default network has no names. I do not use the IP address, because a new container can get a different one. And `localhost` is only the container itself."},
        {"q": "How do you update a database that runs in a container?",
         "a": "First I make a backup and test it. Then I stop the old container, remove it, and start the new version with the same volume, network and name. A new main version of Postgres needs one more step. It cannot read the old files before an upgrade, for example with `pg_upgrade`."}],
    "deeper": {"minutes": 6, "body": """What occurs when an app changes a file that comes from the image?

The layers of the image are read-only. So the storage driver copies the file into the writable layer first, and the app changes the copy. This is copy-on-write. After that, the container sees only the copy, and the other containers still see the file of the image. For a large file that changes often, this costs time. A volume does not use these layers, so a write goes directly to its disk.

How much can Redis lose with `--appendonly yes`? Redis writes each change to the file, and it tells the disk to store it one time each second. So a dead container loses nothing that Redis wrote. When the full computer loses its power, about one second of orders can be lost.

Two forms of the option make the same mount:

```bash
-v nailbox-data:/data
--mount type=volume,source=nailbox-data,target=/data
```

The second form is longer, and it is stricter for a bind mount. We gave the two forms a folder that did not exist. `-v` made an empty folder with no error. `--mount` stopped with `bind source path does not exist`. For this reason, scripts often use `--mount`.

One container can be on more than one network. A shop can have a network for its web server and a different one for its database. Only the app is on both, so the web server cannot reach the database."""},
    "sources": [
        {"title": "Docker: volumes", "url": D + "storage/volumes/"},
        {"title": "Docker: storage drivers, layers and copy-on-write", "url": D + "storage/drivers/"},
        {"title": "Docker: the bridge network driver", "url": D + "network/drivers/bridge/"},
        {"title": "Redis: persistence", "url": "https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d20.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d20.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
