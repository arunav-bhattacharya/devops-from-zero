"""Lesson d14, "A server with no open door", one part for each chapter of the film. Run: python3 redo/brief/gen/d14.py

Each terminal output comes from a run on the test Mac of labs/practice-desk-server: against moto 5.2.7, a local program that answers like AWS, and in containers of Ubuntu 24.04 (redo/brief/runs/d14).
No AWS account and no call to AWS. Each fact about AWS comes from its documentation, opened in December 2026 (docs/stories/notes/d14.md).
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d14_fig import F3
LAB = ROOT.parent / "labs/practice-desk-server"
code = lambda name: (LAB / name).read_text().rstrip()
AWS = "https://docs.aws.amazon.com/"
EC2 = AWS + "AWSEC2/latest/UserGuide/"
SSM = AWS + "systems-manager/latest/userguide/"
CW = AWS + "AmazonCloudWatch/latest/monitoring/"
UNIT = "https://unit42.paloaltonetworks.com/exposed-services-public-clouds/"

S0 = """Close the rule first, and then replace the server. A clean server is only a server that you built new.

| Step | Why |
|---|---|
| 1. Delete the rule for port 22 | No new stranger comes in |
| 2. Take the server out of the load balancer | Customers use the other copy |
| 3. Keep a copy of its disk, if somebody must examine it | After the delete, all signs are gone |
| 4. Change each password and key that was on the server | The stranger can have a copy |
| 5. Build a new server, and terminate the old one | Nobody knows what is different on it |

How long does an open port 22 stay alone? In 2021, security researchers put 320 test servers on the internet, some with passwords such as `guest:guest`. Strangers got into 80 percent of them in 24 hours. An SSH server of the test was taken 26 times each day, on average.

An open port alone does not let a stranger in. Three things came together on the old server of Emma:

- It still had a public address, because nobody removed it.
- Port 22 was open to all addresses.
- It accepted passwords.

In [the network of Practice Desk](#d12), the servers of the app have no public address. A usual image in AWS accepts only keys.

The box shows it with two containers on your computer, an old server and a stranger. These are the last lines of its log:

```text
$ grep "password for" auth.log | tail -3
Failed password for invalid user guest from 203.0.113.77 port 48646 ssh2
Failed password for invalid user oracle from 203.0.113.77 port 45502 ssh2
Accepted password for test from 203.0.113.77 port 45512 ssh2
```

Try passwords only on your own two containers. On the server of somebody else, it is a crime."""

S1 = """Choose three things for a server: a size, an image and a region. The size decides the price.

This is the list price of the small server of Emma for 30 days, in US East, in December 2026. Other regions cost a little more.

| Part | Price | 30 days |
|---|---|---|
| `t4g.micro`, 2 processors, 1 GiB | 0.0084 dollars for one hour | 6.05 dollars |
| Public address | 0.005 dollars for one hour | 3.60 dollars |
| Disk, 8 GB, type gp3 | 0.08 dollars for one GB and month | 0.64 dollars |

A processor is the part that calculates. Memory holds what the programs need at this moment, and it is empty after a stop. The disk keeps the files. A server with a full processor answers late, and a server with full memory ends programs.

The state of the server decides which parts you pay:

| State | Server | Address | Disk |
|---|---|---|---|
| running | Yes | Yes | Yes |
| stopped | No | No, it gets a new one at the next start | Yes |
| terminated | No | No | No, by default it goes too |

A fixed address (Elastic IP) is different. It costs money until you give it back, even when no server uses it.

**The image must fit the processor.** `t4g` has an ARM processor, so the image is `arm64`. For `t3` you need `amd64`. The script asks for the image by its name, and EC2 finds the newest number:

```bash server-up.sh:4
#!/usr/bin/env bash
# (the two lines for the image)
UBUNTU=/aws/service/canonical/ubuntu/server/24.04/stable/current
IMAGE="${IMAGE:-resolve:ssm:$UBUNTU/arm64/hvm/ebs-gp3/ami-id}"
```

One more trap with a `t` size: it is made for short work. The `t4g.micro` may use 10 percent of its processors all day. For more, it spends credits. When these are gone, it stays fast by default, and AWS puts a small extra amount on the bill.

The box starts a practice AWS on your computer. It is moto, a free program that answers like AWS. You need no account, and no real server starts."""

S2 = """Check four things before you call a server with Session Manager. If one of the first three is missing, the message is `TargetNotConnected`, and it does not say which one.

| What | Where | In this lesson |
|---|---|---|
| Agent | On the server | It is in the Ubuntu image already |
| Right | The role of the server | `AmazonSSMManagedInstanceCore` |
| Way out | Port 443, to `ssm`, `ssmmessages` and `ec2messages` | Open by default |
| Plugin | Your laptop | Version 1.2.764.0 or newer |

A rule for the way in names the addresses that may call, as in [the plan of the network](#d12). The number after the slash says how much of the address is fixed:

| In the rule | Who may call |
|---|---|
| `203.0.113.9/32` | One address: all four numbers are fixed |
| `10.0.1.0/24` | 256 addresses: the first three numbers are fixed |
| `0.0.0.0/0` | Each address of the internet: nothing is fixed |

The test server has a public address for its way out, but no rule lets a call in. A server in a private subnet has no public address. It uses a NAT gateway or private endpoints of AWS for the way out.

The same message also comes when the region of your profile is wrong.

The role has two policies. The first one is from AWS, for the agent. The second one is your own, for the app files:

```json server-policy.json:12
""" + code("server-policy.json") + """
```

Who may take this role? Not a user, but the service EC2:

```json server-trust.json:6
""" + code("server-trust.json") + """
```

The lesson [An AWS account with no stored key](#d13) explains the two kinds of policy.

EC2 gives the role to the server in an instance profile. This is only a cover around one role. The website makes it alone, and a script must make it.

A program on the server gets the temporary keys from the address `169.254.169.254`. Only the server itself can reach it. AWS changes the keys by itself before they end. `server-up.sh` sets `HttpTokens=required`: a program must first get a token there. This makes it harder to steal the keys through a fault in the app."""

S3 = """Write the script of the first start so that it stops at the first error, and so that you can read what it did.

```bash first-start.sh:3
""" + code("first-start.sh") + """
```

`server-up.sh` puts the name of the bucket in place of `__BUCKET__`. Then it gives the file to EC2 as user data. Some rules for such a script:

- The first line is `#!` and a program. Without it, the script does not run.
- It runs as root, so it has no `sudo`.
- Nobody can answer a question, so `apt-get` needs `-y`.
- It has 16 KB at most.
- It has no password and no key in it. Each person who can look at the server can also read this script.

It runs only on the first start. If you change it later, the old server does not run it again. So start a new server, and terminate the old one.

Before you pay for a server, run the script in a container. `rehearse.sh` does this. It uses a role with the same `server-policy.json`, so it also tests the rights. In a run with a wrong package name, the script ended with exit code 100, and the log had one line that matters:

```text
$ docker exec practice-desk-rehearsal \\
    tail -1 /var/log/cloud-init-output.log
E: Unable to locate package gunicron
```

What does the container not show? The role on a real server, the agent, and the time of a real first start. AWS says only that the script needs extra time."""

S4 = """Open a session with the ID of the server. This needs a real account and the plugin on your laptop. **A real server costs money** until you terminate it. So run `./cleanup.sh` on the same day.

```bash
$ export INSTANCE_ID=i-0123456789abcdef0
$ aws ssm start-session --target $INSTANCE_ID
```

The prompt is a simple `$`, and you are `ssm-user`. This user has `sudo`. So the right to open a session is the right to do all things on the server. Give it only to people who need it. `exit` ends the session, and after 20 minutes with no input it ends by itself.

This is the second session of Emma. It brings port 8000 of the server to her laptop:

```bash
$ aws ssm start-session --target $INSTANCE_ID \\
    --document-name AWS-StartPortForwardingSession \\
    --parameters portNumber=8000,localPortNumber=8000
```

While it is open, `curl localhost:8000` in a second terminal gets the answer of the app. The app listens only on `127.0.0.1` of the server, and this is enough: the agent is on the same server.

CloudTrail, the log of all calls to AWS, has each start of a session with the name of the user. You can also store what somebody typed, in a bucket or in CloudWatch. For a session with a port, only the start is there, not the contents.

The service file makes the app strong against a crash:

```ini practice-desk.service:11
""" + code("app/practice-desk.service") + """
```

`Type=notify` means that the app itself says when it is ready. So `first start: done` comes only when the app answers. `Restart=on-failure` starts the app again after a crash, but not after `systemctl stop`. The lesson [Users, permissions and services](#d06) explains such a file.

You cannot open a real session in the practice AWS. The box uses a container with the same user and the same service."""

S5 = """Make the alarm before you need it, and test the way to your mailbox.

```bash alarm.sh:20
""" + code("alarm.sh") + """
```

`--period 300 --evaluation-periods 2` means two times five minutes. A new alarm begins with the state `INSUFFICIENT_DATA`, because it has no numbers yet. This is normal.

An alarm on the processor does not see all problems:

| Problem | Does this alarm see it? | What you need |
|---|---|---|
| A program uses the processor | Yes, after 10 to 15 minutes | Nothing more |
| The memory or the disk is full | No | The CloudWatch agent on the server |
| The app does not answer | No | A check from outside |
| A stranger only reads your data | No | Logs, and few rights |

Then delete what you do not need. The order in `cleanup.sh` is important, because AWS refuses to delete a thing that is in use:

1. The server, and wait until it is gone.
2. The alarm and its mailbox.
3. The security group.
4. The instance profile, and then the role.
5. The bucket.

The server and its disk have the tag `Project=practice-desk-test`. The script finds the server by this tag, so it does not touch the old server or the server of a colleague. At the end, it counts:

```text
servers: 0
disks: 0
fixed addresses: 0
buckets: 0
```

The real alarm goes back to its true state after the test, often within seconds. The practice AWS keeps the state `ALARM`."""

S6 = """Take the simplest thing that can run your app. A server is the choice with the most work.

| You have | Use | Your work |
|---|---|---|
| One small web app in a container | A container service, for example Amazon ECS Express Mode | The image |
| A program that needs the full computer | A server, as in this lesson | Updates, disk, users, alarms |
| Many equal servers | An image with the app in it, or [Ansible](#d36) | One change for all |
| A server that must have SSH | EC2 Instance Connect Endpoint, or port 22 only for your network | Keys and one rule |

AWS App Runner was a usual answer for the first line. It does not take new customers now, and AWS names ECS Express Mode in its place.

Then look at your own account, one region after the other. This is the script of the last box:

```bash open-rules.sh:7
""" + code("open-rules.sh") + """
```

Read its lines with care:

- `22 22` is SSH for all people. Close it.
- `80` and `443` on a load balancer are usual. Customers come in there.
- `-1 -1` means all ports. Close it.
- `0 65535` has port 22 in it too.

A security group has no field for an end date. If you must open a port, write the date and your name into the description, and put the delete into your calendar."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Watch a stranger at an open port", 8,
    ["Open the folder `labs/practice-desk-server`, and start Docker. Run the first line of the box. It needs 1 to 2 minutes the first time.",
     "Run the two `grep` lines. The first one counts the wrong passwords. The second one shows who got in.",
     "Run `./open-door.sh keys`. Now the same server accepts only keys.",
     "Run the last line. It deletes the containers."],
    "Seven guesses end with `no`, and `test:test` ends with `in`. The log has 7 wrong passwords and one line `Accepted password for test`. With keys, all eight guesses end with `no`.",
    "./open-door.sh\ngrep -c \"Failed password\" auth.log\ngrep \"Accepted\" auth.log\n./open-door.sh keys\n./open-door.sh stop")
T1 = step("Look at a rented server", 5,
    ["Run the first two lines of the box. They start the practice AWS. You need uv and version 2 of the AWS command line.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the next command. It lists the servers. The old server of Emma is there.",
     "Run the last command. It asks for the size `t4g.micro`."],
    "One server with the size `t4g.micro` and the state `running`. The size has 2 processors and 1024 MiB of memory.",
    "./practice.sh\nsource practice/env\naws ec2 describe-instances --output text \\\n  --query 'Reservations[].Instances[].[InstanceId, InstanceType, State.Name]'\naws ec2 describe-instance-types \\\n  --instance-types t4g.micro --output text \\\n  --query 'InstanceTypes[].[VCpuInfo.DefaultVCpus, MemoryInfo.SizeInMiB]'")
T2 = step("Make the parts, but no server", 6,
    ["Run the first line of the box. It makes the bucket, the role and the security group, and then it does a dry run.",
     "Run the next two commands. They show the rules of the new group: `True` is the way out, `False` is the way in.",
     "Run the last command. It shows the policies from AWS on the role."],
    "The fourth line says `dry run: the start is allowed`. The new group has one rule only, and it begins with `True`. The role has the policy `AmazonSSMManagedInstanceCore`.",
    "./server-up.sh test\ngroup=$(aws ec2 describe-security-groups --output text \\\n  --filters Name=group-name,Values=practice-desk-web \\\n  --query 'SecurityGroups[0].GroupId')\naws ec2 describe-security-group-rules --output text \\\n  --filters Name=group-id,Values=$group \\\n  --query 'SecurityGroupRules[].[IsEgress, FromPort, CidrIpv4]'\naws iam list-attached-role-policies \\\n  --role-name practice-desk-server --output text")
T3 = step("Let the first start fail, and find the word", 9,
    ["Run the first line of the box. It starts the server in the practice AWS. No real computer starts there.",
     "Run the next line. It runs a script with one wrong word in a container. Then read the last line of its log.",
     "Run `diff`, and find the two letters.",
     "Run the last two commands. They do the same with the correct script. This needs 1 to 3 minutes."],
    "The practice AWS shows the state `running`. The wrong script ends with exit code 100, and its log names the package `gunicron`. The correct script ends with exit code 0, and with `first start: done`.",
    "./server-up.sh\n./rehearse.sh first-start-wrong.sh\ndocker exec practice-desk-rehearsal \\\n  tail -1 /var/log/cloud-init-output.log\ndiff first-start.sh first-start-wrong.sh\n./rehearse.sh\ndocker exec practice-desk-rehearsal \\\n  tail -1 /var/log/cloud-init-output.log")
T4 = step("Kill the app, and watch it come back", 5,
    ["Run the first command of the box. It makes a short word, `on`: do this on the practice server, as the user of a session.",
     "Run the next two lines. Find the user of the app in the answer.",
     "Run the line with `kill`. Then run the last three lines: `sleep 5` waits 5 seconds, and then you see the counter and the app."],
    "You are `ssm-user`, and the app is `desk`. After the kill, the app answers again, and the counter is `NRestarts=1`.",
    "on() { docker exec -u ssm-user \\\n  practice-desk-rehearsal \"$@\"; }\non whoami\non curl -s localhost:8000\non sudo systemctl kill -s KILL practice-desk\nsleep 5\non systemctl show practice-desk -p NRestarts\non curl -s localhost:8000")
T5 = step("Test the alarm, and count to zero", 6,
    ["Run the first command of the box. It stores the ID of the server in `INSTANCE_ID`.",
     "Run `./alarm.sh`. The practice AWS sends no real email.",
     "Run the next two commands. One sets the state by hand, and one shows it.",
     "Run `./cleanup.sh`, and read its last four lines."],
    "The alarm has the state `ALARM` and your reason. The cleanup deletes five things, and the four last numbers are 0.",
    "export INSTANCE_ID=$(aws ec2 describe-instances \\\n  --filters Name=tag:Name,Values=practice-desk-server \\\n    Name=instance-state-name,Values=running \\\n  --query 'Reservations[].Instances[].InstanceId' \\\n  --output text)\n./alarm.sh emma@example.com\naws cloudwatch set-alarm-state \\\n  --alarm-name practice-desk-cpu \\\n  --state-value ALARM --state-reason \"a test by hand\"\naws cloudwatch describe-alarms --output text \\\n  --query 'MetricAlarms[].[AlarmName, StateValue, StateReason]'\n./cleanup.sh")
T6 = step("Find the open rule, and close it", 4,
    ["Run the first line of the box. It lists the rules for the full internet.",
     "Run the next two commands. They store the ID of the old group, and delete the rule.",
     "Run the first line again."],
    "The first list has one line: port 22, `for five minutes`. The delete ends with `true`. The second list is empty.",
    "./open-rules.sh\ngroup=$(./open-rules.sh | cut -f 1)\naws ec2 revoke-security-group-ingress \\\n  --group-id \"$group\" --protocol tcp --port 22 \\\n  --cidr 0.0.0.0/0 --query Return\n./open-rules.sh")

FILM = "The film and the lesson diagram show this picture already. The part adds files, tables and exceptions."
doc = lambda t, u, k="docs": {"title": t, "url": u, "kind": k}
SECTIONS = [
    {"h": "Five minutes in spring", "steps": [1, 3], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "A stranger was on the server. What do you do first?",
     "next": "What does a new server cost, and what is on its disk?",
     "refs": [doc("Unit 42: 320 test servers with open ports", UNIT, "read"), doc("AWS: users on a Linux server, keys and passwords", EC2 + "managing-users.html")]},
    {"h": "A server is rented", "steps": [4, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "Three prices and three states with the same properties are tables.",
     "q": "What does a new server cost, and what is on its disk?",
     "next": "How do you get into a server that lets nobody in?",
     "refs": [doc("AWS: states of a server and their cost", EC2 + "ec2-instance-lifecycle.html"), doc("AWS: price of a public address", "https://aws.amazon.com/vpc/pricing/"),
              doc("AWS: an image by its name", EC2 + "using-systems-manager-parameter-to-find-AMI.html"), doc("AWS: credits of the small sizes", EC2 + "burstable-credits-baseline-concepts.html")]},
    {"h": "A server with no way in", "steps": [8, 10], "still": "9.96", "body": S2, "try": T2, "figure": F3,
     "q": "How do you get into a server that lets nobody in?",
     "next": "Who installs the app, when nobody goes onto the server?",
     "refs": [doc("AWS: what Session Manager needs", SSM + "session-manager-prerequisites.html"), doc("AWS: rules of a security group", EC2 + "security-group-rules.html"),
              doc("AWS: when a session does not start", SSM + "session-manager-troubleshooting.html"), doc("AWS: the temporary keys on a server", EC2 + "instance-metadata-security-credentials.html")]},
    {"h": "It installs itself", "steps": [11, 13], "still": "11.96", "body": S3, "try": T3, "no_figure": "The part is one file and its log.",
     "q": "Who installs the app, when nobody goes onto the server?",
     "next": "The server is on. How do you look at the app?",
     "refs": [doc("AWS: user data", EC2 + "user-data.html"), doc("AWS: no secrets in user data", EC2 + "ec2-instance-metadata.html")]},
    {"h": "Get in with no open port", "steps": [14, 17], "still": "14.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The server is on. How do you look at the app?",
     "next": "Who tells you when something is wrong, and what is left at the end?",
     "refs": [doc("AWS: start a session, and forward a port", SSM + "session-manager-working-with-sessions-start.html"), doc("AWS: the end of a quiet session", SSM + "session-preferences-timeout.html"),
              doc("AWS: which sessions are in the log", SSM + "session-manager-auditing.html")]},
    {"h": "Watch it, then delete it", "steps": [18, 21], "still": "18.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Who tells you when something is wrong, and what is left at the end?",
     "next": "Is a server the right thing for your app?",
     "refs": [doc("AWS: how an alarm decides", CW + "alarm-evaluation.html"), doc("AWS: set the state of an alarm by hand", AWS + "cli/latest/reference/cloudwatch/set-alarm-state.html"),
              doc("AWS: confirm an email address", AWS + "sns/latest/dg/sns-email-notifications.html")]},
    {"h": "When you need no server", "steps": [22, 24], "still": "22.96", "body": S6, "try": T6, "no_figure": "Four cases with the same properties are a table.",
     "q": "Is a server the right thing for your app?",
     "next": "You have scripts that make a server and delete it. How does such a script tell you the truth when it fails? The lesson [A script that tells the truth](#d15) shows it.",
     "refs": [doc("AWS: ECS Express Mode", AWS + "AmazonECS/latest/developerguide/express-service-overview.html"), doc("AWS: App Runner is closed for new customers", AWS + "apprunner/latest/dg/what-is-apprunner.html"),
              doc("AWS: EC2 Instance Connect Endpoint", EC2 + "connect-using-eice.html"), doc("AWS: the check for port 22", AWS + "securityhub/latest/userguide/ec2-controls.html")]},
]

L = {
    "id": "d14", "format": 2, "title": "A server with no open door", "minutes": 80, "film": "d14-concept", "terminal": {"dir": "practice-desk-server", "branch": ""},
    "lead": "Emma opens a port for five minutes, and forgets it for half a year. A stranger guesses a simple password. The cure is a server that lets nobody in, and calls out itself.",
    "goal": "By the end, you can start a small server in AWS that has no open port and installs its app itself. You can also get into it, set an alarm, and delete each part of it.",
    "before": [
        {"id": "d13", "idea": "A role is a name with rights and no stored key. The command line asks AWS who you are."},
        {"id": "d12", "idea": "A security group is a firewall around a server, and the load balancer is the door for customers."},
        {"id": "d06", "idea": "systemd starts a program as a service, with its own user."}],
    "warmup": {
        "q": "You stop a test server in AWS for the weekend. You do not delete it. What costs money until Monday?",
        "options": ["Nothing, because a stopped server is free", "Its disk", "The full price, as if it runs", "Only the license of Linux"],
        "answer": 1,
        "why": "A stopped server costs nothing for the processor, but its disk is still there, and you pay for it. The part \"A server is rented\" has a table with the three states."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the server with a house that has no front door. The caretaker inside is the agent. He calls an office, and this is Session Manager. The note for the first day is the user data. This picture stops at one place: the caretaker thinks when the note is wrong, but the script stops.",
    "in_your_world": "You meet this idea when a tool calls out from a closed network. A runner of GitHub in your own network does it, and so do Cloudflare Tunnel and Tailscale. You meet user data in Terraform files as `user_data`, and in the settings of server groups that grow alone.",
    "mistake": "The usual mistake is to believe the word `running`. The server is on, but the script of the first start stopped at a small error, so no app is there. Open a session, and read `/var/log/cloud-init-output.log` from its end. If the session does not start either, look at the role first.",
    "compare": {
        "title": "Three ways onto a server",
        "head": ["Question", "SSH, port 22", "Instance Connect Endpoint", "Session Manager"],
        "rows": [["Rule for the way in", "Yes", "Yes, only from the endpoint", "No"],
                 ["Who checks you", "The server, with a key", "AWS, and then the server", "AWS, with your user"],
                 ["Needs on the server", "An SSH service", "An SSH service", "The agent and a role"],
                 ["It works outside of AWS", "Yes", "No", "Yes, with a registration"]],
        "note": "SSH with keys, and only from your own network, is acceptable. SSH with passwords from all addresses is not."},
    "worked": {
        "title": "Be the security group for four calls",
        "steps": [
            {"say": "You are the group `practice-desk-web`. Your list for the way in is empty. Your list for the way out allows all."},
            {"say": "Call one: a stranger from the internet wants port 22. You look at the way in. No line fits, so you drop the call. The stranger gets no answer at all."},
            {"say": "Call two: the agent on the server wants to talk to `ssmmessages` on port 443. You look at the way out. It is allowed, and you remember this connection."},
            {"say": "Call three: data comes back from AWS on the same connection. You do not look at the way in, because you remember the connection. It may pass."},
            {"say": "In this data are the letters that Emma types: `whoami`. For you, this is only an answer to the call of the agent.",
             "code": "way in    (no line)\nway out   all ports, all addresses\nopen      server -> ssmmessages:443", "lang": "text"},
            {"say": "Call four: the load balancer wants port 8000. No line fits, so you drop it. Before customers come, you need one line for it. The task below adds it."}]},
    "lab": {
        "title": "Let only the load balancer in", "minutes": 25,
        "files": ["labs/practice-desk-server/server-up.sh", "labs/practice-desk-server/first-start.sh", "labs/practice-desk-server/cleanup.sh"],
        "run": "source practice/env && ./server-up.sh test",
        "steps": ["Run the command above. The cleanup deleted the group `practice-desk-web`, and this makes it again.",
                  "Make a second security group with the name `practice-desk-lb`, for the load balancer.",
                  "Add one rule to `practice-desk-web`: port 8000, and the source is the group `practice-desk-lb`, not an address.",
                  "Run `./open-rules.sh`. The new rule must not be in the list.",
                  "The app listens only on `127.0.0.1`. Change one word in `app/practice-desk.service`, so that the load balancer can reach it. Upload it with `./server-up.sh test`, and test it with `./rehearse.sh`."],
        "hints": ["`aws ec2 authorize-security-group-ingress` has the option `--source-group`.",
                  "`0.0.0.0:8000` means: listen on all addresses of this server. The security group still decides who gets there."],
        "done_when": "The rule has the ID of the other group in place of an address. In the container, `systemctl status practice-desk` shows `--bind 0.0.0.0:8000`. Then run `./cleanup.sh`, delete the group `practice-desk-lb`, and run `./rehearse.sh stop` and `./practice.sh stop`."},
    "drill": {
        "title": "Write the first lines of a first start", "minutes": 5,
        "prompt": "Close this page. Write a script for the first start of a server that installs nginx and starts it. It must stop at the first error, and it must not ask a question. Then compare it with the answer.",
        "answer": {"lang": "bash", "src": "#!/bin/bash\nset -euo pipefail\nexport DEBIAN_FRONTEND=noninteractive\napt-get update\napt-get install -y nginx\nsystemctl enable --now nginx\necho \"first start: done\""}},
    "recap": ["After a stranger was on a server, close the rule, change the keys, and build a new server.",
              "A stopped server still costs money for its disk. A terminated one does not.",
              "The agent calls out, so the security group needs no rule for the way in.",
              "User data runs one time, as root, and its log is `/var/log/cloud-init-output.log`.",
              "A session can bring a prompt or a port, and the way is gone when you close it.",
              "Test the alarm by hand, and count what is left after a cleanup."
              ],
    "quiz": [
        {"q": "`aws ssm start-session` says `TargetNotConnected`. The server runs, and the security group has no rule for the way in. What do you do?",
         "options": ["Open port 22", "Open port 443 for the way in", "Look at the role of the server, its way out and your region", "Make a new access key"],
         "answer": 2, "why": "The agent calls out, so no rule for the way in is necessary. It needs a role with the right for Session Manager, and a way out on port 443. A wrong region gives the same message."},
        {"q": "AWS shows the new server as `running`, but the app does not answer after ten minutes. Where do you look first?",
         "options": ["In the bill", "In `/var/log/cloud-init-output.log` on the server", "In the list of images", "In the log of the load balancer"],
         "answer": 1, "why": "`running` means only that the computer is on. The script of the first start writes its output into this log, and it stops at the first error."},
        {"q": "You find a mistake in `first-start.sh`, and correct it. The server with the mistake runs already. What is the simplest way?",
         "options": ["Stop and start the server, so the script runs again", "Terminate it, and start a new one with the new script", "Wait until the script runs in the night", "Change the image"],
         "answer": 1, "why": "User data runs only on the first start. A new server runs the new script from the start, so you also know that the full script works."},
        {"q": "Your alarm never sent an email, also in a test by hand. The state changed to `ALARM`. What is the most probable reason?",
         "options": ["The processor was too slow", "The security group stops the email", "Nobody confirmed the email address", "The server has no public address"],
         "answer": 2, "why": "The alarm writes to a mailbox in AWS. The mailbox sends nothing to an address that nobody confirmed. Look for the first message, also in the spam folder."},
        {"q": "The app files are in a closed bucket. How does the new server get the right to read them?", "from": "d13",
         "options": ["With the password of the root user", "With an access key in the script of the first start", "With a public bucket", "With a role that allows only this"],
         "answer": 3, "why": "The role gives temporary keys to the programs on the server. No stored key is on the disk or in the script, and the policy allows only to read these files."}],
    "terms": [
        {"term": "Instance", "plain": "A rented server in AWS. You pay for each second that it runs."},
        {"term": "AMI", "plain": "Amazon Machine Image: a finished disk with a system on it. A new server starts with a copy."},
        {"term": "Security group", "plain": "A firewall around a server, with one list for the way in and one for the way out."},
        {"term": "SSM agent", "plain": "A small program on the server. It calls AWS from the inside, and keeps the connection open."},
        {"term": "Session Manager", "plain": "The service that checks who you are and connects you with the agent of a server."},
        {"term": "User data", "plain": "A script that a new server runs one time, on its first start, as root."},
        {"term": "Instance role", "plain": "The rights of a server. Programs on it get temporary keys, and no key is on the disk."},
        {"term": "Alarm", "plain": "A rule about one number. When the number is too high, for example for ten minutes, it sends a message."}],
    "commands": [
        {"cmd": "aws ssm start-session --target INSTANCE_ID", "what": "Open a prompt on the server, with no open port."},
        {"cmd": "sudo tail /var/log/cloud-init-output.log", "what": "Read the end of the log of the first start, on the server."},
        {"cmd": "systemctl is-active practice-desk", "what": "Ask if the service runs."},
        {"cmd": "aws cloudwatch set-alarm-state --alarm-name NAME --state-value ALARM --state-reason test", "what": "Test the way from the alarm to your mailbox."},
        {"cmd": "aws ec2 terminate-instances --instance-ids INSTANCE_ID", "what": "Delete a server. By default, its first disk goes too."}],
    "explain_back": {
        "prompt": "A teammate says: \"A server with no open port is useless, because we cannot repair it.\" Explain how you get in, and who decides it.",
        "answer": "A small program on the server, the agent, calls AWS from the inside and keeps this connection open. I ask Session Manager for a session, and AWS checks my user and my rights. Then it connects me with the open connection. So no rule for the way in is necessary, and a stranger finds no port."},
    "interview": [
        {"q": "How do you get a shell on a server that has no SSH port open?",
         "a": "With Session Manager. The agent on the server keeps a connection to AWS open, from the inside, on port 443. I run `aws ssm start-session`, AWS checks my rights, and it connects me with the agent. The server needs the agent, a role with `AmazonSSMManagedInstanceCore`, and a way out."},
        {"q": "What is the difference between stop and terminate?",
         "a": "Stop turns the server off and keeps its disk, so I still pay for the disk, and I can start it again. Terminate deletes the server, and by default its first disk too. For a test, I terminate, and then I look for disks and fixed addresses that are left."},
        {"q": "A stranger was on one of your servers. Do you repair it?",
         "a": "No. I close the way in, take the server out of the traffic, and keep a copy of the disk if somebody must examine it. I change each key and password that was on it. Then I build a new server from the script, because nobody can prove that the old one is clean."},
        {"q": "How does a program on a server read from a closed bucket, with no key on the disk?",
         "a": "The server has a role with a policy for this bucket. The command line and the libraries of AWS ask an address that only the server can reach, and they get temporary keys. AWS changes these keys by itself."}],
    "deeper": {"minutes": 8, "body": """Why does a team with many servers not install the app on each first start?

The script of this lesson needs three things from outside each time: the packages of Ubuntu, the command line of AWS and the bucket. If one of them does not answer, the new server has no app. For one test server, this is acceptable. For a group that must grow in one minute, it is not.

| | Install on the first start | An image with the app in it |
|---|---|---|
| Work before | None | Build a new image for each version |
| Time to the first answer | Longer, because the installs run first | Less, because the app is there already |
| Can fail at the start | Yes, at each download | Only at the settings |
| Good for | One server, tests | Groups that grow alone |

A tool such as Packer makes such an image. It starts a server, runs your script on it, keeps the disk as a new AMI, and deletes the server. A container image has the same idea: the app is built one time, and then it only starts. The lesson [Your first container](#d17) begins there.

What can the practice of this lesson not teach you? These things are different in the real AWS:

| Thing | Practice | Real AWS |
|---|---|---|
| The server | No computer starts | It runs your script |
| Session | `docker exec` | `aws ssm start-session` |
| Email | None | A message to confirm, then the alarm |
| Cost | None | Server, address and disk |

In a real account, these scripts cost money: about 1.5 cents for each hour, for the server, its address and its disk. If you forget the server, this is about 10 dollars each month. To do it, close the terminal of the practice first. Sign in with `aws login`, and use the same scripts. Run `./cleanup.sh` on the same day, and look at the bill one day later."""},
    "sources": [
        doc("AWS: Session Manager", SSM + "session-manager.html"), doc("AWS: user data", EC2 + "user-data.html"),
        doc("AWS: rules of a security group", EC2 + "security-group-rules.html"), doc("AWS: how an alarm decides", CW + "alarm-evaluation.html"),
        {"title": "Unit 42: exposed services in public clouds", "url": UNIT}],
}
for s in L["sources"]: s.pop("kind", None)

try:
    L["stage"] = json.loads((ROOT / "content/stage/d14.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d14.json"
# each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
for n in (3, 4, 5, 6, 7):
    c = L["sections"][n - 1]["try"]["code"]; a, b = c["src"].split("\n", 1)
    c["src"] = "source practice/env && " + ("" if len(a) < 42 else "\\\n    ") + a + "\n" + b
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "practice-desk-server"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
