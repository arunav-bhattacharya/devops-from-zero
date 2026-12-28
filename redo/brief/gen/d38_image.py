"""Part 3 of lesson d38: how an image is made, and where Docker fits in. Text, box and figure. All outputs are from a real run (brief/runs/d38b/image.log).

The figure: claim "pack, store, run". Kind: a system map with three fields, as in d38_map.py. The film has the same three words in step 9; the figure adds the files and the two servers with containerd."""
from d38_map import Map
from fig2 import figure

BODY = """Two things make an image: your files, and a short list of steps. The list is a text file with the name `Dockerfile`.

This is the example of the film. Both files stand in one folder. The first one is the page of the shop, `index.html`:

```html index.html
<h1>Bookshop</h1>
```

The second one is the `Dockerfile`:

```dockerfile Dockerfile
FROM nginx:1.28
COPY index.html /usr/share/nginx/html/
```

| Line | What it does |
|---|---|
| `FROM` | It takes a finished image with a web server in it. This is the base |
| `COPY` | It copies your page into the folder that the web server shows |

One command reads the two lines and makes the image. This is its output, shortened:

```text
$ docker build -t bookshop:1.0 .
[1/2] FROM docker.io/library/nginx:1.28
[2/2] COPY index.html /usr/share/nginx/html/
naming to docker.io/library/bookshop:1.0
```

An image is a stack of layers. The base has 7 layers, and your page adds 1. On the test Mac, the image used 181 MB of the disk, and the new layer had 18 bytes. When you change the page and build again, Docker makes only this last layer. For the base it shows `CACHED`.

Two commands send the image to a registry. This example uses a small registry on the same computer, with the address `localhost:5001`:

```text
$ docker tag bookshop:1.1 localhost:5001/bookshop:1.1
$ docker push localhost:5001/bookshop:1.1
1.1: digest: sha256:00be05e5ea8a... size: 1985
```

`docker tag` prints nothing. It gives the image a second name, with the address of the registry in it. `docker push` reads this address and sends the image there. A name with no address goes to Docker Hub.

Where does Docker fit in? It packs. A registry stores. Kubernetes runs.

| Job | Who does it | Where |
|---|---|---|
| Make an image | Docker, with `docker build` | Your laptop, or a pipeline |
| Store it | A registry, such as Docker Hub | A server for all |
| Run a container | Docker, with `docker run` | One computer |
| Run many copies | Kubernetes, with `containerd` | Many servers |

Kubernetes does not make images, and its servers do not need Docker. We looked on a server of a kind cluster: it has no `docker`, only `containerd`. The two programs use the same form of image, so one image runs in both places.

A new kind cluster does not have your image. For a test you need no registry, because one command copies the image from Docker into each node:

```bash
kind load docker-image bookshop:1.0 --name devops
```

The commands of the next parts use `nginx:1.28`, the base alone, because each cluster can get it from Docker Hub. The lessons [Images, layers and registries](#d18) and [Dockerfiles](#d19) go deeper."""

SAY = ("Three fields. Pack: Docker takes the Dockerfile and the page, and makes an image. Store: the image goes to a registry. Run: two servers of Kubernetes get the image, and containerd starts a container on each one.")


def wide():
    s = Map(700, 262, SAY)
    s.field(4, 6, 270, 250, "f1", 1, "Pack"); s.field(284, 6, 132, 250, "f2", 2, "Store"); s.field(426, 6, 270, 250, "f3", 3, "Run")
    s.text(236, 30, "Docker", "cap sm", "end"); s.tile("docker", 252, 25, 22); s.text(658, 30, "Kubernetes", "cap sm", "end"); s.tile("cluster", 674, 25, 22)
    s.tile("source", 62, 76, 40, "Dockerfile"); s.tile("browser", 62, 178, 40, "index.html"); s.tile("image", 202, 126, 50, "Image")
    s.way("M88 76C130 76 122 118 162 118", (172, 118), 0); s.way("M88 178C130 178 122 136 162 136", (172, 136), 0)
    s.tile("image", 350, 126, 50, "Registry"); s.card(293, 180, 114, 23, "bookshop:1.0", "acc", "cap sm"); s.way("M232 126H311", (321, 126), 0)
    for i, y in enumerate((42, 148)):
        s.node(438, y, 246, 98, f"Server {i + 1}"); s.tile("containerd", 492, y + 50, 36, "containerd", sm=True); s.tile("container", 612, y + 50, 36, "Bookshop", sm=True); s.way(f"M514 {y + 50}H580", (590, y + 50), 0)
    s.way("M379 118C420 118 414 92 454 92", (464, 92), 0); s.way("M379 134C420 134 414 198 454 198", (464, 198), 0)
    return s.svg()


def phone():
    s = Map(340, 622, SAY)
    s.field(4, 6, 332, 194, "f1", 1, "Pack"); s.field(4, 210, 332, 150, "f2", 2, "Store"); s.field(4, 370, 332, 246, "f3", 3, "Run")
    s.text(296, 30, "Docker", "cap sm", "end"); s.tile("docker", 314, 25, 22); s.tile("cluster", 130, 389, 22); s.text(147, 394, "Kubernetes", "cap sm", "start")
    s.tile("source", 70, 76, 40, "Dockerfile"); s.tile("browser", 270, 76, 40, "index.html"); s.tile("image", 170, 132, 50, "Image")
    s.way("M96 76C132 76 110 132 128 132", (138, 132), 0); s.way("M244 76C208 76 230 132 212 132", (202, 132), 180); s.way("M170 182V228", (170, 238), 90)
    s.tile("image", 170, 266, 50, "Registry"); s.card(113, 322, 114, 23, "bookshop:1.0", "acc", "cap sm")
    for i, (x, c) in enumerate(((12, 89), (174, 251))):
        s.node(x, 412, 154, 194, f"Server {i + 1}", bays=2); s.tile("containerd", c, 468, 38, "containerd", sm=True); s.tile("container", c, 552, 38, "Bookshop", sm=True); s.way(f"M{c} 510V519", (c, 529), 90)
    s.way("M139 266C100 266 89 310 89 400", (89, 410), 90); s.way("M201 266C240 266 251 310 251 400", (251, 410), 90)
    return s.svg()


FIG = figure("Pack, store, run: three different jobs", "The image goes along the arrows. The word in yellow is the name of the image and its version.", wide(), phone(),
             "The same image runs with Docker on a laptop and with containerd on a server. We started it in both places.")
FILM_STEPS = [7, 9]
if __name__ == "__main__":
    print({k: len(v) for k, v in FIG.items()})
