"""Lesson d12, "A small network in the cloud", one part for each chapter of the film. Run: python3 redo/brief/gen/d12.py

Each terminal output comes from a run on the test Mac of the files in labs/practice-desk-network: redo/brief/runs/d12 (film, boxes, task).
No AWS account and no call to AWS. Each fact about AWS comes from its documentation, opened in December 2026 (docs/stories/notes/d12.md).
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d12_fig import F6, F7
LAB = ROOT.parent / "labs/practice-desk-network"
code = lambda name: (LAB / name).read_text().rstrip()
VPC = "https://docs.aws.amazon.com/vpc/latest/userguide/"
IAM = "https://docs.aws.amazon.com/IAM/latest/UserGuide/"
RDS = "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/"
ELB = "https://docs.aws.amazon.com/elasticloadbalancing/latest/"
COST = "https://docs.aws.amazon.com/cost-management/latest/userguide/"
REG = "https://docs.aws.amazon.com/global-infrastructure/latest/regions/"

S0 = """Count the zones of your copies, not only the copies. Two copies in one zone protect you from the loss of a server, and from nothing larger.

This is the old plan of Practice Desk, in the form that the script of this lesson reads:

```json plan.json:15
""" + code("steps/4-one-zone.json") + """
```

The two copies of the app are in `private-a`, and the database is there too. The load balancer is in two zones, but it has nothing in zone b that it can send a request to.

What does a second copy protect you from? It depends on its place:

| What fails | Two copies in one zone | Two copies in two zones |
|---|---|---|
| One program or one server | The app is open | The app is open |
| The power of one data center | The app can be closed | The app is open |
| One full zone | The app is closed | The app is open |
| One full region | The app is closed | The app is closed |

A test shows only the line that you test. The team of Practice Desk stopped one server, and the app was open. This test was good, and its result was true. It did not say anything about the zone.

You need no cloud account for this lesson. You plan the network in a file, and a small Python script checks it. The script knows the rules of AWS, but it does not talk to AWS."""

S1 = """Choose the region first, and then use two of its zones. A name of AWS has the two in one word: `eu-central-1` is the region Frankfurt, and `eu-central-1a` is one zone in it.

| | Region | Zone |
|---|---|---|
| What it is | A part of the world | One or more data centers in a region |
| Distance | Often in a different country | At most about 100 km from the other zones |
| What it protects you from | The loss of a full region | The loss of power, a fire, a flood |
| Copies of data | You must set them up | Fast enough for a copy of each change |

Three questions choose the region: Where are your users? In which country must the data stay? What does it cost there? The prices are different from region to region.

The provider and you share the work. For a rented server, the line is here:

- **The provider:** the building, the power, the machine, and the program that divides the machine.
- **You:** the operating system and its updates, your app, your data, who has rights, and the rules of the network.

When you rent a database as a service, the line moves. The provider also looks after the operating system and the program of the database.

The website of AWS, the console, shows the servers of one region at a time. So a new server in the wrong region seems lost. The name of the region is in the bar at the top. Look there first.

One detail is for teams with old accounts. In some regions, zone a in your account can be a different place than zone a in the account of a colleague. AWS also gives each zone an ID that is the same for all, for example `use1-az1`. Compare the IDs, not the letters."""

S2A = """Count a block in three steps: look at the number after the slash, find the numbers that are fixed, and multiply what is free.

An address has four numbers from 0 to 255. A computer writes each one with eight digits of 0 and 1, so all four are 32 digits. The number after the slash says how many of these digits are fixed, from the left:

| Slash | Fixed | Free | Addresses |
|---|---|---|---|
| `/32` | all four numbers | nothing | 1 |
| `/24` | the first three | the last one | 256 |
| `/16` | the first two | the last two | 256 × 256 = 65,536 |
| `/0` | nothing | all four | all, about 4.3 billion |

The free numbers of the first address in a block are 0, and the free numbers of the last address are 255. So `10.0.1.0/24` goes from `10.0.1.0` to `10.0.1.255`.

Is an address in a block? Compare only the fixed numbers. `10.0.11.20` is in `10.0.0.0/16`, because 10 and 0 are the same. It is not in `10.0.1.0/24`, because 11 is not 1. Python can check your answer:

```text
$ python3 -c "import ipaddress as i; \\
    print(i.ip_address('10.0.11.20') in i.ip_network('10.0.1.0/24'))"
False
```

There are sizes between them too. With one more fixed digit, the block has half the addresses. So `/25` has 128, `/26` has 64, `/27` has 32 and `/28` has 16.

You choose the block for a private network from three groups. No router of the internet knows these addresses, so each company can use them:

| Group | You often see it in |
|---|---|
| all that begin with `10.` | clouds and companies |
| `172.16.` to `172.31.` | Docker on your computer |
| all that begin with `192.168.` | the router at home |"""

S2 = """Write the blocks into a file and check them, before you build. You can add a subnet later, but you cannot change the size of a block.

```json plan.json
""" + code("steps/1-subnets.json") + """
```

AWS takes a part of each subnet for itself. So a small block loses a larger share:

| Block | Addresses | Free in a subnet of AWS |
|---|---|---|
| `10.0.0.0/16`, the network | 65,536 | (not a subnet here) |
| `10.0.1.0/24` | 256 | 251 |
| `10.0.1.0/26` | 64 | 59 |
| `10.0.1.0/28`, the smallest subnet | 16 | 11 |

AWS keeps five addresses of each subnet. In `10.0.1.0/24`, these are:

- `10.0.1.0`: the name of the network itself.
- `10.0.1.1`: the router, which reads the routes.
- `10.0.1.2`: for the DNS server.
- `10.0.1.3`: for later use.
- `10.0.1.255`: the last address.

So why does Kate take `/24`? The third number is then the number of the subnet, and people can read it. Public subnets have 1 and 2, private subnets have 11 and 12. The network has room for 256 such blocks, and she uses four.

Two rules save you work later. Leave space between the groups, because a third zone can come. And do not use a block that a different network of your company has. Two networks with the same addresses cannot be joined.

The script compares each pair of blocks. The comparison is one line of Python: `a.overlaps(b)`."""

S3 = """An address that begins with `10.` works only in its own network. A part that talks to the internet also needs a public address, which exists only one time in the world. In this plan, only the load balancer and the NAT gateways get one.

Give each subnet a way out in the plan. The way out makes it public or private, not its name.

```json plan.json:5
""" + code("steps/3-routes.json") + """
```

In AWS, each `way_out` is a line in a route table. These are the three tables of Practice Desk:

| Table for | Addresses | Go to |
|---|---|---|
| All tables | `10.0.0.0/16` | This network (`local`) |
| `public-a`, `public-b` | `0.0.0.0/0` | The internet gateway |
| `private-a` | `0.0.0.0/0` | The NAT gateway in `public-a` |
| `private-b` | `0.0.0.0/0` | The NAT gateway in `public-b` |

The block `0.0.0.0/0` fixes nothing, so it means all addresses. So two lines fit a request to `10.0.12.7`: the first one and the last one. AWS takes the more exact line, and the request stays in the network.

The NAT gateway changes the address of the sender, and it keeps a note for each open connection. This is an example of one request and its answer:

| The message | From | To |
|---|---|---|
| The app asks | `10.0.11.5` | the update server |
| The gateway sends it on | `198.51.100.7` | the update server |
| The answer comes | the update server | `198.51.100.7` |
| The gateway gives it to the app | the update server | `10.0.11.5` |

For the last line, the gateway needs its note. A stranger has no note, so a message of a stranger ends at the gateway.

Then each part gets its place. Kate writes the parts under `runs`, and the script counts the zones. With the old places, its last four lines are:

```text
$ python3 subnet_plan.py | tail -4
app: private-a, private-a
database: private-a
ONE ZONE: app
ONE ZONE: database
```

Some rules of AWS help you here, and one does not:

- The usual load balancer for web pages needs subnets in at least two zones.
- A database with a standby gets its standby in a different zone.
- Two servers for your app can stand in one subnet. No rule stops you.

AWS also has a newer form, the regional NAT gateway. It follows your servers into each zone, and it needs no public subnet. You then have one gateway in the plan, but you still pay for each zone."""

S4 = """Write each lock with the name of the part in front, not with an address. Then a new copy needs no new rule.

| Security group | Port | Who may come in |
|---|---|---|
| `load-balancer` | 443 | All addresses (`0.0.0.0/0`) |
| `app` | 8000 | The group `load-balancer` |
| `database` | 5432 | The group `app` |

A new group lets nobody in, and it lets its own server send to all. The answer to a permitted request goes back without a rule.

AWS has a second kind of lock, the network ACL, for a full subnet. It does not remember requests, so the answers need a rule of their own. Start with security groups. Leave the network ACL as AWS made it, until you have a reason.

A policy is for calls to AWS, not for messages in the network. This is the complete policy of the report program:

```json read-one-bucket.json:11
""" + code("read-one-bucket.json") + """
```

Read each block as one sentence: Allow this action on this thing. The long name after `Resource` is an ARN, the full name of a thing in AWS.

The two names are different, and a frequent fault is here. `s3:ListBucket` works on the bucket. `s3:GetObject` works on the files in it, so its name ends with `/*`. With the wrong name, the policy allows nothing, and the program gets the answer `AccessDenied`.

AWS decides in this order:

1. A `Deny` that fits the call wins always.
2. An `Allow` that fits the call opens the door.
3. When nothing fits, the answer is no."""

S5 = """Before you build, count what each part costs with no request. The servers are not the only parts that count hours.

This is the script of Kate:

```python idle_cost.py:9
""" + code("idle_cost.py") + """
```

The four public addresses are one for the load balancer in each zone, and one for each NAT gateway. One NAT gateway alone costs 32.40 dollars in these 30 days.

These parts cost money after you stop your servers too:

| Part | What you pay for | How it stops |
|---|---|---|
| Load balancer | Each hour, and the traffic | Delete it |
| NAT gateway | Each hour, and each gigabyte | Delete it |
| Public address | Each hour, used or not | Give it back |
| Disk of a stopped server | Each gigabyte | Delete the disk |

A stopped database of AWS costs no hours, but its storage costs money. After seven days, AWS starts it again.

A budget sends an email when the cost comes near an amount. AWS updates the numbers up to three times a day, so the email can be 12 hours late. A budget can also have an action: it takes rights away, or it stops servers and databases that you name. The documentation names no action that deletes a load balancer or a NAT gateway. So a delete by you stays necessary."""

S6 = """Turn off each zone in the plan, one after the other, and read what is left. This test costs nothing, and you can do it before you build.

```text
$ python3 subnet_plan.py steps/4-one-zone.json --lost a
load balancer: public-b
app: NOTHING LEFT
database: NOTHING LEFT
$ python3 subnet_plan.py steps/5-two-zones.json --lost a
load balancer: public-b
app: private-b
database: private-b
```

This is a test of the plan, not of the real network. In the real network, the change to zone b needs time, and the figure shows its order.

One more number decides if zone b can do the work: its strength. If each copy is busy to 70 percent before the loss, the copy that stays needs 140 percent. So plan each zone for all users.

Do you need all this? It depends on how long the app can be closed:

| Your case | Enough |
|---|---|
| Five hours are no problem | One server in one zone, and a backup in a different place that you tested |
| People need it at each hour | Two zones, for the app and for its data |
| It must work when a region fails | Two regions, and a team that tests the change |
| One small app, and no wish to plan a network | A container service of a cloud |

A backup and a standby are two different things. The standby gets each change at once, also a wrong delete. So a database with a standby needs a backup too."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Find the fault in the old plan", 3,
    ["Open the folder `labs/practice-desk-network` in the terminal. Run the first line of the box: it makes your copy of the old plan.",
     "Run the second line. Read the last two lines of its answer.",
     "Run the last line. It turns zone a off, on paper."],
    "The script ends with `ONE ZONE: app` and `ONE ZONE: database`. Without zone a, the app and the database say `NOTHING LEFT`.",
    "cp steps/4-one-zone.json plan.json\npython3 subnet_plan.py\npython3 subnet_plan.py --lost a")
T1N = step("Make a small plan by hand, then check it", 5,
    ["Take paper. Your network has the block `10.5.0.0/16`. Write four subnets with 256 addresses each: two public, two private.",
     "Write the first and the last address of your first subnet.",
     "Run the first command of the box, with your first block in it. It prints the first address, the last one, and the count.",
     "Run the second command. It asks if this block is a part of the network.",
     "Run the last command with two of your blocks. It asks if they have an address in common."],
    "One good plan is `10.5.1.0/24`, `10.5.2.0/24`, `10.5.11.0/24` and `10.5.12.0/24`. The commands print `10.5.1.0 10.5.1.255 256`, then `True`, then `False`.",
    "python3 -c \"import ipaddress as i; n = i.ip_network('10.5.1.0/24'); print(n[0], n[-1], n.num_addresses)\"\npython3 -c \"import ipaddress as i; print(i.ip_network('10.5.1.0/24').subnet_of(i.ip_network('10.5.0.0/16')))\"\npython3 -c \"import ipaddress as i; print(i.ip_network('10.5.1.0/24').overlaps(i.ip_network('10.5.2.0/24')))\"")
T2 = step("Check four subnets, and break the plan", 5,
    ["Run the first two lines of the box. They check the four subnets.",
     "Run the third line. The second plan has one block two times.",
     "Run the last two lines. They make a small block, and ask how many addresses it has."],
    "First `plan OK`, with 251 free addresses for each subnet. Then `OVERLAP: private-a and private-b` and the exit code 1. In the last answer, `public-a` has 11 free addresses.",
    "cp steps/1-subnets.json plan.json\npython3 subnet_plan.py\npython3 subnet_plan.py steps/2-overlap.json; echo $?\nsed 's|10.0.1.0/24|10.0.1.0/28|' steps/1-subnets.json > small.json\npython3 subnet_plan.py small.json")
T3 = step("Share one way out", 4,
    ["Run the first line of the box. The last column says public or private now.",
     "Run the next two lines. They send `private-b` out through zone a.",
     "Run the last two lines. They check the plan with all parts in two zones."],
    "The second plan ends with `WAY OUT: private-b needs the zone of public-a`. The last one ends with `plan OK`.",
    "python3 subnet_plan.py steps/3-routes.json\nsed 's/nat in public-b/nat in public-a/' steps/3-routes.json > shared.json\npython3 subnet_plan.py shared.json\ncp steps/5-two-zones.json plan.json\npython3 subnet_plan.py")
T4 = step("Read a policy with one line", 4,
    ["Run the first command of the box. It prints one line for each block of the policy.",
     "Run the second command. It makes a policy with a star: all actions of S3 on the files.",
     "Run the last command. It looks for a star in the actions, and prints what such a block can reach."],
    "First two lines, `Allow s3:ListBucket` and `Allow s3:GetObject`, each with its bucket. The last command prints `s3:* on arn:aws:s3:::practice-desk-reports/*`. This program can also delete the files.",
    "jq -r '.Statement[] | \"\\(.Effect) \\(.Action) on \\(.Resource)\"' read-one-bucket.json\nsed 's/s3:GetObject/s3:*/' read-one-bucket.json > too-wide.json\njq -r '.Statement[] | select(.Action | contains(\"*\")) | \"\\(.Action) on \\(.Resource)\"' too-wide.json")
T5 = step("Count the network of a test", 3,
    ["Run the first line of the box. It counts the network of Practice Desk.",
     "Run the next two lines. They count a test network with one NAT gateway and three addresses.",
     "Say which risk comes with the lower number."],
    "First 95.40 dollars together, then 59.40 dollars. With one NAT gateway, the servers of the other zone lose their way out when its zone is lost. For a test network, this is usually fine.",
    "python3 idle_cost.py\nsed 's/gateway\", 2/gateway\", 1/; s/address\", 4/address\", 3/' idle_cost.py > test_cost.py\npython3 test_cost.py")
T6 = step("Turn off each zone", 3,
    ["Run the first two lines of the box. They turn off zone a and then zone b in the new plan.",
     "Run the last line. It turns off zone b in the old plan.",
     "Explain why the old plan is good in this one case."],
    "The new plan gives the exit code 0 two times. The old plan also gives 0 without zone b, because all its parts are in zone a. So test each zone, not only one.",
    "python3 subnet_plan.py steps/5-two-zones.json --lost a; echo $?\npython3 subnet_plan.py steps/5-two-zones.json --lost b; echo $?\npython3 subnet_plan.py steps/4-one-zone.json --lost b; echo $?")

FILM = "The film and the lesson diagram show this picture already. The part adds the file, a table and exceptions."
SECTIONS = [
    {"h": "Two copies, one building", "steps": [1, 2], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why did two copies not help?",
     "next": "What is a zone, and who chooses it?",
     "refs": [{"title": "AWS: regions and zones", "url": REG + "aws-regions-availability-zones.html", "kind": "docs"}]},
    {"h": "Rent, do not build", "steps": [3, 7], "still": "7.96", "body": S1, "no_figure": "Region and zone have the same properties, so a table compares them.",
     "q": "What is a zone, and who chooses it?",
     "next": "How many addresses does a network need, and how do you count them?",
     "refs": [{"title": "AWS: how far zones are from each other", "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html", "kind": "docs"},
              {"title": "AWS: who secures what", "url": "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html", "kind": "docs"},
              {"title": "AWS: the IDs of the zones", "url": REG + "az-ids.html", "kind": "docs"}]},
    {"h": "Count the addresses", "steps": [8, 10], "still": "10.96", "body": S2A, "try": T1N, "no_figure": FILM,
     "q": "How many addresses does a network need, and how do you count them?",
     "next": "How do you give each zone its addresses?",
     "refs": [{"title": "RFC 4632: the slash (CIDR)", "url": "https://www.rfc-editor.org/rfc/rfc4632.html", "kind": "docs"},
              {"title": "RFC 1918: the private addresses", "url": "https://www.rfc-editor.org/rfc/rfc1918.html", "kind": "docs"},
              {"title": "Python: the module ipaddress", "url": "https://docs.python.org/3/library/ipaddress.html", "kind": "docs"}]},
    {"h": "The network in two zones", "steps": [11, 13], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you give each zone its addresses?",
     "next": "How does a request come in, and how does the app get out?",
     "refs": [{"title": "AWS: the size of a subnet, and the five addresses", "url": VPC + "subnet-sizing.html", "kind": "docs"},
              {"title": "AWS: the block of a network", "url": VPC + "vpc-cidr-blocks.html", "kind": "docs"}]},
    {"h": "A way and a place for each part", "steps": [14, 19], "still": "16.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How does a request come in, and how does the app get out?",
     "next": "Who may use these ways?",
     "refs": [{"title": "AWS: route tables", "url": VPC + "subnet-route-tables.html", "kind": "docs"},
              {"title": "AWS: NAT gateways, one for each zone", "url": VPC + "nat-gateway-basics.html", "kind": "docs"},
              {"title": "AWS: the regional NAT gateway", "url": VPC + "nat-gateways-regional.html", "kind": "docs"},
              {"title": "AWS: a database with a standby", "url": RDS + "Concepts.MultiAZSingleStandby.html", "kind": "docs"}]},
    {"h": "Locks and rights", "steps": [20, 21], "still": "21.96", "body": S4, "try": T4, "no_figure": "Three locks with the same properties are a table, and the policy is a file.",
     "q": "Who may use these ways?",
     "next": "What does this network cost when nobody uses it?",
     "refs": [{"title": "AWS: security groups", "url": VPC + "vpc-security-groups.html", "kind": "docs"},
              {"title": "AWS: network ACLs", "url": VPC + "vpc-network-acls.html", "kind": "docs"},
              {"title": "AWS: how IAM decides", "url": IAM + "reference_policies_evaluation-logic_policy-eval-denyallow.html", "kind": "docs"}]},
    {"h": "The cost with no use", "steps": [22, 23], "still": "22.96", "body": S5, "try": T5, "figure": F6,
     "q": "What does this network cost when nobody uses it?",
     "next": "Is the new plan better than the old one?",
     "refs": [{"title": "AWS: prices of NAT gateways and public addresses", "url": "https://aws.amazon.com/vpc/pricing/", "kind": "docs"},
              {"title": "AWS: prices of load balancers", "url": "https://aws.amazon.com/elasticloadbalancing/pricing/", "kind": "docs"},
              {"title": "AWS: budgets", "url": COST + "budgets-managing-costs.html", "kind": "docs"},
              {"title": "AWS: actions of a budget", "url": COST + "budgets-controls.html", "kind": "docs"}]},
    {"h": "Zone a fails again", "steps": [24, 28], "still": "25.96", "body": S6, "try": T6, "figure": F7,
     "q": "Is the new plan better than the old one?",
     "next": "This network is on paper. How do you open a real account, so that a stolen key does not cost you thousands of dollars? The lesson [An AWS account with no stored key](#d13) shows it.",
     "refs": [{"title": "AWS: health checks of a load balancer", "url": ELB + "application/target-group-health-checks.html", "kind": "docs"},
              {"title": "AWS: how a database changes to its standby", "url": RDS + "Concepts.MultiAZ.Failover.html", "kind": "docs"}]},
]

L = {
    "id": "d12", "format": 2, "title": "A small network in the cloud", "minutes": 75, "film": "d12-concept", "terminal": {"dir": "practice-desk-network", "branch": ""},
    "lead": "A doctor opens a patient file, and the page stays white for five hours. The team pays for two copies of the app, but both copies are in one data center, and it has no power.",
    "goal": "By the end, you can plan and check a small network in two zones. You can also limit the rights of a program, and count the cost.",
    "before": [
        {"id": "d10", "idea": "A program is reached by an address and a port, and a name stands for the address."},
        {"id": "d11", "idea": "A server in front, such as nginx, takes each request and gives it to one of the copies of an app."},
        {"id": "d05", "idea": "`jq` takes single values out of a JSON file."}],
    "warmup": {
        "q": "You set a budget of 5 dollars with an email in AWS. Your forgotten test network reaches this amount. What occurs?",
        "options": ["AWS deletes the network and keeps your data", "AWS stops all parts until the next month", "You get an email, and all parts still run", "You pay 5 dollars and not more"],
        "answer": 2,
        "why": "A budget with an email only tells you. The load balancer and the NAT gateways count each hour until you delete them. The part \"The cost with no use\" has the numbers."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the cloud with two rented flats in two houses. The owner of the houses is the provider, and a house with its own power is a zone. A flat is a server, and the rent is the bill. This picture stops at one place: a flat has a contract for months, and you can give a server back after one minute.",
    "in_your_world": "You meet these words in the console of a cloud, in the files of Terraform, and in the settings of a cluster. Look for the word `availability_zone` or `subnet_ids` in the Terraform files of your team. A list with only one subnet is a place with only one zone. Kubernetes writes the zone on each server too, in the label `topology.kubernetes.io/zone`.",
    "mistake": "The usual mistake is to look at the names of the subnets and not at their zones. Two subnets with the names `app-1` and `app-2` can stand in the same zone, and then two copies in two subnets fail together. Put the letter of the zone into each name, as in `private-a`, and let a script compare the zones.",
    "compare": {
        "title": "Which lock is for what?",
        "head": ["Question", "Route", "Security group", "Policy"],
        "rows": [["It decides", "Where a message goes", "Who may send a message", "Who may call AWS"],
                 ["It belongs to", "A subnet", "A server or a database", "A person or a program"],
                 ["Example", "All other addresses: internet gateway", "Port 5432 from `app`", "Read one bucket"],
                 ["When nothing fits", "The message has no way", "It stays out", "The call is refused"]],
        "note": "A request to a file in a bucket needs a way and a right. A right alone does not help a server with no way out."},
    "worked": {
        "title": "Be the network for one request",
        "steps": [
            {"say": "Clara opens a patient file. The request comes from the internet to the internet gateway, on port 443."},
            {"say": "The gateway knows the public address of the load balancer, and sends the request to `public-b`. The lock of the load balancer lets all addresses in on port 443."},
            {"say": "The load balancer picks a copy of the app that works. It can also pick the copy in the other zone. It picks the one in `private-a`, at `10.0.11.20`."},
            {"say": "Two lines of the route table fit this address. The more exact one wins, so the request stays in the network.",
             "code": "10.0.0.0/16   local               <- this one\n0.0.0.0/0     internet gateway", "lang": "text"},
            {"say": "The lock of the app lets the load balancer in on port 8000. The app asks the database on port 5432, and the lock of the database lets the app in."},
            {"say": "The answer goes back the same way. No lock asks again, because the locks remember the request."}]},
    "lab": {
        "title": "Add the third zone", "minutes": 20,
        "files": ["labs/practice-desk-network/subnet_plan.py", "labs/practice-desk-network/steps/5-two-zones.json"],
        "run": "cp steps/5-two-zones.json plan.json",
        "steps": ["Open `labs/practice-desk-network`, and run the command above. Open `plan.json` in your editor.",
                  "Add `public-c` and `private-c` in zone c. Choose their blocks in the same form, and give each one its way out.",
                  "Give the load balancer and the app a third place. The database stays in two zones.",
                  "Run `python3 subnet_plan.py` until it says `plan OK`.",
                  "Turn off each of the three zones with `--lost`. Write down how many copies of the app are left."],
        "hints": ["The blocks `10.0.3.0/24` and `10.0.13.0/24` are free, and people can read them.",
                  "A frequent fault is a comma: the last line of a list in JSON has none. The script then says `JSONDecodeError` with the number of the line."],
        "done_when": "The script shows six subnets and `plan OK`. For each lost zone, the app has two copies left, and the database has at least one."},
    "drill": {
        "title": "Write the three route tables from memory", "minutes": 5,
        "prompt": "Close this page. A network has the block `10.0.0.0/16`, two public subnets and two private subnets in the zones a and b. Write the lines of the three route tables. Then compare them with the answer.",
        "answer": {"lang": "text", "src": "public-a, public-b\n  10.0.0.0/16   local\n  0.0.0.0/0     internet gateway\nprivate-a\n  10.0.0.0/16   local\n  0.0.0.0/0     NAT gateway in public-a\nprivate-b\n  10.0.0.0/16   local\n  0.0.0.0/0     NAT gateway in public-b"}},
    "recap": ["Two copies protect you from the loss of a zone only when they are in two zones.",
              "The number after the slash says how much of an address is fixed: `/24` leaves 256 addresses free, and `/16` leaves 65,536.",
              "A subnet is a small block of addresses in exactly one zone, and AWS keeps five of its addresses.",
              "A route to the internet gateway makes a subnet public. A private subnet goes out through a NAT gateway.",
              "A security group says who may send a request, and a policy says who may call AWS.",
              "A budget sends an email. Only a delete stops the cost."],
    "quiz": [
        {"q": "Your app has four copies in the subnets `app-1` and `app-2`. The two subnets are in zone b. Zone b loses its power. What occurs?",
         "options": ["All four copies are lost", "Two copies are lost, one in each subnet", "The cloud moves the copies to zone a", "The load balancer starts new copies in zone c"],
         "answer": 0, "why": "The number of subnets does not help. Each subnet is in one zone, and here it is the same zone. A load balancer gives requests to copies, but it does not start copies."},
        {"q": "A subnet has the name `private-a`. Its route table has the line `0.0.0.0/0` to the internet gateway. What is this subnet?",
         "options": ["Private, because of its name", "Private, until a server in it gets a request", "Public, because of this line", "Not permitted, so AWS refuses the line"],
         "answer": 2, "why": "The route makes a subnet public. A name is only a text for people. A script or a review finds such a difference."},
        {"q": "The app in `private-b` cannot download an update after the loss of zone a. All requests of the customers still work. What is the most probable cause?",
         "options": ["The security group of the app is closed", "The way out goes through the NAT gateway in zone a", "The load balancer sends no requests to zone b", "The standby is not the database yet"],
         "answer": 1, "why": "Customers come in through the load balancer, and the app goes out through the NAT gateway. If zone b shares the gateway of zone a, only the way out is lost."},
        {"q": "A backup program must write files into one bucket, and do nothing else. Which policy is right?",
         "options": ["`s3:*` on all buckets", "`s3:*` on this bucket and its files", "`s3:GetObject` on the files of this bucket", "`s3:PutObject` on the files of this bucket"],
         "answer": 3, "why": "`s3:PutObject` writes a file, and `s3:GetObject` only reads one. With `s3:*`, a fault in the program can also delete all backups."},
        {"q": "The load balancer waits for the app on port 8000. The app listens on port 8080, and its server works. What does the load balancer get?", "from": "d10",
         "options": ["The page, but more slowly", "No connection, because nothing listens on this port", "A wrong address from DNS", "An expired certificate"],
         "answer": 1, "why": "A server has many ports, and a program answers only on its own. The address is right and the port is wrong, so the check of the load balancer fails."}],
    "terms": [
        {"term": "Zone", "plain": "One or more data centers in a region, such as Frankfurt, with their own power and their own cables. The full name in AWS is Availability Zone."},
        {"term": "Private and public address", "plain": "A private address, such as 10.0.1.5, works only in its own network. A public address exists one time in the world, so the internet can find it."},
        {"term": "VPC", "plain": "Your private network in the cloud, with a block of addresses that you choose."},
        {"term": "Subnet", "plain": "A small block of the addresses of a network, for example 10.0.1.0/24 with 256 addresses. In AWS, it stands in one zone."},
        {"term": "Route", "plain": "A line in a table that says where a message to an address goes."},
        {"term": "NAT gateway", "plain": "A way out for private servers. It writes its own public address on each request, and gives the answer back to the server that asked. Nobody outside can start a connection through it."},
        {"term": "Security group", "plain": "A list of those who may send a request to a server. All others stay out."},
        {"term": "Policy", "plain": "A file with rights: which action, on which thing."}],
    "commands": [
        {"cmd": "python3 subnet_plan.py", "what": "Check the plan in `plan.json`: overlaps, free addresses, zones."},
        {"cmd": "python3 subnet_plan.py --lost a", "what": "Show what is left when zone a is lost."},
        {"cmd": "python3 -c \"import ipaddress as i; print(i.ip_network('10.0.1.0/26').num_addresses - 5)\"", "what": "Count the free addresses of a subnet of AWS. This one prints 59."},
        {"cmd": "python3 idle_cost.py", "what": "Count the cost of the network with no request."},
        {"cmd": "jq -r '.Statement[] | \"\\(.Effect) \\(.Action) on \\(.Resource)\"' read-one-bucket.json", "what": "Print one line for each block of a policy."}],
    "explain_back": {
        "prompt": "A teammate says: \"We are safe, because we have two copies in two subnets.\" Explain what is missing, and what you check before you agree.",
        "answer": "Two subnets can stand in the same zone, and then one loss of power takes the two copies. I check the zone of each copy, not the name of its subnet. I also check the database, because the copies need it, and the way out of each zone. Then I ask if one zone alone is strong enough for all users."},
    "interview": [
        {"q": "What is the difference between a public and a private subnet?",
         "a": "The route table. A public subnet has a route for all other addresses to the internet gateway. A private subnet does not have it, and it goes out through a NAT gateway or not at all. I put the load balancer into public subnets, and the app and the database into private ones."},
        {"q": "How does your app survive the loss of a zone?",
         "a": "The load balancer, the app and the database have places in two zones or more. The load balancer sends no more requests to a copy that does not answer its checks. The database changes to its standby, which takes one to two minutes in most cases. Each zone has its own NAT gateway, and one zone can carry the full load."},
        {"q": "What is least privilege?",
         "a": "A person or a program gets only the rights that its job needs. I start with nothing, and add one action on one thing. The report program can list one bucket and read its files. It cannot write or delete, so a fault or a stolen key does less damage."},
        {"q": "A test network was off for a month, but it cost money. Why?",
         "a": "A stopped server still has its disk, and the load balancer, the NAT gateway and the public addresses count each hour. A stop is not a delete. I make each test as one unit that one command deletes, and I look at the bill on the next day."}],
    "deeper": {"minutes": 6, "body": """How can you find the part that fails, when a customer sees no page? Follow the request from the outside to the inside. Each part has its own sign.

| Where the fault is | What you see from outside |
|---|---|
| The name in DNS is wrong | No connection, or the page of a different server |
| The lock of the load balancer is closed | The browser waits, and then it says that time is up |
| The lock of the app is closed | An answer of the load balancer with a 5xx status |
| The database does not answer | A slow page, or an error page of the app |
| The way out is lost | Only the pages that ask a different service fail |

When the lock of the load balancer is closed, you get no HTTP status, because no program answered. When the lock of the app is closed, you get one, because the load balancer answered. So your first question is: did I get a status at all? The lesson [Names, addresses and ports](#d10) has the commands for this.

Two more facts help you when you compare clouds:

- In AWS, a private network belongs to one region, and a subnet belongs to one zone.
- In Google Cloud, a private network goes over all regions, and a subnet belongs to one region. So the name of a subnet does not tell you the zone there. You must look at each server.

The words are almost the same, and the places are different. Read the page about subnets of your provider before you take a plan from one cloud to the next."""},
    "sources": [
        {"title": "AWS: regions and zones", "url": REG + "aws-regions-availability-zones.html"},
        {"title": "AWS: subnets", "url": VPC + "configure-subnets.html"},
        {"title": "AWS: security groups", "url": VPC + "vpc-security-groups.html"},
        {"title": "AWS: budgets", "url": COST + "budgets-managing-costs.html"},
        {"title": "Google Cloud: subnets", "url": "https://docs.cloud.google.com/vpc/docs/subnets"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d12.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d12.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "practice-desk-network"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
