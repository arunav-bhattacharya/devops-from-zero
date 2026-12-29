"""Lesson d13, "An AWS account with no stored key", one part for each chapter of the film. Run: python3 redo/brief/gen/d13.py

Each terminal output comes from a run on the test Mac of labs/practice-desk-access against moto 5.2.7, a local program that answers like AWS (redo/brief/runs/d13).
No AWS account and no call to AWS. Each fact about AWS comes from its documentation, opened in December 2026 (docs/stories/notes/d13.md).
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d13_fig import F5
LAB = ROOT.parent / "labs/practice-desk-access"
code = lambda name: (LAB / name).read_text().rstrip()
AWS = "https://docs.aws.amazon.com/"
CLI = AWS + "cli/latest/userguide/"
IAM = AWS + "IAM/latest/UserGuide/"
S3D = AWS + "AmazonS3/latest/userguide/"

S0 = """Delete a leaked key before you do all other things. A new place for the script does not help, because copies of the key still work.

Do these steps in this order:

| Step | Where | Why |
|---|---|---|
| 1. Delete the key | IAM, the user, "Security credentials" | Each copy of it stops |
| 2. Look for servers in all regions | AWS Global View, or the script below | They cost money each hour |
| 3. Look for new users, keys and roles | IAM | They are a second way in |
| 4. Write to AWS Support | Support Center | Ask about the bill, and tell them what you did |

If other programs use the same key, make it inactive first. This stops it too, and you can turn it on again. The part "One step deeper" has the commands.

This is the script for step 2. It asks each region for its servers:

```bash servers-everywhere.sh:6
""" + code("servers-everywhere.sh") + """
```

AWS looks for leaked keys too. When it finds one, it can put the policy `AWSCompromisedKeyQuarantineV3` on the user of the key. This policy refuses some actions, for example the start of a server. It does not delete the key, and it does not stop the servers that run already. So do not wait for it.

How fast are strangers? In a study of 2024, a security company put keys on public pages. On GitHub and Docker Hub, strangers used them within minutes. On Pastebin, they needed hours.

You need no account for the boxes of this lesson. The script `practice.sh` starts moto, a free program that answers like AWS on your computer. It has one user, kate, and it checks each call against the policies."""

S0 += """

Why does AWS not see the thief? Look at what a signature is here. The script mixes the request with the secret, and a small calculation gives a number:

```text
$ printf 'List the files' | openssl dgst -sha256 -hmac 'practice-secret'
SHA2-256(stdin)= def23a3c...99fb570b8
$ printf 'Start a server' | openssl dgst -sha256 -hmac 'practice-secret'
SHA2-256(stdin)= 0c79af9b...3ce988da2334
```

AWS has a copy of the secret, so it calculates the same number and compares. An equal number proves two things: the sender has the secret, and nobody changed the request. It does not prove who the sender is. The real calculation of AWS has more steps, but the idea is the same. An SSH key works in a different way: there, the server has only the public part, and never the secret."""

S1 = """Make the account safe on the first day, in this order. You do this on the website of AWS, the console.

1. Open the account, and choose the Free plan if you only learn. It makes no charges. The account closes after six months, or earlier when its credits are used up. With the paid plan, each server, address and file can cost money, so delete them after each test.
2. Sign in as root, and register two second proofs: a passkey on your laptop, and one more device. AWS permits eight.
3. Look at the security page of root. It must show no access key.
4. Make a budget: Billing, then Budgets, then the template "Monthly cost budget". Write 5 dollars and your email address.
5. Make a user in IAM for your daily work, with a password and a second proof. Then sign out, and use only this user.

AWS has two ways for people to sign in, and they are for different cases:

| | IAM user | IAM Identity Center |
|---|---|---|
| For | One person, one account to learn | A team with some accounts |
| Password | In this account | The sign-in of the company |
| In the terminal | `aws login` | `aws sso login` |
| Note | Simple | It needs AWS Organizations, and this changes the Free plan to the paid plan |

Which rights does the daily user get? In an account for tests, `AdministratorAccess` is acceptable. Then the user can do all that the lesson needs. In an account with customers, start with few rights. A user without all rights also needs the policy `SignInLocalDevelopmentAccess`, or `aws login` refuses.

Keep the phone number of the account correct too. You need it when you lose all second proofs."""

S2 = """Sign in with `aws login`, and then ask who you are. You need version 2.32.0 of the command line, or a newer one.

```bash
$ aws login --profile learn
$ export AWS_PROFILE=learn
$ aws sts get-caller-identity
```

STS is short for Security Token Service, the part of AWS that gives out temporary keys. The answer has an ARN, an Amazon Resource Name. This is the full name of one thing in AWS:

```text
arn:aws:iam::123456789012:user/kate
```

Read it from the left to the right: AWS, the service `iam`, the number of the account, and the user `kate`. Between `iam` and the number is an empty place for the region, because a user belongs to no region.

On a computer with no browser, `aws login --remote` prints an address. You open it on a different device, and type the code back.

After the sign-in, the settings have no key, only the name of the session:

```ini .aws/config:2
[profile learn]
login_session = arn:aws:iam::123456789012:user/kate
region = eu-central-1
```

The temporary keys are in the folder `~/.aws/login/cache`. The command line gets new ones when it needs them, about each 15 minutes. After 12 hours at most, you sign in again.

Now the important question: when more than one key is there, which one wins? The command line takes the first place that has a key:

| Place | Example |
|---|---|
| 1. The environment | `AWS_ACCESS_KEY_ID` |
| 2. A role in the profile | `role_arn` in `~/.aws/config` |
| 3. The company sign-in | `sso_session` in `~/.aws/config` |
| 4. The credentials file | A key in `~/.aws/credentials` |
| 5. The sign-in of `aws login` | `login_session` in `~/.aws/config` |
| 6. The server itself | The role of a server in AWS |

The list of the documentation does not name `aws login`. Place 5 comes from the code of version 2.39.6 and from a test. One exception helps you: with `--profile learn` on the command, the environment does not win.

So an old key in one of the first places wins over your new sign-in, and no message tells you. `aws configure list` shows the winner in the column `TYPE`. After a real sign-in, the word there is `login`."""

S3 = """Give each bucket a name that nobody else has, and keep it in a variable. The account number at the end is enough.

The reason is the web address. S3, the Simple Storage Service, makes the name a part of it: `https://NAME.s3.eu-central-1.amazonaws.com`. A web address can lead to one place only.

```bash
$ export BUCKET=practice-desk-reports-123456789012
$ aws s3 mb s3://$BUCKET
```

AWS also has a newer way: a bucket in the namespace of your account. Its name ends with the account number, the region and `-an`, and no other account can ever have this name. Use it for new buckets at work.

A file in a bucket is different from a file on your disk:

- You write the file as one piece. You cannot change one line in the middle.
- `reports/2026-11-06.csv` is one long name. The bucket has no real folders.
- With versions, a delete only puts a mark on top. Remove the mark, and the file is back.

Four ways to give somebody a file, from small to large:

| Way | Who can read | It ends |
|---|---|---|
| Signed link | Each person with the link | After the time that you set |
| Role with a policy | Programs and people of your choice | When you delete the right |
| Policy on the bucket | For example a different account | When you delete it |
| Public bucket | All people on the internet | When you close it |

A signed link has one more limit: it ends with the keys that made it. Kate signs with temporary keys. So a link for seven days from her laptop stops much earlier. Seven days are the longest time, and they need a key with no end.

Your command line makes the link alone, with no call to AWS. So it also makes a link for a file that does not exist, and for a file that you may not read. Open the link one time before you send it."""

S4 = """Write a policy with the two names that S3 needs: the bucket, and the files in it. The second one ends with `/*`.

```json reader-policy.json:11
""" + code("reader-policy.json") + """
```

The trust policy is a different file with a different question: who may take this role?

```json reader-trust.json:6
""" + code("reader-trust.json") + """
```

`Principal` is the person or the program that may take the role. A star there opens the role for all accounts of AWS, so never write one.

| | Trust policy | Rights of the role |
|---|---|---|
| Question | Who may take it? | What may it do? |
| Word | `Principal` | `Resource` |
| Action | `sts:AssumeRole` | For example `s3:GetObject` |
| When it is wrong | Nobody gets the temporary keys | The temporary keys work, the call is refused |

The temporary keys of a role end after one hour, if you do not set a different time. The command line keeps them in `~/.aws/cli/cache` until then. Their ID begins with `ASIA`. A stored key begins with `AKIA`, so you can see the difference in a log."""

S5 = """Compare the two scripts line by line. The command that reads the report is the same. The key in line 4 is shortened here. In the file, it is the example key from the documentation of AWS, and it opens nothing.

```bash report-with-key.sh:4
""" + code("report-with-key.sh").replace("IOSFODNN7EXAMPLE", "...").replace("UtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY", "...") + """
```

```bash report.sh:4
""" + code("report.sh") + """
```

The profile stands in the settings of the computer, not in the script:

```ini .aws/config:2
[profile report-reader]
role_arn = arn:aws:iam::123456789012:role/report-reader
source_profile = learn
region = eu-central-1
```

The role does not take the region from its source. Without the last line, the command says `You must specify a region`.

On your laptop, this works while your sign-in works. So it is right for tests, and not for a script that runs each night. For the night, the script runs on a server in AWS, and the server has the role. Then line 4 goes away, and the script needs no profile.

A cleanup has an order, because AWS refuses to delete a thing that still has contents:

1. All versions of all files, then the bucket.
2. The policies of the role, then the role.
3. The sign-in: `aws logout --profile learn`.

A role costs nothing. But a role that nobody uses is one more way in, so delete it too."""

S6 = """Search the history of your repositories too, not only the files of today. A key that somebody deleted from a file is still in the old commits.

| Who needs the way in | Use | A stored key? |
|---|---|---|
| A person | `aws login`, or the company sign-in | No |
| A program on a server or in a container in AWS | The role of the server or the container | No |
| A workflow on GitHub | A role, with the sign-in of GitHub (OIDC) | No |
| A tool that knows only a key | One user for this tool, few rights | Yes |
| You, to learn the commands | moto on your computer | No |

When a stored key is necessary, keep it small:

- One user for one tool. Then you can delete the key, and nothing else stops.
- Only the rights that the tool needs, as in `reader-policy.json`.
- Not in the code. Use a store for secrets, for example AWS Secrets Manager.
- A date for the next change, in your calendar.

GitHub also helps you. By default, it stops a push to a public repository when it sees a known kind of secret. Do not depend on it: a page for code, a chat or a ticket has no such check."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Find the servers of a stranger", 6,
    ["Open the folder `labs/practice-desk-access` in the terminal. Run the first two lines of the box. They start the practice AWS.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the `echo` line. If it prints no address with `localhost`, stop, because the next command goes to a real account. There, two such servers cost about 17 dollars for each hour.",
     "Run the next command. It is the stranger: two large servers in Sao Paulo.",
     "Run the command after it. It shows the servers of your own region.",
     "Run the last line. It asks all regions, and needs about half a minute."],
    "The address is `http://localhost:5050`. The command `describe-instances` shows nothing: your region looks normal. The last one shows two lines with `sa-east-1` and `c7i.48xlarge`.",
    "./practice.sh\nsource practice/env\necho $AWS_ENDPOINT_URL\naws ec2 run-instances --region sa-east-1 \\\n  --image-id ami-12345678 --count 2 \\\n  --instance-type c7i.48xlarge > /dev/null\naws ec2 describe-instances --output text\n./servers-everywhere.sh")
T2 = step("See an old key win", 4,
    ["Run the first line of the box. It says who you are. The practice AWS has no browser sign-in, so the profile learn has a practice key here.",
     "Run the second line, and read the column `TYPE`.",
     "Run the `export` line and the two commands after it. Now an old key is in the environment.",
     "Run the last two lines. The first one names the profile, and the second one removes the old key."],
    "`TYPE` changes from `shared-credentials-file` to `env`. With the old key, `aws s3 ls` ends with `InvalidAccessKeyId`. With `--profile learn`, the word `env` is gone.",
    "aws sts get-caller-identity\naws configure list\nexport AWS_ACCESS_KEY_ID=old AWS_SECRET_ACCESS_KEY=x\naws configure list\naws s3 ls\naws configure list --profile learn\nunset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY")
T3 = step("Store a report, and share it", 6,
    ["Run the first three commands of the box. They make a bucket with versions.",
     "Run the next two commands. The same report goes in two times.",
     "Run the command with `list-object-versions`.",
     "Run the command with `presign`, and find the end time in the link.",
     "Run the last command. It opens the plain address, with no signature."],
    "The bucket has two versions, `True` is the newest one. The link has the part `X-Amz-Expires=300`. The last command prints `403`. The practice AWS cannot check a signed link, so open one only with a real account.",
    "export BUCKET=practice-desk-reports-123456789012\naws s3 mb s3://$BUCKET\naws s3api put-bucket-versioning \\\n  --bucket $BUCKET \\\n  --versioning-configuration Status=Enabled\naws s3 cp reports/2026-11-06.csv \\\n  s3://$BUCKET/reports/\naws s3 cp reports/2026-11-06.csv \\\n  s3://$BUCKET/reports/\naws s3api list-object-versions \\\n  --bucket $BUCKET --output text \\\n  --query 'Versions[].[Key, IsLatest]'\naws s3 presign --expires-in 300 \\\n  s3://$BUCKET/reports/2026-11-06.csv\ncurl -s -o /dev/null -w '%{http_code}\\n' \\\n  \"$AWS_ENDPOINT_URL/$BUCKET/reports/2026-11-06.csv\"")
T4 = step("Take a role, and test its limits", 6,
    ["Run the first two commands of the box. They make the role and give it the policy.",
     "Run the three `configure` commands. They write the profile.",
     "Run the next command. Read who you are now.",
     "Run the last two commands. One reads the list, and one tries to delete."],
    "The name of the role is in the answer: `assumed-role/report-reader`. The list shows one file with 44 bytes. The delete ends with `AccessDenied`. The real AWS writes a longer text, with the name of the role and the action.",
    "aws iam create-role \\\n  --role-name report-reader \\\n  --assume-role-policy-document file://reader-trust.json \\\n  --query Role.Arn --output text\naws iam put-role-policy \\\n  --role-name report-reader \\\n  --policy-name read-reports \\\n  --policy-document file://reader-policy.json\naws configure set role_arn \\\n  arn:aws:iam::123456789012:role/report-reader \\\n  --profile report-reader\naws configure set source_profile learn \\\n  --profile report-reader\naws configure set region eu-central-1 \\\n  --profile report-reader\naws sts get-caller-identity \\\n  --profile report-reader\naws s3 ls s3://$BUCKET/reports/ \\\n  --profile report-reader\naws s3 rm \\\n  s3://$BUCKET/reports/2026-11-06.csv \\\n  --profile report-reader")
T5 = step("Run the script with no key, and clean up", 5,
    ["Run the first two lines of the box: the new script, then the old one.",
     "Run the next line. It tries to delete the bucket in the simple way.",
     "Run the script `empty-bucket.sh`.",
     "Run the last two commands. They delete the policy of the role, and then the role."],
    "The new script prints `2026-11-06: 1520 appointments, 12 missed`. The old one gets `403`, because its key does not work. The simple delete ends with `BucketNotEmpty`. Then three versions go, and the bucket goes.",
    "./report.sh 2026-11-06\n./report-with-key.sh 2026-11-06\naws s3 rb s3://$BUCKET --force\n./empty-bucket.sh\naws iam delete-role-policy \\\n  --role-name report-reader \\\n  --policy-name read-reports\naws iam delete-role --role-name report-reader")
T6 = step("Find a key that is not in the files any more", 5,
    ["Run the first six lines of the box. They make a small repository with the old script, and a second commit removes the key.",
     "Run the `grep` command. It searches the files of today.",
     "Run the `git log` command. It searches each commit for a line with such a key that came or went."],
    "`grep` prints nothing. `git log` prints two commits: the one that brought the key, and the one that removed it. So the key is still in the repository.",
    "git init -q practice/old\ncp report-with-key.sh practice/old/report.sh\ngit -C practice/old add report.sh\ngit -C practice/old commit -q -m \"Add the report\"\ncp report.sh practice/old/report.sh\ngit -C practice/old commit -q -a -m \"Remove the key\"\ngrep -rnE 'AKIA[A-Z0-9]{16}' practice/old/report.sh\ngit --no-pager -C practice/old log --format=%s -G'AKIA[A-Z0-9]{16}'")

FILM = "The film and the lesson diagram show this picture already. The part adds a file, a table and exceptions."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "The key on the public page", "steps": [1, 3], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "What do you do first when a key is public?",
     "next": "How do you make a new account safe, before the first test?",
     "refs": [doc("AWS: access keys", IAM + "id_credentials_access-keys.html"), doc("AWS: the policy for a leaked key", AWS + "aws-managed-policy/latest/reference/AWSCompromisedKeyQuarantineV3.html"),
              doc("AWS: servers of all regions on one page", AWS + "AWSEC2/latest/UserGuide/global-view.html"), {"title": "Help Net Security: how fast strangers use a key", "url": "https://www.helpnetsecurity.com/2024/12/02/revoke-exposed-aws-keys/", "kind": "read"}]},
    {"h": "Close the account", "steps": [4, 9], "still": "7.96", "body": S1, "no_figure": "Steps on a website are a list, and two ways to sign in are a table.",
     "q": "How do you make a new account safe, before the first test?",
     "next": "How does the terminal get in, when no key is stored?",
     "refs": [doc("AWS: rules for the root user", IAM + "root-user-best-practices.html"), doc("AWS: the Free plan", AWS + "awsaccountbilling/latest/aboutv2/free-tier-plans.html"),
              doc("AWS: budgets", AWS + "cost-management/latest/userguide/budgets-managing-costs.html"), doc("AWS: the right for `aws login`", AWS + "aws-managed-policy/latest/reference/SignInLocalDevelopmentAccess.html")]},
    {"h": "Sign in with no stored key", "steps": [10, 12], "still": "12.96", "body": S2, "try": T2, "no_figure": "Six places with the same properties are a table.",
     "q": "How does the terminal get in, when no key is stored?",
     "next": "Where does the report go, and who can read it?",
     "refs": [doc("AWS: `aws login`", CLI + "cli-configure-sign-in.html"), doc("AWS: which key wins", CLI + "cli-chap-configure.html#configure-precedence")]},
    {"h": "One bucket, one report", "steps": [13, 15], "still": "15.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Where does the report go, and who can read it?",
     "next": "What may a program do in this bucket, and who decides it?",
     "refs": [doc("AWS: signed links", S3D + "using-presigned-url.html"), doc("AWS: new buckets are closed", S3D + "access-control-block-public-access.html"), doc("AWS: names of buckets", S3D + "bucketnamingrules.html")]},
    {"h": "A policy and a role", "steps": [16, 18], "still": "18.96", "body": S4, "try": T4, "figure": F5,
     "q": "What may a program do in this bucket, and who decides it?",
     "next": "What does the script look like now?",
     "refs": [doc("AWS: a role in the command line", CLI + "cli-configure-role.html"), doc("AWS: the letters AKIA and ASIA", IAM + "reference_identifiers.html"), doc("AWS: how to read an access denied message", S3D + "troubleshoot-403-errors.html")]},
    {"h": "The script with no key", "steps": [19, 20], "still": "19.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "What does the script look like now?",
     "next": "Is a stored key never necessary?",
     "refs": [doc("AWS: delete a bucket with versions", S3D + "delete-bucket.html"), doc("AWS: ways without a stored key", IAM + "security-creds-programmatic-access.html")]},
    {"h": "When a stored key is necessary", "steps": [21, 23], "still": "21.96", "body": S6, "try": T6, "no_figure": "Five cases with the same properties are a table.",
     "q": "Is a stored key never necessary?",
     "next": "The account is safe now. How do you start a real server in it, with no open door for strangers? The lesson [A server with no open door](#d14) shows it.",
     "refs": [doc("AWS: when a long-lived key is necessary", IAM + "best-practices.html"), doc("GitHub: secrets are stopped before a push", "https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection"),
              doc("moto: the practice server", "https://docs.getmoto.org/en/latest/docs/server_mode.html")]},
]

L = {
    "id": "d13", "format": 2, "title": "An AWS account with no stored key", "minutes": 80, "film": "d13-concept", "terminal": {"dir": "practice-desk-access", "branch": ""},
    "lead": "A script stands on a public page for one night, with an access key in line four. The next evening, the cloud bill is 4,300 dollars. The cure is an account with no key to steal.",
    "goal": "By the end, you can make an account of AWS safe and sign in from the terminal with temporary keys. You can also store a report in a closed bucket, and give a script a role in place of a key.",
    "before": [
        {"id": "d12", "idea": "A cloud has regions, a policy says what a program may do, and a budget only sends an email."},
        {"id": "d05", "idea": "A script gets a value from outside with `$1`, and `set -e` stops it at the first fault."},
        {"id": "d08", "idea": "Git keeps the old commits, also after a line is deleted."}],
    "warmup": {
        "q": "You made an access key for a user a year ago, and saved it in a file. When does this key stop?",
        "options": ["After 12 hours, like a sign-in", "When you sign out of the website", "When somebody deletes it or makes it inactive", "After 90 days, because AWS changes it"],
        "answer": 2,
        "why": "An access key has no end. It works for you and for each person with a copy, until somebody deletes it or makes it inactive. The part \"Sign in with no stored key\" shows keys that end alone."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares an account with a hotel. The root user is the master key in the safe, and the daily user is a guest with a name. `aws login` gives a room card that ends, and a role is the card of a worker. This picture stops at one place: the reception sees your face, but AWS sees only a signature.",
    "in_your_world": "You meet stored keys in `~/.aws/credentials`, in `.env` files, in the secrets of a pipeline and in old wiki pages. Look there for the letters `AKIA`. You meet roles in Terraform files as `aws_iam_role`, in the settings of a server as \"instance profile\", and in GitHub workflows as `role-to-assume`.",
    "mistake": "The usual mistake is an old key that nobody sees. You sign in with `aws login`, but a key in `AWS_ACCESS_KEY_ID` or in `~/.aws/credentials` still wins. Then your commands go to a different account, or they fail with `InvalidAccessKeyId`. Run `aws configure list` first, and read the column `TYPE`.",
    "compare": {
        "title": "Three ways in",
        "head": ["Question", "Stored key", "`aws login`", "Role"],
        "rows": [["For whom", "Old tools", "A person", "A program"],
                 ["It ends", "Never alone", "After 15 minutes, with new ones for up to 12 hours", "After 1 hour, if you do not change it"],
                 ["Second proof", "No", "Yes, at the sign-in", "No, but the trust policy says who"],
                 ["The ID begins with", "`AKIA`", "`ASIA`", "`ASIA`"]],
        "note": "Temporary keys can leak too. They are dangerous until they end, so do not print them in a log."},
    "worked": {
        "title": "Be AWS for one delete",
        "steps": [
            {"say": "A request comes in: delete `reports/2026-11-06.csv` from the bucket of Practice Desk. It has a key ID, a session token and a signature."},
            {"say": "The ID begins with `ASIA`, so the key is short. The end time is in 40 minutes. The key is good."},
            {"say": "You make the signature again with your own copy of the secret. The two are the same, so nobody changed the request on its way."},
            {"say": "The key belongs to the role `report-reader`. You take its policy and look for the action.",
             "code": "Allow  s3:ListBucket   the bucket      no\nAllow  s3:GetObject    its files       no\nask:   s3:DeleteObject", "lang": "text"},
            {"say": "No block has this action, and no block says Deny. When nothing fits, the answer is no."},
            {"say": "You answer with the status 403 and the word `AccessDenied`. The file stays. The signature was right, and the right was missing."}]},
    "lab": {
        "title": "A role that can only write", "minutes": 25,
        "files": ["labs/practice-desk-access/practice.sh", "labs/practice-desk-access/reader-policy.json", "labs/practice-desk-access/reader-trust.json"],
        "run": "./practice.sh stop; ./practice.sh; source practice/env",
        "steps": ["Run the command above for a fresh practice AWS. Make the bucket again, with `export BUCKET=...` and `aws s3 mb`.",
                  "Copy `reader-policy.json` to `writer-policy.json`. The new role may only write files under `reports/`: the action is `s3:PutObject`.",
                  "Make the role `report-writer` with the same trust policy, and a profile with the same name.",
                  "With this profile, copy the report into `reports/`. Then try to copy it to `other/`.",
                  "Try to read the report with the same profile."],
        "hints": ["You need one block only, and its `Resource` ends with `/reports/*`.",
                  "If the profile says `You must specify a region`, its third line is missing."],
        "done_when": "The copy into `reports/` works. The copy to `other/` ends with `AccessDenied`, and the read ends with `403`. Then `./practice.sh stop` removes all of it."},
    "drill": {
        "title": "Write the policy from memory", "minutes": 5,
        "prompt": "Close this page. Write a policy that lets a program list one bucket and read its files, and nothing more. The bucket has the name `backup-of-kate`. Then compare it with the answer.",
        "answer": {"lang": "json", "src": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": \"s3:ListBucket\",\n      \"Resource\": \"arn:aws:s3:::backup-of-kate\"\n    },\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": \"s3:GetObject\",\n      \"Resource\": \"arn:aws:s3:::backup-of-kate/*\"\n    }\n  ]\n}"}},
    "recap": ["An access key works for each person who has it, until somebody deletes it.",
              "After a leak, delete the key first. Then look for servers and users in all regions.",
              "`aws login` gives the terminal temporary keys. They end after 12 hours at most.",
              "A role has two policies: who may take it, and what it may do.",
              "A signed link opens one file until its end time, for each person who has the link.",
              "A bucket with versions is empty only when each version is gone."],
    "quiz": [
        {"q": "Your access key was on a public page for ten minutes. You removed the page. What do you do next?",
         "options": ["Nothing, because ten minutes are too short", "Delete the key, and look for servers in all regions", "Change the password of the user", "Wait for an email of AWS"],
         "answer": 1, "why": "A program can copy the key in seconds, and the copy still works. A new password does not change the access key. Only a delete or \"inactive\" stops it."},
        {"q": "You ran `aws login --profile learn`, and `AWS_PROFILE` is `learn`. `aws configure list` shows the type `env` for the key. What is true?",
         "options": ["The sign-in works, and `env` is its normal type", "An old key in the environment wins over your sign-in", "The profile has no region", "The temporary keys are at their end"],
         "answer": 1, "why": "The environment is the first place that the command line looks at. After a sign-in, the type is `login`. Remove `AWS_ACCESS_KEY_ID` from the environment."},
        {"q": "A role has the right policy for your bucket. When the script takes the role, the message is `AccessDenied` for `AssumeRole`. Where do you look?",
         "options": ["At the `Resource` of the rights", "At the settings of the bucket", "At the trust policy, and at the user who takes the role", "At the end time of the signed link"],
         "answer": 2, "why": "The call `AssumeRole` comes before each call to the bucket. The trust policy decides who may take the role. The rights of the role count only after that."},
        {"q": "You sign a link for seven days on your laptop, after `aws login`. On the next day, the link gives 403. Why?",
         "options": ["The link ends with the temporary keys that signed it", "A signed link works only one time", "The bucket has versions", "The colleague has no account"],
         "answer": 0, "why": "A link never lives longer than the keys that made it. The temporary keys of a sign-in are gone on the next day. A role with a longer time or a copy of the file in a different place can help."},
        {"q": "Your budget is 5 dollars, and a test server runs all night. What occurs at 5 dollars?", "from": "d12",
         "options": ["AWS stops the server", "AWS deletes the server and keeps the disk", "The region closes", "An email comes up to 12 hours later, and the server runs"],
         "answer": 3, "why": "A budget with an email only tells you, and its numbers come up to three times a day. Only you stop the server."}],
    "terms": [
        {"term": "Access key", "plain": "An ID and a secret for programs. It has no end, until somebody deletes it."},
        {"term": "Root user", "plain": "The first user of an account, with its email address. It can do all things, so you keep it for rare work."},
        {"term": "MFA", "plain": "A second proof after the password, for example a passkey on your laptop or a code on your phone."},
        {"term": "Profile", "plain": "A set of settings for the command line with a name: which user or role, and which region."},
        {"term": "Bucket", "plain": "A store for files in AWS, with a name. A new one is closed for the internet."},
        {"term": "Signed link", "plain": "An address with an end time and a signature. It opens one file, for each person who has it."},
        {"term": "Role", "plain": "A name with rights, and with no password and no stored key. Who takes it gets temporary keys."},
        {"term": "Trust policy", "plain": "The part of a role that says who may take it."}],
    "commands": [
        {"cmd": "aws login --profile learn", "what": "Sign in with the browser, and get temporary keys."},
        {"cmd": "aws sts get-caller-identity", "what": "Show the account and the user of this terminal."},
        {"cmd": "aws configure list", "what": "Show which key wins, and from which place it comes."},
        {"cmd": "aws s3 presign s3://BUCKET/FILE --expires-in 300", "what": "Make a link for one file that ends after five minutes."},
        {"cmd": "grep -rnE 'AKIA[A-Z0-9]{16}' .", "what": "Search this folder for stored keys."},
        {"cmd": "git log --all --oneline -G'AKIA[A-Z0-9]{16}'", "what": "Search all commits for stored keys."}],
    "explain_back": {
        "prompt": "A teammate says: \"I removed the key from the file and pushed again, so the problem is solved.\" Explain what is still open, and what you do now.",
        "answer": "The key is still in the old commit, and somebody can have a copy. So I delete the key in IAM first. Then no copy works. After that I look for servers in all regions, and for new users and keys. At the end, the script gets a role, so that the next leak shows only a name."},
    "interview": [
        {"q": "What is the difference between an IAM user and a role?",
         "a": "A user is for one person or one tool, and it can have a password and stored keys. A role has no password and no stored key. A person or a program takes it, and gets temporary keys. The trust policy says who may take it, and its other policies say what it may do."},
        {"q": "An access key of your team is in a public repository. What do you do?",
         "a": "I make the key inactive or delete it at once, because a copy works until then. I look for servers in each region, and for new users, keys and roles. I read CloudTrail to see what the key did, and I write to AWS Support. Then I replace the key with a role, so that it cannot occur again."},
        {"q": "How does a program get rights in AWS with no stored key?",
         "a": "It takes a role. On a server or in a container in AWS, the platform gives the temporary keys to the program. A workflow on GitHub shows a signed token of GitHub, and AWS gives temporary keys for it. The code has no key in the three cases."},
        {"q": "Why do you not use the root user for daily work?",
         "a": "No policy in the account limits it, and it can close the account. One mistake or one stolen session is then the largest possible damage. I give it two second proofs and no access key, and I use a normal user or the company sign-in for the work."}],
    "deeper": {"minutes": 8, "body": """How do you replace a stored key that a program still uses, with no stop for its customers? Do not delete first. A user can have two keys, and this gives you the way.

1. Look when the key was used the last time, and for which service.
2. Give the program its role, or a second key if a role is not possible. Test it.
3. Make the old key inactive. This is a switch, and you can turn it back.
4. Wait one week. If nothing fails, delete the key.

These are the commands for the steps 1, 3 and 4. Put your own user and ID into them:

```bash
$ aws iam list-access-keys --user-name kate
$ aws iam get-access-key-last-used --access-key-id THE-KEY-ID
$ aws iam update-access-key --user-name kate \\
    --access-key-id THE-KEY-ID --status Inactive
$ aws iam delete-access-key --user-name kate \\
    --access-key-id THE-KEY-ID
```

After a leak, the order is different: inactive first, at once, even when a program stops. A stopped report is cheaper than forty servers.

What can the practice AWS not teach you? It is good for the commands and for the policies. These things are different in the real AWS:

| Thing | Practice AWS (moto 5.2.7) | Real AWS |
|---|---|---|
| Sign-in | A practice key | `aws login` with the browser |
| A signed link | Not checked: status 500 | Works, and ends |
| Refused call | A short `AccessDenied` | The user, the action and the reason |
| Cost | None | Each server, file and version |

A real account can cost money, also for this small lesson. Use the Free plan, and delete the bucket and all its versions on the same day. Before you change to it, close the terminal of the practice. The variable `AWS_ENDPOINT_URL` sends each command to your own computer, also after the practice is over. Put your own account number into the two JSON files and into `BUCKET`."""},
    "sources": [
        doc("AWS: `aws login`", CLI + "cli-configure-sign-in.html"), doc("AWS: which key wins", CLI + "cli-chap-configure.html#configure-precedence"),
        doc("AWS: rules for the root user", IAM + "root-user-best-practices.html"), doc("AWS: how to replace an access key", IAM + "id-credentials-access-keys-update.html"),
        doc("AWS: signed links", S3D + "using-presigned-url.html")],
}
for s in L["sources"]: s.pop("kind")

try:
    L["stage"] = json.loads((ROOT / "content/stage/d13.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d13.json"
# each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
for n in (3, 4, 5, 6):
    c = L["sections"][n - 1]["try"]["code"]; a, b = c["src"].split("\n", 1)
    c["src"] = "source practice/env && " + ("" if len(a) < 42 else "\\\n    ") + a + "\n" + b
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "practice-desk-access"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
