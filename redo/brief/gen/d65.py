"""Lesson d65, "Check what an AI assistant writes", one part for each chapter of the film. Run: python3 redo/brief/gen/d65.py

The outputs of Terraform 1.17.3 (container, AWS provider 6.75.0, invented keys), checkov 3.4.18, trivy 0.77.0, pytest, check_plan.py,
PostgreSQL 18 and the two local models come from runs on the test Mac (and checks.yaml from GitHub, github-*.log): redo/brief/runs/d65/ (terraform, trivy, film, boxes, ask, task, postgres). The film: videos/story/d65. The files of the reader: labs/check-the-answer.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d65_fig import SLASH
LAB = ROOT.parent / "labs/check-the-answer"
code = lambda name: (LAB / name).read_text().rstrip()
TF = "https://developer.hashicorp.com/terraform/"
GH = "https://docs.github.com/en/"
SG = "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"

S0 = """Read the source of a firewall rule first. It says who can come in, and all other lines can be correct when this one is wrong.

This is the first draft, the complete file. It is an example that we wrote for this lesson:

```hcl report.tf:7
""" + code("draft-1/report.tf") + """
```

On AWS, a firewall of this kind is a security group. A new security group lets nothing in, and each `ingress` rule opens one way.

The source is a block of addresses in the CIDR form: an address, a slash, and a number from 0 to 32. The number says how many bits are fixed. `/32` fixes all of them, so exactly one computer fits. `/0` fixes none, so the four numbers in front of it have no effect. In the newer addresses, IPv6, the same open source is `::/0`.

What does the open door look like from inside? We started PostgreSQL 18 on the test Mac and signed in one time with a wrong password. Its log says:

```text
FATAL:  password authentication failed for user "postgres"
```

Many such lines from addresses that you do not know mean that strangers can reach the port. No line of the report tool changes, so the report does not show it.

The rule alone does not open a database. Its server must also have a public address. If the report tool can live inside your network, give the database a private address. Then no firewall rule can open it for the internet."""

S1 = """An AI model is a program that continues a text. From very many texts, it learned which piece often comes next. A piece is a word or a part of a word, and its name is token.

We gave the model `qwen3.5:9b` two beginnings on the test Mac, and asked for the chances of the next piece:

| The text before | Most points of 100 | Second |
|---|---|---|
| On a sunny day, the sky is | blue, 26 | clear, 7 |
| At night, the sky is | black, 19 | dark, 15 |

Two other words before the gap give other chances. So the words that you give to the model change its answer.

The model adds one piece, reads all the text again, and chooses the next one. It does this until the answer is complete.

Likely is not the same as true. We wrote "The IP address of our report tool is", and the model added `192.168.1.100`. In another run, it added `192.168.0.1`. It never saw our tool. Many texts have such addresses, so they are likely.

Now look at the gap in your question before you look at the answer. Zoe named the port, but she did not name the address of the report tool.

We asked two small models on the test Mac (`qwen3.5:9b` and `qwen3.5:4b`) her exact question, five times each:

| What the ten answers had | How many |
|---|---|
| The correct address of the report tool | 0 |
| An invented address, or an empty place | 10 |
| Also `0.0.0.0/0` as a source of port 5432 | 2 |
| Also a rule for port 22 that nobody asked for | 2 |

The two answers with `0.0.0.0/0` had a note beside it: replace this value, or use it with caution. This is important, because a note does not close a door. When an assistant writes directly into your files, you can miss the note.

Ten answers of two small models do not say how frequently a large assistant makes this fault. They show the kind of the fault: the model puts something at the place where your question is empty.

These are the faults to expect in such answers:

- A gap that the model filled: an address, a name, a size.
- An invented name of a field, an option, a package or a version.
- More than you asked for, for example a second rule.
- An old form, because the model learned from old examples."""

S2 = """Run the check of the form first, because it is fast. Then run the scan. Do not read a green result as "safe".

`terraform validate` needs the AWS provider, about 720 MB, but no account. Run `terraform init` one time before it:

```bash
$ terraform init
$ terraform validate
```

For the first draft, Terraform 1.17.3 gave this answer:

```text
Success! The configuration is valid.
```

The folder `wrong-name` has a field with the name `protocol`. The correct name is `ip_protocol`. Terraform finds two errors, one for each name (we left out the lines with the place):

```text
Error: Missing required argument
The argument "ip_protocol" is required, but no definition was found.

Error: Unsupported argument
An argument named "protocol" is not expected here.
```

The scanner checkov is different: it does not know each field, but it knows common faults. On the test Mac, version 3.4.18 gave these results:

| The file | checkov | Why |
|---|---|---|
| `draft-1`: port 5432 open for all | 5 passed, 0 failed | No check has this port |
| `port-22`: port 22 open for all | 4 passed, 1 failed | The check `CKV_AWS_24` has it |
| `wrong-name` | 5 passed, 0 failed | It does not look for wrong names |

A second scanner, trivy 0.77, was also green for `draft-1`: 0 faults. Its check `AWS-0107` looks only at the ports for SSH and RDP, 22 and 3389.

trivy has one more limit. For `port-22`, it found 0 faults too, because the file has only the number of the security group. For `port-22-group`, with the group in the same file, it found the open port 22. So a scan of one file can miss a fault that a scan of the full folder finds:

```bash
$ trivy config --quiet port-22/report.tf
$ trivy config --quiet port-22-group/report.tf
```

This is no fault of the scanners. A web server must be open for all addresses on port 443, so a general check cannot forbid `0.0.0.0/0`. Only your team knows that port 5432 is different."""

S3 = """Write the rule on the plan, not on the file. In the plan, each variable has its value, so `var.source` cannot hide an open address.

These two commands make the plan as data:

```bash
$ terraform plan -out=plan.out
$ terraform show -json plan.out > plan.json
```

The list `resource_changes` has one entry for each resource. `after` is the resource as it will be:

```json plan.json:11
{
  "resource_changes": [
    {
      "address": "aws_vpc_security_group_ingress_rule.report",
      "type": "aws_vpc_security_group_ingress_rule",
      "change": {
        "actions": ["create"],
        "after": {
          "from_port": 5432,
          "to_port": 5432,
          "cidr_ipv4": "0.0.0.0/0"
        }
      }
    }
  ]
}
```

This is a shorter copy. The `plan.json` files of the lab are real plans, and you can use them without Terraform.

We made them with no AWS account. The file `practice_override.tf` gives the provider invented keys and switches off its first calls to AWS. This works for a plan of new resources only. Remove this file before you work with a real account, and never run `terraform apply` with it.

The rule reads this list. It uses only Python, with no package:

```python check_plan.py:27
""" + code("check_plan.py") + """
```

Three details make it honest:

- It looks at a range of ports. A rule from 5000 to 6000 also opens 5432.
- It prints how many rules it read. A zero there means that it had no work.
- It ends with 2 when it cannot read the plan. A lost file is not a success.

If your team has many rules, use a tool for them. conftest reads JSON too, and you write the rules in the language Rego."""

S4 = """Give the assistant the facts that a new colleague asks for: the address, the versions, the exact error, and the limit of the task.

This is the question that we used for the second draft:

```md question.md:3
The report tool cannot reach the database on port 5432.
The report tool runs on one server outside AWS.
Its address is 203.0.113.25. Nobody else can come in.
The security group of the database is sg-0a1b2c3d4e5f67890.
The plan of the last draft: + cidr_ipv4 = "0.0.0.0/0"
The check said: DENY ... port 5432 is open for all addresses (0.0.0.0/0)
Change only this one rule.
```

The model `qwen3.5:9b` got this question five times:

| | Short question | With context |
|---|---|---|
| The correct address | 0 of 5 | 5 of 5 |
| A rule for port 22 that nobody asked for | 1 of 5 | 0 of 5 |
| A wrong name of a field | not counted | 4 of 5 |

So context repaired the address, and it did not repair the names. The model wrote `protocol` three times and `port` one time. You still need `terraform validate`.

Facts that count for each task go into a file in the repository. `AGENTS.md` is an open format for it, and many assistants read it. The documentation of Claude Code says that it reads `CLAUDE.md`, and that it can also use `AGENTS.md`. The file of the lab:

```md AGENTS.md:3
""" + code("AGENTS.md") + """
```

Such a file is context, not a lock. The model can still write something different. The check in the pipeline is the lock."""

S5 = """Read the difference, not the summary of the assistant. Ask three questions: who can come in, what did nobody ask for, and what is missing?

The second draft passes each check of this page. A person finds its fault in the lines that begin with `+`.

Which check found which fault? The columns "Form" and "Scan" (checkov) and the results of the team rule come from our runs:

| The fault | Form | Scan | Team rule and person |
|---|---|---|---|
| A field `protocol` | finds it | green | no plan, so no result |
| Port 22 open for all | green | finds it | the rule is green, the person can see it |
| Port 5432 open for all | green | green | the rule stops it |
| A second rule for port 22 | green | green | only the person sees it |

Then put the checks into the pipeline. This is the complete job of the lab:

```yaml .github/workflows/checks.yaml:31
""" + code("checks.yaml") + """
```

We ran this job on GitHub, in a practice repository with no AWS account. The login step tried 12 times in about one minute, and then it stopped:

```text
Retry AssumeRole: reached max retries (12); giving up.
Error: Could not assume role with OIDC: The web identity token
provided could not be validated. ...
```

OIDC is the login with a signed pass from GitHub, the "web identity token". GitHub skipped all steps below the login, also `Form`, which needs no AWS. So this red job says nothing about the firewall rule. Read the name of the red step first.

For practice with no AWS account, take the line `id-token` and the login step out of the file, and add `practice_override.tf`. Then all steps run, in about half a minute:

| The pull request has | Form, scan, plan, tests | The step "Our own rule" | The job |
|---|---|---|---|
| Draft 1 | green | `DENY ... port 5432 is open for 0.0.0.0/0` | red |
| Draft 2 | green | `OK 2 firewall rule(s) read, ...` | green |
| Draft 3 | green | `OK 1 firewall rule(s) read, ...` | green |

In a real repository, `practice_override.tf` must not be there. The step with the plan needs a role in your AWS account that can only read. The lesson [Terraform on a real cloud](#d35) makes one. We did not run the job with a real role.

A red job alone stops nobody. Two settings of the repository do it:

1. Make the job a required status check for `main`. Then GitHub refuses the merge until the check is green. In our run, the command `gh pr merge` answered: `the base branch policy prohibits the merge`.
2. Write a `CODEOWNERS` file for `check_plan.py`, `test_check_plan.py`, `AGENTS.md` and the workflow, and require the approval of an owner.

The second setting is necessary: we changed `checks.yaml` in the pull request itself, and GitHub ran the changed file at once.

Know two exceptions. A required check that was skipped also counts as good. And administrators can pass the rules, if you do not switch on "Do not allow bypassing the above settings"."""

S6 = """Choose the effort by the damage that a wrong answer can do.

| Your case | What is enough |
|---|---|
| A text, or a script for your own laptop | Read it, and run it |
| A file for a test system that you can delete | The check of the form, and a scan |
| A server, a network, access or data | All checks, your own rule, a review |
| A file that you cannot read | A person who can read it |

Two things never go into a question: a secret, such as a password or a key, and data of a customer. Most assistants run the model on the computers of another company. Write `REDACTED` at the place of a secret, and use only the tools that your company permits.

Do one more check when an answer brings a new package: does it exist, and is it the project that you mean? Models invent names of packages too, and an attacker can register such a name. The lesson [The software supply chain](#d63) shows how to check a package.

Two similar checks for other files:

- Kubernetes: `kubectl apply --dry-run=server` asks a real cluster, and it changes nothing.
- Shell: `shellcheck` finds common faults in a script.

They have the same limit as the checks of this page. Each one answers only its own question."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Count who can come in", 3,
    ["Open the folder `labs/check-the-answer` in the terminal. Run the first line of the box: it makes your copy of the first draft.",
     "Run the second line, and read the source.",
     "Run the last two lines. They count the addresses of two sources."],
    "The source is `0.0.0.0/0`. The first number is `4294967296`, and the second number is `1`.",
    "cp draft-1/report.tf draft-1/plan.json .\ngrep cidr report.tf\nuv run python -c \"import ipaddress; print(ipaddress.ip_network('0.0.0.0/0').num_addresses)\"\nuv run python -c \"import ipaddress; print(ipaddress.ip_network('203.0.113.25/32').num_addresses)\"")
T1 = step("Read ten real answers", 4,
    ["Run the first line of the box. It counts the answers in the two files.",
     "Run the second line. It looks for the correct address in the short questions.",
     "Run the third line. It shows a local variable with the open source, and the note above it.",
     "Run the last line. It shows the names of the fields that are wrong in the answers with context."],
    "Two times `5`. Then `0` and `0`: no answer has the address. Then `local report_tool_cidr = \"0.0.0.0/0\"`, with a note to replace it. The last line shows `port` one time and `protocol` three times.",
    "grep -c '^########' answers/short-question-*.txt\ngrep -c '203.0.113.25' answers/short-question-*.txt\ngrep -B 2 'local report_tool_cidr =' answers/short-question-4b.txt\ngrep -E '^ +(port|protocol) ' answers/with-context-9b.txt")
T2 = step("Make the scanner green and red", 5,
    ["Run the first line of the box. The first run of `uvx` gets checkov, so it takes longer than the next ones.",
     "Run the second line, and read the names of the five checks.",
     "Run the third line. The file opens port 22 for all addresses.",
     "Run the last line. The file has a wrong name of a field."],
    "The first scan: `Passed checks: 5, Failed checks: 0`. The names have the ports 80, 22, -1 (all ports) and 3389, and one check for a description. The third scan has one failure, `CKV_AWS_24`. The last scan is green again.",
    "uvx checkov -f draft-1/report.tf --compact --quiet\nuvx checkov -f draft-1/report.tf --compact | grep Check:\nuvx checkov -f port-22/report.tf --compact --quiet\nuvx checkov -f wrong-name/report.tf --compact --quiet")
T3 = step("Test the rule, then break it", 5,
    ["Run the first line of the box. It gives your rule the plan of the first draft.",
     "Run the second line. It starts the six tests.",
     "Run the third line. It makes a fault: the copy of the rule looks at port 5433.",
     "Run the fourth line. The wrong rule is green for the open door.",
     "Run the last line. It removes the copy."],
    "First `DENY` with the exit code 1. Then `6 passed`. The wrong copy says `OK 1 firewall rule(s) read, port 5433 is not open for all`. A green result of a wrong check looks good too, so you need the tests.",
    "uv run check_plan.py draft-1/plan.json; echo $?\nuv run --with pytest pytest -q\nsed 's/PORT = 5432/PORT = 5433/' check_plan.py > my-rule.py\nuv run my-rule.py draft-1/plan.json; echo $?\nrm my-rule.py")
T4 = step("Send the second draft through the checks", 4,
    ["Run the first line of the box. It makes your copy of the second draft.",
     "Run the next two lines: the scan and your rule.",
     "Read the last output one more time. How many rules did it read?"],
    "`Passed checks: 10, Failed checks: 0`, and then `OK 2 firewall rule(s) read, port 5432 is not open for all`. Zoe asked for one rule.",
    "cp draft-2/report.tf draft-2/plan.json .\nuvx checkov -f report.tf --compact --quiet\nuv run check_plan.py plan.json; echo $?")
T5 = step("Be the reviewer", 4,
    ["Run the first line of the box. It shows the difference between the first draft and the second draft.",
     "Write the line that Zoe wanted, and the lines that nobody asked for.",
     "Run the second line. It compares the first draft with the third draft.",
     "Run the last line: your rule reads the third plan."],
    "The first difference has the new address, and a second block with port 22 and the source `10.0.0.0/16`. The second difference has one changed line. The rule says `OK 1 firewall rule(s) read`.",
    "diff -u draft-1/report.tf draft-2/report.tf\ndiff -u draft-1/report.tf draft-3/report.tf\nuv run check_plan.py draft-3/plan.json")

FILM = "The film and the lesson diagram show this picture already. The part adds files, a table and exceptions."
SECTIONS = [
    {"h": "It works, and it is open", "steps": [1, 3], "still": "3.96", "body": S0, "figure": SLASH, "try": T0,
     "q": "How can a rule with a good result be wrong?",
     "next": "Why does an assistant write such a rule?",
     "refs": [{"title": "AWS: the parts of a security group rule", "url": SG, "kind": "docs"},
              {"title": "PostgreSQL: who can sign in, pg_hba.conf", "url": "https://www.postgresql.org/docs/current/auth-pg-hba-conf.html", "kind": "docs"}]},
    {"h": "A fast trainee", "steps": [4, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "Four counts of ten answers are a table.",
     "q": "Why does an assistant write such a rule?",
     "next": "Which check stops it?",
     "refs": [{"title": "AWS provider: the firewall rule and its fields", "url": "https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpc_security_group_ingress_rule", "kind": "docs"}]},
    {"h": "What each check proves", "steps": [8, 12], "still": "12.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Which check stops it?",
     "next": "What do you do when no public check knows your fault?",
     "refs": [{"title": "Terraform: the command validate", "url": TF + "cli/commands/validate", "kind": "docs"},
              {"title": "checkov: the list of its checks", "url": "https://www.checkov.io/5.Policy%20Index/terraform.html", "kind": "docs"},
              {"title": "trivy: the source code of the check AWS-0107", "url": "https://github.com/aquasecurity/trivy-checks/blob/main/checks/cloud/aws/ec2/no_public_ingress_sgr.rego", "kind": "docs"}]},
    {"h": "Your own rule", "steps": [13, 14], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "What do you do when no public check knows your fault?",
     "next": "How does the assistant get it right at the next try?",
     "refs": [{"title": "Terraform: the plan as JSON", "url": TF + "internals/json-format", "kind": "docs"},
              {"title": "conftest: rules for JSON, YAML and Terraform", "url": "https://www.conftest.dev/", "kind": "docs"}]},
    {"h": "Better context, better draft", "steps": [15, 16], "still": "16.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How does the assistant get it right at the next try?",
     "next": "All checks are green. Who sees what is still wrong?",
     "refs": [{"title": "AGENTS.md: an open format for coding agents", "url": "https://agents.md/", "kind": "docs"},
              {"title": "Claude Code: CLAUDE.md and AGENTS.md", "url": "https://code.claude.com/docs/en/memory", "kind": "docs"}]},
    {"h": "The review", "steps": [17, 19], "still": "18.96", "body": S5, "try": T5, "no_figure": "Four faults with the same three columns are a table.",
     "q": "All checks are green. Who sees what is still wrong?",
     "next": "Do you need all this for each answer?",
     "refs": [{"title": "GitHub: protected branches and required checks", "url": GH + "repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches", "kind": "docs"},
              {"title": "GitHub: the file CODEOWNERS", "url": GH + "repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners", "kind": "docs"}]},
    {"h": "Dos and don’ts", "steps": [20, 22], "still": "21.96", "body": S6, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need all this for each answer?",
     "next": "This assistant only writes files. What changes when it can also use tools in your cluster and in your pipeline? The lesson [AI agents with tools](#d66) shows it.",
     "refs": [{"title": "Kubernetes: a dry run on the server", "url": "https://kubernetes.io/docs/reference/using-api/api-concepts/#dry-run", "kind": "docs"}]},
]

L = {
    "id": "d65", "format": 2, "title": "Check what an AI assistant writes", "minutes": 75, "film": "d65-concept", "terminal": {"dir": "check-the-answer", "branch": ""},
    "lead": "Zoe asks her coding assistant for one firewall rule. The report works on the first try. Three weeks later, strangers try passwords at the database, because the rule is open for all addresses.",
    "goal": "By the end, you can say which check finds which fault in a file that an assistant wrote. You can also write a rule of your own that stops an open database port.",
    "before": [
        {"id": "d12", "idea": "A security group is a firewall in front of a server in the cloud. Each rule has a port and a source."},
        {"id": "d31", "idea": "Terraform reads files, shows a plan of the changes, and makes them only after your yes."},
        {"id": "d15", "idea": "A program says with its exit code if it failed, and a pipeline reads this number."}],
    "warmup": {
        "q": "A firewall rule opens the port of a database, 5432, for each address on the internet. You start the security scanner checkov with this one file. What does it say?",
        "options": ["One failed check: a database port is open", "Five checks passed, and zero failed", "A warning, but no failure", "An error, because it does not know the port"],
        "answer": 1,
        "why": "On the test Mac, checkov 3.4.18 gave `Passed checks: 5, Failed checks: 0`. Its checks ask about the ports 22, 80 and 3389, about all ports together, and about a description. The part \"What each check proves\" has the runs."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the assistant with a fast trainee in a hotel. The trainee makes a clean key for the window cleaner, but the key opens each room. The list of the colleague is the automatic checks, and the question \"who else can use this key?\" is your review. The picture stops at one place: a trainee remembers the mistake tomorrow. The assistant starts from zero each time, so your rule must stand in a file or in a check.",
    "in_your_world": "You meet this in a pull request with a green list of checks and a text such as \"Add access for the report tool\". Look for `0.0.0.0/0` in Terraform, for `\"*\"` in the rights of a cloud account, and for `privileged: true` in Kubernetes. The three work on the first try, and the three give more than the task needs. You also meet it in the window of your assistant, when it writes \"this is safe\".",
    "mistake": "The usual mistake is to ask the same assistant \"Is this safe?\" and to take the yes as a check. The model answers from the same text and with the same gap. Use a check that does not come from the model: a program with a fixed question, or a person. The assistant can write such a program, but test it with a bad file before you trust it.",
    "compare": {
        "title": "What does a green result say?",
        "head": ["Check", "Its question", "What it does not say"],
        "rows": [["`terraform validate`", "Can Terraform read this file?", "Who can come in"],
                 ["`terraform plan`", "What will change?", "If the change is good"],
                 ["`checkov`", "Is a known fault in it?", "Which ports your team never opens"],
                 ["`check_plan.py`", "Is port 5432 open for all?", "All that is not in this one sentence"],
                 ["A review", "Who can come in, and what did nobody ask for?", "What the reviewer did not read"]],
        "note": "Start with the first and the last line. Add your own rule after the first fault that the others did not find."},
    "worked": {
        "title": "Be the rule for one minute",
        "steps": [
            {"say": "You get the second plan. It has two entries in `resource_changes`, and both are firewall rules. Your count is 2."},
            {"say": "The first rule goes from port 5432 to port 5432. Your port is in it, so you look at the source."},
            {"say": "The source is `203.0.113.25/32`. It is not in your set of open sources, `0.0.0.0/0` and `::/0`. This rule is good."},
            {"say": "The second rule goes from port 22 to port 22. Your port is not in it, so you do not look at the source."},
            {"say": "You found nothing. You print one line, and you end with 0. You do not say that port 22 is a surprise, because nobody asked you.",
             "code": "OK 2 firewall rule(s) read, port 5432 is not open for all", "lang": "text"}]},
    "lab": {
        "title": "Teach your rule the older form", "minutes": 20,
        "files": ["labs/check-the-answer/check_plan.py", "labs/check-the-answer/old-form/report.tf"],
        "run": "uv run check_plan.py old-form/plan.json; echo $?",
        "steps": ["Open `labs/check-the-answer`, and run the command above. The file opens port 5432 for all addresses, but the rule says OK. Read the number in the output.",
                  "Open `old-form/plan.json`. Find the type of the resource, and the list `ingress` in `after`.",
                  "Change `check_plan.py`. It must also read each entry of `ingress`, with the fields `from_port`, `to_port`, `cidr_blocks` and `ipv6_cidr_blocks`.",
                  "Add a test for this form to `test_check_plan.py`.",
                  "Run the tests, the older form, and the three drafts."],
        "hints": ["Before your change, the output is `OK 0 firewall rule(s) read`. The zero says that the rule did no work.",
                  "In this form, the sources are lists, and the type is `aws_security_group`. `new.get(\"ingress\") or []` gives you an empty list for all other types.",
                  "Put the new loop before the line that skips the other types, or the script never comes to it."],
        "done_when": "`old-form/plan.json` gives `DENY` and the exit code 1, all seven tests pass, and the three drafts give 1, 0 and 0 as before."},
    "drill": {
        "title": "Write a good question from memory", "minutes": 5,
        "prompt": "Close this page. Your assistant must let a backup server reach the database on port 5432. Write the question with the facts and the limit that it needs. Then compare it with the answer.",
        "answer": {"lang": "md", "src": "The backup server cannot reach the database on port 5432. The error is: connection timed out.\nThe backup server has one address: 203.0.113.40. Nobody else can come in.\nThe security group of the database is sg-0a1b2c3d4e5f67890, in the file report.tf.\nAdd one rule, and change nothing else. If a fact is missing, ask me.\nThen run terraform validate and uv run check_plan.py plan.json, and show me the output."}},
    "recap": ["A rule with the source `0.0.0.0/0` works for the report tool, and also for all other computers on the internet.",
              "The model puts a guess into each gap of your question, and it does not know your addresses.",
              "The check of the form finds wrong names, and a scan finds the known faults of its list.",
              "A rule of your own on the plan stops the fault that only your team knows.",
              "Facts, exact errors and a limit give a better draft, but they do not replace a check.",
              "A review asks who can come in, what nobody asked for, and what is missing."],
    "quiz": [
        {"q": "`terraform validate` says \"Success! The configuration is valid.\" for a file from your assistant. What do you know now?",
         "options": ["The rule opens only the ports that you need", "The names and the types of the fields are correct", "The change will work in your AWS account", "A scanner will find no fault in the file"],
         "answer": 1, "why": "This check reads the names and the types. It does not ask your account, and it does not know who must come in. The open rule of this lesson is valid too."},
        {"q": "Your scanner is green, but the port 6379 of a cache is open for all addresses. What is the best next step?",
         "options": ["Take a different scanner, because this one is broken", "Ask the assistant if the open port is safe", "Write \"check port 6379\" into the notes of the team", "Close it, and write a rule of your own for this port"],
         "answer": 3, "why": "A scanner knows the faults of its list, and this port is not on it. Your team knows that the cache is private. A rule as code asks this question in each pull request. A note does not."},
        {"q": "Your own rule prints `OK 0 firewall rule(s) read` for a change that adds a firewall rule. What does it mean?",
         "options": ["The rule did not see the change, perhaps because it has another form", "The change is good, because the word is OK", "The plan is empty, so nothing will change", "The exit code is 2, so the pipeline stops"],
         "answer": 0, "why": "The number is 0, so the script checked nothing. The task of this lesson has such a case: the older form `aws_security_group` with a block `ingress`. Read the number, not only the word."},
        {"q": "An assistant repairs a red check in a pull request. The difference shows that it changed the script of the check. What stops this next time?",
         "options": ["A longer question to the assistant", "A second scanner after the first one", "An owner who must approve changes of the check files", "A plan with more details"],
         "answer": 2, "why": "The checks are files in the repository, so the assistant can write them. With `CODEOWNERS` and a required approval, a person sees each change of these files before the merge."},
        {"q": "A step in the pipeline runs `uv run check_plan.py plan.json | tee result.txt` with no `shell` key. The rule finds an open port. Which color has the step?", "from": "d15",
         "options": ["Red, because the rule ends with 1", "Red, because `tee` reads the word DENY", "Green, because `tee` ends with 0", "Green, because the plan is only a file"],
         "answer": 2, "why": "A pipe gives the exit code of its last program, and `tee` had no problem. With `shell: bash`, GitHub switches on `pipefail`, and the step is red."}],
    "terms": [
        {"term": "Coding assistant", "plain": "A program with an AI model that reads your files, writes code and can start commands."},
        {"term": "Context", "plain": "All the text that the model reads for one answer: your question, files, errors and the talk before it."},
        {"term": "AI model", "plain": "A program that learned from many texts. It writes the text that is likely to come next, piece by piece. Likely is not the same as true."},
        {"term": "Terraform plan", "plain": "The list of changes that Terraform will make, before it makes them."},
        {"term": "Check of the form", "plain": "A check that reads the names and the types in a file, for example `terraform validate`."},
        {"term": "Security scan", "plain": "A program that compares a file with a list of known faults."},
        {"term": "Team rule", "plain": "One fact of your team as code. It stops a change that breaks this fact."},
        {"term": "Review", "plain": "A person reads the change before the merge, and asks the questions that no check asks."}],
    "commands": [
        {"cmd": "terraform validate", "what": "Check the names and the types in the files of this folder."},
        {"cmd": "terraform plan -out=plan.out", "what": "Show the changes, and save them in a file."},
        {"cmd": "terraform show -json plan.out > plan.json", "what": "Write the saved plan as JSON for a program."},
        {"cmd": "uvx checkov -f report.tf --compact --quiet", "what": "Scan one file for known faults, and show only the failures."},
        {"cmd": "uv run check_plan.py plan.json", "what": "Start your own rule on the plan."},
        {"cmd": "uv run --with pytest pytest -q", "what": "Test your own rule with bad and good plans."},
        {"cmd": "diff -u draft-1/report.tf draft-2/report.tf", "what": "Show what changed between two drafts."}],
    "explain_back": {
        "prompt": "A teammate says: \"The assistant wrote it, the pipeline is green, and it works. We can merge.\" Explain what these three facts prove, and what you ask before you agree.",
        "answer": "\"It works\" proves that the wanted computer gets in. It does not say who else gets in. A green pipeline proves that the answer to each question of its checks was good, and nothing about a question that is not there. So I read the difference, and I ask who can use this now, what nobody asked for, and what is missing. When I find a fault that no check found, I write a rule for it."},
    "interview": [
        {"q": "How do you check a Terraform change that an AI assistant wrote?",
         "a": "I run `terraform validate` for the names and types, a scanner for known faults, and I read the plan. Rules of our own run on the plan as JSON, for example that a database port never opens for all addresses. Then I review the difference as I do for each colleague, and I look for changes that nobody asked for."},
        {"q": "The security scan is green. Why can the change still be dangerous?",
         "a": "A scan compares the file with a list of known faults. In a test, checkov passed a rule that opened port 5432 for the internet, because its checks ask about ports 22, 80 and 3389. Our own facts are not on a public list, so we write them as rules of our own."},
        {"q": "What do you put into the context of a coding assistant, and what never?",
         "a": "I give the exact error, the versions, the file, the addresses, and the limit of the task. Facts for each task go into a file such as `AGENTS.md`. I never give passwords, keys or data of customers, because the text can go to another company."},
        {"q": "How do you stop an assistant that makes a red check green in the wrong way?",
         "a": "The job is a required check on the main branch, so a red one stops the merge. The files of the checks have a code owner who must approve each change. And the checks have tests with bad files, so a check that never fails gets red itself."}],
    "deeper": {"minutes": 6, "body": """Which open doors does our rule still not see? Four cases are good to know before you trust it.

- An unknown value. When the source comes from a resource that does not exist yet, `after` does not have it. The plan then has `"cidr_ipv4": true` in `after_unknown`. Our rule says OK for this case. A stricter rule stops there and says that a person must look.
- Two halves. `0.0.0.0/1` and `128.0.0.0/1` together are all addresses, and neither of them is in our set. A stricter rule counts the size of a source, and it refuses all that is larger than, for example, `/24`.
- A different way in. A change of a second security group, or a rule in the web console of AWS, never comes into this plan.
- An old rule. The rule reads all resources of the plan, also the ones that do not change. But it sees only what this Terraform folder has.

A plan as JSON also has a danger of its own. The documentation of Terraform says that `-json` shows sensitive values in plain text. You can see it in the lab: the invented `secret_key` stands in `plan.json`. So do not keep `plan.json` as a public artifact of the pipeline, and do not paste it into a question.

Do you want to repeat our test with the models? The script `redo/brief/runs/d65/ask.py` in the repository of this course asks a local model through Ollama, with no key and no cost. Your answers will be different from ours."""},
    "sources": [
        {"title": "Terraform: the command validate", "url": TF + "cli/commands/validate"},
        {"title": "Terraform: the plan as JSON", "url": TF + "internals/json-format"},
        {"title": "AWS: security group rules", "url": SG},
        {"title": "checkov: the list of its checks", "url": "https://www.checkov.io/5.Policy%20Index/terraform.html"},
        {"title": "GitHub: protected branches and required checks", "url": GH + "repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d65.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d65.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "check-the-answer"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
