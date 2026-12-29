"""Lesson d31, "Your first Terraform", one part for each chapter of the film. Run: python3 redo/brief/gen/d31.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, Terraform 1.17.3 from its official image, provider kreuzwerker/docker 4.7.0).
The scripts and the logs: redo/brief/runs/d31/ (film, more, boxes). The film: videos/story/d31. The files of the reader: labs/teashop.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d31_fig import SIGNS
MAIN = (ROOT.parent / "labs/teashop/main.tf").read_text().rstrip()
TF = "https://developer.hashicorp.com/terraform/"
PROV = "https://registry.terraform.io/providers/kreuzwerker/docker/latest/docs"

S0 = """A setup that only one person knows has three gaps. Look for them in your own team:

| Gap | What occurs | What a file gives you |
|---|---|---|
| Nobody can build it again | The server is lost, and the work begins at zero | One command builds it |
| Nobody reads a change first | A wrong click is real at once | A teammate reads the change in a pull request |
| Nobody knows the reason | A port is open, and nobody dares to close it | `git log` shows who, when and why |

Is a script with commands enough? This is what the second run of the same command says:

```text
$ docker run -d --name tea-shop -p 8090:80 nginx:1.28
docker: Error response from daemon: Conflict. The container name
"/tea-shop" is already in use by container "127ae5defd24...".
You have to remove (or rename) that container to be able to reuse
that name.
```

The exit code is 125. A script must handle each case by itself: the container is not there, it is there, it stopped, or it has an old setting. Each case needs its own lines, and each line can be wrong."""

S1 = """Terraform needs two things on your computer: the program `terraform`, and Docker for the containers of this lesson. You need no cloud account.

On a Mac with Homebrew, two commands install it. The [install page](https://developer.hashicorp.com/terraform/install) has the commands for Linux and a file for Windows:

```text
$ brew tap hashicorp/tap
$ brew install hashicorp/tap/terraform
```

You can also use the official image and install nothing. We made all runs of this lesson in this way. The function works until you close the terminal:

```bash
terraform() { docker run --rm -it -v "$PWD":/work -w /work \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  hashicorp/terraform:1.17.3 "$@"; }
```

The line with `docker.sock` lets the program in the container talk to your Docker. This gives it full control of Docker, so do this only with an image that you trust.

There are two ways to ask for a thing. The two words come in many texts:

| Word | You write | Example |
|---|---|---|
| Imperative | The steps | a shell script with `docker run` |
| Declarative | The result | `main.tf`, and also a Compose file |

A command is idempotent when a second run changes nothing. `docker run --name tea-shop` is not idempotent, and `terraform apply` is."""

S2 = """The full setup is one file with 30 lines. The language has the name HCL, and the file name ends in `.tf`:

```hcl main.tf:17
""" + MAIN + """
```

Read it block by block:

- `terraform` lists the providers. `~> 4.7` permits version 4.7 and each newer 4.x, but not 5.0.
- `provider "docker" {}` has no settings, so the provider uses the Docker of this computer.
- `docker_image.nginx` is the address of the first resource: its kind, a dot, and its name in the file.
- `docker_image.nginx.image_id` reads one value from this resource. Because of this line, Terraform builds the image before the container.

The other settings have these jobs:

- `keep_locally = true` keeps the image on your computer when you destroy the setup.
- `internal` is the port in the container, and `external` is the port on your computer.
- `upload` writes a file into the container before it starts.

A container has two names here. `shop` is its name in the file, and only Terraform uses it. `tea-shop` is its name in Docker.

Terraform reads all `.tf` files of a folder as one setup, so the name `main.tf` is only a habit.

`terraform validate` finds a wrong word before Docker gets any work:

```text
$ terraform validate
Error: Unsupported argument

  on main.tf line 23, in resource "docker_container" "shop":
  23:     extern   = 8090

An argument named "extern" is not expected here. Did you mean
"external"?
```

The check has a limit. We wrote the image `nginx:1.2888`, which does not exist, and `validate` said that the configuration is valid."""

S3 = """Read a plan from its last line. If the three numbers surprise you, stop and read the lines above.

This is the plan for the empty Docker, without most of the values that we did not write in the file:

```text
$ terraform plan
  # docker_container.shop will be created
  + resource "docker_container" "shop" {
      + id        = (known after apply)
      + image     = (known after apply)
      + name      = "tea-shop"
      + restart   = "no"
      + ports {
          + external = 8090
          + internal = 80
        }
    }
  # docker_image.nginx will be created
Plan: 2 to add, 0 to change, 0 to destroy.
```

The lines that you did not write, such as `restart = "no"`, are normal values of the provider.

`terraform apply` makes a new plan. It does not use the plan that you read before. On your own computer, this is no problem. In a team, the world can change between the two. For this case, save the plan and apply exactly this one:

```text
$ terraform plan -out=tfplan
$ terraform apply tfplan
```

With a saved plan, `apply` does not ask for a yes. It also refuses an old plan. We changed the setup after the plan, and got this:

```text
$ terraform apply tfplan
Error: Saved plan is stale
```

A saved plan can hold passwords as normal text, so it does not go into Git.

Only the word `yes` starts the work. We typed `no`, and Terraform said `Apply cancelled.`"""

S4 = """After `init` and `apply`, the folder has three new things. Each one has its own rule for Git:

| File | What it holds | In Git? |
|---|---|---|
| `.terraform/` | The provider, 81 MB in our run | No, `init` gets it again |
| `.terraform.lock.hcl` | The version of the provider and its checksums | Yes |
| `terraform.tfstate` | Each address with its real id and all settings | No |

A checksum is a short number that a program calculates from a file. If one byte of the file is different, the checksum is different too. So `init` sees when the provider is not the same program.

The first command shows the names in the state. The other two show the id, in Docker and in the state:

```text
$ terraform state list
docker_container.shop
docker_image.nginx
$ docker ps --format '{{.ID}} {{.Names}}'
2b9a62a62049 tea-shop
$ grep '"hostname"' terraform.tfstate
            "hostname": "2b9a62a62049",
```

By default, a container uses the first 12 characters of its id as its host name.

From the second change on, the folder also has `terraform.tfstate.backup`, the state before the last change. It does not go into Git.

Do not change the state with an editor. If the state is lost, Terraform forgets all that it built. We tried it: a second folder with the same `main.tf` and no state wanted to add two things, and Docker refused the second `tea-shop`. The lesson [The state: the memory of Terraform](#d33) shows how a team shares one state."""

S5 = """The provider decides if a change is small or large. You cannot see it in your file, so look for the words `forces replacement` in the plan.

We made one change at a time in `main.tf`, and read the plan:

| The change | Sign | The last line of the plan |
|---|---|---|
| `restart = "always"` | `~` | 0 to add, 1 to change, 0 to destroy |
| `memory = 128` | `~` | 0 to add, 1 to change, 0 to destroy |
| `external = 8091` | `-/+` | 1 to add, 0 to change, 1 to destroy |
| New text in `content` | `-/+` | 1 to add, 0 to change, 1 to destroy |
| `name = "tea-shop-2"` | `-/+` | 1 to add, 0 to change, 1 to destroy |
| The block is not in the file | `-` | 0 to add, 0 to change, 1 to destroy |

Two rows need more words. When you remove a block from the file, you say: this thing must not exist. So Terraform destroys it.

The row with `memory` shows that a plan is no promise. The plan said `1 to change`, but `apply` ended with an error from Docker:

```text
Error: Unable to update a container: Error response from daemon:
Cannot update container 7ff475107a5a...: Memory limit should be
smaller than already set memoryswap limit, update the memoryswap
at the same time
```

The container did not change, and the next plan showed the same change again. An error in `apply` is not the end: repair the file, and apply again.

This is the part of the plan that you look for:

```text
  # docker_container.shop must be replaced
-/+ resource "docker_container" "shop" {
      ~ ports {
          ~ external = 8090 -> 8091 # forces replacement
        }
    }
Plan: 1 to add, 0 to change, 1 to destroy.
```

Terraform destroys the old container first, and then it creates the new one. In the time between the two, the shop does not answer."""

S6 = """A test shows if the file is complete. Destroy the thing, build it from the file, and look at the result.

We removed the container three times. From `terraform apply` until the page answered, it took 4.1, 8.9 and 9.4 seconds on a busy computer.

What came back, and what did not?

| Part of the shop | After the rebuild | Where it must live |
|---|---|---|
| Name, port, restart rule | The same | in `main.tf` |
| The text of the page | The same | in `main.tf` |
| The id | New | in the state, written by Terraform |
| A file with an order, written later | Lost | in a volume, and in a backup |

For the last row, we wrote `order 1042` into the container, and built the container again:

```text
$ docker exec tea-shop cat /orders.txt
cat: /orders.txt: No such file or directory
```

`terraform destroy` removes all that is in the state of this folder. In our run, it removed the container and the image from the state, and `Destroy complete! Resources: 2 destroyed.` came. A container that we started by hand did not stop."""

S7 = """Use the smallest tool that lets another person build the setup again:

| Your case | Use |
|---|---|
| One container for a short test | `docker run` |
| Some containers on one computer | [Docker Compose](#d21) |
| Servers, networks and storage of a cloud | Terraform |
| Packages and files on servers that exist | [Ansible](#d36) |

What does the office need after a loss? Only two files: `main.tf` and `.terraform.lock.hcl`. We copied them into a new folder three times. `terraform init` took 6 to 12 seconds, `terraform apply` took 3 to 13 seconds, and the page answered.

This works because the old container was gone. If it still exists, the new folder does not know it, and you get the conflict of the first part.

Before you trust a file, ask these four questions:

1. Did another person build the setup from it?
2. Is each change in Git, with a review?
3. Is the state in a place that the team can reach, and that is not Git?
4. Does the data have its own backup?"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Run the same command two times", 3,
    ["Run the first line of the box. Docker prints the id of the new container.",
     "Run the second line. It is the same command.",
     "Run the last line. It removes the container, because Terraform needs the name later."],
    "The second run says `Conflict. The container name \"/tea-shop\" is already in use`, and the exit code is 125.",
    "docker run -d --name tea-shop -p 8090:80 nginx:1.28\ndocker run -d --name tea-shop -p 8090:80 nginx:1.28; echo $?\ndocker rm -f tea-shop")
T1 = step("Get Terraform and make your folder", 5,
    ["Install Terraform, or use the function above. Then run the first line of the box.",
     "Run the next two commands in the folder of the course. They make a new folder with two files of the lab, and go into it.",
     "Run the last line. It shows all files, also those with a dot at the start."],
    "The first line prints `Terraform v1.17.3` or a newer version. The folder has `.gitignore` and `main.tf`.",
    "terraform version\nmkdir ~/teashop && \\\n  cp labs/teashop/main.tf labs/teashop/.gitignore ~/teashop\ncd ~/teashop\nls -A")
T2 = step("Get the provider and check the file", 4,
    ["Run the first three lines of the box.",
     "Open `main.tf` in your editor. Change `external` to `extern`, and save the file.",
     "Run `terraform validate` again, and read the line number in the error.",
     "Change the word back to `external`. Then run the last line."],
    "`init` ends with `Terraform has been successfully initialized!`. The first `validate` says `Success!`. The second one names line 23. The last line shows the new lock file and the folder `.terraform`.",
    "terraform init\nterraform fmt\nterraform validate\nls -A")
T3 = step("Plan, apply and look", 4,
    ["Run the first line of the box. Find the name, the port and the last line.",
     "Run the second line. Read the last line of the plan, and type `yes`.",
     "Run the last line. It asks the shop for its page."],
    "The plan says `2 to add, 0 to change, 0 to destroy`. After the yes, the last line prints `The Teashop is open`.",
    "terraform plan\nterraform apply\ncurl localhost:8090")
T4 = step("Find a change that somebody made by hand", 5,
    ["Run the first line of the box. Terraform finds no difference.",
     "Run the second line. It plays a teammate who changes the restart rule by hand.",
     "Run the third line, and find the line with the wave.",
     "Run the last line, and type `yes`. The value of the file comes back."],
    "First `No changes.` Then the plan shows `~ restart = \"always\" -> \"no\"`: at the left the real value, at the right the value of the file.",
    "terraform plan\ndocker update --restart always tea-shop\nterraform plan\nterraform apply")
T5 = step("A small change, then a large one", 6,
    ["Open `main.tf`. Under the line with `image`, write the line `restart = \"unless-stopped\"`. Run the first two lines of the box, and type `yes`.",
     "Change `external = 8090` to `external = 8091`. Before you run the next line, guess the sign.",
     "Run `terraform plan`, and look for `forces replacement`.",
     "Run the last two lines, and type `yes`."],
    "The first change has a wave and `1 to change`. The second one has `-/+`, `1 to add` and `1 to destroy`. Port 8091 answers with `The Teashop is open`.",
    "terraform fmt\nterraform apply\nterraform plan\nterraform apply\ncurl localhost:8091")
T6 = step("Lose the shop, and get it back", 4,
    ["Run the first two lines of the box. The container is gone, and `curl` finds no server.",
     "Run the third line, and type `yes`.",
     "Run the fourth line. The shop answers again.",
     "Run the last two lines, and type `yes`. They remove the shop, and look what is left."],
    "`apply` says `1 to add`, and the page is back. `destroy` ends with `Destroy complete! Resources: 2 destroyed.` The file `main.tf` is still in the folder.",
    "docker rm -f tea-shop\ncurl localhost:8091\nterraform apply\ncurl localhost:8091\nterraform destroy\nls")
T7 = step("Be the office with a new server", 4,
    ["Run the first two commands of the box. They make a new folder with only two files, as a teammate gets them from Git.",
     "Run the next two lines, and type `yes`.",
     "Run `curl`. The new folder built the shop.",
     "Run the last line, and type `yes`, so that nothing stays on your computer."],
    "The new folder has no state, so the plan says `2 to add`. Port 8091 answers with `The Teashop is open`.",
    "mkdir ~/teashop-office && \\\n  cp main.tf .terraform.lock.hcl ~/teashop-office\ncd ~/teashop-office\nterraform init\nterraform apply\ncurl localhost:8091\nterraform destroy")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact files, commands and exceptions."
TABLE = "The items have the same properties, so a table says it."
COURSE = {"dir": "devops-from-zero", "branch": ""}
SECTIONS = [
    {"h": "Forty settings in one head", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": TABLE, "terminal": COURSE,
     "q": "Why is a list of commands not enough to build a server again?",
     "next": "What do you write when you do not write the steps?",
     "refs": [{"title": "Terraform: what it is", "url": TF + "intro", "kind": "docs"}]},
    {"h": "A drawing, not a list of steps", "steps": [4, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM, "terminal": COURSE,
     "q": "What do you write when you do not write the steps?",
     "next": "What does such a file look like?",
     "refs": [{"title": "Install Terraform", "url": TF + "install", "kind": "docs"}]},
    {"h": "The file", "steps": [8, 10], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "What does such a file look like?",
     "next": "How do you see what Terraform will do, before it does it?",
     "refs": [{"title": "The provider for Docker", "url": PROV, "kind": "docs"},
              {"title": "Terraform: providers", "url": TF + "language/providers", "kind": "docs"}]},
    {"h": "Plan, then apply", "steps": [11, 12], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How do you see what Terraform will do, before it does it?",
     "next": "How does Terraform know which container is its own?",
     "refs": [{"title": "terraform plan", "url": TF + "cli/commands/plan", "kind": "docs"},
              {"title": "terraform apply", "url": TF + "cli/commands/apply", "kind": "docs"}]},
    {"h": "The state", "steps": [13, 15], "still": "13.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How does Terraform know which container is its own?",
     "next": "What occurs to the container when you change one line of the file?",
     "refs": [{"title": "Terraform: state", "url": TF + "language/state", "kind": "docs"},
              {"title": "The lock file", "url": TF + "language/files/dependency-lock", "kind": "docs"}]},
    {"h": "Small change, large change", "steps": [16, 17], "still": "17.96", "body": S5, "figure": SIGNS, "try": T5,
     "q": "What occurs to the container when you change one line of the file?",
     "next": "Does the file bring the complete shop back?",
     "refs": [{"title": "Terraform: how it applies a file", "url": TF + "language/resources/behavior", "kind": "docs"}]},
    {"h": "The server is gone, and comes back", "steps": [18, 19], "still": "18.96", "body": S6, "try": T6, "no_figure": TABLE,
     "q": "Does the file bring the complete shop back?",
     "next": "Do you need Terraform for each container?",
     "refs": [{"title": "terraform destroy", "url": TF + "cli/commands/destroy", "kind": "docs"}]},
    {"h": "When you need it", "steps": [20, 22], "still": "21.96", "body": S7, "try": T7, "no_figure": TABLE,
     "q": "Do you need Terraform for each container?",
     "next": "This file has one container. What do you write for three shops in three cities? The lesson [Terraform: names, not numbers](#d32) shows it.",
     "refs": [{"title": "Docker Compose", "url": "https://docs.docker.com/compose/", "kind": "docs"}]},
]

L = {
    "id": "d31", "format": 2, "title": "Your first Terraform", "minutes": 75, "film": "d31-concept", "terminal": {"dir": "teashop", "branch": ""},
    "lead": "Rosa is on holiday, and the server of the Teashop is dead. Its forty settings were only in her head. With Terraform, the setup is a file, and the office builds the shop again with two commands.",
    "goal": "By the end, you can write a container as a Terraform file and read a plan. You can build, change and remove the container, and build it again from the file.",
    "before": [
        {"id": "d18", "idea": "A container starts from an image, a packed copy of a program with a name and a version."},
        {"id": "d20", "idea": "A new container does not have the files that the old container wrote. A volume keeps them."},
        {"id": "d23", "idea": "In a pull request, a teammate reads a change before it is real."}],
    "warmup": {
        "q": "`terraform apply` built the shop. You run `terraform apply` a second time, and no file is different. What occurs?",
        "options": ["It builds a second container", "It fails, because the name is already in use", "It says `No changes`, and does nothing", "It removes the container and builds it again"],
        "answer": 2,
        "why": "Terraform asked Docker for the container that it knows. The file and the container agreed, so nothing changed. A second `docker run` failed in the same case, because it does not look at what is there."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares Terraform with a builder. The file is the drawing, the state is the notebook, the container is the house, and the plan is the list of work. This picture stops at one place: a builder can come alone and look at the house. Terraform looks only when you call it, so a change by hand stays there until the next run.",
    "in_your_world": "You meet Terraform as files that end in `.tf`, frequently in a repository with the name `infra` or `platform`. In a pull request, look for the plan in the comments, and read its last line first. If a team opens a console page and changes a setting by hand, ask if the setting is also in the file. If not, the next `apply` takes it away.",
    "mistake": "The usual mistake is a repair by hand while the file says something different. We stopped the container with `docker stop tea-shop`, and the next plan did not say \"start it\". It said `must be replaced`, with `1 to add` and `1 to destroy`. A replaced container loses the files that it wrote. So read the plan also when you think that nothing important changed.",
    "compare": {
        "title": "Three ways to start the shop",
        "head": ["Question", "docker run", "Compose", "Terraform"],
        "rows": [["What do you write?", "A command", "`compose.yaml`", "`main.tf`"],
                 ["A second run", "An error", "No change", "No change"],
                 ["You see the changes first", "No", "Only with `--dry-run`", "Yes, the plan"],
                 ["It works with", "Docker", "Docker", "Each platform that has a provider"]],
        "note": "For containers on one computer, use Compose. This lesson uses Terraform for one container only because it is free, and because you see each effect at once."},
    "worked": {
        "title": "Be Terraform for one minute",
        "steps": [
            {"say": "Your drawing is `main.tf`. It has two resources: an image, and a container on port 8091."},
            {"say": "Your notebook is the state. It has the same two addresses, each with an id."},
            {"say": "You ask Docker for each id. The image is there. The container is not there, because somebody removed it."},
            {"say": "You compare. The image agrees with the file. The container is in the file, but not in the real world.",
             "code": "# docker_container.shop will be created", "lang": "text"},
            {"say": "You show the list, and you wait for a yes.",
             "code": "Plan: 1 to add, 0 to change, 0 to destroy.", "lang": "text"},
            {"say": "The yes comes. You call the provider, and Docker makes a new container. You write the new id into the notebook."}]},
    "lab": {
        "title": "Guess four signs before the plan shows them", "minutes": 15,
        "files": ["labs/teashop/main.tf"],
        "run": "cd ~/teashop\nterraform apply",
        "steps": ["Run the commands above in your folder `~/teashop`, and type `yes`, so that the shop is there.",
                  "Guess the sign for four changes: `memory = 128`, a new `content`, another `name`, and no `docker_container` block.",
                  "Make the first change in `main.tf`, run `terraform plan`, and compare the sign with your guess. Do not apply it. Take the change back, and do the same for the other three.",
                  "Now apply one change: write `The Teashop is open until 8` into `content`. Then ask the shop with `curl`.",
                  "Run `terraform destroy`, and type `yes`."],
        "hints": ["Ask for each change: can Docker do this on a container that exists? The command `docker update` can change limits and the restart rule.",
                  "If you are not sure that you took a change back, run `terraform plan`. It must say `No changes.`"],
        "done_when": "You have four signs: `~`, `-/+`, `-/+` and `-`. The shop answered with your new text, and `docker ps` does not show `tea-shop` any more."},
    "drill": {
        "title": "Write the container from memory", "minutes": 5,
        "prompt": "Close this page. Write the block for a container with the name `tea-shop` in the file `main.tf`. Its image comes from the resource `docker_image.nginx`. Port 8090 of your computer goes to port 80 of the container. Then compare your lines with the answer.",
        "answer": {"lang": "hcl", "src": "resource \"docker_container\" \"shop\" {\n  name  = \"tea-shop\"\n  image = docker_image.nginx.image_id\n\n  ports {\n    internal = 80\n    external = 8090\n  }\n}"}},
    "recap": ["A setup that only one person knows is lost with the server.",
              "A Terraform file says what must exist, and Terraform finds the steps.",
              "The plan shows the work before it starts, and only a yes starts it.",
              "The state joins the name in the file with the real id.",
              "A wave changes a thing. A minus with a plus replaces it.",
              "The file brings the setup back in seconds, but it does not bring the data back."],
    "quiz": [
        {"q": "You change one word in the file, and the plan ends with `1 to add, 0 to change, 1 to destroy`. The resource is a database. What do you do?",
         "options": ["Type `yes`, because one word is a small change", "Stop, and look for `forces replacement` in the plan", "Run `terraform fmt`, and then apply", "Remove the state, and make a new plan"],
         "answer": 1, "why": "One to add and one to destroy means that a new, empty database replaces the old one. The words `forces replacement` show the setting that causes it."},
        {"q": "A teammate changes the restart rule by hand with `docker update`. When does Terraform see it?",
         "options": ["At once, because it watches Docker", "In the night, when it compares all things", "Never, because the state has the old value", "At the next plan or apply"],
         "answer": 3, "why": "Terraform runs only when you call it. Then it asks Docker for the real values. In our run, the plan showed `restart = \"always\" -> \"no\"`."},
        {"q": "You delete the `docker_container` block from `main.tf` and run `terraform apply`. What does the plan say?",
         "options": ["1 to destroy, because the file does not want the container any more", "No changes, because no block talks about the container", "An error, because the state has an unknown address", "1 to change, because the container loses its block"],
         "answer": 0, "why": "The container is in the state, but not in the file. The file says what must exist, so Terraform removes the container."},
        {"q": "Which two files does a teammate need from Git to build the same setup on an empty server?",
         "options": ["`main.tf` and `terraform.tfstate`", "`main.tf` and `.terraform.lock.hcl`", "`terraform.tfstate` and `.terraform/`", "`main.tf` and a saved plan"],
         "answer": 1, "why": "The first file has the setup, and the lock file has the exact provider. The state belongs to the lost server, and it can hold passwords."},
        {"q": "The shop wrote order 1042 into a file in its container. A new port forces a replacement. Where is the order now?", "from": "d20",
         "options": ["In the new container, because the name is the same", "In the state file", "It is lost, because the new container starts from the image", "In the image `nginx:1.28`"],
         "answer": 2, "why": "A file that a container writes goes away with this container. Only a volume, or another place outside of the container, keeps it."}],
    "terms": [
        {"term": "Infrastructure", "plain": "All that an app needs around it: servers, networks and storage."},
        {"term": "Infrastructure as Code", "plain": "The setup is a text file in Git, and a tool makes the real things agree with it."},
        {"term": "Provider", "plain": "A program that lets Terraform talk to one platform, for example Docker."},
        {"term": "Resource", "plain": "One thing that must exist, for example a container."},
        {"term": "Desired state", "plain": "What must exist at the end, as the file says it."},
        {"term": "State", "plain": "The file `terraform.tfstate`. It joins each name in the file with the real id."},
        {"term": "Plan", "plain": "The list of the changes that Terraform wants to make. It changes nothing."},
        {"term": "Replace", "plain": "Terraform removes a thing and builds a new one, because the setting cannot change on the old one."}],
    "commands": [
        {"cmd": "terraform init", "what": "Get the providers, and write the lock file."},
        {"cmd": "terraform fmt", "what": "Put the lines of the file in order."},
        {"cmd": "terraform validate", "what": "Find wrong words, without a question to Docker."},
        {"cmd": "terraform plan", "what": "Show the changes, and change nothing."},
        {"cmd": "terraform apply", "what": "Show the changes, wait for a yes, and make them."},
        {"cmd": "terraform state list", "what": "Show the addresses of all things that Terraform knows."},
        {"cmd": "terraform plan -out=tfplan", "what": "Save the plan, so that apply does exactly this work."},
        {"cmd": "terraform destroy", "what": "Remove all that is in the state of this folder."}],
    "explain_back": {
        "prompt": "A teammate says: \"We do not need Terraform. I have a script with all the docker commands.\" Explain the difference.",
        "answer": "A script has the steps, and it does not look at what is there. A second run fails, or it makes a second thing. A Terraform file has the result. Terraform compares the file with the real things and makes only the difference, so a second run changes nothing. I also see the changes in the plan before they are real. For one container on one computer, Compose does this too, and it is simpler."},
    "interview": [
        {"q": "What does Terraform compare when it makes a plan?",
         "a": "Three things: the files, the state and the real world. The state gives the ids. With these ids, the provider reads the real settings. Then Terraform compares them with the files and lists the changes."},
        {"q": "What does `forces replacement` mean, and why is it important?",
         "a": "The setting cannot change on a thing that exists, so Terraform destroys the thing and creates a new one. For a web server, this is a short break. For a database, it can be the loss of the data. So I read the last line of each plan and look for a number at `to destroy`."},
        {"q": "Which Terraform files go into Git, and which do not?",
         "a": "The `.tf` files and `.terraform.lock.hcl` go into Git. The folder `.terraform` does not, because `init` gets it again. The state and saved plans do not, because they can hold passwords. A team keeps the state in a shared storage with a lock."},
        {"q": "Why do you save a plan in a pipeline?",
         "a": "`terraform apply` makes a new plan, and the world can change after the review. With `plan -out` and `apply` with this file, Terraform does exactly the reviewed work. If the state changed in the meantime, it refuses the plan."}],
    "deeper": {"minutes": 6, "body": """Why did a stopped container get a replacement, and not a start?

The plan gives a hint. After `docker stop tea-shop`, it had these lines:

```text
  # docker_container.shop must be replaced
      + ports { # forces replacement
          + external = 8090 # forces replacement
        }
Plan: 1 to add, 0 to change, 1 to destroy.
```

There is a plus at `ports`. A stopped container has no open port, so the provider read a container with no port. The file wants one. Docker cannot give a port to a container that exists, so the only way is a new container.

This shows how Terraform thinks. It does not know the word \"stopped\". It compares settings, one by one, and the provider tells it which setting can change. Another provider can answer in another way for the same event.

Two rules follow from this:

- Do not guess from the size of an event how large the plan will be. Read the plan.
- Keep data out of the things that Terraform can replace. For a container, use a volume.

And if you want to stop the shop for one night? Then write this into the file too. The provider has the setting `must_run`. Its documentation says that `false` leaves the container alone. We did not test this setting."""},
    "sources": [
        {"title": "Terraform: the command plan", "url": TF + "cli/commands/plan"},
        {"title": "Terraform: state", "url": TF + "language/state"},
        {"title": "Terraform: how it applies a file", "url": TF + "language/resources/behavior"},
        {"title": "Terraform: the lock file", "url": TF + "language/files/dependency-lock"},
        {"title": "The provider for Docker", "url": PROV}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d31.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d31.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "teashop"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
