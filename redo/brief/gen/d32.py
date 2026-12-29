"""Lesson d32, "Terraform: names, not numbers", one part for each chapter of the film. Run: python3 redo/brief/gen/d32.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, Terraform 1.17.3 from its official image, provider kreuzwerker/docker 4.7.0).
The scripts and the logs: redo/brief/runs/d32/ (film, more, extra, boxes). The film: videos/story/d32. The files of the reader: labs/teashop/cities.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d32_fig import GAP
LAB = ROOT.parent / "labs/teashop/cities"
MAIN = (LAB / "main.tf").read_text().rstrip().split("\n")
NAMED = (LAB / "named/main.tf").read_text().rstrip().split("\n")
MOVED = (LAB / "named/moved.tf").read_text().rstrip()
def cut(lines, a, b): return "\n".join(lines[a - 1:b])
def at(lines, word): return next(i for i, l in enumerate(lines, 1) if word in l)
TF = "https://developer.hashicorp.com/terraform/"
AWS = "https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/instance"
GOOGLE = "https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/compute_instance"

S0 = """A plan has two places that you read first: the last line, and the words `forces replacement`. The last line says how many things go. The words show which setting causes it.

This is the plan of our run for the list without Berlin, without the lines that do not matter:

```text
  # docker_container.shop[0] must be replaced
      ~ env  = [ # forces replacement
          - "CITY=berlin",
          + "CITY=oslo",
        ]
  # docker_container.shop[1] must be replaced
      ~ env  = [ # forces replacement
          - "CITY=oslo",
          + "CITY=rome",
        ]
  # docker_container.shop[2] will be destroyed
  # (because index [2] is out of range for count)
Plan: 2 to add, 0 to change, 3 to destroy.
```

A pipeline goes on after this line only when somebody gave it a yes before. In Terraform, this yes is the option `-auto-approve`: `terraform apply` then does not ask.

Does a new city in the settings always build a new server? No. The provider decides it for each setting:

| Setting with the city in it | What Terraform does |
|---|---|
| Environment of a Docker container | Replaces the container |
| `metadata_startup_script` at Google Cloud | Replaces the server |
| `user_data` at AWS | Stops and starts the server, or replaces it with `user_data_replace_on_change` |
| Only a name label (`tags`) at AWS | Changes the label |

We measured the first row. The other rows come from the documentation of the providers."""

S1 = """This lesson has a folder of its own, `labs/teashop/cities`. It has the setup two times:

| File | Copies | Address of Oslo |
|---|---|---|
| `main.tf` | with `count` | `shop[1]` |
| `named/main.tf` | with `for_each` | `shop["oslo"]` |
| `named/moved.tf` | the way from one to the other | both |

Terraform reads only the `.tf` files of the folder where you stand. It does not read the folder `named`, so the two setups do not disturb each other.

The table has the short form. The full address begins with the kind of the thing. Then come its name in the file, and the number or key in brackets. Quotes stand around a key, but not around a number:

```text
docker_container.shop[1]
docker_container.shop["oslo"]
```

In zsh, the shell of a Mac, brackets have a meaning of their own. So put single quotes around a full address in a command, for example `terraform state show 'docker_container.shop["oslo"]'`.

If you did not install Terraform, use the function from [Your first Terraform](#d31). It must be there again in each new terminal."""

S2 = """The first block holds the cities. The second one has a type and a rule:

```hcl main.tf:20
""" + cut(MAIN, 1, at(MAIN, "locals {") - 2) + """
```

These are the types that you meet most frequently:

| Type | Example | Good for |
|---|---|---|
| `string` | `"oslo"` | A text |
| `number` | `8101` | A port, a size |
| `bool` | `true` | On or off |
| `list(string)` | `["berlin", "oslo"]` | Texts in an order |
| `set(string)` | `toset(["berlin", "oslo"])` | Names with no order and no double |
| `map(number)` | `{ oslo = 8102 }` | A name with its value |

Terraform changes a type if it can. The text `"8101"` becomes a number. A number in a list of texts becomes a text, so `cities=[8101]` gives a shop with `CITY=8101`, and no error comes.

A value can come from different places. We gave `first_port` another value at each of these five places, and asked which one wins. Each row wins against the rows above it:

| Place | Example |
|---|---|
| `default` in the block | `default = 8101` |
| Environment of the terminal | `export TF_VAR_first_port=9001` |
| The file `terraform.tfvars` | `first_port = 9002` |
| A file that ends in `.auto.tfvars` | `first_port = 9003` |
| The option of the command | `-var='first_port=9004'` |

Terraform does not remember `-var`. If the next command does not have the option, the value from the other places comes back, and the plan changes your setup. So put a value that must stay into `terraform.tfvars`.

A variable with no `default` is necessary: Terraform asks for it. In a pipeline, nobody can answer, so add `-input=false`. Then the run stops with `No value for required variable`."""

S3 = """This block calculates the last port one time, and the output gives the answer to other people:

```hcl main.tf
""" + cut(MAIN, at(MAIN, "locals {"), at(MAIN, 'resource "docker_image"') - 2) + """

""" + cut(MAIN, at(MAIN, 'output "ports"'), len(MAIN)) + """
```

In the console, these expressions gave these values:

| Expression | Value |
|---|---|
| `length(var.cities)` | `3` |
| `var.cities[0]` | `"berlin"` |
| `"tea-shop-${8101 + 1}"` | `"tea-shop-8102"` |
| `upper("oslo")` | `"OSLO"` |
| `contains(var.cities, "oslo")` | `true` |
| `length(var.cities) > 2 ? "many" : "few"` | `"many"` |
| `[for c in var.cities : upper(c)]` | `["BERLIN", "OSLO", "ROME"]` |

Two of them are new. The line with `?` is a choice: a question, the value for yes, a colon, and the value for no. The line with `for` goes through the list and makes a new list. In it, `c` is one city after the other.

The console also tells you when a place does not exist. `var.cities[3]` gives `Invalid index`, because three cities have the places 0, 1 and 2.

Which block do you use?

| You want | Use |
|---|---|
| Other people set the value | `variable` |
| A result has a name in this folder | `locals` |
| Other people or programs read the value | `output` |

A script reads an output without quotes with `terraform output -raw ports`. For many values, `terraform output -json` gives JSON."""

S4 = """One block makes all three shops. `count.index` is the only thing that is different in each copy:

```hcl main.tf:""" + str(at(MAIN, "count = length") - at(MAIN, 'resource "docker_container"') + 1) + """
""" + cut(MAIN, at(MAIN, 'resource "docker_container"'), at(MAIN, 'output "ports"') - 2) + """
```

After `apply`, these lines are true for our run:

| Address in the state | Container | City |
|---|---|---|
| `shop[0]` | `4844fe6915fa` on port 8101 | berlin |
| `shop[1]` | `ca0b9cf78062` on port 8102 | oslo |
| `shop[2]` | `2da18a307488` on port 8103 | rome |

The table has the city in the last column. The state joins only the first two columns by an address, and this address has no city.

`count` has two limits:

- Terraform must know the number before it builds something. A number that Docker gives later is not possible.
- A block has `count` or `for_each`, but not both.

The number can also be 0 or 1. This makes a switch, for example for a test shop:

```hcl
count = var.test_shop ? 1 : 0
```

With `false`, our plan had no changes. With `true`, it had one thing to add, with the address `docker_container.test[0]`."""

S5 = """How many servers go depends on the place of the name in the list. We made one change at a time and read the last line of the plan:

| Change of the list | With `count` |
|---|---|
| Berlin out, the first one | 2 to add, 3 to destroy |
| Oslo out, in the middle | 1 to add, 2 to destroy |
| Rome out, the last one | 0 to add, 1 to destroy |
| Madrid comes at the end | 1 to add, 0 to destroy |
| Madrid comes at the start | 4 to add, 3 to destroy |

All copies after the gap change. So a list that somebody puts into the order of the alphabet can also replace servers.

After `apply` without Berlin, the ports have other cities too. Port 8102 was Oslo, and now it is Rome:

```text
$ docker exec tea-shop-8102 printenv CITY
rome
$ docker exec tea-shop-8102 cat /orders.txt
cat: /orders.txt: No such file or directory
```

A name with the city in it does not repair this. We wrote `name = "tea-shop-${var.cities[count.index]}"` and did the same test eight times. The plan was the same, and one of the eight runs also ended in the middle:

```text
Error: Unable to create container: Error response from daemon:
Conflict. The container name "/tea-shop-rome" is already in use
```

Terraform works on all copies at the same time. In this run, the new Rome came before the old Rome was gone."""

S6 = """The map takes the place of the list, and `for_each` takes the place of `count`:

```hcl named/main.tf:""" + str(at(NAMED, "for_each")) + """
""" + "\n".join(NAMED) + """
```

The rule for the port stands at the map now. `alltrue` gives a yes only if the test is true for each port.

The second file tells Terraform which old copy is which new one:

```hcl named/moved.tf
""" + MOVED + """
```

The plan shows the way of each copy, and it does not touch a container:

```text
$ terraform plan
  # docker_container.shop[0] has moved to docker_container.shop["berlin"]
  # docker_container.shop[1] has moved to docker_container.shop["oslo"]
  # docker_container.shop[2] has moved to docker_container.shop["rome"]
Plan: 0 to add, 0 to change, 0 to destroy.
```

This works only if all settings of a copy stay the same. If you also change the name or the port, the copy moves, and then it is replaced. So make two changes: first the addresses, and later the settings.

After the `apply`, you can remove the `moved` blocks of a folder that only you use. We did it, and the plan said `No changes.` If other people use the folder, keep the blocks until each of them made one `apply`.

`for_each` does not take a list, because a list can have the same text two times. Make a set from it: `for_each = toset(["berlin", "oslo"])`. In a set, `each.key` and `each.value` are the same."""

S7 = """Choose by one question: does a copy have a name in real life?

| Your case | Use |
|---|---|
| Two servers, always the same ones | Two blocks |
| Copies that are all the same | `count = 3` |
| A thing that is there or not | `count = 1` or `count = 0` |
| A city, a customer, a team | `for_each` with a map or a set |

Names repair only the wrong removal. A plan can still destroy something for another reason, so use a guard too.

The first guard is a pipeline that counts. Save the plan, and let `jq` count the things that go. `jq` reads JSON in the terminal:

```bash check-plan.sh
#!/bin/bash
set -e
terraform plan -input=false -out=tfplan
gone=$(terraform show -json tfplan |
  jq '[.resource_changes[]? | select(.change.actions | index("delete"))]
      | length')
echo "to destroy: $gone"
[ "$gone" = 0 ] || { echo "A person must say yes."; exit 1; }
terraform apply -input=false tfplan
```

With one city out, our run of this script printed `to destroy: 1`, then `A person must say yes.`, and ended with the exit code 1. Nothing changed.

The second guard is Terraform itself. In a block that must never go, for example a database, write this:

```hcl
lifecycle {
  prevent_destroy = true
}
```

With this block in the container of the `count` setup, the plan without Berlin stopped with `Error: Instance cannot be destroyed`. The guard also stops the removal that you want, so it does not fit a shop that can close. It also goes away when somebody deletes the full block from the file.

The third guard is a safe place for the data, outside of the server. Then a replaced server is a short break, and not a loss."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


ORDER = "docker exec tea-shop-8102 \\\n  sh -c 'echo order 1042 > /orders.txt'"
T0 = step("Look for lists that count", 2,
    ["Run the command of the box in the folder of the course. It looks into all Terraform files.",
     "Look at each result: is the thing in the brackets a list of names?",
     "Run the same command later in your own project."],
    "Two files have such a line: `labs/teashop/cities/main.tf`, the setup of this lesson, and `labs/terraform-practice/loops/main.tf`.",
    "grep -rnE --include='*.tf' 'count += length' labs")
T1 = step("Make your folder for the three cities", 4,
    ["Run the first two lines in the folder of the course. They make your copy, and go into it.",
     "Run the third line. Terraform gets the provider.",
     "Run the last two lines. The setup is valid, and the folder `named` waits for later."],
    "`init` ends with `Terraform has been successfully initialized!`, and `validate` says `Success! The configuration is valid.`",
    "cp -r labs/teashop/cities ~/cities\ncd ~/cities\nterraform init\nterraform validate\nls named")
T2 = step("Give wrong values", 4,
    ["Run the first line. The value is a word, but the type is `number`.",
     "Run the second line. The type is right, but your rule says no.",
     "Run the third line. This value is good. Find `CITY=madrid` in the plan, and see that nothing is built."],
    "First `a number is required`, then `The port must be over 1024.` The third line ends with `Plan: 2 to add, 0 to change, 0 to destroy.`: one image and one shop.",
    "terraform plan -var='first_port=tea'\nterraform plan -var='first_port=80'\nterraform plan -var='cities=[\"madrid\"]'")
T3 = {"title": "Try six expressions", "minutes": 5,
    "steps": ["Run `terraform console`. A `>` comes, and it waits for you.",
              "Type the expressions one after the other. Before each Enter, say the value.",
              "Type `exit` to leave the console."],
    "expect": "The values are `3`, `\"oslo\"`, `8102`, `8103`, `\"OSLO\"` and `\"many\"`. The console changes nothing in Docker.",
    "code": {"lang": "text", "title": "Terminal", "src": "$ terraform console\n> length(var.cities)\n> var.cities[1]\n> var.first_port + 1\n> local.last_port\n> upper(\"oslo\")\n> length(var.cities) > 2 ? \"many\" : \"few\"\n> exit"}}
T4 = step("Build three shops and write an order", 5,
    ["Run the first line, and type `yes`.",
     "Run the next two lines. Look for the city in the addresses.",
     "Run the next command, which has two lines. It writes an order into the container of Oslo.",
     "Run the last two lines. Write down the id of `tea-shop-8102`."],
    "`Apply complete! Resources: 4 added, 0 changed, 0 destroyed.` The addresses are `shop[0]`, `shop[1]` and `shop[2]`, with no city. The file has `order 1042`.",
    "terraform apply\nterraform output\nterraform state list\n" + ORDER + "\ndocker exec tea-shop-8102 cat /orders.txt\ndocker ps")
T5 = step("Take Berlin out, and lose the order", 5,
    ["Before you run something, guess the last line of the plan. Then run the first command.",
     "Run the second command, and type `yes`.",
     "Run the next two lines. They ask the container on port 8102 for its city and its order.",
     "Run the last line without the option, and type `yes`. The three cities come back."],
    "The plan says `2 to add, 0 to change, 3 to destroy`. The city is `rome`, and the order is lost: `No such file or directory`. The last `apply` has `3 added, 0 changed, 2 destroyed`.",
    "terraform plan -var='cities=[\"oslo\",\"rome\"]'\nterraform apply -var='cities=[\"oslo\",\"rome\"]'\ndocker exec tea-shop-8102 printenv CITY\ndocker exec tea-shop-8102 cat /orders.txt\nterraform apply")
T6 = step("Change to names, and take Berlin out again", 8,
    ["Run the first command. It writes the order into Oslo again.",
     "Run the next two lines. The new file has `for_each`, but no `moved` block. Read the last line of the plan, and do not apply.",
     "Run the next three lines. Type `yes` only if the plan has three zeros.",
     "Open `main.tf`, and delete the line with `berlin`. Run `terraform apply`, and type `yes`.",
     "Run the last line, and look for the order."],
    "The first plan says `3 to add, 0 to change, 3 to destroy`. With `moved.tf`, it says `0 to add, 0 to change, 0 to destroy`. Without Berlin, one is destroyed, and `order 1042` is still there.",
    ORDER + "\ncp named/main.tf .\nterraform plan\ncp named/moved.tf .\nterraform plan\nterraform apply\nterraform apply\ndocker exec tea-shop-8102 cat /orders.txt")
T7 = step("Let a program read the plan", 5,
    ["Run the first command. It saves a plan with only one city left, Rome.",
     "Run the second command. It counts the things that the plan destroys. You need `jq` for it.",
     "Run the last line, and type `yes`, so that nothing stays on your computer."],
    "The second command prints `1`, because Oslo goes. The last line ends with `Destroy complete! Resources: 3 destroyed.`",
    "terraform plan -var='cities={rome=8103}' -out=tfplan\nterraform show -json tfplan | jq '[.resource_changes[]\n  | select(.change.actions | index(\"delete\"))] | length'\nterraform destroy")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact files, commands and exceptions."
TABLE = "The items have the same properties, so a table says it."
COURSE = {"dir": "devops-from-zero", "branch": ""}
def doc(title, url): return {"title": title, "url": url, "kind": "docs"}
SECTIONS = [
    {"h": "One name less, three servers gone", "steps": [1, 2], "still": "1.96", "body": S0, "try": T0, "no_figure": TABLE, "terminal": COURSE,
     "q": "Why did one word in a list replace servers that nobody touched?",
     "next": "How does Terraform tell one copy from another?",
     "refs": [doc("terraform apply", TF + "cli/commands/apply"), doc("A server at Google Cloud", GOOGLE), doc("A server at AWS", AWS)]},
    {"h": "Numbers or names", "steps": [3, 6], "still": "5.96", "body": S1, "try": T1, "no_figure": FILM, "terminal": COURSE,
     "q": "How does Terraform tell one copy from another?",
     "next": "Where does the list of the cities stand?",
     "refs": [doc("Addresses of resources", TF + "cli/state/resource-addressing")]},
    {"h": "Values from outside", "steps": [7, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": TABLE,
     "q": "Where does the list of the cities stand?",
     "next": "How does one value come from another one?",
     "refs": [doc("Variables", TF + "language/values/variables"), doc("Types", TF + "language/expressions/types")]},
    {"h": "Try an expression", "steps": [10, 12], "still": "10.96", "body": S3, "try": T3, "no_figure": TABLE,
     "q": "How does one value come from another one?",
     "next": "How do you make three containers from one block?",
     "refs": [doc("Expressions", TF + "language/expressions"), doc("Local values", TF + "language/values/locals"), doc("Outputs", TF + "language/values/outputs")]},
    {"h": "Copies with a number", "steps": [13, 16], "still": "15.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How do you make three containers from one block?",
     "next": "What occurs to the other copies when one goes?",
     "refs": [doc("count", TF + "language/meta-arguments/count")]},
    {"h": "Berlin goes out of the list", "steps": [17, 18], "still": "17.96", "body": S5, "try": T5, "figure": GAP,
     "q": "What occurs to the other copies when one goes?",
     "next": "How do you give each copy a name, and lose nothing on the way?",
     "refs": [doc("Terraform: how it applies a file", TF + "language/resources/behavior")]},
    {"h": "Copies with a name", "steps": [19, 21], "still": "19.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "How do you give each copy a name, and lose nothing on the way?",
     "next": "When is a number enough, and what stops a bad plan?",
     "refs": [doc("for_each", TF + "language/meta-arguments/for_each"), doc("The moved block", TF + "language/modules/develop/refactoring")]},
    {"h": "When you need it", "steps": [22, 24], "still": "22.96", "body": S7, "try": T7, "no_figure": TABLE,
     "q": "When is a number enough, and what stops a bad plan?",
     "next": "All addresses stand in the state, and the state is a file on your laptop. What occurs when two people have one each? The lesson [The state: the memory of Terraform](#d33) shows it.",
     "refs": [doc("prevent_destroy", TF + "language/meta-arguments/lifecycle"), doc("The plan as JSON", TF + "cli/commands/show")]},
]

L = {
    "id": "d32", "format": 2, "title": "Terraform: names, not numbers", "minutes": 80, "film": "d32-concept", "terminal": {"dir": "cities", "branch": ""},
    "lead": "The shop in Berlin closes, and one word goes out of a list. Terraform then deletes the servers of Oslo and Rome too. Kate finds the reason, and gives each server a name in place of a number.",
    "goal": "By the end, you can set values from outside, and try expressions. You can make copies with `count` and `for_each`, choose between them, and change from one to the other with no loss.",
    "before": [
        {"id": "d31", "idea": "The plan shows what Terraform will add, change and destroy. Some changes replace the thing."},
        {"id": "d31", "idea": "The state joins an address in the file with the id of the real container."},
        {"id": "d25", "idea": "A pipeline runs the same commands for each change in Git, with no person at the keyboard."}],
    "warmup": {
        "q": "A list has the cities berlin, oslo and rome. `count` made one server for each. You take `berlin` out of the list. How many servers does the next plan destroy?",
        "options": ["None, because you must remove a server by hand", "One, the server of Berlin", "Two, the servers of Oslo and Rome", "Three, all of them"],
        "answer": 3,
        "why": "Each copy has only a number. Oslo moves to number 0 and Rome to number 1, so both are replaced. Number 2 is not necessary any more. Three go, and two empty ones come."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the copies with places at a wedding table. With numbers on the cards, one guest who does not come moves all the guests after him. With names, only one card goes. The picture stops at one point: a guest who moves is still the same guest. A server does not move. Terraform destroys it and builds a new, empty one.",
    "in_your_world": "You meet this in each Terraform folder with more than one server, user or subnet. In a pull request, look for `count = length(`, and ask: is it a list of names? In the state, run `terraform state list` and look for numbers in brackets. If you see `[0]`, `[1]` and `[2]` on things that have names, the next removal can replace too much.",
    "mistake": "The usual mistake is a test with the last name of the list. We took out Rome, and the plan of the `count` setup said `0 to add, 0 to change, 1 to destroy`. This looks right, so a team thinks that `count` is safe. The fault comes months later, when the first name goes. So test a removal always with the first name.",
    "compare": {
        "title": "Three ways to have more than one",
        "head": ["Question", "Blocks", "count", "for_each"],
        "rows": [["What do you write?", "One block for each", "A number", "A map or a set"],
                 ["Address of a copy", "`shop_oslo`", "`shop[1]`", "`shop[\"oslo\"]`"],
                 ["The first one goes", "1 to destroy", "All after it are replaced", "1 to destroy"],
                 ["Good for", "Two fixed things", "Equal copies, on and off", "Things with a name"]],
        "note": "Start with blocks. Use a loop when the list is long, or when it changes."},
    "worked": {
        "title": "Be Terraform for one minute",
        "steps": [
            {"say": "The state has three addresses: `shop[0]` is berlin, `shop[1]` is oslo, and `shop[2]` is rome. Now somebody takes out oslo, the one in the middle."},
            {"say": "You read the list again and give the numbers again.",
             "code": "0 = berlin\n1 = rome", "lang": "text"},
            {"say": "`shop[0]` was berlin, and it is berlin. There is nothing to do."},
            {"say": "`shop[1]` was oslo, and it must be rome. Docker cannot change this setting on a container, so you replace it.",
             "code": "# docker_container.shop[1] must be replaced", "lang": "text"},
            {"say": "`shop[2]` has no partner in the list. You destroy it. But this was the good server of Rome.",
             "code": "# docker_container.shop[2] will be destroyed", "lang": "text"},
            {"say": "You add the numbers. One removal cost two servers, and Rome is new and empty.",
             "code": "Plan: 1 to add, 0 to change, 2 to destroy.", "lang": "text"}]},
    "lab": {
        "title": "Four cities, and no finished file", "minutes": 20,
        "files": ["labs/teashop/cities/main.tf"],
        "run": "cd ~/cities-four\nterraform apply",
        "steps": ["Make a new copy of `labs/teashop/cities` with the name `~/cities-four`, and delete its folder `named`. Run `terraform init`.",
                  "Add `\"madrid\"` at the end of the list in `main.tf`. Run the commands above and type `yes`. Write down the four ids from `docker ps`.",
                  "Change the setup to `for_each` by yourself: a map with four cities and their ports, `each.key` and `each.value`. The port of Madrid is 8104.",
                  "Write the four `moved` blocks. Run `terraform plan`, and apply only if the last line has three zeros.",
                  "Take Oslo out of the map, and apply. Compare the ids with your notes. Then run `terraform destroy`."],
        "hints": ["`terraform validate` finds each word that you forgot. The output `ports` still uses `local.last_port`, so change it to `var.cities`, and delete the block `locals`.",
                  "If the plan wants to replace a copy, compare its name and its port with the old ones. They must be the same."],
        "done_when": "The plan for the change to `for_each` said `0 to add, 0 to change, 0 to destroy`. The plan without Oslo said `1 to destroy`, and the three other ids did not change."},
    "drill": {
        "title": "Write the two parts from memory", "minutes": 5,
        "prompt": "Close this page. Write a variable `cities` for a map of numbers, with oslo on port 8102. Then write the `moved` block for a container `shop` that had the number 1 and gets the key `oslo`. Compare your lines with the answer.",
        "answer": {"lang": "hcl", "src": "variable \"cities\" {\n  type = map(number)\n  default = {\n    oslo = 8102\n  }\n}\n\nmoved {\n  from = docker_container.shop[1]\n  to   = docker_container.shop[\"oslo\"]\n}"}},
    "recap": ["A variable takes a value from outside. Its type and its validation stop a wrong value before a change.",
              "An expression makes a value from other values, and `terraform console` is the place to try it.",
              "A local value names a result in the folder, and an output gives a value to other people.",
              "With `count`, the address of a copy is its place in the list.",
              "With `for_each`, the address of a copy is its key.",
              "A `moved` block changes the address, and the server stays."],
    "quiz": [
        {"q": "Five equal workers read the same queue, and no worker has a name. You want five now and maybe eight later. What do you use?",
         "options": ["`for_each` with a map of five names", "Five blocks", "`count = 5`", "A `moved` block for each worker"],
         "answer": 2, "why": "The copies are all the same, so it does not matter which one goes. If the number gets smaller, Terraform removes the last ones."},
        {"q": "You change a setup from `count` to `for_each`, and change nothing else. The plan says `3 to add, 0 to change, 3 to destroy`. What is missing?",
         "options": ["The `moved` blocks with the old and the new addresses", "A new `terraform init`", "The option `-auto-approve`", "A `default` for the variable"],
         "answer": 0, "why": "The state has `shop[0]`, and the file has `shop[\"berlin\"]`. Without a `moved` block, Terraform thinks that the old thing goes and a new one comes."},
        {"q": "You run `terraform apply -var='first_port=9001'`. The next day, you run `terraform plan` without the option, and no file is different. What does the plan show?",
         "options": ["No changes, because the state has 9001", "An error, because the value is missing", "A question for the value", "Changes, because the port goes back to 8101"],
         "answer": 3, "why": "Terraform does not remember `-var`. The default of the file is 8101, so the plan wants this port again. A value that must stay belongs in `terraform.tfvars`."},
        {"q": "In a `for_each` map, you change the key `oslo` to `oslo-north`. The port stays the same. What does the plan say?",
         "options": ["0 to add, 1 to change, 0 to destroy", "1 to add, 0 to change, 1 to destroy", "No changes, because the port is the same", "3 to add, 0 to change, 3 to destroy"],
         "answer": 1, "why": "The key is the address. The old address goes, and a new one comes. The other two copies do not change. We measured this plan."},
        {"q": "Terraform replaces the container of Oslo. It had a file with order 1042. What must be true so that the order is still there?", "from": "d20",
         "options": ["The new container has the same name", "The file was in a volume, and not in the container", "The state has the old id", "The image is the same"],
         "answer": 1, "why": "A new container starts from the image, without the files that the old one wrote. A volume lives outside of the container."}],
    "terms": [
        {"term": "Variable", "plain": "A setting with a name. People can give it a value from outside of the files."},
        {"term": "Type", "plain": "The kind of value that a variable takes, for example a number or a list of texts."},
        {"term": "Validation", "plain": "Your own rule for a value, with your own error message."},
        {"term": "Expression", "plain": "A small text that gives a value, for example `var.first_port + 1`."},
        {"term": "Local value", "plain": "A name for a result that Terraform calculates in the folder."},
        {"term": "Output", "plain": "A value that the folder shows to people and programs after the work."},
        {"term": "count", "plain": "Makes a number of copies from one block. Each copy has a number, from zero."},
        {"term": "for_each", "plain": "Makes one copy for each key of a map or a set. Each copy has its key as its name."}],
    "commands": [
        {"cmd": "terraform console", "what": "Try expressions. It builds nothing."},
        {"cmd": "terraform plan -var='first_port=9001'", "what": "Give a value for one run."},
        {"cmd": "terraform output", "what": "Show the outputs again."},
        {"cmd": "terraform output -raw ports", "what": "Show one output without quotes, for a script."},
        {"cmd": "terraform state list", "what": "Show the address of each copy."},
        {"cmd": "terraform state show 'docker_container.shop[\"oslo\"]'", "what": "Show all settings of one copy."},
        {"cmd": "terraform show -json tfplan", "what": "Show a saved plan as JSON, for a program."}],
    "explain_back": {
        "prompt": "A teammate says: \"I only took one name out of the list. Why does the plan destroy three servers?\" Explain it, and say how to repair it.",
        "answer": "The block uses `count`, so Terraform knows each server only by its place in the list. When the first name goes, all others move one place up. Server 0 must become Oslo, and server 1 must become Rome. The city is in a setting that cannot change, so both are replaced, and server 2 goes. The repair: use `for_each` with a map, so each server has its city as its address. Add a `moved` block for each copy, and apply this change first. Then take the name out: one to destroy."},
    "interview": [
        {"q": "When do you use `count`, and when `for_each`?",
         "a": "I use `count` for copies that are all the same, and as a switch with 0 or 1. I use `for_each` when each copy has its own name or its own settings. The reason is the address: with `count` it is a number, so a removal in the middle moves all later copies. With `for_each` it is a key, so only one copy goes."},
        {"q": "How do you change a running setup from `count` to `for_each` with no loss?",
         "a": "I keep all settings the same and write a `moved` block for each copy, from the number to the key. The plan must say 0 to add, 0 to change, 0 to destroy. I apply this change alone. Other changes come later."},
        {"q": "How do you stop a pipeline that wants to destroy something?",
         "a": "I save the plan, read it as JSON with `terraform show -json`, and count the actions with `delete`. If the number is not 0, the pipeline waits for a person. For a database, I also use `prevent_destroy`, and the data has a backup."},
        {"q": "A variable has a default, a value in `terraform.tfvars` and a value with `-var`. Which one wins?",
         "a": "The option `-var` wins, but only for this run. Then comes `terraform.tfvars`, and the default is last. So I write values that must stay into a file."}],
    "deeper": {"minutes": 6, "body": """Why must Terraform know all keys before it starts?

We gave `for_each` a key that does not exist yet: the id of an image that Docker gets later.

```text
$ terraform plan
Error: Invalid for_each argument

  30:   for_each = toset([docker_image.nginx.image_id])

The "for_each" set includes values derived from resource attributes
that cannot be determined until apply
```

The plan is a list of addresses. The key is a part of the address, so without the key, Terraform cannot write the list. `count` has the same limit: without the number, nobody knows how many lines the list has.

The rule for a map follows from this. The keys must be known, for example names that you write in the file. The values can come later, for example an id from another thing.

This is also a good test for a key. Ask three questions:

- Do you know it before the server exists? A city: yes. An id of the cloud: no.
- Does it stay the same for the full life of the server? A city: yes. The name of the person who looks after it: no.
- Is it there only one time? Two shops in Oslo need two keys, for example `oslo-1` and `oslo-2`.

A secret cannot be a key. Terraform shows each address in the plan, so it refuses a value that you marked as sensitive. This last fact comes from the documentation of `for_each`."""},
    "sources": [
        {"title": "Terraform: count", "url": TF + "language/meta-arguments/count"},
        {"title": "Terraform: for_each", "url": TF + "language/meta-arguments/for_each"},
        {"title": "Terraform: move an address", "url": TF + "language/modules/develop/refactoring"},
        {"title": "Terraform: variables", "url": TF + "language/values/variables"},
        {"title": "A server at Google Cloud", "url": GOOGLE}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d32.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

if __name__ == "__main__":
    out = ROOT / "content/lessons/d32.json"
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (3, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "cities"
    out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out.relative_to(ROOT))
