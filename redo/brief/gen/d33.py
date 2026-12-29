"""Lesson d33, "The state: the memory of Terraform", one part for each chapter of the film. Run: python3 redo/brief/gen/d33.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, Terraform 1.17.3 from its official image, provider kreuzwerker/docker 4.7.0, PostgreSQL 18).
The scripts and the logs: redo/brief/runs/d33/ (film, more, fixed, boxes). The film: videos/story/d33. The files of the reader: labs/teashop/orders-db.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d33_fig import VOLUME
LAB = ROOT.parent / "labs/teashop/orders-db"
MAIN = (LAB / "main.tf").read_text().rstrip().split("\n")
MOVED, NET, BACK = ((LAB / "later" / f).read_text().rstrip() for f in ("moved.tf", "network.tf", "backend.tf"))
def at(word): return next(i for i, l in enumerate(MAIN, 1) if word in l)
def cut(a, b): return "\n".join(MAIN[a - 1:b])
TF = "https://developer.hashicorp.com/terraform/"

S0 = """The two copies of the folder are equal. Only one file is different, and Git does not have it:

| File | Tom | Zoe, from Git |
|---|---|---|
| `main.tf` | yes | yes |
| `shop.sh`, `shop.env` | yes | yes |
| `terraform.tfstate` | yes | no |

Terraform gives no warning for this. For a new folder, an empty state is normal. So the only sign is the plan. Before you type `yes`, compare it with the change that you want:

| You want | A good last line | A sign of an empty state |
|---|---|---|
| One other setting | `0 to add, 1 to change, 0 to destroy` | Each thing of the folder is `to add` |
| One more thing | `1 to add, 0 to change, 0 to destroy` | More things are `to add` than you wrote |

There is also a test before the plan. In a folder with no state, `terraform state list` stops with the message `No state file was found!`

The second fault is in the settings of the shop. A new address of a database is not normal after a change of its memory. So ask first why the name is different, and only then change `shop.env`.

The boxes of this page use two folders, `~/tom` and `~/zoe`, for the two laptops."""

S1 = """The state is a file in JSON, a text format with names and values. These are its first lines on the laptop of Tom:

```json terraform.tfstate
{
  "version": 4,
  "terraform_version": "1.17.3",
  "serial": 5,
  "lineage": "8f99200c-dc90-fbb8-2919-778ded42a2cd",
```

| Key | What it says |
|---|---|
| `serial` | A number that grows when Terraform writes a new state |
| `lineage` | The id of this state. A second, new state gets another one |
| `outputs` | The outputs of the last `apply` |
| `resources` | Each address with its real id and all its settings |

Do not change this file in an editor. The documentation says this too. Three commands read it for you, and they change nothing:

| Command | What you get |
|---|---|
| `terraform state list` | All addresses |
| `terraform state show 'ADDRESS'` | All settings of one thing |
| `terraform show` | All settings of all things |

What is the real id? The provider decides it:

| Address | Real id |
|---|---|
| `docker_container.main` | The long id of the container |
| `docker_volume.data` | The name of the volume |
| `random_pet.name` | The two words |

The last one is special. The words are not in Docker. They are only in the state, so with the state you also lose the names.

Terraform wants exactly one address for each real thing. In the film, this rule is not broken: each state has its own container. It breaks when two states know the same thing, and the next part shows this."""

S2 = """This block makes the two words, and the names use them:

```hcl main.tf:""" + str(at("tea-data-") - at('"random_pet" "name"') + 1) + """
""" + cut(at('"random_pet" "name"'), at("tea-db-")) + """
```

We took the words out, so the names were only `tea-data` and `tea-db`. Then we ran `apply` in a second folder with an empty state:

```text
docker_volume.data: Creation complete after 0s [id=tea-data]
docker_container.main: Creating...
Error: Unable to create container: Error response from daemon:
Conflict. The container name "/tea-db" is already in use
```

Docker stopped the container, but not the volume. When you create a volume with a name that is there already, Docker gives you the old one, with no error. So the volume with the orders was in two states after this run.

This is dangerous. We removed the first container, as in a repair, and typed `terraform destroy` in the second folder. The volume was gone, with all its orders. While the database ran, the volume was safe: `destroy` stopped with an error after 30 seconds.

So a fixed name is a good alarm, but it does not replace a shared state.

The second problem of the state is the password. The variable has `sensitive = true`, and this hides it on the screen only:

| Where | What stands there |
|---|---|
| `terraform plan`, `terraform state show` | `(sensitive value)` |
| `terraform.tfstate` | `practice-only`, in plain text |
| `terraform.tfstate.backup` | The same password |

Protect both files, and each copy, like the password itself. For some settings, a provider has a second form that ends in `_wo` (write-only). Terraform does not write such a value into the state. It needs Terraform 1.11 or newer."""

S3 = """The order of the repair is important. If you remove the second database first, its orders are lost:

| Step | Why at this place |
|---|---|
| 1. Settings of the shop | No new order goes to the wrong database |
| 2. Copy the orders | Both databases still run |
| 3. Look at the orders | You see a fault while you can still copy again |
| 4. `terraform destroy` | Now nobody needs the second database |

The copy is one command with a pipe between two tools:

```bash
docker exec tea-db-brave-fox pg_dump \\
  -U postgres --data-only -t orders postgres \\
  | docker exec -i tea-db-calm-owl psql -U postgres
```

A database keeps its data in tables. A table is a list: one row for each order, and one column for each fact. This table has two columns, `number` and `tea`.

`pg_dump` reads a database, and `psql` writes into one. The option `--data-only` leaves out the table itself, because the first database has it already. The option `-t orders` takes only this table. The last line of the output was `COPY 3`: three orders.

This works because no order number is in both databases. The number is the primary key of the table. So with the same number two times, `psql` stops with an error.

In which folder do you type `destroy`? Its plan shows the name of each thing that goes. Search it for the name, and type `yes` only if you see the name that must go:

```text
      - name    = "tea-db-brave-fox" -> null
Plan: 0 to add, 0 to change, 4 to destroy.
```

`destroy` removes all that this state knows, and nothing else. This time, two states were a help."""

S4 = """The lesson [Terraform: names, not numbers](#d32) has the `moved` block for copies. It also works for one thing with a new name:

```hcl moved.tf
""" + MOVED + """
```

An `import` block is for a thing that no state has. This is the full file for the network:

```hcl network.tf:3
""" + NET + """
```

Which id does it need? The page of the resource in the documentation of the provider says this. In our runs, a volume took its name, and a container took its long id. With the name of the container, the plan stopped with `Cannot import non-existent remote object`.

After the `apply`, the import block has no more work. We removed it, and the plan said `No changes.` Keep the block of the resource. Without it, the plan wants to destroy the network.

**Read the plan of an import with care.** The provider cannot read each setting from a real thing. We did the same with the container of the database, and the plan said this:

```text
  # docker_container.main must be replaced
  # Warning: this will destroy the imported resource
Plan: 1 to import, 1 to add, 0 to change, 1 to destroy.
```

The words `forces replacement` stood at three settings: `env`, `volumes` and `networks_advanced`. The provider did not read them from the container. With this block in the resource, the plan had zero to destroy:

```hcl
lifecycle {
  ignore_changes = [env, volumes, networks_advanced]
}
```

The block must stay there. When we took it out again, the next plan wanted to replace the container.

Four blocks and commands change what the state knows. No line of this table touches the real thing:

| You want | Use |
|---|---|
| Another address | `moved` block |
| A real thing comes in | `import` block |
| A thing goes out, and still runs | `removed` block with `destroy = false` |
| The same, with no plan | `terraform state rm ADDRESS` |

Use the blocks. They stand in Git, so a teammate can read them, and the plan shows what they do. After `state rm`, the next plan wants to build the thing again."""

S5 = """Terraform finds a change by hand in each plan, because each plan begins with a refresh. Three commands show it in three ways:

| Command | What it shows or does |
|---|---|
| `terraform plan -refresh-only` | What is different in the real world. It changes nothing |
| `terraform plan` | What Terraform wants to do now |
| `terraform apply -refresh-only` | Writes the real values into the state |

The third one does not keep the change by hand. We tested it. After `apply -refresh-only`, the state said `restart = "no"`, and the file still said `unless-stopped`. The next plan was this:

```text
$ terraform plan
      ~ restart = "no" -> "unless-stopped"
Plan: 0 to add, 1 to change, 0 to destroy.
```

So you decide which value is right:

| The right value | What you do |
|---|---|
| The one in the file | `terraform apply` |
| The one that a person set by hand | Write it into the file. Then the plan has no changes |
| Another program changes it all the time | `ignore_changes` for this setting |

Read the direction of the arrow. In the plan with `-refresh-only`, the new value is what runs now. In the normal plan, the new value is what the file wants.

Terraform sees only the settings of things that are in its state. A container that somebody starts by hand is not in it, so no plan shows this container."""

S6 = """The backend is a block of three lines:

```hcl backend.tf:2
""" + BACK + """
```

The address of the database and the password do not go into this file, because the file goes into Git. Terraform reads them from the environment:

```bash
export PG_CONN_STR='postgres://USER:PASSWORD@SERVER/state?sslmode=disable'
```

`sslmode=disable` is only for this practice on your own computer. On a network, use an encrypted connection.

`terraform init -migrate-state` copies the state, and it asks first. After the copy, the local file `terraform.tfstate` has zero bytes. But `terraform.tfstate.backup` still has the full old state, with the password. Delete it when the shared state works.

The question changes when both sides have a state. Then a `yes` replaces the state of the team:

```text
$ terraform init -migrate-state
An existing non-empty state already exists in the new backend.
  Do you want to overwrite the state in the new backend
  with the previous state?
```

We answered `no`, and the folder used the state of the team. So only one person migrates, and all others type `terraform init`.

The lock comes with the backend. Each command that can write the state takes it, also `plan`:

| Case | What occurred in our run |
|---|---|
| A second `plan` during an `apply` | `Error acquiring the state lock` |
| The same with `-lock-timeout=60s` | It waited, and then it worked |
| We stopped the first run with `docker kill` | The lock was open again |

The last row is special for PostgreSQL: the lock belongs to the connection, so it goes with it. At other backends, a lock can stay after a crash. There, `terraform force-unlock` removes it. Use it only for your own lock, and only when you are sure that the run is dead.

One line of the message can confuse you. With PostgreSQL, `Who:` showed the laptop that was refused, not the laptop that had the lock. With a local file, it showed the run that had the lock.

| Backend | Good for |
|---|---|
| Local file | One person |
| `pg`: PostgreSQL | A team with a database server of its own |
| `s3`: a bucket at AWS, with `use_lockfile = true` | A team at AWS |
| HCP Terraform | A team that wants a finished service |

The lesson [Terraform on a real cloud](#d35) uses the bucket."""

S7 = """A shared state needs a little care. Four questions help you to look at your own:

| Question | A good answer |
|---|---|
| Who can read it? | Only people who can know the passwords |
| Is a copy of old versions there? | Yes, a backup or the versions of a bucket |
| Does it have a lock? | Yes, and nobody uses `-lock=false` |
| Is it too large? | One state for each system, not one for the company |

A copy by hand is one command. It works with each backend:

```text
$ terraform state pull > copy.tfstate
```

This file has the passwords too, so do not leave it in the folder.

What occurs when the state is lost, and nobody has a copy? We moved the file away, and the plan said `4 to add` for a system that ran. Stop at this point. Then you have two ways:

| You have | Way |
|---|---|
| A copy of the state | Put it back, and run `terraform plan` |
| No copy | Write an `import` block for each real thing, until the plan has zero to add and zero to destroy |

The second way is much work, and not each kind of thing can come in with `import`. A copy is better."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Make two laptops and two databases", 6,
    ["Run the first four lines in the folder of the course. They make the network by hand, and two copies of the folder.",
     "Run the next three lines. You are Tom now. Type `yes` for the `apply`.",
     "Run the three lines after them. You are Zoe now, with the same files and no state. Read the last line of the plan, and type `yes`.",
     "Run the last line, and count the databases."],
    "Both plans say `4 to add, 0 to change, 0 to destroy`, and no error comes. `docker ps` shows two containers with the name `tea-db-` and two words. Your words are different from the words in the film.",
    "docker network create tea-net\nmkdir ~/tom ~/zoe\ncp -r labs/teashop/orders-db ~/tom\ncp -r labs/teashop/orders-db ~/zoe\ncd ~/tom/orders-db\nterraform init\nterraform apply\ncd ~/zoe/orders-db\nterraform init\nterraform apply\ndocker ps")
T1 = step("Compare the two states", 4,
    ["Run the first three lines in the folder of Tom. Write down the two words.",
     "Run the next two lines in the folder of Zoe. The addresses are the same.",
     "Run the last line. It shows the full ids of the containers. Compare them with the `id` in the output of `state show`."],
    "The four addresses are the same in both folders. The two words are different, and each id is there one time in Docker.",
    "cd ~/tom/orders-db\nterraform state list\nterraform state show random_pet.name\ncd ~/zoe/orders-db\nterraform state show docker_container.main\ndocker ps --no-trunc --format '{{.ID}} {{.Names}}'")
T2 = step("Find the password, and watch the refresh", 3,
    ["Run the first two lines. The plan has one line `Refreshing state...` for each thing of this state.",
     "Look for the words of Zoe in these lines. They are not there.",
     "Run the last line. It looks for the password in the state."],
    "The plan ends with `No changes.` The last command prints `\"POSTGRES_PASSWORD=practice-only\"`, in plain text.",
    "cd ~/tom/orders-db\nterraform plan\ngrep PASSWORD terraform.tfstate")
T3 = step("Lose an order, and save it", 7,
    ["Run the first three lines. They keep the names of the two databases as `$tom` and `$zoe`.",
     "Run the next two lines. The shop gets the wrong address, and an order comes in.",
     "Run the next line. The database of Tom does not have the order.",
     "Run the next lines, up to `./shop.sh list`. They repair the settings, copy the order, and show it.",
     "Run `terraform destroy`, and read the name in the plan. If it has the words of Zoe, type `yes`. Then run the last line, and count the databases."],
    "First the list of Tom has `(0 rows)`. After `COPY 1`, it has order 1042. `destroy` ends with `Resources: 4 destroyed.`, and one database is left.",
    "tom=$(cd ~/tom/orders-db && terraform output -raw database)\ncd ~/zoe/orders-db\nzoe=$(terraform output -raw database)\necho \"DB_HOST=$zoe\" > shop.env\n./shop.sh order 1042 \"Darjeeling\"\n./shop.sh list $tom\necho \"DB_HOST=$tom\" > shop.env\ndocker exec $zoe pg_dump \\\n  -U postgres --data-only -t orders postgres \\\n  | docker exec -i $tom psql -U postgres\n./shop.sh list\nterraform destroy\ndocker ps")
T4 = step("Give a new address, and bring in the network", 8,
    ["Go into the folder of Tom. In `main.tf`, change `\"docker_container\" \"main\"` to `\"docker_container\" \"db\"`, and `docker_container.main.name` to `docker_container.db.name`.",
     "Run the first `plan`, and do not apply it. Copy `moved.tf`, and run `plan` again. Type `yes` only for three zeros.",
     "Run the line with `docker network inspect`. It keeps the id of the network as `$id`.",
     "Run the next two lines. The first one writes `network.tf`, with your id in the place of `PUT-THE-ID-HERE`. The second one shows the file.",
     "Run the last three lines. Type `yes` only if the plan has zero to destroy."],
    "The plans say `1 to add, 0 to change, 1 to destroy`, then three zeros, and at the end `1 to import, 0 to add, 0 to change, 0 to destroy`. The state has five addresses.",
    "cd ~/tom/orders-db\nterraform plan\ncp later/moved.tf .\nterraform plan\nterraform apply\nid=$(docker network inspect -f '{{.Id}}' tea-net)\nsed \"s/PUT-THE-ID-HERE/$id/\" later/network.tf > network.tf\ncat network.tf\nterraform plan\nterraform apply\nterraform state list")
T5 = step("Change a setting by hand", 4,
    ["Run the first line in the folder of Tom. It changes the container, but not the file.",
     "Run the next two lines. Compare the direction of the two arrows.",
     "Run the last line, and type `yes`."],
    "First `\"unless-stopped\" -> \"no\"`, then `\"no\" -> \"unless-stopped\"`. The `apply` ends with `0 added, 1 changed, 0 destroyed`.",
    "docker update --restart no $(terraform output -raw database)\nterraform plan -refresh-only\nterraform plan\nterraform apply")
T6 = step("Move the state to one place, and meet the lock", 10,
    ["Run the first two commands. They start a database for the state, and `sleep 10` waits ten seconds, because the new database must first make its files.",
     "Run the line with `export`. If you use the function `terraform` from the README of the lab, write `host.docker.internal` in place of `localhost`.",
     "Run the next four lines as Tom, and type `yes` for the copy of the state. The fourth one copies the files into the folder of Zoe. Then run the last four lines as Zoe.",
     "Open a second terminal, and run the `export` line there too. In `~/tom/orders-db`, type `terraform apply -replace=docker_container.db`, and do not answer.",
     "Run `terraform plan` as Zoe. Then answer `no` in the second terminal, and plan again."],
    "Zoe sees five addresses, and her plan says `No changes.` During the open question of Tom, her plan stops with `Error acquiring the state lock`. After his `no`, it works again.",
    "docker run -d --name tea-state -p 127.0.0.1:5433:5432 \\\n  -e POSTGRES_PASSWORD=practice-only \\\n  -e POSTGRES_DB=state postgres:18\nsleep 10\nexport PG_CONN_STR='postgres://postgres:practice-only@localhost:5433/state?sslmode=disable'\ncd ~/tom/orders-db\ncp later/backend.tf .\nterraform init -migrate-state\ncp *.tf ~/zoe/orders-db/\ncd ~/zoe/orders-db\nterraform init\nterraform state list\nterraform plan")
T7 = step("Make the small change, and clean up", 5,
    ["In the folder of Zoe, open `main.tf`, and change `memory` from 256 to 512.",
     "Run the first line. Read the last line of the plan, and type `yes`.",
     "Run the second line. The order is still there.",
     "Run the last two lines, so that nothing stays on your computer. The `destroy` also removes the network, because it is in the state now."],
    "The plan says `0 to add, 1 to change, 0 to destroy`, and the list has order 1042. The `destroy` ends with `Resources: 5 destroyed.`",
    "terraform apply\n./shop.sh list\nterraform destroy\ndocker rm -f tea-state")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact commands and exceptions."
TABLE = "The items have the same properties, so a table says it."
def doc(title, url): return {"title": title, "url": url, "kind": "docs"}
SECTIONS = [
    {"h": "Two states, two databases", "steps": [1, 3], "still": "2.96", "body": S0, "try": T0, "no_figure": TABLE, "terminal": {"dir": "devops-from-zero", "branch": ""},
     "q": "Why did a small change build a second database?",
     "next": "What is in the file that only Tom had?",
     "refs": [doc("The state", TF + "language/state")]},
    {"h": "What is in the state", "steps": [4, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "What is in the file that only Tom had?",
     "next": "Why did no error come, and why is this file not in Git?",
     "refs": [doc("The purpose of the state", TF + "language/state/purpose"), doc("terraform state list", TF + "cli/commands/state/list")]},
    {"h": "Names, passwords and the refresh", "steps": [9, 12], "still": "11.96", "body": S2, "try": T2, "figure": VOLUME,
     "q": "Why did no error come, and why is this file not in Git?",
     "next": "How do you get back to one database, with all orders?",
     "refs": [doc("Sensitive data in Terraform", TF + "language/manage-sensitive-data")]},
    {"h": "The repair", "steps": [13, 14], "still": "13.96", "body": S3, "try": T3, "no_figure": TABLE,
     "q": "How do you get back to one database, with all orders?",
     "next": "How do you change what the state knows, and touch nothing real?",
     "refs": [{"title": "pg_dump", "url": "https://www.postgresql.org/docs/current/app-pgdump.html", "kind": "docs"}]},
    {"h": "A new name, and a thing made by hand", "steps": [15, 16], "still": "16.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How do you change what the state knows, and touch nothing real?",
     "next": "What occurs when a person changes the real thing?",
     "refs": [doc("Import", TF + "language/import"), doc("The removed block", TF + "language/block/removed")]},
    {"h": "Changes by hand", "steps": [17, 17], "still": "17.96", "body": S5, "try": T5, "no_figure": TABLE,
     "q": "What occurs when a person changes the real thing?",
     "next": "How do two people use the same state?",
     "refs": [doc("terraform plan", TF + "cli/commands/plan")]},
    {"h": "One state, one lock", "steps": [18, 21], "still": "19.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "How do two people use the same state?",
     "next": "When do you need all this?",
     "refs": [doc("The backend pg", TF + "language/backend/pg"), doc("The backend s3", TF + "language/backend/s3"), doc("State locking", TF + "language/state/locking")]},
    {"h": "When you need it", "steps": [22, 24], "still": "22.96", "body": S7, "try": T7, "no_figure": TABLE,
     "q": "When do you need all this?",
     "next": "The team has one database and one state. Now it wants the same setup two times on purpose: for tests, and for the real shop. The lesson [One module for test and production](#d34) shows it.",
     "refs": [doc("terraform state pull", TF + "cli/commands/state/pull")]},
]

L = {
    "id": "d33", "format": 2, "title": "The state: the memory of Terraform", "minutes": 85, "film": "d33-concept", "terminal": {"dir": "orders-db", "branch": ""},
    "lead": "Zoe makes a small change with Terraform. No error comes, but a second, empty database takes all new orders. The reason is one file, the state, that only her colleague had. She repairs it, and shares it.",
    "goal": "By the end, you can read the state and say why a plan wants to build things again. You can rename and import with no loss, and find changes by hand. You can also move the state to one place with a lock.",
    "before": [
        {"id": "d31", "idea": "The plan compares the files with the state, and shows what Terraform will add, change and destroy."},
        {"id": "d32", "idea": "Each thing has an address, and a moved block gives it a new one."},
        {"id": "d20", "idea": "A volume keeps the data when a container goes."}],
    "warmup": {
        "q": "You delete the file `terraform.tfstate`. The database that it describes still runs, and its name has a random end. What does the next `terraform apply` do?",
        "options": ["It finds the database in Docker, and does nothing", "It builds a second database", "It removes the database that runs", "It stops with an error, because the state is missing"],
        "answer": 1,
        "why": "Terraform knows only what is in its state. With no state, each thing in the files is new. The random end is new too, so no name is in use, and no error comes."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the state with the catalog of a library. The list of wishes is the Terraform files, and the books on the shelves are the real containers. A second clerk with an empty catalog buys each book again. The picture stops at one point: a clerk can walk to the shelves and look. Terraform does not search for things that are not in its state.",
    "in_your_world": "Look for a `backend` block in the Terraform files of your team. If you find none, the state is in the folder of the person who typed the last `apply`. In a pull request, a `moved` or an `import` block says that only the state changes. In the log of a pipeline, `Error acquiring the state lock` says that another run is still at work.",
    "mistake": "The usual mistake is to read only the number before `to destroy`. In this story, it was zero, and the damage came from `4 to add`. If you change one setting and the plan wants to add all things, the state is empty or wrong. Do not type `yes`. Run `terraform state list` first, and ask who has the state.",
    "compare": {
        "title": "Three places for the state",
        "head": ["Question", "Your folder", "Git", "A backend with a lock"],
        "rows": [["Who has it?", "One person", "All, but each one an old copy", "All, the same one"],
                 ["Two runs at one time?", "Not on two laptops", "Two different states", "The second one stops"],
                 ["Passwords", "On one laptop", "In each clone, and in the history", "In one place that you protect"],
                 ["Good for", "One person, practice", "Never", "A team, a pipeline"]],
        "note": "The local file has a lock too. But it works only for two runs in the same folder."},
    "worked": {
        "title": "Read a plan as a detective",
        "steps": [
            {"say": "A teammate changed one tag, and the pipeline shows this plan. You must say yes or no.",
             "code": "Plan: 12 to add, 0 to change, 0 to destroy.", "lang": "text"},
            {"say": "Compare it with the change. One tag is `1 to change`. Twelve new things do not fit, so you say no."},
            {"say": "Count the things in the files. There are twelve. So Terraform thinks that nothing is there: the state is empty."},
            {"say": "Look at the state of this run.",
             "code": "$ terraform state list\nNo state file was found!", "lang": "text"},
            {"say": "Look for the backend. Somebody removed `backend.tf` in the same pull request, so the pipeline used an empty local state."},
            {"say": "Put the file back. The plan is right now, and you say yes.",
             "code": "Plan: 0 to add, 1 to change, 0 to destroy.", "lang": "text"}]},
    "lab": {
        "title": "Bring two things into a new state", "minutes": 20,
        "files": ["labs/teashop/orders-db/main.tf"],
        "run": "terraform plan",
        "steps": ["Make two things by hand: `docker network create lab-net` and `docker volume create lab-data`.",
                  "Make a new folder `~/adopt`. Write a `main.tf` with only the provider for Docker, and one block for each of the two things. Run `terraform init`.",
                  "Run the command above. It says `2 to add`. Do not apply it.",
                  "Write one `import` block for each thing. The network needs its long id, and the volume needs its name. Apply only with zero to add and zero to destroy.",
                  "Remove the two `import` blocks, and plan again. Then change the name of one resource in the file, and add a `moved` block. At the end, run `terraform destroy`."],
        "hints": ["The head of `labs/teashop/orders-db/main.tf` has the provider. You do not need the provider `random`.",
                  "`docker network inspect -f '{{.Id}}' lab-net` prints the id of the network."],
        "done_when": "The first `apply` said `2 imported, 0 added, 0 changed, 0 destroyed`. The plan without the import blocks said `No changes.`, and the plan with the new name had three zeros."},
    "drill": {
        "title": "Write two blocks from memory", "minutes": 5,
        "prompt": "Close this page. Write the import block for a volume with the name `tea-data`, and the block of its resource with the name `data`. Then write the block that puts the state into PostgreSQL, with no password in it.",
        "answer": {"lang": "hcl", "src": "import {\n  to = docker_volume.data\n  id = \"tea-data\"\n}\n\nresource \"docker_volume\" \"data\" {\n  name = \"tea-data\"\n}\n\nterraform {\n  backend \"pg\" {}\n}"}},
    "recap": ["The state joins each address in the files with the id of a real thing.",
              "Terraform does not search for things that are not in its state.",
              "The state has passwords in plain text, so it does not go into Git.",
              "A `moved` block changes an address, and an `import` block brings a real thing into the state.",
              "Drift is a change by hand, and a normal plan wants to set it back.",
              "A team needs one state, in one backend, with a lock."],
    "quiz": [
        {"q": "You change one setting. The plan says `9 to add, 0 to change, 0 to destroy`. The folder has nine things, and all of them run. What do you do first?",
         "options": ["Type `yes`, because nothing is destroyed", "Remove the nine things by hand", "Run `terraform state list`, and look for the right state", "Run `terraform plan -lock=false`"],
         "answer": 2, "why": "All things are new for Terraform, so its state is empty. With a `yes`, you get a second system, or errors for names that are in use."},
        {"q": "A teammate sets `restart` to `no` by hand. You run `terraform apply -refresh-only` and type `yes`. The file still says `unless-stopped`. What does the next `terraform plan` say?",
         "options": ["No changes, because the state has the new value", "1 to change, back to `unless-stopped`", "1 to add, 1 to destroy", "An error, because the state is locked"],
         "answer": 1, "why": "The command wrote `no` into the state. But the plan compares with the file, and the file still wants `unless-stopped`. We measured this."},
        {"q": "An import block for a server gives this plan: `1 to import, 1 to add, 0 to change, 1 to destroy`. What is true?",
         "options": ["Terraform replaces the server directly after the import", "The import is safe, because the number of servers stays the same", "The id is wrong", "The backend is missing"],
         "answer": 0, "why": "A setting in your block is not equal to the real one, or the provider cannot read it. Change your block, or use `ignore_changes`, until the plan has zero to destroy."},
        {"q": "The team moved its state to PostgreSQL. You still have a full state of your own in your folder. `terraform init -migrate-state` asks if it can overwrite the state in the new backend. What do you answer?",
         "options": ["`yes`, because the newest state wins", "`yes`, and then you put both together by hand", "It does not matter", "`no`, because a `yes` replaces the state of the team"],
         "answer": 3, "why": "Only the first person moves a state. With `no`, your folder uses the state of the team."},
        {"q": "Two states know the same volume with a fixed name. No container uses the volume at this moment. Somebody types `terraform destroy` with the second state. Where are the orders?", "from": "d20",
         "options": ["Still in the volume, because the first state protects it", "In the image", "Gone, because the data was only in the volume", "In the backup of the state"],
         "answer": 2, "why": "A volume keeps its data when a container goes, but not when the volume itself goes. The second state does not know that the first one needs it."}],
    "terms": [
        {"term": "State", "plain": "The list of all things that Terraform built, with their addresses, ids and settings."},
        {"term": "Real id", "plain": "The name or number that the provider uses for one real thing, for example the id of a container."},
        {"term": "Refresh", "plain": "The look at the real world before a plan. Terraform asks only for ids in its state."},
        {"term": "moved block", "plain": "Gives a thing a new address in the state. The real thing stays."},
        {"term": "import block", "plain": "Brings a real thing into the state, and does not build it."},
        {"term": "Drift", "plain": "A difference between the files and the real world, because of a change from outside."},
        {"term": "Backend", "plain": "The place where Terraform keeps the state."},
        {"term": "State lock", "plain": "Permits only one run at a time to use the state."}],
    "commands": [
        {"cmd": "terraform state list", "what": "Show all addresses in the state."},
        {"cmd": "terraform state show docker_container.db", "what": "Show the real id and all settings of one thing."},
        {"cmd": "terraform plan -refresh-only", "what": "Show changes from outside. It changes nothing."},
        {"cmd": "terraform init -migrate-state", "what": "Copy the state to a new backend."},
        {"cmd": "terraform plan -lock-timeout=60s", "what": "Wait 60 seconds for the lock."},
        {"cmd": "terraform state pull > copy.tfstate", "what": "Write a copy of the state. It has the passwords."},
        {"cmd": "terraform state rm docker_network.tea", "what": "Take one thing out of the state. The real thing still runs."}],
    "explain_back": {
        "prompt": "A teammate says: \"I have the same files as you, and I only changed the memory. Why do we have two databases now?\" Explain it, and say how to prevent it.",
        "answer": "The files say what you want. The state says what is there already. The state was only on my laptop, because Git must not have it: it has the password in plain text. So your state was empty, and Terraform built all things again. The names have two random words, so Docker saw no conflict, and no error came. The plan said it: 4 to add. To prevent it, we put the state into one backend with a lock. Then all of us use the same state, and one small change is `1 to change`."},
    "interview": [
        {"q": "What is the state of Terraform, and why is it necessary?",
         "a": "It joins each address in my files with the id of a real thing, and it keeps the last known settings. Without it, Terraform cannot know which containers or servers belong to this folder. So with an empty state, it wants to build all things again."},
        {"q": "Where do you keep the state in a team?",
         "a": "In a remote backend with a lock, for example a bucket at AWS with `use_lockfile`, or PostgreSQL. It has a backup or versions. Only a few people can read it, because it has passwords in plain text. It never goes into Git."},
        {"q": "Somebody built a server by hand. How do you bring it into Terraform?",
         "a": "I write the resource and an `import` block with the real id. Then I read the plan. It must say 1 to import and 0 to destroy. If it wants to replace the server, I change my block until it agrees with the real one. After the `apply`, I can remove the import block."},
        {"q": "The pipeline says that it cannot get the state lock. What do you do?",
         "a": "First I look for the run that has the lock, and I wait for its end. The option `-lock-timeout` does this by itself. Only if the run is dead and the lock is still there, I use `terraform force-unlock`. If I break a lock that a run still needs, two runs write the same state."}],
    "deeper": {"minutes": 6, "body": """Why does Terraform not look into Docker and find the things by itself?

It cannot know which things belong to it. A server has many containers: yours, those of another team, and some that a person started by hand. A name is not a proof, because another folder can make the same name. A label can help, but not each kind of thing at each provider has labels.

So Terraform keeps its own list. This gives it three other things too:

| The state also gives | Example |
|---|---|
| The order for a removal | The container goes before its volume, also when the block is not in the file any more |
| Values that are nowhere else | The two words of `random_pet` |
| A check for the right history | `lineage` and `serial` |

The third one protects you. When Terraform writes a state with `terraform state push`, it compares the two numbers. If the lineage is different, or if the serial of the new one is lower, it refuses. This fact comes from the documentation of the command.

The PostgreSQL backend is a good place to see that a state is only data. After the move, one table had one row:

```text
$ docker exec tea-state psql -U postgres -d state -c \\
    "select id, name, length(data) from terraform_remote_state.states"
 id |  name   | length
----+---------+--------
  1 | default |   8587
```

The column `data` has the same JSON as the file before. `default` is the name of the workspace. The lock is not in the table: it is an advisory lock, a kind of lock that PostgreSQL gives to a connection. When the connection ends, the lock ends too."""},
    "sources": [
        {"title": "Terraform: the state", "url": TF + "language/state"},
        {"title": "Terraform: sensitive data", "url": TF + "language/manage-sensitive-data"},
        {"title": "Terraform: import", "url": TF + "language/import"},
        {"title": "Terraform: the backend pg", "url": TF + "language/backend/pg"},
        {"title": "Terraform: state locking", "url": TF + "language/state/locking"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d33.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

if __name__ == "__main__":
    out = ROOT / "content/lessons/d33.json"
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (4, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "orders-db"
    out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out.relative_to(ROOT))
