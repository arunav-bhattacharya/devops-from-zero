"""Lesson d34, "One module for test and production", one part for each chapter of the film. Run: python3 redo/brief/gen/d34.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, Terraform 1.17.3 from its official image, provider kreuzwerker/docker 4.7.0).
The scripts and the logs: redo/brief/runs/d34/ (film, more, extra, space, boxes). The film: videos/story/d34. The files of the reader: labs/teashop/mailer.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d34_fig import STATES
LAB = ROOT.parent / "labs/teashop/mailer"
MOD = LAB / "done/modules/mailer"
def read(p): return p.read_text().rstrip()
OLD = read(LAB / "envs/prod/main.tf").split("\n")
MAIN = read(MOD / "main.tf").split("\n")
VARS, OUTS, TEST = read(MOD / "variables.tf"), read(MOD / "outputs.tf"), read(MOD / "tests/mailer.tftest.hcl")
PROD, MOVED = read(LAB / "done/envs/prod/main.tf"), read(LAB / "done/envs/prod/moved.tf")
def at(lines, word): return next(i for i, l in enumerate(lines, 1) if word in l)
def cut(lines, a, b): return "\n".join(lines[a - 1:b])
TF = "https://developer.hashicorp.com/terraform/"
A = at(OLD, 'resource "docker_container"'); B = at(MAIN, 'resource "docker_container"')

S0 = """The mail program of this lesson is small. It prints the email, and it sends nothing. Each of the two copied files has 41 lines. These settings are in the file of production:

```hcl envs/prod/main.tf:""" + str(at(OLD, "DB_HOST") - A + 1) + """
""" + cut(OLD, A, at(OLD, "external") + 1) + """
```

Four settings belong to one environment:

| Setting | Test | Production |
|---|---|---|
| `name` | `mailer-test` | `mailer-prod` |
| `SHOP_ENV` | `test` | `prod` |
| `external` | `8201` | `8202` |
| `DB_HOST` | `db-test` | `db-prod` |

The file above has the first three right. The last one still says `db-test`.

`SHOP_ENV` is the reason that a test does not disturb customers. With `test`, the program writes each email to `test-inbox@example.com`.

Four guards looked at the last line, and none of them stopped it:

| Guard | Why it said nothing |
|---|---|
| `terraform validate` | The text is correct |
| `terraform plan` | The container is the same as the file: `No changes.` |
| `diff` | The line is equal in both files |
| The mail program | The test database had an order with this number |

A good network is a fifth guard. We put `db-test` into another network and asked again. The email was `No order 1250`, and the log said this:

```text
$ docker logs mailer-prod
psql: error: could not translate host name "db-test" to address: ...
```

So keep test and production in separate networks, with separate passwords. Then this fault is loud. The module of this lesson removes the fault, and the network makes the next one visible."""

S1 = """These are the words of Terraform for the parts of a module:

| Word | What it is | In this lesson |
|---|---|---|
| Module | A folder with `.tf` files | `modules/mailer` |
| Child module | A module that another folder calls | `modules/mailer` |
| Root module | The folder where you type `terraform` | `envs/test`, `envs/prod` |
| Module call | A `module` block | `module "mailer"` |

The word environment has three meanings in this course. In a program, it is the list of its settings. On GitHub, it is a gate before a job. Here, it is a full copy of the system for one purpose.

So each folder of the last lessons was a module too: a root module. Nothing in the file says it. The place where you type `terraform` decides it.

This is the tree at the end, without the folder `done` of the lab. Nobody uses the old `mailer.pl` beside `envs` any more, so you can delete it:

```text
mailer/
  databases.sh
  envs/
    prod/   main.tf  moved.tf
    test/   main.tf  moved.tf
  modules/
    mailer/ main.tf  variables.tf  outputs.tf  mailer.pl
      tests/  mailer.tftest.hcl
```

The names `main.tf`, `variables.tf` and `outputs.tf` are only a custom. Terraform reads all `.tf` files of a folder as one text. But most teams use these names, so other people find the inputs at once.

One line is different in a module: the way to a file. In the old folder, it was `file("../../mailer.pl")`. In the module, it is this:

```hcl modules/mailer/main.tf
""" + cut(MAIN, at(MAIN, "  upload {"), at(MAIN, "path.module") + 1) + """
```

`path.module` is the folder of the module. Without it, Terraform looks for the file in the folder where you typed the command."""

S2 = """This file is all that a caller must know about the module:

```hcl modules/mailer/variables.tf:5
""" + VARS + """
```

No input has a `default`, so a caller cannot forget one. Without the port, our plan stopped with `Missing required argument`.

The container uses the two inputs. The database is not an input:

```hcl modules/mailer/main.tf:""" + str(at(MAIN, "DB_HOST") - B + 1) + """
""" + cut(MAIN, B, at(MAIN, "external") + 1) + """
```

This makes the old mistake impossible at the place where it occurred. We wrote it into the short file of production again:

```text
$ terraform plan
Error: Unsupported argument
  16:   db_host = "db-test"
An argument named "db_host" is not expected here.
```

Three questions help you to choose the inputs:

| Question | Then |
|---|---|
| Is it different in each environment? | An input |
| Can you make it from another input? | An expression in the module |
| Is it always the same? | A fixed value in the module |

The outputs are the other side:

```hcl modules/mailer/outputs.tf
""" + OUTS + """
```

The caller reads one with `module.mailer.address`. It cannot read a thing that has no output. We tried `module.mailer.docker_container.mail.id`, and the plan stopped with `Unsupported attribute`.

A module needs its own `required_providers` block, because it does not take the source from the caller. We removed this block, and `init` looked for `hashicorp/docker`, which does not exist. The documentation says to write only the oldest version there, for example `>= 4.7`. The caller sets the limit. The block `provider "docker" {}` stands only in the root module."""

S3 = """This is the complete file of production:

```hcl envs/prod/main.tf:15
""" + PROD + """
```

A teammate who reviews this file reads two values. In the old file, there were four of them, between thirty-seven other lines.

`source` is the way from this folder to the folder of the module. A local way must begin with `./` or `../`. Terraform reads the files at that place and makes no copy. So a change in the module comes into the next plan with no new `init`.

You need `init` in three cases: after a new `module` block, after a new `source`, and after a new provider. If you forget it, the plan says so:

| Message | What occurred |
|---|---|
| `Module not installed` | A new `module` block |
| `Module source has changed` | Another way or another version in `source` |

There are three usual ways to have two environments. We tried the second and the third one with this module:

| Way | State | What we saw |
|---|---|---|
| One folder for each | One each | A plan for test never shows production |
| One folder, `-var-file=prod.tfvars` | One for both | The plan replaced test by production |
| One folder, two workspaces | One each, in one backend | With a fixed name: `Conflict` |

The documentation of Terraform says that workspaces are not right when the environments need different passwords and rights, because all of them use one backend. For test and production, this is the usual case. So use one folder for each."""

S4 = """The address of a thing in a module has the name of the call in front:

```text
docker_container.mail                  before
module.mailer.docker_container.mail    after
```

This file brings both things over:

```hcl envs/prod/moved.tf
""" + MOVED + """
```

What occurs without it? We did the `apply` three times, each time with a new start. It was the same each time:

```text
Plan: 2 to add, 0 to change, 2 to destroy.
docker_container.mail: Destruction complete after 1s
Error: Unable to create container: Error response from daemon:
Conflict. The container name "/mailer-test" is already in use
```

Terraform does both jobs at the same time, because for it they are two different things. The old container still had the name when the new one came. At the end, the old one was gone and no new one was there. In production, this means: no emails until the next `apply`.

Then read the plan of production. A `1 to destroy` is not always bad. Ask what the plan replaces, and why:

```text
  # module.mailer.docker_container.mail must be replaced
  # (moved from docker_container.mail)
      ~ env = [ # forces replacement
          - "DB_HOST=db-test",
          + "DB_HOST=db-prod",
Plan: 1 to add, 0 to change, 1 to destroy.
```

The setting is the one that you want to repair, and the mail program keeps no data. So this plan is good. For a database, the same line is a reason to stop.

After the `apply`, we removed `moved.tf`, and the plan said `No changes.` You can do this when each state of your team has the new address. If other teams use your module, keep the blocks. Without them, a team with an old state gets the plan with `2 to destroy`."""

S5 = """This is the complete test file:

```hcl modules/mailer/tests/mailer.tftest.hcl:1
""" + TEST + """
```

| Part | What it does |
|---|---|
| `mock_provider "docker" {}` | Puts a stand-in in the place of Docker |
| `run` | One test. Terraform does them in this order |
| `variables` | The inputs for this test |
| `assert` | What must be true, and your message when it is not |
| `toset([...])` | Makes a set: a group with no order. The provider keeps `env` as a set, so both sides must be one |
| `command = plan` | Only plans. Without this line, the test does an `apply` |
| `expect_failures` | The test passes only if this rule says no |

Why does the test compare the full list `env`, and not only the database? When two sides must be equal and are not, Terraform shows both of them:

```text
$ terraform test
  run "prod_reads_the_prod_database"... fail
    │ --- actual
    │ +++ expected
    │ -   "DB_HOST=db-test",
    │ +   "DB_HOST=db-prod",
Production must read db-prod.
  run "a_wrong_word_stops"... pass
Failure! 1 passed, 1 failed.
```

After a failed test, the exit code is 1, so a pipeline stops there.

We also ran the file without the first line:

| | With the stand-in | Without it |
|---|---|---|
| Docker is there | 2 passed | 2 passed, but Docker had a real `mailer-prod` until the end of the test |
| Docker is not there | 2 passed | `Cannot connect to the Docker daemon` |

In the upper right case, no other `mailer-prod` was there. We ran the test again beside the `mailer-prod` that customers use. Docker refused the name, and the test failed: `0 passed, 1 failed, 1 skipped`.

Both cases are bad. A test must not build a thing with the name of production in the Docker of production. So use the stand-in, or a separate place for tests.

The stand-in has a limit. It gives each unknown text eight random signs. In our run, the id of the container was `n507zv1e`. It does not check if an image exists, or if a port is free."""

S6 = """A local module and a module from another place are different in one point: when does a change get to you?

| Source | When a change comes |
|---|---|
| `../../modules/mailer` | At the next plan |
| A Git address with `?ref=v1.0.0` | When you write a new version, and type `init` |
| A Git address with no `ref` | At the first `init` of a new clone, or with `init -upgrade` |
| The registry, with `version = "6.0.1"` | When you write a new version, and type `init` |

We made a small Git repository with two versions of this module. The second one has another rule for the restart. This is the call. The address is an example, because our repository was a folder on the same computer:

```hcl
module "mailer" {
  source = "git::https://git.example.com/shared.git//mailer?ref=v1.0.0"

  env  = "test"
  port = 8201
}
```

The two signs `//` stand before a folder in the repository. The argument `version` is only for the registry, so a Git address needs `ref`.

With `v1.0.0`, the plan said `No changes.` Then we wrote `v1.1.0`:

```text
$ terraform init
Downloading git::https://git.example.com/shared.git?ref=v1.1.0 for ...
$ terraform plan
      ~ restart = "unless-stopped" -> "always"
Plan: 0 to add, 1 to change, 0 to destroy.
```

Without `ref`, we got the second version at once, and no line in our files said it. The lock file `.terraform.lock.hcl` does not help here. It has the versions of the providers, and not of the modules.

So bring a new version in this order: one pull request for `envs/test`, then a look at the result, then one for `envs/prod`. Until the last step, the two folders have different versions, and each reader can see it in the file.

A module runs with your rights. Before you use one from outside, read its files, and read the first plan."""

S7 = """Choose by the number of copies, and by how long they live:

| Your case | Use |
|---|---|
| One environment, a small file | One plain folder |
| Test and production | One module, two folders |
| A copy for one day, the same rights | A workspace |
| Three equal things in one environment | `for_each`, from [Terraform: names, not numbers](#d32) |

For a workspace, put its name into each name. `terraform.workspace` gives it. We used `name = "mailer-${terraform.workspace}"` and no fixed port, and two copies ran side by side: `mailer-default` and `mailer-tryout`.

How large is a good module? Try to give it a name. "The mail program of the shop" is a good name: one team changes it, and all its parts belong together. If the only good name is "a container", the module adds nothing. The documentation also says this: do not write a module that is only a thin cover around one resource.

Some faults stay possible with a module. Know them:

| Fault | What stops it |
|---|---|
| `env = "test"` in `envs/prod` | Your eyes: the plan shows `"mailer-prod" -> "mailer-test"` |
| The wrong port | A review: it is one of two values |
| A wrong line in the module | The test |

We applied the first one. Terraform destroyed `mailer-prod`. Then Docker refused the new container, because `mailer-test` was in use. So production had no mail program, and an error told us. This is bad, but it is not silent."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Build the two copies, and find the wrong line", 8,
    ["Run the first four commands in the folder of the course. They make your copy and the two databases.",
     "Run the next two lines. Type `yes` two times.",
     "Ask production for the email of order 1250.",
     "Run the last three lines. Before the last one, guess what `diff` did not show."],
    "The email goes to `frank@example.com`, but it says `Test Testman`. `diff` shows three pairs of lines. `grep` shows `db-test` two times. If you have no Terraform, make the function from the README of the lab first.",
    "cp -r labs/teashop/mailer ~/mailer\ncd ~/mailer\n./databases.sh start\ndocker ps\n"
    "cd ~/mailer/envs/test && terraform init && terraform apply\ncd ~/mailer/envs/prod && terraform init && terraform apply\n"
    "curl localhost:8202/mail/1250/frank@example.com\ncd ~/mailer\ndiff envs/test/main.tf envs/prod/main.tf\ngrep DB_HOST envs/*/main.tf")
T1 = step("Put the module into its place", 3,
    ["Run the first two lines. They copy the finished module, and show its files.",
     "Run the third line. It shows what is different between the old file and the module.",
     "Look at the lines with `>`. Find the two inputs."],
    "Each value with `prod` or a port is now `var.env` or `var.port`. The block `provider \"docker\" {}` is not in the module.",
    "cp -r done/modules .\nls modules/mailer\ndiff envs/prod/main.tf modules/mailer/main.tf")
T2 = step("Give the module some values", 5,
    ["Go into the folder of the module, and run `terraform init`. For this box, the module is the root module.",
     "Run the first plan with `grep`. It shows the names for production, and builds nothing.",
     "Run the second plan. The word is wrong on purpose.",
     "Do not type `apply` here. This folder must have no state."],
    "The first plan has `DB_HOST=db-prod`, `SHOP_ENV=prod` and `mailer-prod`. The second one stops with `The env must be test or prod.`",
    "cd ~/mailer/modules/mailer\nterraform init\nterraform plan -var='env=prod' -var='port=8202' | grep -E 'prod|8202'\nterraform plan -var='env=prodd' -var='port=8202'")
T3 = step("Make the file of test short", 4,
    ["Run the first three lines. The short file takes the place of the old one, and you go into the folder of test.",
     "Run `terraform plan`. It stops, because Terraform does not know the module.",
     "Run `terraform init`, and plan again. Do not apply. Read the last line."],
    "First `Module not installed`. After `init`, the plan says `2 to add, 0 to change, 2 to destroy`. The next part repairs this.",
    "cd ~/mailer\ncp done/envs/test/main.tf envs/test/main.tf\ncd ~/mailer/envs/test\nterraform plan\nterraform init\nterraform plan")
T4 = step("Bring both environments over", 7,
    ["Run the first three lines in the folder of test. Type `yes` only if the plan has three zeros.",
     "Run the next two lines. Production gets both new files.",
     "Run `init` and `plan`. Find the two lines with `DB_HOST`.",
     "Run `apply`, type `yes`, and ask for the email again."],
    "In test, `Resources: 0 added, 0 changed, 0 destroyed.` In production, `1 added, 0 changed, 1 destroyed`. The email says `Thank you, Frank Weber`.",
    "cp ~/mailer/done/envs/test/moved.tf .\nterraform plan\nterraform apply\ncd ~/mailer/envs/prod\ncp ~/mailer/done/envs/prod/*.tf .\nterraform init\nterraform plan\nterraform apply\ncurl localhost:8202/mail/1250/frank@example.com")
T5 = step("Let the test find the old mistake", 5,
    ["Run the first two lines. Two tests pass.",
     "Open `main.tf` of the module. Write `\"DB_HOST=db-test\",` in place of the line with `db-${var.env}`.",
     "Run `terraform test` again, and find the wrong and the right name.",
     "Put the old line back, and run the test one more time."],
    "`Success! 2 passed, 0 failed.`, then `Failure! 1 passed, 1 failed.`, then again `Success!`",
    "cd ~/mailer/modules/mailer\nterraform test\nterraform test\nterraform test")
T6 = step("Change one line for both", 5,
    ["Open `main.tf` of the module, and change `unless-stopped` to `always`.",
     "Run the first two lines. You need no `init`, because the module is a local folder.",
     "Run the next two lines. Production has the same change.",
     "Run the last two lines, and type `yes` two times: test first, then production."],
    "Each plan says `0 to add, 1 to change, 0 to destroy`, with `\"unless-stopped\" -> \"always\"`.",
    "cd ~/mailer/envs/test\nterraform plan\ncd ~/mailer/envs/prod\nterraform plan\ncd ~/mailer/envs/test && terraform apply\ncd ~/mailer/envs/prod && terraform apply")
T7 = step("Clean up", 3,
    ["Run the first two lines, and type `yes` two times.",
     "Run the last two lines. They remove the databases and the network.",
     "Keep the folder `~/mailer` for the lab below."],
    "`Destroy complete! Resources: 2 destroyed.` comes two times, one time for each state.",
    "cd ~/mailer/envs/prod && terraform destroy\ncd ~/mailer/envs/test && terraform destroy\ncd ~/mailer\n./databases.sh stop")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact files, commands and exceptions."
TABLE = "The items have the same properties, so a table says it."
def t(d): return {"dir": d, "branch": ""}
def doc(title, url): return {"title": title, "url": url, "kind": "docs"}
SECTIONS = [
    {"h": "A copy with one old line", "steps": [1, 3], "still": "1.96", "body": S0, "try": T0, "no_figure": TABLE, "terminal": t("devops-from-zero"),
     "q": "Why did no tool see that production read the test database?",
     "next": "Where does the shape stand when nobody copies it?",
     "refs": [doc("terraform validate", TF + "cli/commands/validate")]},
    {"h": "A pattern for many sizes", "steps": [4, 6], "still": "6.96", "body": S1, "try": T1, "no_figure": TABLE,
     "q": "Where does the shape stand when nobody copies it?",
     "next": "Which values does the module ask for?",
     "refs": [doc("Modules", TF + "language/modules"), doc("The files of a module", TF + "language/modules/develop/structure")]},
    {"h": "What a module asks for", "steps": [7, 10], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM, "terminal": t("mailer"),
     "q": "Which values does the module ask for?",
     "next": "How do test and production use the module?",
     "refs": [doc("Providers in modules", TF + "language/modules/develop/providers"), doc("Variables", TF + "language/values/variables")]},
    {"h": "Test and production, two short folders", "steps": [11, 13], "still": "11.96", "body": S3, "try": T3, "figure": STATES, "terminal": t("test"),
     "q": "How do test and production use the module?",
     "next": "What occurs to the containers that run already?",
     "refs": [doc("Workspaces, and when they do not fit", TF + "cli/workspaces")]},
    {"h": "From the copy to the module", "steps": [14, 16], "still": "14.96", "body": S4, "try": T4, "no_figure": FILM, "terminal": t("test"),
     "q": "What occurs to the containers that run already?",
     "next": "Who sees it when somebody writes the old mistake again?",
     "refs": [doc("Move things into a module", TF + "language/modules/develop/refactoring")]},
    {"h": "Test it with no server", "steps": [17, 19], "still": "19.96", "body": S5, "try": T5, "no_figure": FILM, "terminal": t("mailer"),
     "q": "Who sees it when somebody writes the old mistake again?",
     "next": "How does a change in the module get to both environments?",
     "refs": [doc("Tests", TF + "language/tests"), doc("Mock providers", TF + "language/tests/mocking")]},
    {"h": "One change for both", "steps": [20, 21], "still": "20.96", "body": S6, "try": T6, "no_figure": TABLE, "terminal": t("test"),
     "q": "How does a change in the module get to both environments?",
     "next": "When is a module too much?",
     "refs": [doc("Sources of a module", TF + "language/modules/sources")]},
    {"h": "When you need it", "steps": [22, 24], "still": "22.96", "body": S7, "try": T7, "no_figure": TABLE,
     "q": "When is a module too much?",
     "next": "All this ran on your own computer. In a cloud, a wrong setting can open a door to the internet. The lesson [Terraform on a real cloud](#d35) shows how to close it.",
     "refs": [doc("When to write a module", TF + "language/modules/develop")]},
]

L = {
    "id": "d34", "format": 2, "title": "One module for test and production", "minutes": 75, "film": "d34-concept", "terminal": t("mailer"),
    "lead": "Two hundred customers get an email for a person with the name Test Testman. The folder of production was a copy, and one line was old. Peter moves the shape into one module, and a test guards it.",
    "goal": "By the end, you can write a module with inputs, a rule and outputs. You can use it for two environments, bring running things into it with no loss, and test it with no real server.",
    "before": [
        {"id": "d32", "idea": "A variable can have a rule. A `moved` block changes the address of a thing, and the thing stays."},
        {"id": "d33", "idea": "The state joins an address in the files with the id of the real thing. Each folder has its own state."},
        {"id": "d31", "idea": "Some settings cannot change while a container runs. Then Terraform replaces it."}],
    "warmup": {
        "q": "The folder of production is a copy of the folder of test. One line still has the name of the test database. Which tool shows this line?",
        "options": ["`terraform plan`, because the name is wrong", "`diff`, because it compares the two files", "`terraform validate`, because it checks the text", "None of them"],
        "answer": 3,
        "why": "The name exists, so Terraform accepts it. And the line is equal in both files, so `diff` has nothing to show. You need a check that knows what must differ."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a module with a sewing pattern on paper. The inputs are the size, each call is an order for one size, and the containers are the finished shirts. The outputs are the label in the collar. The picture stops at one point: a finished shirt stays as it is when the pattern changes. A change in a module reaches each environment at its next `apply`.",
    "in_your_world": "Look for two folders with names such as `staging` and `production` that have the same long files. Look for a folder `modules` beside them. In a pull request, a change below `modules/` is a change for all environments, also when the title names only one. In a plan, an address that begins with `module.` tells you which call it belongs to.",
    "mistake": "The usual mistake is to move resources into a module and to apply at once. The settings are the same, so the change looks safe. But the addresses are new, and the plan says `2 to destroy`. In our three runs, the old container was gone, and the new one did not start. Write the `moved` blocks first, and wait for three zeros.",
    "compare": {
        "title": "Three ways to have test and production",
        "head": ["Question", "Copy the folder", "Workspaces", "Module and two folders"],
        "rows": [["Where is the shape?", "In each folder", "One time", "One time, in the module"],
                 ["Own state?", "Yes", "Yes, in one backend", "Yes"],
                 ["Own passwords and rights?", "Yes", "Not with one backend", "Yes"],
                 ["You forget one line", "No error", "The value comes from the name of the workspace", "Not possible for a value that the module makes"],
                 ["Good for", "Nothing that lives long", "A copy for one day", "Environments that stay"]],
        "note": "A module does not replace the review of the plan. It makes the plan shorter to read."},
    "worked": {
        "title": "Choose the inputs of a module",
        "steps": [
            {"say": "A teammate wants a module for the web shop. The first idea has six inputs. You look at each of them.",
             "code": "env, port, container_name, database, image, network", "lang": "text"},
            {"say": "`env` and `port` differ in each environment, and you cannot make them from something else. They stay."},
            {"say": "`container_name` and `database` always follow from `env`. As inputs, they can be wrong. So the module makes them.",
             "code": "name = \"shop-${var.env}\"", "lang": "hcl"},
            {"say": "`network` is always `tea-shop`. It is a fixed value in the module."},
            {"say": "`image` is special. Test must get a new version before production does. So it differs until production follows, and it is an input.",
             "code": "variable \"image\" {\n  type = string\n}", "lang": "hcl"},
            {"say": "Three inputs stay. For the two names, you write a test, because no caller sees them now."}]},
    "lab": {
        "title": "A third environment, with the test first", "minutes": 20,
        "files": ["labs/teashop/mailer/done/modules/mailer/variables.tf"],
        "run": "terraform test",
        "steps": ["The team wants `staging`: a last look before production, on port 8203. Work in `~/mailer`, in the folder `modules/mailer`.",
                  "Add a third `run` block to the test file. It gives `env = \"staging\"`, and it says that the program reads `db-staging`.",
                  "Run the command above. The new test must fail. Read why.",
                  "Change the rule and its message in `variables.tf`, so that `staging` is right too. Run the test again.",
                  "Make the folder `envs/staging` with a `main.tf` of 21 lines. Run `terraform init` and `terraform plan` there. Do not apply, because the database is not there."],
        "hints": ["The rule has a list of the good words: `contains([\"test\", \"prod\"], var.env)`.",
                  "The new folder needs no `moved.tf`, because nothing runs there."],
        "done_when": "The first test run said `2 passed, 1 failed`, and the second one `3 passed, 0 failed`. The plan in `envs/staging` says `2 to add, 0 to change, 0 to destroy`, with `mailer-staging` and `db-staging`."},
    "drill": {
        "title": "Write a call and a test from memory", "minutes": 5,
        "prompt": "Close this page. Write the module block that calls `../../modules/mailer` for test on port 8201. Then write a `run` block that checks one thing: for `env = \"test\"`, the output `container` is `mailer-test`.",
        "answer": {"lang": "hcl", "src": "module \"mailer\" {\n  source = \"../../modules/mailer\"\n\n  env  = \"test\"\n  port = 8201\n}\n\nrun \"test_has_its_name\" {\n  variables {\n    env  = \"test\"\n    port = 8201\n  }\n\n  assert {\n    condition     = output.container == \"mailer-test\"\n    error_message = \"The name must end with the environment.\"\n  }\n}"}},
    "recap": ["`diff` shows lines that differ. It does not show a line that must differ and does not.",
              "A module is a folder with Terraform files that another folder calls.",
              "Ask only for the values that differ, and make the other ones from them in the module.",
              "Each environment has its own short folder and its own state.",
              "A `moved` block brings a thing that runs into a module, and nothing is destroyed.",
              "`terraform test` with a mock provider checks a module with no real server."],
    "quiz": [
        {"q": "You add a second `module` block to a folder. The provider is there already. What do you type before the next plan?",
         "options": ["`terraform init`", "`terraform validate`", "`terraform apply`", "Nothing, because the module is a local folder"],
         "answer": 0, "why": "Terraform must write down where each module is. Without `init`, the plan stops with `Module not installed`. Only a change in the files of a local module needs no `init`."},
        {"q": "You move a container into the module `web`, and change no setting. The plan says `1 to add, 0 to change, 1 to destroy`. What is missing?",
         "options": ["An output for the container", "A `moved` block with `module.web` in the new address", "A second provider block in the module", "The option `-var-file`"],
         "answer": 1, "why": "The state has the address without `module.web`. Without the block, Terraform sees one thing that goes and one that comes."},
        {"q": "A module has the inputs `env`, `port` and `database`. The database is always `db-` and the environment. What is better?",
         "options": ["Give `database` the default `db-test`", "Check `database` with `diff`", "Remove `database`, and make the name from `env`", "Put `database` into the outputs too"],
         "answer": 2, "why": "A value that follows from another one must not be an input. A default is worse: production gets `db-test`, and no error comes."},
        {"q": "A test with a mock provider passes. The `apply` in test fails, because the port is in use. Is the test wrong?",
         "options": ["Yes, a mock provider knows all ports", "Yes, because it must use `command = plan`", "No, but the test file has the wrong ending", "No, the stand-in does not ask the real Docker"],
         "answer": 3, "why": "The stand-in says yes to each request. It checks your logic, and not the real world. So the first `apply` is always in the test environment."},
        {"q": "Two people run `terraform apply` in `envs/prod` from two laptops. Each has a state file of their own. What is the danger?", "from": "d33",
         "options": ["The state of the second person does not know what the first one built", "The module is installed two times", "Terraform joins the two states with no question", "The validation does not run"],
         "answer": 0, "why": "A module does not share a state. Production needs one state in one place, with a lock. Put a backend block into each folder of `envs`."}],
    "terms": [
        {"term": "Environment", "plain": "One full copy of a system for one purpose, for example test or production."},
        {"term": "Module", "plain": "A folder with Terraform files that another folder can use."},
        {"term": "Root module", "plain": "The folder where you type `terraform`. It has the state."},
        {"term": "Module call", "plain": "A `module` block: the path to the module, and the values for its inputs."},
        {"term": "Source", "plain": "The place of a module: a folder, a Git address, or a name in the registry."},
        {"term": "Workspace", "plain": "A second state for the same folder, with a name of its own."},
        {"term": "terraform test", "plain": "Runs a module with chosen inputs, and checks what must be true."},
        {"term": "Mock provider", "plain": "A stand-in for a provider in a test. It builds nothing, and it invents values such as ids."}],
    "commands": [
        {"cmd": "diff envs/test/main.tf envs/prod/main.tf", "what": "Show the lines that differ in two files."},
        {"cmd": "terraform init", "what": "Find the modules and the providers. Again after each new call."},
        {"cmd": "terraform state list", "what": "Show the addresses. A thing in a module begins with `module.`"},
        {"cmd": "terraform output -raw address", "what": "Show one output of the root module, for a script."},
        {"cmd": "terraform test", "what": "Run the test files of this folder."},
        {"cmd": "terraform workspace new tryout", "what": "Make a second, empty state for this folder."},
        {"cmd": "terraform workspace select default", "what": "Go back to the first state."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our folder for production is a copy of the folder for test. I compared both with diff, and all lines that differ are right. So we are safe.\" What do you answer?",
        "answer": "The lines that differ are only a half of the check. The other half is each line that must differ and does not, and `diff` does not show it. An old name of a database is such a line. Terraform cannot find it, because a database with this name exists. The repair is a module: the shape stands there one time, and the module makes the names from the word for the environment. A test then says that `prod` must read `db-prod`. So a wrong line in the module stops before the merge."},
    "interview": [
        {"q": "How do you set up Terraform for test and production?",
         "a": "I write the shape one time as a module. Each environment has a short folder: the provider, the backend, and one call with the few values that differ. Each folder has its own state and its own rights. A change goes to test first, and then to production."},
        {"q": "Why not one folder with workspaces?",
         "a": "All workspaces of a folder use one backend, so test and production have the same place and the same rights for the state. The documentation says that they do not fit when environments need separate credentials. I use a workspace for a copy that lives for a day."},
        {"q": "How do you move resources that run into a module?",
         "a": "I change nothing but the place. For each resource, I write a `moved` block from the old address to the address with `module.` in front. The plan must say 0 to add, 0 to change, 0 to destroy. I apply this alone, before other changes."},
        {"q": "What can `terraform test` with a mock provider find, and what not?",
         "a": "It finds faults in my logic: a wrong name, a rule that lets a wrong value in, an output that is not right. It does not find faults of the real world, for example a missing right, an image that does not exist, or a port in use. For these, I apply in a test environment."}],
    "deeper": {"minutes": 6, "body": """Where can a check stand? Terraform has three places for one, and they answer different questions.

| Place | When it runs | Who writes it |
|---|---|---|
| `validation` in a variable | At each plan of each caller | The author of the module |
| `precondition` or `postcondition` in a resource | At each plan or apply of this resource | The author of the module |
| `assert` in a test file | Only with `terraform test` | The author of the module, for the next author |

The first two protect the person who uses the module. The caller gives a wrong word, and the plan stops. The third one protects the module from its own authors. A caller never sees it.

So where does the check of the database belong? A caller cannot give a wrong database, because there is no input for it. Only a person who changes the module can break it. This is a job for a test.

And the word `prodd`? A caller can type it. This is a job for a validation. The test file has a run for it too, but this run checks the rule itself. If somebody deletes the rule, the test `a_wrong_word_stops` fails.

There is also a value that no check of the module can find: `env = "test"` in the folder of production. The word is right, and the module works as written. Only the place is wrong. Separate rights help here. With the rights of production, nobody can build in the account of test. So a cloud refuses this `apply`.

A good order for your own module is this. First take inputs away until only the necessary ones stay. Then give each one a type and a rule. Then write tests for the values that the module makes."""},
    "sources": [
        {"title": "Terraform: modules", "url": TF + "language/modules"},
        {"title": "Terraform: how to move things into modules", "url": TF + "language/modules/develop/refactoring"},
        {"title": "Terraform: tests", "url": TF + "language/tests"},
        {"title": "Terraform: mock providers", "url": TF + "language/tests/mocking"},
        {"title": "Terraform: workspaces", "url": TF + "cli/workspaces"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d34.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

if __name__ == "__main__":
    out = ROOT / "content/lessons/d34.json"
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n, d in {2: "mailer", 5: "test"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
    out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out.relative_to(ROOT))
