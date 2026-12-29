"""Lesson d35, "Terraform on a real cloud", one part for each chapter of the film. Run: python3 redo/brief/gen/d35.py

Each output comes from a run on the test Mac with a practice AWS: moto 5.2.7 on 127.0.0.1, Terraform 1.17.3, provider hashicorp/aws 6.75.0, trivy 0.77.0.
No AWS account and no call to AWS. The scripts and the logs: redo/brief/runs/d35/. The film: videos/story/d35. The files of the reader: labs/teashop/invoices.
The pass of GitHub, the trust policy at work, and what the block does in the real AWS come from the documentation (docs/stories/notes/d35.md).
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d35_fig import SEES
LAB = ROOT.parent / "labs/teashop/invoices"
def read(p): return (LAB / p).read_text().rstrip()
def at(lines, word, start=1): return next(i for i, l in enumerate(lines, 1) if i >= start and word in l)
def cut(lines, a, b): return "\n".join(lines[a - 1:b])
MAIN, ROLES, FLOW = read("bucket/main.tf").split("\n"), read("access/roles.tf").split("\n"), read(".github/workflows/terraform.yml").split("\n")
BACKEND, OLD, TEST = read("later/backend.tf"), read("later/old-versions.tf"), read("bucket/tests/closed.tftest.hcl")
TF, AWS, GH = "https://developer.hashicorp.com/terraform/", "https://docs.aws.amazon.com/", "https://docs.github.com/en/actions/"
B = "teashop-invoices-123456789012"

S0 = """Two changes were necessary to open the old bucket. One change alone does not open it:

| Change by hand | What it does alone |
|---|---|
| The block is off | Nothing yet. No rule lets a stranger in |
| A policy says: everybody may read | AWS refuses this policy while the block is on |

This is the policy. The star after `Principal` means everybody, also people with no account:

```json later/everybody.json:6
""" + read("later/everybody.json") + """
```

Who had a chance to see it?

| Guard | Why it said nothing |
|---|---|
| The shop | It reads the bucket with its own rights, and they did not change |
| A review | Nobody changed a file |
| `terraform plan` | The bucket was not in Terraform |
| AWS | It does what a person with rights asks for |

Two questions stay open after such a case:

- Who opened it? AWS keeps a list of such changes, the event history of CloudTrail. It goes back 90 days, so after three months the line can be gone.
- Who read the invoices? S3 needs a log of each read for this, and the log is off in a new bucket. So the letter must go to all customers.

AWS also has a tool that searches for public buckets: IAM Access Analyzer for S3. Turn it on in each region that you use.

You need no AWS account for this lesson. A free program, moto, answers like AWS on your own computer. All outputs with `aws` and `terraform` on this page come from it. moto keeps each setting, but it does not act on the block. So the page says where a fact comes from the documentation of AWS."""

S1 = """The comparison of the guard has four parts that you type or write:

| Part | Where it stands | Who uses it |
|---|---|---|
| The list | `bucket/main.tf` | Terraform, and your reviewer |
| The round | `terraform plan` | You, and a job each night |
| The key for one round | The role `teashop-plan` or `teashop-apply` | Only a job on GitHub |
| The book of the clerk | The trust policy in `access/roles.tf` | AWS |

These are the files of the lesson:

```text
invoices/
  bucket/     main.tf   tests/closed.tftest.hcl
  access/     main.tf   roles.tf
  later/      backend.tf   old-versions.tf   everybody.json
  .github/workflows/terraform.yml
```

Why two folders, `bucket` and `access`? Each has a state of its own, and different people may change it:

| Folder | What it makes | Who applies it |
|---|---|---|
| `bucket` | The bucket for the invoices | The pipeline |
| `access` | The bucket for the state, and the two roles | Peter, from his laptop |

The pipeline must not change its own roles. With this right, one bad pull request gives it all rights. So its rights stand in a folder that it cannot apply.

Terraform reads nothing from the folder `later`. You copy its files into the other folders at the right time."""

S2 = """These lines name the region, and ask AWS for the number of the account. No key stands in them:

```hcl bucket/main.tf:2
""" + cut(MAIN, at(MAIN, 'provider "aws"'), at(MAIN, "data ")) + """
```

The provider looks for credentials in the same places as the `aws` command. First it reads the variables of the terminal, then the files of `~/.aws`. So a sign-in with `aws login` is enough for both. An older tool can say that it finds no credentials. Then this line puts the temporary keys into the terminal:

```bash
$ eval "$(aws configure export-credentials --format env)"
```

The settings of a bucket are resources of their own. This one is the lock:

```hcl bucket/main.tf:5
""" + cut(MAIN, at(MAIN, 'public_access_block" "invoices"'), at(MAIN, "restrict_public_buckets") + 1) + """
```

| Switch | What AWS does when it is on |
|---|---|
| `block_public_acls` | Refuses a new public rule on a file or on the bucket |
| `ignore_public_acls` | Ignores such rules that are there already |
| `block_public_policy` | Refuses a new policy that lets everybody in |
| `restrict_public_buckets` | Limits a public policy that is there already to your own account |

So you need all four: two stop new rules, and two make old rules harmless. An ACL is an old kind of rule on one file.

A new bucket has these settings from the start, and AWS also encrypts each new file. Then why the code? In Terraform, a setting that you do not write is a setting that nobody checks.

The two other blocks turn on the versions and name the encryption. To encrypt means: mix the text with a key, so that nobody can read it without this key. AWS keeps the key, and it opens the file only for a request that has the right to read it. The versions save you when a program writes a wrong file over a good one.

The name of the bucket must be free in all accounts of AWS. The number of the account makes this very probable. AWS also has names that belong only to your account. They end with the number, the region and `-an`."""

S3 = """This file moves the state into the second bucket:

```hcl bucket/backend.tf:6
""" + BACKEND + """
```

A backend block accepts no variables, so the full name of the bucket stands in it.

The bucket for the state must exist before Terraform can use it. So the order is fixed:

1. Apply the folder `access` with a state on the laptop. This makes the bucket.
2. Add `backend.tf`, and run `terraform init -migrate-state`.
3. Do the same in the folder `access`. Its file is `later/backend-access.tf`, and only the `key` is different.

After the move, the file `terraform.tfstate` on the laptop had 0 bytes. The file `terraform.tfstate.backup` still had the old state. A state can have passwords in it, so delete the backup when the next plan says `No changes.`

We copied the folder to a second place with no state, as a colleague does. After `terraform init`, `terraform state list` showed all things. Nobody sent a file.

For the lock, we started an `apply` and did not answer. The bucket had two files then:

```text
$ aws s3 ls s3://teashop-state-123456789012
2026-12-28 01:40:01       6684 invoices.tfstate
2026-12-28 01:40:29        229 invoices.tfstate.tflock
```

A second run stopped:

```text
$ terraform plan
Error: Error acquiring the state lock
Error message: operation error S3: PutObject, ... StatusCode: 412, ...
Lock Info:
  Path:      teashop-state-123456789012/invoices.tfstate
  Operation: OperationTypeApply
  Who:       root@18cee9c1dc54
```

S3 writes the lock only if no file with this name is there. So two runs cannot both get it. `Who` names the run that has the lock.

If a run dies, its lock stays. Ask the person in the line `Who` first, and then type `terraform force-unlock` with the ID. Old projects have a table in DynamoDB for the lock. This way is deprecated."""

S4 = """A pass of GitHub is a text with fields. These three decide:

| Field | Its value here | The question |
|---|---|---|
| `iss` | `https://token.actions.githubusercontent.com` | Who signed it? |
| `aud` | `sts.amazonaws.com` | For whom is it? |
| `sub` | `repo:teashop@1234567/invoices@7654321:` `environment:production` | Which job shows it? |

The end of `sub` depends on the job:

| The job runs | `sub` ends with |
|---|---|
| For a pull request | `:pull_request` |
| On the branch `main` | `:ref:refs/heads/main` |
| With `environment: production` | `:environment:production` |

The numbers are the IDs of the owner and of the repository. Repositories from before 15 July 2026 have a `sub` with no numbers: `repo:teashop/invoices:...`. The numbers close a hole: when a name gets free, a stranger can take it, but not the number.

The trust policy compares these fields, sign by sign:

```hcl access/roles.tf:8
""" + cut(ROLES, at(ROLES, "  # Who may borrow"), at(ROLES, "teashop-apply =") + 3) + """
```

```hcl access/roles.tf:4
""" + cut(ROLES, at(ROLES, 'test     = "StringEquals"', at(ROLES, ":aud")) - 1, at(ROLES, "each.value")+1) + """
```

If the pass and this list are not equal, the job gets `Not authorized to perform sts:AssumeRoleWithWebIdentity`. Look at `sub` first. Do not repair it with a star: `repo:*` lets each repository in.

The practice AWS cannot check a pass. But it checks what a role may do, and we tried it:

| Try | `teashop-plan` | `teashop-apply` |
|---|---|---|
| `terraform plan` | Only with `-lock=false` | Yes |
| Change the four switches | `AccessDenied` | Yes |
| Read the invoice | `403` | `403` |
| Make a new user | `AccessDenied` | `AccessDenied` |

The role for the plan cannot write the lock file. This is right for a job that only reads. In the worst case, an apply runs at the same time, and the plan is old. Then you start the plan again."""

def job(name, end): 
    a = at(FLOW, f"  {name}:"); return a, at(FLOW, end, a)
a0, b0 = job("checks", "terraform test"); a1, b1 = job("apply", "aws-region")
S5 = """The first job has no right for the cloud. Each line is a check that you can also run on your laptop:

```yaml .github/workflows/terraform.yml:2
""" + cut(FLOW, at(FLOW, "terraform fmt"), b0) + """
```

The test of this folder is short. A mock provider answers in place of AWS, as in [One module for test and production](#d34):

```hcl bucket/tests/closed.tftest.hcl
""" + TEST + """
```

The scan and the test look at the same switches. Why both? The scan knows hundreds of dangers that you do not think of. The test knows what your team promised.

We turned one switch off. The scan said this, and its exit code was 1:

```text
$ trivy config --severity HIGH,CRITICAL --exit-code 1 .
AWS-0087 (HIGH): Public access block does not block public policies
 main.tf:27
  27 [   block_public_policy     = false
```

A scan also finds things that you accept. Our file has two. The reason stands in the file, so a reviewer can say no to it:

```hcl bucket/main.tf:1
""" + cut(MAIN, at(MAIN, "AWS-0132"), at(MAIN, "AWS-0132") + 1) + """
```

Three lines are special in the job for the apply:

```yaml .github/workflows/terraform.yml:5
""" + cut(FLOW, a1, at(FLOW, "id-token", a1)) + """
```

| Line | What it does |
|---|---|
| `environment: production` | The job waits for a second person, and `sub` gets its end |
| `concurrency` | Two applies run one after the other |
| `id-token: write` | The job may ask GitHub for a pass |

You set the second person on GitHub: Settings, Environments, `production`, Required reviewers. Turn on Prevent self-review there too. Without it, a reviewer who started the run can say yes to it alone. For a private repository, this needs GitHub Enterprise. With another plan, protect the branch `main`, so that each merge needs a review.

Each action from another team has a full commit SHA and not a tag. The lesson [Publish an image safely](#d27) says why."""

S6 = """This is what the plan said after the change by hand:

```text
$ terraform plan
  # aws_s3_bucket_public_access_block.invoices will be updated in-place
      ~ block_public_acls       = false -> true
      ~ block_public_policy     = false -> true
      ~ ignore_public_acls      = false -> true
      ~ restrict_public_buckets = false -> true
Plan: 0 to add, 1 to change, 0 to destroy.
```

Read the arrow from left to right: the left side is the cloud now, and the right side is your file.

A script does not read this text. It reads the exit code of `-detailed-exitcode`:

| Exit code | Meaning | The night job |
|---|---|---|
| 0 | No changes | Green |
| 1 | An error, for example no rights | Red |
| 2 | Something is different | Red |

```yaml .github/workflows/terraform.yml:2
""" + cut(FLOW, at(FLOW, "schedule:"), at(FLOW, "workflow_dispatch")) + """
```

Do not take a full hour for the time: GitHub says that jobs can be late then, or can be lost. The email goes to the person who last changed the line with `cron`. Send it to the channel of your team too, because this person can be on holiday.

Why does the night job not apply? The change by hand can have a good reason, for example a repair in the night. Then the right answer is a change in the code. A person decides this. If the change was a mistake, this person opens Actions on GitHub, then `terraform`, and starts it with Run workflow. The apply waits for the second person, as after a merge.

A plan does not see all things. We turned the switches on again, and wrote a policy for everybody by hand. The plan said this:

```text
$ terraform plan
No changes. Your infrastructure matches the configuration.
```

No file has a policy for this bucket, so Terraform does not compare it. In the real AWS, the block refuses such a policy. This is one more reason for the four switches. The lab at the end closes this hole."""

S7 = """Choose by the number of people:

| Your case | Use |
|---|---|
| You alone, a small project | Laptop, `aws login`, a private bucket for the state |
| Two or more people | The pipeline of this lesson |
| Files for everybody | A public bucket of its own, with nothing else in it |
| Things that are there already | An `import` block, from [The state: the memory of Terraform](#d33) |

Also turn on the block for the full account. It is one resource, `aws_s3_account_public_access_block`. AWS takes the stricter one of the two settings. So a new bucket that somebody makes by hand is closed too.

At the end of a test, the order is important. We ran `terraform destroy` while a file was in the bucket:

```text
$ terraform destroy
aws_s3_bucket_public_access_block.invoices: Destruction complete after 0s
Error: deleting S3 Bucket (teashop-invoices-123456789012): ...
  BucketNotEmpty: The bucket you tried to delete is not empty
```

The bucket and its files stayed, but the block, the versions and the encryption were gone from the settings. So a `destroy` that fails can leave a bucket with a weaker lock. Empty the bucket first, with all its old versions.

For a bucket with real data, this short block helps:

```hcl
  lifecycle {
    prevent_destroy = true
  }
```

We tried it. Terraform stopped at the plan with `Instance cannot be destroyed`, and it removed nothing.

You pay S3 for the files and for the requests. IAM roles and the connection to GitHub cost nothing. Old versions are files too, so the bucket gets larger with each correction. This is why Peter deletes them after 90 days."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


HAND = f"aws s3api put-public-access-block --bucket {B} \\\n  --public-access-block-configuration \\\n  BlockPublicAcls=false,IgnorePublicAcls=false,\\\nBlockPublicPolicy=false,RestrictPublicBuckets=false"
T0 = step("Start the practice AWS, and open a bucket by hand", 6,
    ["Run the first four lines in the folder of the course. In this terminal, `aws` and `terraform` now talk only to your computer.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the next three commands. They make the old bucket, and write the policy for everybody.",
     "Run the last command. It searches the name of the bucket in all Terraform files."],
    "`\"IsPublic\": true`, and `grep` prints nothing. The real AWS refuses this policy until somebody turns the block off. The practice AWS makes a bucket with no block.",
    "cp -r labs/teashop/invoices ~/teashop-invoices\ncd ~/teashop-invoices\n./practice.sh\nsource practice/env\naws s3 mb s3://teashop-invoices-old\naws s3api put-bucket-policy --bucket teashop-invoices-old \\\n  --policy file://later/everybody.json\naws s3api get-bucket-policy-status --bucket teashop-invoices-old\ngrep -rn teashop-invoices-old --include='*.tf' .")
T2 = step("Build the private bucket", 7,
    ["Go into the folder `bucket`, and ask who you are.",
     "Run `terraform init` and `terraform plan`. Find the four things in the plan.",
     "Run `terraform apply`, and type `yes`.",
     "Copy the practice invoice into the bucket. Then ask for it with no key, as a stranger does."],
    "`user/peter`, then `4 to add`, then `4 added`. The last command prints `403`.",
    f"cd ~/teashop-invoices/bucket\naws sts get-caller-identity\nterraform init\nterraform plan\nterraform apply\naws s3 cp ../invoice-2207.txt s3://{B}/2207.txt\ncurl -s -o /dev/null -w '%{{http_code}}\\n' \\\n  $AWS_ENDPOINT_URL/{B}/2207.txt")
T3 = step("Move the state into its own bucket", 7,
    ["Run the first three lines. They make the bucket for the state, and the two roles. Type `yes`.",
     "Go back into the folder `bucket`. Copy the backend file, and run `terraform init -migrate-state`. Type `yes`.",
     "Look into the bucket, and plan again."],
    "`9 added`. The bucket has the file `invoices.tfstate`, and the plan says `No changes.`",
    "cd ~/teashop-invoices/access\nterraform init\nterraform apply\ncd ~/teashop-invoices/bucket\ncp ../later/backend.tf .\nterraform init -migrate-state\naws s3 ls s3://teashop-state-123456789012\nterraform plan")
T4 = step("Try what the role for the plan may not do", 5,
    ["Run the first three lines. This terminal now has the temporary keys of the role `teashop-plan`, and the third line shows it.",
     "Run the plan. Then try to read the invoice, and to turn the switches off.",
     "Run the last two lines. You are Peter again."],
    "`assumed-role/teashop-plan`, and `No changes.` The invoice gives `403`, the change gives `AccessDenied`. At the end, `user/peter`.",
    f"../borrow-role.sh teashop-plan\nsource ../practice/teashop-plan.env\naws sts get-caller-identity\nterraform plan -lock=false\naws s3 cp s3://{B}/2207.txt -\n{HAND}\nsource ../practice/env\naws sts get-caller-identity")
T5 = step("Play the pipeline", 8,
    ["Open `main.tf`, and write `false` for `block_public_policy`. Run the first line, and read the message.",
     "Write `true` again, and run the second line.",
     "Add the rule for old versions, and plan. This is what the reviewer reads.",
     "Run the last four lines. The role `teashop-apply` does the apply, as in the pipeline. Type `yes`."],
    "First `All four switches of the block must be on.`, then `1 passed`. The plan says `1 to add`. The apply takes about one minute, because Terraform waits until the rule is stable.",
    "terraform test\nterraform test\ncp ../later/old-versions.tf .\nterraform plan\n../borrow-role.sh teashop-apply\nsource ../practice/teashop-apply.env\nterraform apply\nsource ../practice/env")
T6 = step("Open the door by hand, and find it", 5,
    ["Run the first command. It turns all four switches off, with no change in a file.",
     "Run the plan. Read the four lines with `false -> true`.",
     "Run the plan of the night job, and look at its exit code.",
     "Run `terraform apply`, type `yes`, and plan again."],
    "`1 to change`, exit code `2`, then `1 changed`. The last plan says `No changes.`",
    f"{HAND}\nterraform plan\nterraform plan -lock=false -detailed-exitcode > /dev/null; echo $?\nterraform apply\nterraform plan")
T7 = step("Clean up, in the right order", 5,
    ["Do the lab below first, because it needs the bucket.",
     "Run the first two lines, and type `yes`. Terraform cannot delete the bucket, and the block is gone.",
     "Run the next two lines. They empty the bucket, and then delete it.",
     "Stop the practice AWS. It forgets the state bucket and the roles."],
    "`BucketNotEmpty`, then `NoSuchPublicAccessBlockConfiguration`. After the second `destroy`, `Destroy complete!`, and at the end `practice AWS: stopped`.",
    f"terraform destroy\naws s3api get-public-access-block --bucket {B}\n../empty-bucket.sh {B}\nterraform destroy\ncd ~/teashop-invoices\n./practice.sh stop")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact files, commands and exceptions."
TABLE = "The items have the same properties, so a table says it."
def t(d): return {"dir": d, "branch": ""}
def doc(title, url): return {"title": title, "url": url, "kind": "docs"}
SECTIONS = [
    {"h": "A switch that nobody saw", "steps": [1, 2], "still": "1.96", "body": S0, "try": T0, "no_figure": TABLE, "terminal": t("devops-from-zero"),
     "q": "How can a private bucket be open for three months?",
     "next": "How does somebody find an open door, without a look at each one by hand?",
     "refs": [doc("Block public access", AWS + "AmazonS3/latest/userguide/access-control-block-public-access.html"), doc("Event history of CloudTrail", AWS + "awscloudtrail/latest/userguide/view-cloudtrail-events.html")]},
    {"h": "A guard with a list", "steps": [3, 5], "still": "5.96", "body": S1, "no_figure": FILM,
     "q": "How does somebody find an open door, without a look at each one by hand?",
     "next": "How does the lock get into the code?",
     "refs": [doc("terraform plan", TF + "cli/commands/plan")]},
    {"h": "The private bucket", "steps": [6, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": TABLE, "terminal": t("bucket"),
     "q": "How does the lock get into the code?",
     "next": "How does another computer know what Terraform built?",
     "refs": [doc("Names of buckets", AWS + "AmazonS3/latest/userguide/bucketnamingrules.html"), doc("The provider for AWS", "https://registry.terraform.io/providers/hashicorp/aws/latest/docs")]},
    {"h": "The state in the cloud", "steps": [10, 11], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM, "terminal": t("bucket"),
     "q": "How does another computer know what Terraform built?",
     "next": "How does a pipeline get into the cloud with no stored key?",
     "refs": [doc("The backend s3", TF + "language/backend/s3")]},
    {"h": "A pass that ends", "steps": [12, 15], "still": "13.96", "body": S4, "try": T4, "no_figure": FILM, "terminal": t("bucket"),
     "q": "How does a pipeline get into the cloud with no stored key?",
     "next": "What does the pipeline check before it changes something?",
     "refs": [doc("The fields of a pass", GH + "reference/security/oidc"), doc("OIDC with AWS", GH + "how-tos/secure-your-work/security-harden-deployments/oidc-in-aws")]},
    {"h": "Check, plan, apply", "steps": [16, 18], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM, "terminal": t("bucket"),
     "q": "What does the pipeline check before it changes something?",
     "next": "What occurs when somebody goes around the pipeline?",
     "refs": [doc("Environments and reviewers", GH + "reference/workflows-and-actions/deployments-and-environments"), doc("The action that borrows the role", "https://github.com/aws-actions/configure-aws-credentials")]},
    {"h": "When somebody changes it by hand", "steps": [19, 20], "still": "19.96", "body": S6, "try": T6, "figure": SEES, "terminal": t("bucket"),
     "q": "What occurs when somebody goes around the pipeline?",
     "next": "How much of this do you need, and how do you end it?",
     "refs": [doc("Jobs with a schedule", GH + "reference/workflows-and-actions/events-that-trigger-workflows")]},
    {"h": "When you need it, and how it ends", "steps": [21, 24], "still": "22.96", "body": S7, "try": T7, "no_figure": TABLE, "terminal": t("bucket"),
     "q": "How much of this do you need, and how do you end it?",
     "next": "Terraform builds a server or a bucket. But who installs the programs on ten servers that run already? The lesson [Ansible: one instruction for all servers](#d36) shows it.",
     "refs": [doc("prevent_destroy", TF + "language/block/resource")]},
]
POLICY = f'''resource "aws_s3_bucket_policy" "invoices" {{
  bucket = aws_s3_bucket.invoices.id

  policy = jsonencode({{
    Version = "2012-10-17"
    Statement = [{{
      Sid       = "NobodyDeletesThisBucket"
      Effect    = "Deny"
      Principal = "*"
      Action    = "s3:DeleteBucket"
      Resource  = aws_s3_bucket.invoices.arn
    }}]
  }})
}}'''

L = {
    "id": "d35", "format": 2, "title": "Terraform on a real cloud", "minutes": 80, "film": "d35-concept", "terminal": t("bucket"),
    "lead": "For three months, everybody was able to read the invoices of a shop, because somebody opened a bucket by hand. Peter writes the lock into the code, and a pipeline with no stored key checks it each night.",
    "goal": "By the end, you can build a private bucket with Terraform, and share its state with a lock. You can let a pipeline work with no stored key, and find a change that somebody made by hand.",
    "before": [
        {"id": "d13", "idea": "A person signs in and gets temporary keys. A role is a name with rights, and a program borrows it."},
        {"id": "d33", "idea": "The state joins your files with the real things. A shared state needs one place and a lock."},
        {"id": "d34", "idea": "`terraform test` with a mock provider checks your files with no real cloud."}],
    "warmup": {
        "q": "A bucket is in Terraform with all its four switches on. Somebody turns them off by hand on the website of AWS. When does your team know it?",
        "options": ["At once, because AWS asks Terraform", "At the next `git pull`", "When somebody or something starts the next plan", "Never, because the change is not in the code"],
        "answer": 2,
        "why": "Terraform does not watch the cloud. A plan reads the real settings and compares them with the files. So a job must start a plan each night."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares `terraform plan` with the round of a night guard. His list says which doors must be closed, and he closes a door that somebody opened. He gets the key for one round only, after he shows his pass. The picture stops at one point: a guard walks each night, and Terraform works only when a person or a pipeline starts it.",
    "in_your_world": "Look for `role-to-assume` in the workflow files of your team: this job works with a pass. If you find `AWS_SECRET_ACCESS_KEY` there, it is a stored key. In the console of S3, the list of buckets shows a warning for a public one. In a plan, look at each `false -> true` that is not from your pull request: somebody changed it by hand.",
    "mistake": "The usual mistake is a trust policy that is too wide, for example `repo:*` or no line for `sub`. The pipeline works, so nobody sees it. But each repository on GitHub gets real passes, and each of them can then borrow your role. Write the full name with its numbers, and test it with a job from another repository. It must fail.",
    "compare": {
        "title": "Three ways into the cloud for a pipeline",
        "head": ["Question", "Stored key", "One role for all jobs", "Two roles with OIDC"],
        "rows": [["What stands in GitHub?", "The key", "Only a name", "Only names"],
                 ["When does it end?", "When somebody deletes it", "After one hour", "After one hour"],
                 ["What can a bad pull request do?", "All that the key can", "Change the cloud", "Only read settings"],
                 ["Good for", "Old tools with no other way", "A practice project", "Each project with real data"]],
        "note": "A pull request from a fork gets no pass. So its plan job fails, and this is right."},
    "worked": {
        "title": "Find out why a job gets no role",
        "steps": [
            {"say": "The job for the apply stops at the step that borrows the role.",
             "code": "Not authorized to perform sts:AssumeRoleWithWebIdentity", "lang": "text"},
            {"say": "The trust policy of `teashop-apply` wants this text. It has two parts: the repository with its numbers, and the environment.",
             "code": "repo:teashop@1234567/invoices@7654321:environment:production", "lang": "text"},
            {"say": "Look at the workflow. Somebody removed one line from the job, to save the wait.",
             "code": "-    environment: production", "lang": "diff"},
            {"say": "So the pass of the job now ends in another way. It says from which branch the job runs.",
             "code": "repo:teashop@1234567/invoices@7654321:ref:refs/heads/main", "lang": "text"},
            {"say": "The two texts are different, and AWS says no. This is good: with no environment, no second person said yes. Put the line back, and do not change the trust policy."}]},
    "lab": {
        "title": "Close the hole that the plan does not see", "minutes": 15,
        "files": ["labs/teashop/invoices/bucket/main.tf"],
        "run": "source ../practice/env && terraform plan",
        "steps": [f"Work in `~/teashop-invoices/bucket`. Copy `../later/everybody.json` to `../everybody.json`, and write the name `{B}` into its last line. Put this policy on the bucket by hand: `aws s3api put-bucket-policy --bucket {B} --policy file://../everybody.json`.",
                  "Run the command above. The plan does not see the policy.",
                  "Write the file `policy.tf` with one resource `aws_s3_bucket_policy`. Its rule says that nobody may delete this bucket: `Deny`, `s3:DeleteBucket`, for everybody.",
                  "Plan and apply. Your policy takes the place of the one for everybody.",
                  "Put the policy for everybody on the bucket again, and plan. Then apply one more time."],
        "hints": ["Use `jsonencode({ ... })` for the text of the policy, and `aws_s3_bucket.invoices.arn` for the bucket.",
                  "The drill below has the full file as its answer.",
                  "A bucket has only one policy. So the policy in your file always writes over the other one."],
        "done_when": "The first plan says `No changes.` After `policy.tf`, it says `1 to add`. After the second change by hand, it says `1 to change`, and shows that the rule for everybody goes away."},
    "drill": {
        "title": "Write the policy from memory", "minutes": 5,
        "prompt": "Close this page. Write the resource `aws_s3_bucket_policy` for the bucket `aws_s3_bucket.invoices`. It denies everybody the right to delete the bucket.",
        "answer": {"lang": "hcl", "src": POLICY}},
    "recap": ["What stands in no file, no review and no plan can see.",
              "`terraform plan` is a round that compares the real settings with the files. Somebody must start it.",
              "A private bucket needs all four switches of its block, and they stand in the code.",
              "The state lies in a bucket of its own, with a lock, so all computers read the same one.",
              "A job shows a signed pass, and the trust policy says which repository may borrow the role.",
              "A plan each night, with `-detailed-exitcode`, finds a change by hand."],
    "quiz": [
        {"q": "A bucket has a policy for everybody, from last year. Today you turn on only `block_public_policy`. What is true?",
         "options": ["The bucket is closed, because the policy is public", "AWS deletes the old policy", "The old policy still works, because this switch stops only new ones", "The files are encrypted now"],
         "answer": 2, "why": "`block_public_policy` refuses new public policies. For a policy that is there already, you need `restrict_public_buckets`. So turn on all four."},
        {"q": "A trust policy checks only `aud`, with the value `sts.amazonaws.com`. Who can borrow the role?",
         "options": ["Only jobs of your repository", "Jobs of each repository on GitHub", "Only people with an AWS account", "Nobody, because `sub` is missing"],
         "answer": 1, "why": "Each repository can get a pass with this `aud`. Only `sub` says which repository shows the pass. AWS and GitHub both tell you to check it."},
        {"q": "The plan job stops with `Error acquiring the state lock` and `AccessDenied`. It uses a role that only reads. What do you do?",
         "options": ["Run its plan with `-lock=false`", "Give the role the right to write the state", "Type `terraform force-unlock`", "Delete the file with `.tflock`"],
         "answer": 0, "why": "No other run has the lock. The role may not write the lock file. A job that only plans can work without it, and the role stays small."},
        {"q": "The night job has the exit code 2. What occurred?",
         "options": ["The pass was not valid", "Terraform had an error in a file", "Terraform changed the cloud back", "The plan found a difference between the files and the cloud"],
         "answer": 3, "why": "With `-detailed-exitcode`, 0 means no changes, 1 means an error, and 2 means a difference. A plan never changes the cloud."},
        {"q": "You test a module with a mock provider. The test passes. What do you still not know?", "from": "d34",
         "options": ["If the names in the module are right", "If your role has the rights in the real cloud", "If the rule for an input works", "If the four switches say `true`"],
         "answer": 1, "why": "A mock provider says yes to each request. Rights, free names and limits show only when a real plan or apply runs."}],
    "terms": [
        {"term": "Bucket", "plain": "A store for files in Amazon S3, with a name."},
        {"term": "Block public access", "plain": "Four switches in front of a bucket. With all four on, no rule can open it for everybody."},
        {"term": "Credentials", "plain": "The proof of who you are, for example temporary keys after a sign-in."},
        {"term": "Remote state", "plain": "The state in one place that all computers of the team use."},
        {"term": "State lock", "plain": "A small file beside the state. It stops a second run."},
        {"term": "OIDC", "plain": "A way to sign in with a signed pass from another system, and with no stored key."},
        {"term": "Trust policy", "plain": "The part of a role that says who may borrow it."},
        {"term": "Security scan", "plain": "A program that reads your files and searches for known dangers."}],
    "commands": [
        {"cmd": "aws sts get-caller-identity", "what": "Show the account and the user of this terminal."},
        {"cmd": "terraform init -migrate-state", "what": "Copy the state to the place in the backend block."},
        {"cmd": "terraform plan -lock=false", "what": "Plan with a role that may only read."},
        {"cmd": "terraform plan -detailed-exitcode", "what": "Plan for a script: 0 is equal, 1 is an error, 2 is different."},
        {"cmd": "trivy config --severity HIGH,CRITICAL --exit-code 1 .", "what": "Scan the files, and fail for a high danger."},
        {"cmd": f"aws s3api get-public-access-block --bucket {B}", "what": "Show the four switches of one bucket."}],
    "explain_back": {
        "prompt": "A teammate says: \"All our buckets are in Terraform, and each change has a review. So nobody can open a bucket without us.\" What do you answer?",
        "answer": "A review sees only changes that go through the code. A person with rights can still change a bucket on the website of AWS, and Terraform does not see it until the next plan. So a job must run a plan each night and turn red when something is different. The plan also checks only what stands in the files: if no file has a policy, it does not see a policy by hand. So write the settings into the code, turn on the block for the full account, and give fewer people the right to change things by hand."},
    "interview": [
        {"q": "How does your pipeline sign in to AWS?",
         "a": "With OIDC. The job gets a signed pass from GitHub, and AWS compares it with the trust policy of a role. The policy names our repository and the environment. The job gets keys for one hour, and no key is stored. The plan has a role that only reads, and the apply has another one."},
        {"q": "Where do you keep the state, and why?",
         "a": "In a private S3 bucket with versions, encryption and the lock file of the S3 backend. All computers read the same state, and two runs cannot write at the same time. The versions bring an old state back after a fault. Few people can read it, because a state can have secrets."},
        {"q": "Somebody changed a production setting by hand. What do you do?",
         "a": "I run a plan and read what is different. If the change was a mistake, the next apply takes it back. If it was right, I write it into the code, so that the plan says no changes. Then I ask why the person went around the pipeline, and which right is too wide."},
        {"q": "What does a scan find that a plan does not?",
         "a": "A plan says what will change, and not if this is wise. A scan reads the files and knows dangerous settings, for example a public bucket. It needs no cloud, so it runs first. But it does not see the real cloud. For a change by hand, I need the plan."}],
    "deeper": {"minutes": 6, "body": """What must be true so that a stranger reads one file? In the real AWS, four things decide, and each one alone can say no:

| Place | It says no when |
|---|---|
| The block of the account | One of its switches forbids public rules |
| The block of the bucket | The same, for this bucket |
| The policy of the bucket | No rule allows it, or a rule denies it |
| The request | It has no key and no signed link, and no rule lets everybody in |

For three months, all four said yes in the story. The account had no block, the block of the bucket was off, and a policy let everybody read.

So where do you put your work? The block of the account is the strongest place. One person sets it one time, and it is right for each bucket. This includes a bucket that nobody told you about. An organization can set it for all its accounts.

But a block of the account has a price: no bucket in this account can be public, also not the pictures of the website. A usual answer is a second account for public things. A mistake there opens only files that are public already.

And the right to change the block? In the story, a person who wanted to help a customer had it. Ask which people need `s3:PutBucketPublicAccessBlock` and `s3:PutBucketPolicy`. In a team with a pipeline, this is one role, and perhaps two people for an emergency. All others read.

The customer still needs help with a download. A signed link does it: it opens one file, for five minutes in our example, and it changes no setting. The lesson [An AWS account with no stored key](#d13) shows the command."""},
    "sources": [
        {"title": "Amazon S3: block public access", "url": AWS + "AmazonS3/latest/userguide/access-control-block-public-access.html"},
        {"title": "Terraform: the backend s3", "url": TF + "language/backend/s3"},
        {"title": "GitHub: the fields of a pass (OIDC)", "url": GH + "reference/security/oidc"},
        {"title": "GitHub: OIDC in Amazon Web Services", "url": GH + "how-tos/secure-your-work/security-harden-deployments/oidc-in-aws"},
        {"title": "Terraform: plan and its exit codes", "url": TF + "cli/commands/plan"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d35.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

if __name__ == "__main__":
    out = ROOT / "content/lessons/d35.json"
    # each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
    for n in (3, 4, 5, 6, 7, 8):
        c = L["sections"][n - 1]["try"]["code"]; a = c["src"].split("\n"); k = int(a[0].startswith("cd "))
        a[k] = "source ../practice/env && " + ("" if len(a[k]) < 38 else "\\\n    ") + a[k]; c["src"] = "\n".join(a)
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "bucket"
    out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out.relative_to(ROOT))
