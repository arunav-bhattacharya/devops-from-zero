"""Lesson d83, "Many accounts, one set of rules", one part for each chapter of the film. Run: python3 redo/brief/gen/d83.py

Each output comes from labs/teashop-accounts with moto 5.2.7 (redo/brief/runs/d83: film, boxes). What only the documentation says has its link and the words "from the documentation".
The film: videos/story/d83. The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d83_fig import LEVEL
LAB = ROOT.parent / "labs/teashop-accounts"
f = lambda n: (LAB / n).read_text().rstrip()
ORG, IAM = "https://docs.aws.amazon.com/organizations/latest/userguide/", "https://docs.aws.amazon.com/IAM/latest/UserGuide/"
DDB, TRAIL = "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/", "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html"
SCP, EVAL, CONCEPTS, MGMT = ORG + "orgs_manage_policies_scps.html", ORG + "orgs_manage_policies_scps_evaluation.html", ORG + "orgs_getting-started_concepts.html", ORG + "orgs_best-practices_mgmt-acct.html"
SIZE, DENIED = DDB + "provisioned-capacity-mode.html", IAM + "troubleshoot_access-denied.html"
WHITE = "https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html"

S0 = """The customers of the shop stand in *DynamoDB*. This is the database service of AWS: you make a table there, and you run no server for it.

Read the script as AWS sees it: a list of requests, and none of them says "test".

```bash shop-test.sh:5,12,13
""" + f("shop-test.sh") + """
```

Line 3 is only for your safety. It stops the script in a window that is not connected to the practice AWS, so it can never reach a real account.

`ask` in line 4 is a small function: a name for a command that comes again. It adds the name of the table to each request. `> /dev/null` hides the normal answer, but not an error.

| Lines | What it asks | In the test | At the live shop |
|---|---|---|---|
| 5 to 8 | Make the table, size 1 | makes it, or it is there | error: it is there |
| 9 | Wait until it is ready | waits | nothing to do |
| 10 to 11 | How large is it? | 1 | 500 |
| 12 to 16 | If not 1, make it 1 | nothing to do | 500 becomes 1 |
| 17 | Three small tests | good | good |

Two lines together make the damage. Line 5 has an error that the script does not check, and line 13 changes a table that the script did not make. A script can only be sure about a thing that it made itself.

The size has two numbers. `ReadCapacityUnits` is the number of reads in a second, and `WriteCapacityUnits` is the number of writes. One read unit is one row of up to 4 kilobytes in each second, when the shop asks for the newest value. If a value can be one second old, one unit gives two reads.

Above this number, the table answers with an error: `ProvisionedThroughputExceededException`. The table also keeps up to five minutes of unused reads. So the first people in the evening still get in, and the errors begin up to five minutes later. All this is from the documentation: moto counts no reads."""

S1 = """Before you repair a script, ask which words decide where a command goes. For AWS, these are two: the profile and the region.

The command line takes the region from the first place in this list that has one:

| Order | Place | Example |
|---|---|---|
| 1 | The option in the command | `--region eu-west-1` |
| 2 | The variable `AWS_REGION` | `export AWS_REGION=...` |
| 3 | The variable `AWS_DEFAULT_REGION` | an older name |
| 4 | The profile | the line `region = eu-west-1` |

So the profile of Leo was right, and the variable from the morning won. You do not see it, because no command prints its region.

`unset AWS_REGION` takes the variable away. A new window has not got it either.

Can a check in the script help? Yes, and it is worth its four lines. But compare what each repair depends on:

| Repair | It fails when |
|---|---|
| A check in this script | a different script starts, or a person types |
| Two names, `customers-test` and `customers` | the program asks for the wrong name |
| Two regions | one variable is wrong |
| Rights only for one region | somebody has rights for both |
| Two accounts | somebody takes a role in the wrong one |

Each line is better than the one before, and no line is perfect. The next parts work on the last one."""

S2 = """Look at the full name of the table, because the account and the region both stand in it. In the terminal, it is one line:

```text
arn:aws:dynamodb:eu-central-1
:123456789012:table/customers
```

| Part | Meaning |
|---|---|
| `dynamodb` | the service |
| `eu-central-1` | the region: where it stands |
| `123456789012` | the account: whose it is |
| `table/customers` | the thing |

Two things can have the same last part, if one of the parts before is different. So a table name is free again in each region, and also in each account.

This is what an account separates by default, and what it does not:

| Thing | Separate in a new account? |
|---|---|
| Users, roles, rights | yes |
| Tables, servers, buckets | yes |
| Limits, for example how many servers | yes |
| The cost | yes, one sum for each account |
| The names of most buckets | no, they exist one time for all of AWS |
| Your terminal | no, you can still choose the wrong profile |

"By default" is important. You can open a way on purpose: a role that trusts another account, or a bucket policy that names one. Without such a way, the answer is no.

An *organization* joins the accounts. It has one *management account*, here the top account, and *member accounts*. An account can be in only one organization, and you cannot choose a different management account later. So decide well which one stands at the top."""

S3 = """Make the top account first, and make it new. The old account with the shop joins later. From the documentation:

1. Sign up for a new account with a shared email address of the team, and give its root user a second proof.
2. In it, create the organization, with all features.
3. Invite the old account by its number. In the old account, accept the invitation. The shop runs all the time.
4. Create the test account from the top. AWS makes a role in it, `OrganizationAccountAccessRole`, with all rights for the top account.

| | Account that you create | Account that you invite |
|---|---|---|
| Role for the top account | AWS makes it | you make it by hand |
| Root user | has no password at the start | keeps its password |
| Email address | a new one, never used | the old one |

A new organization can have ten accounts or fewer at the start. You can ask for more. The real AWS makes the account in the background, so `create-account` first answers `IN_PROGRESS`. moto says `SUCCEEDED` at once.

A person now needs a role in each account. In the settings of the command line, each role is one profile:

```ini config
[profile production]
role_arn = arn:aws:iam::123456789012:role/reader
source_profile = leo
role_session_name = leo
region = eu-central-1
```

`source_profile` is the sign-in, and `role_session_name` is the name that comes into the log. In the practice AWS, the sign-in is a user `leo` who can only take roles. A real team uses *IAM Identity Center* for this: one page where people sign in, and then choose an account and a role. There, you type `aws configure sso` one time for each profile. After it, `aws sso login` opens the browser for a new sign-in when the old one is over.

Show the profile in your prompt. The file `prompt.zsh` of the lab does this for one window:

```zsh prompt.zsh:7
""" + f("prompt.zsh") + """
```

On the website of AWS, an administrator can also give each account a color in the top line."""

S4 = """Test a wall from both sides: with the role that must not pass, and with the role that can.

```text
$ export AWS_PROFILE=production
$ ./shop-test.sh
aws: [ERROR]: An error occurred (AccessDeniedException) when
calling the CreateTable operation: User: ...:assumed-role/
reader/leo is not authorized to perform: dynamodb:CreateTable
...
```

The same script gives a different result in each window:

| Profile | Role | The live table |
|---|---|---|
| `test` | developer, all rights in test | 500, not touched |
| `production` | reader | 500, refused |
| `production-admin` | admin, all rights | 1 |
| `production-admin` with a guard | admin, and a written no | 500, refused |

The last line looks like the end of the work. But the guard is a policy *in* the account, and the role admin may change all policies in the account. The command is short, and it prints nothing:

```bash
aws iam delete-role-policy --role-name admin \\
    --policy-name guard
```

Can you forbid this too, with no change of policies for the admin? Then nobody in the account can repair the rights when they are wrong. This is the real problem. In each account, somebody must be able to change the rights, and this person can always remove a rule that stands in the same account.

Let your scripts check the account, and not the region. The file `shop-test-safe.sh` does it in five lines:

```bash shop-test-safe.sh:3-7
""" + f("shop-test-safe.sh") + """
```"""

S5 = """Take the file that did not hold inside, and hang it above. The text is the same:

```json guard.json:5-7
""" + f("guard.json") + """
```

A *service control policy* (SCP) has the form of the policies that you know: statements with `Effect`, `Action` and `Resource`. Three things are different:

| | Policy of a role | Service control policy |
|---|---|---|
| Where it lies | in the account | in the top account |
| Whom it is for | this one role | all users and roles of the account, also its root user |
| What a yes means | you may | it is possible, if a policy inside also says yes |

Where does the first yes above come from? When you switch these policies on, AWS hangs one with the name `FullAWSAccess` on the top, on each group and on each account. It says yes to everything. Leave it there. If you take it away and put no other yes in its place, nobody in the account can do anything.

So the sum is always the same. With four requests:

| Request | Above | Inside | Answer |
|---|---|---|---|
| admin changes a table | no | yes | no |
| admin looks at a table | yes | yes | yes |
| reader makes a bucket | yes | no | no |
| reader deletes a table | no | no | no |

moto stores the rule, but it does not obey it. We tried it: with the rule in place, the script still made the table small. So `answer.py` reads the stored policies and calculates. The real AWS refuses, with a text of this form (from the documentation, with our names):

```text
User: ...:assumed-role/admin/leo
is not authorized to perform:
dynamodb:UpdateTable
with an explicit deny in a
service control policy: ...
```

If you see this end, do not add a yes in the account. It cannot help. Ask the people of the top account."""

S6 = """Write each exception as a test on the role, and then protect this role.

```json live-rule.json:8-10,12-16
""" + f("live-rule.json") + """
```

| Lines | They say |
|---|---|
| 8 to 10 | The no counts only when the name of the role is not like `role/pipeline` |
| 12 to 16 | Nobody does anything with the role `pipeline` itself |

`aws:PrincipalArn` is the full name of the role that asks. The star stands for the account number, so the rule fits each account of the group.

Without the second sentence, the admin has a way around, in two steps. First, the admin writes the role `admin` into the trust policy of `pipeline`. Then the admin takes the role `pipeline`. The sum showed it: `iam:UpdateAssumeRolePolicy` got a yes. Make the role `pipeline` first, and hang the rule after that. If not, the rule also stops you.

Look for two more ways around:

- **The account leaves the family.** Then no rule from above holds. So hang a second rule on the top: a no for `organizations:LeaveOrganization` and `account:CloseAccount`. Organizations that were made on the website after 10 July 2026 have it from the start. With the command line, you must add it.
- **The rows in the table.** Our rule protects the table: its size, and the table as a whole. An admin can still delete each row. For the rows, you need a copy, as in [Backup, and the way back](#d74).

A *group of accounts* (organizational unit, OU) saves you from the forgotten account. The rule hangs one time on the group `live`, and each account that you move into it gets the rule."""

S7 = """Send the logs away from the people that they are about. The film says why. These are the facts from the documentation:

| Question | Answer |
|---|---|
| Who makes an organization trail? | the top account, or an account that it names for this |
| Which accounts are in it? | all, also the ones that come later |
| What can a member account do with it? | see it, but not change, stop or delete it |
| Where do the files go? | into one bucket, with one folder for each account |

This is the command, for your notes. The practice AWS cannot run it, because moto looks for the bucket only in the top account:

```bash
aws cloudtrail create-trail --name all-accounts \\
    --profile top \\
    --s3-bucket-name teashop-logs-777788889999 \\
    --is-organization-trail --is-multi-region-trail
```

In the real AWS, two things must be there first. The bucket needs a policy that lets CloudTrail write. And the top account must permit CloudTrail to work with the organization. After it, you start the trail with `aws cloudtrail start-logging`.

Without a trail, AWS keeps the changes of the last 90 days for each account and region. Nobody can delete this list, but it ends after 90 days, and you must look into each account.

How much of all this do you need?

| Your team | Accounts | Rules above |
|---|---|---|
| One person, no real data | 1, with a budget | none |
| The first real customer | 3: top, production, test | one, for live tables |
| More than one admin | and one for the logs | and one for the logs |
| Many teams | groups, and a tool that makes accounts | a list with an owner |

You also hear two names. A *landing zone* is a prepared set of accounts with its rules. A *guardrail* is a rule for all accounts; a tool of AWS, Control Tower, calls it a *control*. Some guardrails stop a thing, as ours does. Others only report it. AWS says that such a tool helps when you have more than a handful of accounts."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("The bad afternoon on your laptop", 7,
    ["You need uv, curl and version 2 of the AWS command line. Open the folder `labs/teashop-accounts` in the terminal.",
     "Run the first three lines of the box. They start moto, the free program that answers like AWS on your laptop. They connect this terminal to it, and show the size of the live table.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the next two lines. They set the wrong region, and start the test script. Read each line of the output.",
     "Run the last two lines. They show the size, and repair it."],
    "First `500`. The script shows one error, then `the size was 500, now it is 1`, then three times `good`. After it, the size is `1`, and at the end `500` again.",
    "./practice.sh\nsource practice/env\n./size.sh\nexport AWS_REGION=eu-central-1\n./shop-test.sh\n./size.sh\n./back-to-500.sh")
T1 = step("Why the error looked normal", 4,
    ["Use the terminal of the last box. Run the first line. Now the region comes from the profile again: Ireland.",
     "Run the script two times. Compare the two outputs.",
     "Run the last two lines. They show the tables in the two regions."],
    "The first run has no error. The second run shows `Table already exists`, and all is right. So for Leo, this error was a normal line. The two lists show the same name: `TABLENAMES customers`.",
    "unset AWS_REGION\n./shop-test.sh\n./shop-test.sh\naws dynamodb list-tables --region eu-west-1 --output text\naws dynamodb list-tables --region eu-central-1 --output text")
T2 = step("Read the account in a name", 4,
    ["Run the first two commands of the box. Find the part that is different.",
     "Run the third command. Find the account number in the name of the user.",
     "Run the last command. It deletes the test table in Ireland. The option `--endpoint-url` names moto, so in a window with no practice the command fails and deletes nothing."],
    "The two tables differ in the region: `eu-west-1` and `eu-central-1`. The number `123456789012` is the same three times: one account for the test, the shop and Leo.",
    "aws dynamodb describe-table --table-name customers \\\n    --region eu-west-1 --query Table.TableArn --output text\n"
    "aws dynamodb describe-table --table-name customers \\\n    --region eu-central-1 --query Table.TableArn --output text\n"
    "aws sts get-caller-identity --query Arn --output text\n"
    "aws dynamodb delete-table --table-name customers \\\n    --region eu-west-1 --endpoint-url $AWS_ENDPOINT_URL \\\n    --query TableDescription.TableName")
T3 = step("Build the family", 8,
    ["Run the first line of the box. It makes the top account, and the old account joins as `production`.",
     "Run the next two commands. They make the accounts `test` and `logs`.",
     "Run the command with `list-accounts`. Say for each number which room it is.",
     "Run `./roles.sh`. It makes the roles and the profiles, and it deletes the old user with all rights.",
     "Run the last two commands. Look at the number and at the role."],
    "Two times `SUCCEEDED`, then four accounts. At the end `444455556666` with `developer/leo`, and `123456789012` with `reader/leo`.",
    "./top.sh\n"
    "aws organizations create-account --account-name test \\\n    --email test@example.com --profile top \\\n    --query CreateAccountStatus.State\n"
    "aws organizations create-account --account-name logs \\\n    --email logs@example.com --profile top \\\n    --query CreateAccountStatus.State\n"
    "aws organizations list-accounts --profile top \\\n    --query 'Accounts[].[Name,Id]' --output table\n"
    "./roles.sh\n"
    "aws sts get-caller-identity --profile test \\\n    --query Arn --output text\n"
    "aws sts get-caller-identity --profile production \\\n    --query Arn --output text")
T4 = step("One script, three windows", 10,
    ["Run the first four commands of the box. The profile is `test`, and the region is wrong again. Look at the live table after it.",
     "Run the next two commands: the same script in production, as reader.",
     "Run the next four commands: as admin, with the guard. The size stays.",
     "Run the next three commands. The admin deletes the guard, starts the script, and repairs the table.",
     "Run the last two commands. The safe script asks for the account first, and stops."],
    "In `test`: three times `good`, and the live table has `500`. As reader: `AccessDeniedException`, and three times `NOT good`. With the guard: `AccessDeniedException` for `UpdateTable`. With no guard: `now it is 1`. At the end: `stop: account 123456789012 is not the test account`.",
    "export AWS_REGION=eu-central-1\nexport AWS_PROFILE=test\n./shop-test.sh\n./size.sh production\n"
    "export AWS_PROFILE=production\n./shop-test.sh\n"
    "export AWS_PROFILE=production-admin\n"
    "aws iam put-role-policy --role-name admin \\\n    --policy-name guard --policy-document file://guard.json\n./shop-test.sh\n./size.sh production\n"
    "aws iam delete-role-policy --role-name admin --policy-name guard\n./shop-test.sh\n./back-to-500.sh\n"
    "./shop-test-safe.sh\nunset AWS_REGION")
T5 = step("The same file above the account", 7,
    ["Run the first command of the box. It stores the rule in the top account, and keeps its id in the variable `RULE`.",
     "Run the second command. It hangs the rule on production. The third one shows what hangs there.",
     "Before each of the last three commands, say the two answers: above, and inside. `answer.py` gives our sum: moto stores the rule, but it does not obey it."],
    "`FullAWSAccess` and `guard`. Then: no and yes, so `no`. Yes and yes, so `yes`. Yes and no, so `no`.",
    "RULE=$(aws organizations create-policy --name guard \\\n    --description \"live tables\" --type SERVICE_CONTROL_POLICY \\\n    --content file://guard.json --profile top \\\n    --query Policy.PolicySummary.Id --output text)\n"
    "aws organizations attach-policy --policy-id $RULE \\\n    --target-id 123456789012 --profile top\n"
    "aws organizations list-policies-for-target \\\n    --target-id 123456789012 --filter SERVICE_CONTROL_POLICY \\\n    --query 'Policies[].Name' --output text --profile top\n"
    "python3 answer.py admin dynamodb:UpdateTable\npython3 answer.py reader dynamodb:DescribeTable\npython3 answer.py reader s3:CreateBucket")
T6 = step("An exception, its hole, and a group", 9,
    ["Use the same window, because `RULE` lives in it. Run the first three commands. The pipeline gets its way through.",
     "Run the next command. Can the admin change the role `pipeline`?",
     "Run the next two commands. They close the hole.",
     "Run the last six commands. They make the group `live`, hang the rule on it, move production into it, take the rule off the account, and ask again."],
    "For the pipeline first `no`, then `yes`. For the hole first `yes`, then `no`. At the end `above:  no` and `answer: no`, now from the group.",
    "python3 answer.py pipeline dynamodb:UpdateTable\n"
    "aws organizations update-policy --policy-id $RULE \\\n    --content file://guard-but-pipeline.json --profile top \\\n    --query Policy.PolicySummary.Name\n"
    "python3 answer.py pipeline dynamodb:UpdateTable\n"
    "python3 answer.py admin iam:UpdateAssumeRolePolicy role/pipeline\n"
    "aws organizations update-policy --policy-id $RULE \\\n    --content file://live-rule.json --profile top \\\n    --query Policy.PolicySummary.Name\n"
    "python3 answer.py admin iam:UpdateAssumeRolePolicy role/pipeline\n"
    "ROOT=$(aws organizations list-roots --profile top \\\n    --query 'Roots[0].Id' --output text)\n"
    "LIVE=$(aws organizations create-organizational-unit \\\n    --name live --parent-id $ROOT --profile top \\\n    --query OrganizationalUnit.Id --output text)\n"
    "aws organizations attach-policy --policy-id $RULE \\\n    --target-id $LIVE --profile top\n"
    "aws organizations move-account --account-id 123456789012 \\\n    --source-parent-id $ROOT --destination-parent-id $LIVE \\\n    --profile top\n"
    "aws organizations detach-policy --policy-id $RULE \\\n    --target-id 123456789012 --profile top\n"
    "python3 answer.py admin dynamodb:DeleteTable")
T7 = step("A log that production cannot delete", 5,
    ["Run the first command of the box. It makes a bucket in the account `logs`.",
     "Run the next two lines. They write one line of a log, and put it into the bucket.",
     "Run the next command: the admin of production tries to delete the file.",
     "Run the last command. Is the file still there?"],
    "`delete failed` with `AccessDenied`, and the file `day-1.log` is still there.",
    "aws s3 mb s3://teashop-logs-777788889999 --profile logs\n"
    "echo \"16:04 leo, admin UpdateTable customers 500 to 1\" > day-1.log\n"
    "aws s3 cp day-1.log s3://teashop-logs-777788889999/ --profile logs\n"
    "aws s3 rm s3://teashop-logs-777788889999/day-1.log \\\n    --profile production-admin\n"
    "aws s3 ls s3://teashop-logs-777788889999 --profile logs")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact words and the files."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "One script, the wrong table", "steps": [1, 5], "still": "5.96", "body": S0, "try": T0, "no_figure": "Five requests with the same columns are a table, and the script is the thing to read.",
     "q": "How can a test script change the live shop, and still say that all is good?",
     "next": "Which word sent the script to the live table?",
     "refs": [doc("DynamoDB: The size of a table (provisioned capacity)", SIZE), doc("DynamoDB: Unused reads (burst capacity)", DDB + "burst-adaptive-capacity.html"), doc("DynamoDB: The errors", DDB + "Programming.Errors.html")]},
    {"h": "One word, and no wall", "steps": [6, 7], "still": "6.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Which word sent the script to the live table?",
     "next": "What separates two tables, when no word in a terminal may decide it?",
     "refs": [doc("AWS command line: Environment variables and their order", "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html")]},
    {"h": "An account is a room with walls", "steps": [8, 12], "still": "11.96", "body": S2, "try": T2, "no_figure": "The film shows the four fields of accounts and regions. The parts of one name are a table.",
     "q": "What separates two tables, when no word in a terminal may decide it?",
     "next": "How do you come from one account to four, with a shop that must not stop?",
     "refs": [doc("AWS Organizations: Terms and concepts", CONCEPTS), doc("AWS: Organizing your environment with multiple accounts", WHITE)]},
    {"h": "Four accounts, one person", "steps": [13, 16], "still": "15.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How do you come from one account to four, with a shop that must not stop?",
     "next": "Does the wall hold, when the same script runs again?",
     "refs": [doc("AWS Organizations: Access to the accounts", ORG + "orgs_manage_accounts_access.html"), doc("AWS Organizations: Make an account", ORG + "orgs_manage_accounts_create.html"), doc("AWS command line: Sign in with IAM Identity Center", "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"), doc("AWS Organizations: Limits", ORG + "orgs_reference_limits.html"), doc("AWS website: A color for an account", "https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/getting-started-uxc.html")]},
    {"h": "The wall, its door, and the admin", "steps": [17, 19], "still": "19.96", "body": S4, "try": T4, "no_figure": "Four windows with the same columns are a table.",
     "q": "Does the wall hold, when the same script runs again?",
     "next": "Where must a rule stand, so that the admin of the account cannot remove it?",
     "refs": [doc("IAM: How AWS decides", IAM + "reference_policies_evaluation-logic.html")]},
    {"h": "A rule above the account", "steps": [20, 22], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Where must a rule stand, so that the admin of the account cannot remove it?",
     "next": "How does the pipeline still change a table, when the rule says no to all?",
     "refs": [doc("AWS Organizations: Service control policies", SCP), doc("IAM: The texts of a refusal", DENIED)]},
    {"h": "One way through, and its guard", "steps": [23, 25], "still": "24.96", "body": S6, "figure": LEVEL, "try": T6,
     "q": "How does the pipeline still change a table, when the rule says no to all?",
     "next": "Who watches the people who can do everything?",
     "refs": [doc("AWS Organizations: How the levels work together", EVAL), doc("AWS Organizations: The rule against leaving", ORG + "orgs_security_default_controls.html"), doc("IAM: aws:PrincipalArn", IAM + "reference_policies_condition-keys.html")]},
    {"h": "The logs, the top, and your first day", "steps": [26, 31], "still": "28.96", "body": S7, "try": T7, "no_figure": "The film shows all parts in one picture. How much a team needs is a table.",
     "q": "Who watches the people who can do everything?",
     "next": "The walls stand, and the rights are small. But the code of the shop can have a hole too. The lesson [Find the hole before the release](#d84) looks at this.",
     "refs": [doc("CloudTrail: A trail for an organization", TRAIL), doc("CloudTrail: The last 90 days", "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"), doc("AWS Organizations: Best practices for the top account", MGMT), doc("AWS Control Tower: What it is", "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html")]},
]

L = {
    "id": "d83", "format": 2, "title": "Many accounts, one set of rules", "minutes": 80, "film": "d83-concept", "terminal": {"dir": "teashop-accounts", "branch": ""},
    "lead": "A test script of Teashop makes the customer table of the live shop so small that almost nobody can sign in. Test and production stood in one account. Here you build a wall between them, and a rule above it.",
    "goal": "By the end, you can plan three accounts with one rule above them. You can explain why this rule also stops an administrator, and find a way around it before somebody else does.",
    "before": [
        {"id": "d13", "idea": "A role is a name with rights, and a person or a program takes it for a limited time. A profile is a set of settings with a name."},
        {"id": "d34", "idea": "Test and production are two full copies of one system."},
        {"id": "d81", "idea": "What no sentence permits, AWS refuses. A written no wins against each yes."}],
    "warmup": {
        "q": "A role has a policy that allows everything. A second policy on the same role says no to one action. The role asks for this action. What is the answer?",
        "options": ["Yes, because the first policy allows everything", "No, because a written no always wins", "Yes, if the first policy is older", "AWS asks the owner of the account"],
        "answer": 1,
        "why": "AWS looks for a no first. In this lesson, the question is a different one: who can take this no away?"},
    "sections": SECTIONS,
    "analogy_part": 3,
    "analogy": "The film compares the accounts with a school. Each class has its own room, with its own list on the board. What you wipe away in one room stays in the next one. In each room hangs the same rule from the head of the school, and no teacher can take it down. The picture stops at one place: a teacher can ignore a rule on the wall. The cloud checks its rule at each request, also for an administrator.",
    "in_your_world": "You meet this when a test sends an email to real customers. You meet it when one password opens the practice system and the real one. You meet it when the person who writes the numbers is also the only one who checks them. Ask the same question each time: is there a wall, or is there only a careful person?",
    "mistake": "The usual mistake is to answer an accident with \"We must be more careful.\" Leo was careful one hundred times. The next time, the phone rings while he types. A wall works also on this day. So after an accident, ask which wall was missing, and not who was tired.",
    "compare": {
        "title": "Three ways to keep test and production apart",
        "head": ["Question", "Two names", "Two regions", "Two accounts"],
        "rows": [["What must be wrong for an accident?", "One name in a program", "One variable in a window", "A role in the wrong account"],
                 ["Whose rights does a test need?", "Rights for both", "Rights for both, or a condition", "Rights only in test"],
                 ["Do you see the cost of each one?", "Only with labels", "Yes, by region", "Yes, by account"],
                 ["When is it enough?", "A project with no real data", "Never as a wall. A region is for the distance to your customers", "From the first real customer"]],
        "note": "You can use names, regions and accounts together. Only the account is a wall for rights by default."},
    "worked": {
        "title": "Which level says no?",
        "steps": [
            {"say": "On the group live hang `FullAWSAccess` and this rule. A new account, payments, is in the group. A developer has a role there with this policy.",
             "code": "above   Deny   dynamodb:DeleteTable\n        on     *\ninside  Allow  dynamodb:*\n        on     *", "lang": "text"},
            {"say": "The developer wants to make a table: `dynamodb:CreateTable`. Above: the no names only DeleteTable, so it does not fit, and `FullAWSAccess` says yes. Inside: `dynamodb:*` says yes. The answer is yes."},
            {"say": "Now the developer wants to delete the table again. Above: the no fits. The answer is no, and nobody has to look inside. So this account fills up with old tables. A rule from above can also be too wide: for a test account, it is wrong."},
            {"say": "Now the developer wants to make a bucket: `s3:CreateBucket`. Above: yes. Inside: no sentence has S3. The answer is no. Which people can help? The admin of the account, because the yes is missing inside."},
            {"say": "The admin of payments gives the developer `Allow *`. Can the developer delete a table now? No. The no stands above, and no yes inside reaches it. Only the top account can change it."}]},
    "lab": {
        "title": "A rule for the logs", "minutes": 25,
        "files": ["labs/teashop-accounts/guard.json", "labs/teashop-accounts/answer.py", "labs/teashop-accounts/README.md"],
        "run": "source practice/env && python3 answer.py --in logs admin s3:DeleteObject arn:aws:s3:::teashop-logs-777788889999/day-1.log",
        "steps": ["You need the four accounts and the bucket of the last box. Run the command above. It asks if the admin of the account `logs` can delete a log file, and the answer is yes.",
                  "Write the rule on paper first, as one sentence: who may not do what, with which thing? Think of the files, and also of the bucket itself.",
                  "Copy `guard.json` to `keep-logs.json`, and change the actions and the resources. Then store it: `KEEP=$(aws organizations create-policy --name keep-logs --description \"log files\" --type SERVICE_CONTROL_POLICY --content file://keep-logs.json --profile top --query Policy.PolicySummary.Id --output text)`",
                  "Hang it on the account logs: `aws organizations attach-policy --policy-id $KEEP --target-id 777788889999 --profile top`",
                  "Ask `answer.py` three questions: delete the file, delete the bucket, and read the file (`s3:GetObject`)."],
        "hints": ["The actions are `s3:DeleteObject` and `s3:DeleteBucket`.",
                  "A bucket and its files have two different names. The files have `/*` at the end. Write both into a list.",
                  "For the question about the bucket, the last word is `arn:aws:s3:::teashop-logs-777788889999`, with nothing after it."],
        "done_when": "`answer.py` says `no` to the two deletes and `yes` to the read. At the end, delete `keep-logs.json` and `day-1.log`, and stop the practice with `./practice.sh stop`. Then close the window, because its variables still point to moto."},
    "drill": {
        "title": "Above and inside, on paper", "minutes": 5,
        "prompt": "Close this page. On the account production hang `FullAWSAccess` and a rule with Deny for `s3:DeleteBucket`. The role helper has a policy with Allow for `s3:ListBucket` and `s3:DeleteBucket`. Write the answer and the reason for three requests of the helper: show the files of a bucket, delete a bucket, make a table. Then say who can change each no.",
        "answer": {"lang": "md", "src": "1. Show the files: yes. Above says yes to all but one action, and inside has a yes for it.\n2. Delete a bucket: no. Above, a written no fits. Only the top account can change it.\n3. Make a table: no. Above says yes, but inside no sentence permits it. The admin of the account can change it."}},
    "recap": ["In one account, one wrong word is enough, because the rights are good for both sides.",
              "A region says where a thing stands. An account says whose it is, and rights end at its wall.",
              "Move the test out into a new account, and let the live shop stay where it is.",
              "A rule does not bind a person who can remove it. So hang the rule in the account above.",
              "A rule above gives no right. A request needs a yes from above and a yes from inside.",
              "Each exception needs a guard, and the logs need a different account than the people in them."],
    "quiz": [
        {"q": "A service control policy on an account has only one statement beside `FullAWSAccess`: Allow for `dynamodb:*`. A new role in this account has no policy. Can it read a table?",
         "options": ["Yes, because the rule above allows it", "No, because a rule above gives no right", "Yes, but only in one region", "Only the first time"], "answer": 1,
         "why": "Above, it is possible. But inside, no sentence gives the role this right. A request needs both."},
        {"q": "Teashop runs its live shop in the management account, and hangs a rule on the top of the organization: nobody deletes a table. An admin of the management account deletes a table. What happens?",
         "options": ["Access denied, because the rule stands at the top", "AWS asks a second person", "The table goes, because no such rule holds in the management account", "The rule deletes itself"], "answer": 2,
         "why": "Service control policies hold only for the member accounts. This is why no shop belongs in the management account."},
        {"q": "The refusal ends with: `with an explicit deny in a service control policy`. What do you do?",
         "options": ["Give the role `Allow *`", "Wait ten seconds, and try again", "Sign in as the root user of this account", "Ask the people of the top account, or take the way that the rule leaves open"], "answer": 3,
         "why": "The no does not lie in this account. No yes inside can reach it, and the root user of a member account is bound by it too."},
        {"q": "A rule says no to all roles whose name is not `pipeline`. What must you check next?",
         "options": ["If the pipeline is fast", "Who can take or change the role `pipeline`", "If the name is long enough", "If the account has a budget"], "answer": 1,
         "why": "The exception is a door. If an admin can write the role `admin` into the trust policy of `pipeline`, the rule stops nobody."},
        {"q": "How does a person in one account get into another one, with no second user?", "from": "d13",
         "options": ["With the access key of a colleague", "With the root user", "The person takes a role there, and its trust policy names the person", "It is not possible"], "answer": 2,
         "why": "A role has no password. Its trust policy says who may take it, and this can be a user or a role from a different account. Then temporary keys come."}],
    "terms": [
        {"term": "Account", "plain": "In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default."},
        {"term": "Organization", "plain": "A family of accounts, with one bill and with rules from one place."},
        {"term": "Management account", "plain": "The account at the top of an organization. It makes accounts and hangs rules. The lesson calls it the top account."},
        {"term": "Organizational unit (OU)", "plain": "A group of accounts. A rule on the group counts for each account in it."},
        {"term": "Service control policy (SCP)", "plain": "A rule above an account. It gives no right, and it limits all users and roles inside, also the root user."},
        {"term": "Organization trail", "plain": "One order of the top account that sends the log of all accounts into one bucket."},
        {"term": "Landing zone", "plain": "A prepared set of accounts with its rules, for teams that come later."},
        {"term": "Guardrail", "plain": "A rule for all accounts that stops a dangerous thing or reports it."}],
    "commands": [
        {"cmd": "aws sts get-caller-identity", "what": "Ask in which account you are, and with which role."},
        {"cmd": "export AWS_PROFILE=test", "what": "Choose the profile for this window."},
        {"cmd": "unset AWS_REGION", "what": "Take the region of this window away. Then the profile decides."},
        {"cmd": "aws organizations list-accounts --profile top", "what": "Show all accounts of the family."},
        {"cmd": "aws organizations attach-policy --policy-id $RULE --target-id 123456789012 --profile top", "what": "Hang a rule on an account or on a group."},
        {"cmd": "aws organizations list-policies-for-target --target-id 123456789012 --filter SERVICE_CONTROL_POLICY --profile top", "what": "Show the rules that hang directly on an account."}],
    "explain_back": {
        "prompt": "A colleague says: \"I am the administrator of production, so I must be able to do everything there.\" Answer in four sentences.",
        "answer": "You can do everything that is possible in this account. What is possible, the rule above decides, and it lies in a different account. So a tired evening of yours cannot delete the live table, and nobody can use your role for it. If the table must really change, the pipeline does it, or two people change the rule."},
    "interview": [
        {"q": "Why do you give production its own account?",
         "a": "An account is the border for rights by default. A test role has no rights in production, so a wrong script or a stolen key of the test cannot reach it. I also see the cost of each side, and the limits of one side do not stop the other. A region or a name does not give me this, because one set of rights is good for both."},
        {"q": "What is the difference between an IAM policy and a service control policy?",
         "a": "An IAM policy lies in the account and gives a right to a role or a user. A service control policy lies above the account. It gives nothing, it only limits what is possible, for all roles and users and also for the root user. A request needs a yes from both. It does not limit the management account, and it does not limit the roles that AWS services make for themselves (service-linked roles)."},
        {"q": "How do you bring a new service control policy into use?",
         "a": "First I look in the logs or in the last accessed information if somebody uses the action. Then I hang the policy on a group with one test account, and try the work of each day and the pipeline. After that, I move it to the live group, never first to the top. I keep the policy in Git, and I know who can take it away in an emergency."},
        {"q": "Where do you keep the logs of many accounts?",
         "a": "In an account of its own. An organization trail writes the events of all accounts into one bucket there, and the member accounts cannot stop it. Only few people can read it, and nobody has the daily right to delete. If a person takes over production, the traces are still there."}],
    "deeper": {"minutes": 6, "body": """What if the pipeline is broken, and the live table must get larger in the next ten minutes? The rule stops the admin, and this is what you wanted. But now it hurts.

Plan this case before it comes. Three ways, from the best to the worst:

| Way | What it costs |
|---|---|
| A second exception: a role `emergency`, with an alarm for each use | one more door that needs a guard |
| One of the two people of the top account takes the rule off for an hour | somebody must be awake, and must hang it on again |
| The admin can always take the rule off | the rule is only a paper |

For the first way, the condition gets a list:

```json
"ArnNotLike": {
  "aws:PrincipalArn": [
    "arn:aws:iam::*:role/pipeline",
    "arn:aws:iam::*:role/emergency"
  ]
}
```

And the second statement needs both roles too, or you open the hole of part 7 again.

`answer.py` can read this list. Try it: change a copy of `live-rule.json`, give it to the rule with `update-policy`, and ask for the role `admin`. The answer must still be no.

A second question: why is the rule a list of noes, when the lesson about rights said that such a list is never complete? Because it has a different job. The policy inside gives a role its few rights, and it is a short list of yeses. The rule above is only for the few things that must never occur, whoever makes a mistake inside."""},
    "sources": [
        {"title": "AWS Organizations: Service control policies", "url": SCP},
        {"title": "AWS Organizations: How the levels work together", "url": EVAL},
        {"title": "AWS Organizations: Best practices for the management account", "url": MGMT},
        {"title": "CloudTrail: A trail for an organization", "url": TRAIL},
        {"title": "AWS: Organizing your environment with multiple accounts", "url": WHITE}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d83.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d83.json"
# each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
for n in (2, 3, 4, 5, 6, 7, 8):
    c = L["sections"][n - 1]["try"]["code"]; a, b = c["src"].split("\n", 1)
    c["src"] = "source practice/env && " + ("" if len(a) < 42 else "\\\n    ") + a + "\n" + b
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "teashop-accounts"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
