"""Lesson d81, "Rights in the cloud", one part for each chapter of the film. Run: python3 redo/brief/gen/d81.py

Each output comes from labs/invoice-counter with moto 5.2.7 (redo/brief/runs/d81: film, boxes, extra). What only the documentation says has its link and the words "from the documentation".
The film: videos/story/d81. The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d81_fig import TWO
LAB = ROOT.parent / "labs/invoice-counter"
f = lambda n: (LAB / n).read_text().rstrip()
IAM, S3 = "https://docs.aws.amazon.com/IAM/latest/UserGuide/", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/"
EVAL, LAST, GEN = IAM + "reference_policies_evaluation-logic.html", IAM + "access_policies_last-accessed.html", IAM + "access-analyzer-policy-generation.html"
TRAIL, VERS, E403 = S3 + "cloudtrail-logging-s3-info.html", S3 + "versioning-workflows.html", S3 + "troubleshoot-403-errors.html"
MOTO = "https://docs.getmoto.org/en/latest/docs/iam.html"

S0 = """Read the last line of the script first, because it is the one that deletes:

```bash count-invoices.sh:9
""" + f("count-invoices.sh") + """
```

Line 4 sets `LISTS`, and line 9 reads `LIST`. For Bash, these are two different names. The second one has no value, so nothing stands after the slash.

| Line 9 says | The command gets | It means |
|---|---|---|
| `"$BUCKET/$LISTS"` | `s3://bookshop-invoices/lists` | all files in the folder `lists` |
| `"$BUCKET/$LIST"` | `s3://bookshop-invoices/` | all files in the bucket |

The option `--recursive` makes the difference so large. It means: take each file whose name begins with this text. Each name begins with an empty text.

The option `--only-show-errors` hides the names of the files that go. So the output of the bad night is one line, `invoices: 12`, and it looks like each other night.

A bucket has no real folders. The name of a file is one long text, for example `invoices/2025-01.txt`, and `lists/` is only the first part of a name. This lesson says *folder*, because the website of AWS shows it so."""

S1 = """Write a right as a sentence before you write it as JSON. Use four parts: who, may or may not, do what, with which thing.

| Sentence | Which part is missing? |
|---|---|
| The role counter may delete each file in `lists` | none |
| The role counter may delete | with which thing |
| Files in `lists` may be deleted | who |
| The role counter works with the bucket `bookshop-invoices` | do what |

The last sentence is the usual one in a real team. "The script works with this bucket" sounds complete, and then somebody writes a star.

The *who* does not stand in the policy of a role. You give the text to the role, and so it is about this role. The lesson [An AWS account with no stored key](#d13) showed a second file for the same role, the trust policy. It has a *who* in it, with the name `Principal`. The two files answer different questions, as the figure shows."""

S2 = """Read a policy from the inside to the outside: first one statement, then the list around it.

```json one-sentence.json:5,6,7
""" + f("one-sentence.json") + """
```

| Line | It says | In the sentence |
|---|---|---|
| `Effect` | `Allow` or `Deny` | may, or may not |
| `Action` | one word of AWS, or a list of them | do what |
| `Resource` | one full name, or a list of them | with which thing |
| `Condition` | one more test (you do not need it) | only if ... |

`Version` is the version of the policy language. Leave `2012-10-17` as it is, because AWS knows only two dates: this one, and an old one from 2008. When we wrote the date of today, moto (the stand-in for AWS in the next part) answered `MalformedPolicyDocument`, and the role kept its old policy.

The action comes first. The part before the colon is the service, and the part after it is what to do. For files in a bucket, you need these most:

| Action | It permits | Its resource |
|---|---|---|
| `s3:ListBucket` | see the names of the files | the bucket |
| `s3:GetObject` | read a file | the files |
| `s3:PutObject` | write a file, also over an old one | the files |
| `s3:DeleteObject` | delete a file | the files |

The resource comes next. The bucket and its files have two different names, and the difference is only the end:

| Resource | It means |
|---|---|
| `arn:aws:s3:::bookshop-invoices` | the bucket itself |
| `arn:aws:s3:::bookshop-invoices/lists/*` | the files in `lists` |
| `arn:aws:s3:::bookshop-invoices/*` | each file in the bucket |
| `*` | each thing in the account |

If you give an action the wrong form, no error comes when you save the policy. The request gets `AccessDenied` later. We tried both ways with moto: `s3:ListBucket` with `/*` at the end, and `s3:DeleteObject` with only the bucket. Both were refused."""

S3_ = """Before you test a right, make sure that no real thing can break. Here, moto plays AWS on your laptop. The line `source practice/env` sends the commands of this terminal to it.

Without a policy, the answer is no:

```text
$ aws s3 ls s3://bookshop-invoices/invoices/ --profile counter
aws: [ERROR]: An error occurred (AccessDenied) when calling
the ListObjectsV2 operation: Access Denied
```

Why no, and not yes? A yes that you forget gives an error, and you see it on the same day. A no that you forget is silent, like the rights of this script: they were too wide from the first day, and no error came. So the cloud starts with no.

Look at the name of the operation: `ListObjectsV2`. The right for it has a different name, `s3:ListBucket`. For most requests the two names are equal, but not for this one. Three pairs to remember:

| The answer names | The action in the policy |
|---|---|
| `ListObjectsV2` | `s3:ListBucket` |
| `HeadObject` | `s3:GetObject` |
| `DeleteObject` | `s3:DeleteObject` |

moto says only `Access Denied` for a file. The real AWS gives the reason too, when the role and the bucket are in the same account. This text is from its documentation, with our names, and `...` stands for the long parts:

```text
User: ...:assumed-role/counter/...
is not authorized to perform:
s3:DeleteObject
on resource: "arn:aws:s3:::..."
because no identity-based policy
allows the s3:DeleteObject action
```

An *identity-based policy* is the kind of this lesson: a policy on a role or a user. Read the end first:

| The end says | What it means |
|---|---|
| `because no ... policy allows` | No sentence fits. A yes is missing |
| `with an explicit deny in ...` | Somebody wrote a no. One more yes does not help |"""

S4 = """Write a no only for a thing that must never occur. Here it is the delete of an invoice:

```json guard.json:5
""" + f("guard.json") + """
```

We gave the role this policy together with the two stars, and made three requests:

| Request | A yes fits | A no fits | Answer |
|---|---|---|---|
| Delete an invoice | yes | yes | no |
| Delete the list | yes | no | yes |
| Show the users | yes | no | yes |

The last line shows why a no is not the cure. The role still sees the users, and it can do each other thing.

The order in the file does not matter, and the order of the files does not matter. AWS reads all policies that belong to the request, and looks for a no first. A no wins, because it closes a thing on purpose. So the next star, in any policy, cannot open it again.

A role can have more than one policy, and a bucket can have a policy of its own, the *bucket policy*. In one account, a yes in one of these two places is enough for most things. So look at the bucket too, before you say that a role cannot reach it. A company can also set limits for a full account. The lesson [Many accounts, one set of rules](#d83) builds them up."""

S5 = """Let the program run one normal time, and write down each request. This is one normal night in the log of moto:

```text
$ ./requests.sh
200 GET    ?prefix=invoices/
200 PUT    /lists/names.txt
200 GET    ?prefix=lists/
204 DELETE /lists/names.txt
```

`requests.sh` leaves out the name of the bucket. The first number is the status: 200 means good, and 204 means good, with an empty answer. A `prefix` is the text with which the names begin. In the third line, the delete command first asks for the names, because of `--recursive`. So a script that only deletes still needs `s3:ListBucket`.

In a real account, you find the use in two places:

| Place | It shows | It does not show |
|---|---|---|
| CloudTrail, with data events on | each request for a file, with its role | what came before you switched it on |
| Last accessed, on the page of the role | the last use of each service, for at least 400 days | which file action was used |

Three facts from the documentation change how you read them:

- CloudTrail does not write data events by default, and they cost extra. A list of files is a data event too.
- Last accessed also counts a refused request. So a day in this list does not prove that the request worked.
- A use needs up to four hours until you see it in last accessed.

AWS can also write a first draft from the log: *policy generation* of IAM Access Analyzer looks at up to 90 days. But it does not see the data events of S3. For our script, it cannot name the three actions."""

S6 = """Write one line for each request of the log, and then join the lines with the same resource:

| Request | Action | Thing |
|---|---|---|
| Names of the invoices, names of the lists | `s3:ListBucket` | the bucket |
| Write the list | `s3:PutObject` | files in `lists/` |
| Delete the list | `s3:DeleteObject` | files in `lists/` |

Three lines become two statements:

```json counter.json:6,7,11,12
""" + f("counter.json") + """
```

Then test three things, in this order:

1. The good night. The normal script must work, with exit code 0. If not, a sentence is missing.
2. A thing that the role must not do. Here it is `aws iam list-users`. The answer must be `AccessDenied`.
3. The fault that you fear. Here it is the script with the wrong letter.

```text
$ ./count-invoices.sh
invoices: 12
delete failed: s3://bookshop-invoices/invoices/2025-01.txt ...
... and 11 more lines
$ echo $?
1
```

The twelve lines come in a different order each time, because the command deletes some files at the same time.

The names of the invoices are still open to the role, because `s3:ListBucket` counts for the full bucket. "One step deeper" makes this smaller.

On the real AWS, a new policy does not work in the same second everywhere. The documentation says that a change takes time to reach all computers of AWS, and it gives no number. So wait a little, and try again, before you search for a fault."""

S7 = """Put a second wall only around the things that you cannot make again. For Bookshop, these are the invoices.

| Wall | It stops | It does not stop |
|---|---|---|
| Strict mode, `set -u` | a name with no value | a wrong name that has a value |
| The short policy | each request that no sentence permits | a fault inside `lists/` |
| The guard, a written no | a delete, also with two stars | a person who can change the policies |
| Versions in the bucket | the loss after a normal delete | a delete of the old versions |

With versions, a delete puts a *delete marker* on the file: a mark that says deleted. The file is below it, and `bring-back.sh` removes the marks. A role with two stars can also delete the old versions. This needs a different request, and our script does not send it. On the real AWS, wait 15 minutes after you switch on versions, before you write or delete files. The documentation asks for this, because the change needs time.

**A condition** is one more test in a statement. This is from the documentation, because moto does not test it. We tried an address that was false, and moto still said yes.

```json
"Condition": {
  "IpAddress": { "aws:SourceIp": "203.0.113.7/32" }
}
```

It means: this statement counts only if the request comes from this public address.

Not every role needs this work today. Begin where the damage is large:

| Your role | What to do |
|---|---|
| Can delete, or reads data of customers | Cut it first |
| Runs alone at night | Cut it, and let its errors reach a person |
| Has many jobs, and nobody knows them all | Look at 90 days, take away one service at a time |
| Works in an empty test account | Leave it wide for the day, then delete it |"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("An empty name in a command", 3,
    ["Open the folder `labs/invoice-counter` in the terminal. The commands of this box only print a text. They delete nothing.",
     "Run the first two lines of the box. The second line prints the order with the right name.",
     "Run the third line. Look at the end of the text.",
     "Run the last line. It shows each line of the script that has one of the two names."],
    "First `delete all in bookshop-invoices/lists`, then `delete all in bookshop-invoices/`. In the script, lines 4 and 7 have `LISTS`, and line 9 has `LIST`.",
    "LISTS=lists\necho \"delete all in bookshop-invoices/$LISTS\"\necho \"delete all in bookshop-invoices/$LIST\"\ngrep -n LIST count-invoices.sh")
T1 = step("From a file back to a sentence", 5,
    ["You need jq, the tool that reads JSON. Run the first line of the box. It shows the policy that the script had in the bad night.",
     "Write it on paper as one English sentence with four parts.",
     "Run the second line, and do the same for each of its two statements.",
     "Run the last line. Say who may take the role."],
    "The role counter may do everything with everything. Then: it may list this bucket, and it may write and delete each file in `lists`. The user `victor` may take the role.",
    "jq -c '.Statement[]' all.json\njq -c '.Statement[]' counter.json\njq -c '.Statement[].Principal' trust.json")
T2 = step("Which files does this name take?", 4,
    ["Run the first line of the box. It shows only the end of the resource.",
     "Say for each of these three files if the name fits: `lists/names.txt`, `lists/old/names.txt`, `invoices/2025-01.txt`.",
     "Run the last three lines. The shell has the same star in `case`, so it can check your answer."],
    "The resource ends with `/lists/*`. The first two files fit, and the invoice does not. The star also takes a slash, so a folder in the folder is inside too.",
    "jq -r '.Statement[0].Resource' one-sentence.json\nfits() { case $1 in lists/*) echo \"yes $1\";; *) echo \"no  $1\";; esac; }\nfits lists/names.txt; fits lists/old/names.txt\nfits invoices/2025-01.txt")
T3 = step("The bad night, and an empty paper", 8,
    ["You need uv, curl and version 2 of the AWS command line. Run the first two lines of the box. They start moto and connect this terminal to it.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the next line. The answer must end with `user/victor`. If not, stop here.",
     "Run the next two lines. They are the bad night, and the look into the bucket after it.",
     "Fill the bucket again. Then take the policy away from the role, and ask for the names.",
     "Give the role one sentence with the next command. Then ask again with the last line."],
    "`invoices: 12`, and then a bucket with 0 files. With no policy: `AccessDenied`. With one sentence: `12`.",
    "./practice.sh\nsource practice/env\naws sts get-caller-identity --query Arn --output text\n./count-invoices.sh\naws s3 ls s3://bookshop-invoices --recursive | wc -l\n./fill.sh\n"
    "aws iam delete-role-policy --role-name counter \\\n    --policy-name counter\naws s3 ls s3://bookshop-invoices/invoices/ --profile counter\n"
    "aws iam put-role-policy --role-name counter \\\n    --policy-name counter --policy-document file://list-only.json\naws s3 ls s3://bookshop-invoices/invoices/ --profile counter | wc -l")
T4 = step("A yes and a no for the same request", 6,
    ["Use the terminal of the last box. Run the first two commands. The role now has a yes for everything, and a no for the delete of an invoice.",
     "Before the third command, say the answer. Then run it.",
     "Run the next command. It asks for the users, and no sentence says no to it.",
     "Run the last command. It takes the no away."],
    "The delete gives `AccessDenied`. The list of users gives `victor`.",
    "aws iam put-role-policy --role-name counter \\\n    --policy-name counter --policy-document file://all.json\n"
    "aws iam put-role-policy --role-name counter \\\n    --policy-name guard --policy-document file://guard.json\n"
    "aws s3 rm s3://bookshop-invoices/invoices/2025-01.txt \\\n    --profile counter\n"
    "aws iam list-users --profile counter \\\n    --query 'Users[].UserName' --output text\n"
    "aws iam delete-role-policy --role-name counter \\\n    --policy-name guard")
T5 = step("Read the use from the log", 5,
    ["Run the first two lines of the box. The log is empty, and then the good script runs one time.",
     "Run the third line. Write the action of AWS beside each line of the log.",
     "Run the last two commands: one more request, and the log again. Which action is this one?"],
    "Four lines: list, put, list, delete. Then more lines: the last one is a `GET` for `invoices/2025-01.txt`. Somebody read an invoice, so this is `s3:GetObject`. Its status 206 is good too: the command asks for a file in parts.",
    "./requests.sh new\n./count-last-week.sh\n./requests.sh\naws s3 cp s3://bookshop-invoices/invoices/2025-01.txt - \\\n    --profile counter\n./requests.sh")
T6 = step("Three rights, and the same wrong letter", 7,
    ["Run the first command of the box. It gives the role the short policy.",
     "Run the next two lines. The good script must still work.",
     "Run the next command. The role must not see the users.",
     "Run the script with the wrong letter, and then the line with `echo $?`, before each other command.",
     "Run the last line. It counts the files in the bucket."],
    "The good script says `invoices: 12` and `0`. The users: `AccessDenied`. The wrong letter: twelve lines `delete failed`, and the exit code `1`. In the bucket are still 12 files.",
    "aws iam put-role-policy --role-name counter \\\n    --policy-name counter --policy-document file://counter.json\n"
    "./count-last-week.sh\necho $?\naws iam list-users --profile counter\n./count-invoices.sh\necho $?\naws s3 ls s3://bookshop-invoices --recursive | wc -l")
T7 = step("A delete that destroys nothing", 7,
    ["Run the first two commands of the box. The bucket keeps old versions now, and the role gets all rights again.",
     "Run the script with the wrong letter, and count the files.",
     "Run `./bring-back.sh`.",
     "Run the next command. It gives the role the short policy again. Then the last line shows what strict mode says to the wrong letter."],
    "`0` files, and then `invoices in the bucket: 12`. Strict mode: `line 9: LIST: unbound variable`.",
    "aws s3api put-bucket-versioning --bucket bookshop-invoices \\\n    --versioning-configuration Status=Enabled\n"
    "aws iam put-role-policy --role-name counter \\\n    --policy-name counter --policy-document file://all.json\n"
    "./count-invoices.sh\naws s3 ls s3://bookshop-invoices --recursive | wc -l\n./bring-back.sh\n"
    "aws iam put-role-policy --role-name counter \\\n    --policy-name counter --policy-document file://counter.json\nbash -u count-invoices.sh")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact words and the files."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "One letter and all rights", "steps": [1, 4], "still": "3.96", "body": S0, "try": T0, "no_figure": "Two forms of one line are a table.",
     "q": "How can one wrong letter delete a full bucket?",
     "next": "What must stand in a right, so that it permits one thing and no other?",
     "refs": [doc("AWS command line: s3 rm", "https://docs.aws.amazon.com/cli/latest/reference/s3/rm.html")]},
    {"h": "A right is one sentence", "steps": [5, 8], "still": "8.96", "body": S1, "figure": TWO, "try": T1,
     "q": "What must stand in a right, so that it permits one thing and no other?",
     "next": "How does this sentence look in a file that AWS can read?",
     "refs": [doc("IAM: Policies and permissions", IAM + "access_policies.html")]},
    {"h": "The sentence as JSON", "steps": [9, 13], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does this sentence look in a file that AWS can read?",
     "next": "What does the cloud say when no sentence fits?",
     "refs": [doc("IAM: The element Resource", IAM + "reference_policies_elements_resource.html"), doc("IAM: The element Version", IAM + "reference_policies_elements_version.html")]},
    {"h": "No sentence means no", "steps": [14, 17], "still": "16.96", "body": S3_, "try": T3, "no_figure": "The answers are text, and the reader learns to read this text.",
     "q": "What does the cloud say when no sentence fits?",
     "next": "And what does it say when two sentences fit, a yes and a no?",
     "refs": [doc("moto: rights as in IAM", MOTO), doc("Amazon S3: Access denied errors", E403)]},
    {"h": "A no wins against a yes", "steps": [18, 20], "still": "19.96", "body": S4, "try": T4, "no_figure": "The film shows the two questions as a way. Three requests with the same columns are a table.",
     "q": "What does the cloud say when two sentences fit, a yes and a no?",
     "next": "Which rights does the job need, if you do not want to guess?",
     "refs": [doc("IAM: How AWS decides", EVAL)]},
    {"h": "What the role used", "steps": [21, 23], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Which rights does the job need, if you do not want to guess?",
     "next": "How do four lines of a log become a policy?",
     "refs": [doc("Amazon S3: Events in CloudTrail", TRAIL), doc("IAM: Last accessed information", LAST), doc("IAM Access Analyzer: Policy generation", GEN)]},
    {"h": "From the log to a short policy", "steps": [24, 26], "still": "25.96", "body": S6, "try": T6, "no_figure": "Three rows with the same columns are a table, and the file is the result.",
     "q": "How do four lines of a log become a policy?",
     "next": "What helps when somebody gives the stars back next year?",
     "refs": [doc("IAM: Security best practices", IAM + "best-practices.html"), doc("IAM: Changes are not always visible at once", IAM + "troubleshoot.html")]},
    {"h": "A second wall, and where to begin", "steps": [27, 32], "still": "28.96", "body": S7, "try": T7, "no_figure": "Four walls with the same two questions are a table.",
     "q": "What helps when somebody gives the stars back next year?",
     "next": "The role has few rights now. But who repairs, copies and updates the database behind the shop? The lesson [A database that the cloud runs](#d79) looks at this.",
     "refs": [doc("Amazon S3: How versions work", VERS), doc("IAM: The element Condition", IAM + "reference_policies_elements_condition.html")]},
]

L = {
    "id": "d81", "format": 2, "title": "Rights in the cloud", "minutes": 75, "film": "d81-concept", "terminal": {"dir": "invoice-counter", "branch": ""},
    "lead": "A small script of Bookshop counts invoices each night. One letter is missing in it, and in the morning the invoices of a year are gone. The letter is a small fault. The rights of the script made it large.",
    "goal": "By the end, you can read a policy line by line, and say what the cloud answers to a request. You can also cut the rights of a role to the actions that its program used.",
    "before": [
        {"id": "d13", "idea": "A role is a name with rights, and with no password and no stored key. A bucket is a store for files."},
        {"id": "d07", "idea": "In a script, a variable with no value is an empty text. Strict mode stops the script there."},
        {"id": "d35", "idea": "A program takes a role, and gets temporary keys for it."}],
    "warmup": {
        "q": "A role has a policy with one sentence: it may read each file in the folder `reports`. The program now tries to delete a file in `reports`. What does the cloud answer?",
        "options": ["Yes, because the program may use this folder", "No, because no sentence says that it may delete", "It asks the owner of the account", "Yes, because no sentence says that it may not delete"],
        "answer": 1,
        "why": "To read and to delete are two different actions. No sentence permits the delete, and that is enough for a no. Nobody must write \"may not delete\"."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a policy with a prescription from a doctor. The paper says who gets which medicine, how much, and until when. What is not on the paper, the patient does not get. The picture stops at one place: a pharmacist who sees \"everything, with no end\" calls the doctor. The cloud asks nobody. It obeys each line, also a line with two stars.",
    "in_your_world": "You meet this when an app on your phone wants to see all your photos to change one picture. You meet it at work when a new colleague gets \"the same rights as Tom\". You meet it with the key of a pipeline that publishes one package and can delete the full repository. Ask the same question each time: which one thing does it need to do?",
    "mistake": "The usual mistake is to answer `AccessDenied` with a star: \"Give it `s3:*`, then it works.\" It works, and the next error never comes. But the answer already names the one missing action and the one thing. Write this one sentence, and keep the rest closed.",
    "compare": {
        "title": "Three ways to give a script its rights",
        "head": ["Question", "Two stars", "Stars and a guard", "The short policy"],
        "rows": [["How long does it take?", "One minute", "Five minutes", "One normal night, and an hour"],
                 ["What can a wrong letter delete?", "Each file", "Each file that is not in the guard", "The files in `lists`"],
                 ["What happens with a new, forgotten job?", "It works, and nobody knows", "It works, and nobody knows", "It is refused, and you see its name"],
                 ["When is it right?", "One day in an empty test account", "As a second wall", "Each program that runs alone"]],
        "note": "The times are examples for a small script. A role with many jobs needs weeks, because you must see a full month and a full quarter."},
    "worked": {
        "title": "What does the cloud answer?",
        "steps": [
            {"say": "A role has these two statements, and the program wants to delete `invoices/2025-03.txt`.",
             "code": "Allow  s3:*\n  on   bookshop-invoices/*\nDeny   s3:DeleteObject\n  on   bookshop-invoices/invoices/*", "lang": "text"},
            {"say": "First question: does a sentence say no? Action: `s3:DeleteObject`, equal. Thing: `invoices/2025-03.txt` fits `invoices/*`. So yes, the second statement says no. The answer is no, and the check is over."},
            {"say": "Now the same role wants to read this file: `s3:GetObject`. The no is only for the delete, so it does not fit. Second question: `s3:*` takes each action for files, and `bookshop-invoices/*` takes this file. The answer is yes."},
            {"say": "Now it wants the names of all files: `s3:ListBucket`. The thing is the bucket itself, `bookshop-invoices`, with no slash. The first statement has `bookshop-invoices/*`, so it fits only files."},
            {"say": "No sentence says no, and no sentence says yes. The answer is no. This surprises many people: a star at the action does not help when the thing is wrong."}]},
    "lab": {
        "title": "Rights for a second program", "minutes": 25,
        "files": ["labs/invoice-counter/new-role.sh", "labs/invoice-counter/counter.json", "labs/invoice-counter/requests.sh"],
        "run": "source practice/env && ./new-role.sh mailer",
        "steps": ["If moto does not run any more, start it: `./practice.sh`, then `source practice/env`. Then run the command above. It makes a second role, `mailer`, with no rights.",
                  "This role belongs to a program that sends invoices to customers. It looks for the names of the invoices, and reads each file. It writes nothing, and it deletes nothing.",
                  "Write the two English sentences on paper, and then the file `mailer.json`. Give it to the role: `aws iam put-role-policy --role-name mailer --policy-name mailer --policy-document file://mailer.json`",
                  "Test the job with `--profile mailer`: list `s3://bookshop-invoices/invoices/`, and read one file with `aws s3 cp s3://bookshop-invoices/invoices/2025-01.txt - --profile mailer`.",
                  "Test two things that the role must not do: delete this file, and list the users."],
        "hints": ["Copy `counter.json`. The first statement can stay as it is.",
                  "To read a file is the action `s3:GetObject`. Its thing is the files in `invoices`, and not the bucket.",
                  "If the read says `HeadObject ... Forbidden`, the sentence for `s3:GetObject` is missing or has a wrong resource."],
        "done_when": "The list shows 12 names, and the read shows `Bookshop, invoices of month 01`. The delete and the list of users give `AccessDenied`. At the end, delete `mailer.json`, and stop moto with `./practice.sh stop`."},
    "drill": {
        "title": "Three requests on paper", "minutes": 5,
        "prompt": "Close this page. A role has two statements. First: Allow, `s3:GetObject`, on `arn:aws:s3:::photos/*`. Second: Deny, `s3:GetObject`, on `arn:aws:s3:::photos/private/*`. Write the answer and the reason for three requests: read `photos/cat.jpg`, read `photos/private/pass.jpg`, delete `photos/cat.jpg`.",
        "answer": {"lang": "md", "src": "1. Read `cat.jpg`: yes. No sentence says no, and the first one says yes.\n2. Read `private/pass.jpg`: no. Both sentences fit, and the no wins.\n3. Delete `cat.jpg`: no. No sentence has the action `s3:DeleteObject`, and what no sentence permits is closed."}},
    "recap": ["A right is one sentence: who, may or may not, do what, with which thing.",
              "A statement is this sentence as JSON: `Effect`, `Action`, `Resource`. A policy is a list of statements.",
              "What no sentence permits, the cloud refuses. A written no wins against each yes.",
              "A star alone takes everything, and the cloud never asks if you mean it.",
              "Take the rights from the log of a normal run, and not from a guess.",
              "Test the good run, and test also what the role must not do."],
    "quiz": [
        {"q": "`Action` is `s3:DeleteObject`, and `Resource` is `arn:aws:s3:::photos`. The program wants to delete `photos/cat.jpg`. What happens?",
         "options": ["The file goes, because it is in this bucket", "The bucket goes", "Access denied, because this resource is the bucket and not its files", "The command to save the policy gives an error"], "answer": 2,
         "why": "A delete is an order for a file, and the name of a file has a slash after the bucket. The policy is a correct text, so you see the mistake only at the request."},
        {"q": "The answer of AWS ends with: `with an explicit deny in an identity-based policy`. You add one more Allow for this action. What changes?",
         "options": ["Nothing, because a written no wins", "The request works", "It works after ten seconds", "Only the root user can use it"], "answer": 0,
         "why": "AWS looks for a no first. As long as the Deny fits the request, no Allow can open it. Look for the policy with the Deny, and ask why it is there."},
        {"q": "The page of a role shows the last use of S3: yesterday. What do you know now?",
         "options": ["The role deleted a file yesterday", "The role read a file yesterday", "The role needs `s3:*`", "The role sent a request to S3 yesterday, but not which one for files"], "answer": 3,
         "why": "For files, this page knows only the service. The request can even be a refused one. The data events in CloudTrail show the action and the file."},
        {"q": "You looked at one week, and cut a role to what it used. What is the danger?",
         "options": ["The policy is now too long", "A job at the end of the month did not run in these days, and it gets refused", "The role can no longer take temporary keys", "AWS deletes the role after 90 days"], "answer": 1,
         "why": "You see only the jobs that ran in your window. Look at 90 days, also at the end of a quarter, and keep the old policy in Git."},
        {"q": "Who may take the role, and what may the role do? In which files do the two answers stand?", "from": "d13",
         "options": ["Both stand in the policy of the role", "Both stand in the trust policy", "Who: in the trust policy. What: in the policy of the role", "Who: in the bucket. What: in the trust policy"], "answer": 2,
         "why": "The trust policy has a `Principal`, the who. The policy of the role has no who, because you give it to one role."}],
    "terms": [
        {"term": "Policy", "plain": "A JSON file with one or more statements. It says what a role or a user may do."},
        {"term": "Statement", "plain": "One sentence about a right: may or may not, do what, with which thing."},
        {"term": "Action", "plain": "One word for a kind of request, for example `s3:DeleteObject`: the service, a colon, what to do."},
        {"term": "Resource", "plain": "In a policy: the full name (ARN) of the thing. A star at the end takes each name that begins so."},
        {"term": "Condition", "plain": "One more test in a statement. If it is false, the statement does not count."},
        {"term": "Explicit deny", "plain": "A statement with `Deny`: a written no. It wins against each yes."},
        {"term": "Last accessed information", "plain": "A list of AWS: when a role last used each service."},
        {"term": "Least privilege", "plain": "The rule that a program gets the rights that its job needs, and no others."}],
    "commands": [
        {"cmd": "aws iam put-role-policy --role-name counter --policy-name counter --policy-document file://counter.json", "what": "Give a role this policy. The same name replaces the old one."},
        {"cmd": "aws iam get-role-policy --role-name counter --policy-name counter", "what": "Read a policy of a role."},
        {"cmd": "aws iam list-role-policies --role-name counter", "what": "Show the names of its own policies."},
        {"cmd": "aws iam delete-role-policy --role-name counter --policy-name guard", "what": "Take one policy away."},
        {"cmd": "aws s3 ls s3://bookshop-invoices --profile counter", "what": "Ask as this role."},
        {"cmd": "bash -u count-invoices.sh", "what": "Run a script that stops at a name with no value."}],
    "explain_back": {
        "prompt": "A colleague says: \"Our script never deletes invoices, so it does not matter that its role can do it.\" Answer in four sentences.",
        "answer": "The role does not know what the script wants, it only sees the request. One empty variable is enough, and the script asks for a delete of the full bucket. With all rights, the cloud says yes, and the script ends with exit code 0. With three rights, the same request is refused, the job is red, and each invoice is still there."},
    "interview": [
        {"q": "How does AWS decide about a request?",
         "a": "It starts with no. Then it reads all policies that belong to the request. If one statement with Deny fits, the answer is no. If not, it needs a statement with Allow that fits the action, the resource and the condition. In a company, limits for the account can also say no."},
        {"q": "How do you cut a role that has all rights and is in use?",
         "a": "I look at the last accessed information, and take away the services with no use. For the others, I read CloudTrail, with data events where I need single files, for about 90 days. I write the policy with exact resources, keep the old one in Git, change one service at a time and watch for AccessDenied. A refused request shows me a job that I did not know."},
        {"q": "What is the difference between an implicit and an explicit deny?",
         "a": "Implicit means that no statement permits the request, so the answer is no. One Allow changes this. Explicit means that a statement with Deny fits. No Allow can change this, I must change the Deny itself."},
        {"q": "Why do ListBucket and GetObject need different resources?",
         "a": "ListBucket is a question to the bucket, so its resource is the ARN of the bucket. GetObject is a request for one file, so its resource is the bucket, a slash and the name of the file, often with a star. If you mix them, you get AccessDenied, and the policy itself shows no error."}],
    "deeper": {"minutes": 6, "body": """The short policy still shows the names of all files, because `s3:ListBucket` counts for the full bucket. Can you make it smaller? With a condition you can. The documentation of Amazon S3 has a test for the beginning of the name, `s3:prefix`:

```json
{
  "Effect": "Allow",
  "Action": "s3:ListBucket",
  "Resource": "arn:aws:s3:::bookshop-invoices",
  "Condition": {
    "StringLike": { "s3:prefix": ["invoices/*", "lists/*"] }
  }
}
```

It means: the role may ask for names, but only for names that begin with `invoices/` or `lists/`.

Think about the wrong letter with this policy. The script asks for all names in the bucket, with an empty beginning. No sentence permits this question. So the script stops one step earlier: it gets no names, and it sends no delete at all. We did not test this, because moto does not test conditions.

Is it worth it? For this bucket, the names say only the month. If a name shows a customer, the list itself is a secret, and then this condition is worth its five lines.

A second small star can hide in the action. `s3:Delete*` looks shorter than two names. But it also takes `s3:DeleteBucket` and `s3:DeleteObjectVersion`, and each new action that begins so. With versions in the bucket, `s3:DeleteObjectVersion` is the one that destroys an old file. So write the full names, at least for each action that deletes."""},
    "sources": [
        {"title": "IAM: Policy evaluation logic", "url": EVAL},
        {"title": "IAM: Refine permissions with last accessed information", "url": LAST},
        {"title": "Amazon S3: Events in CloudTrail", "url": TRAIL},
        {"title": "Amazon S3: How versions work", "url": VERS},
        {"title": "moto: rights as in IAM", "url": MOTO}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d81.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d81.json"
# each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
for n in (5, 6, 7, 8):
    c = L["sections"][n - 1]["try"]["code"]; a, b = c["src"].split("\n", 1)
    c["src"] = "source practice/env && " + ("" if len(a) < 42 else "\\\n    ") + a + "\n" + b
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "invoice-counter"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
