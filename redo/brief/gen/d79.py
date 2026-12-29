"""Lesson d79, "A database that the cloud runs": one part for each group of steps of the film. Run: python3 redo/brief/gen/d79.py (after d79_stage.py)

The settings come from moto 5.2.7 with Terraform 1.17.3, the change of the main copy from two postgres:18 containers (labs/teashop-database), and all else from the documentation of AWS. The commands and the logs: brief/runs/d79/.
The film: videos/story/d79. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d79_fig import F6
V = {}
exec((ROOT / "brief/gen/d79_values.py").read_text())
A = "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/"
TF = "https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/db_instance"


def fill(t):
    for k, v in V.items(): t = t.replace(f"@@{k}@@", str(v))
    assert "@@" not in t, t[t.index("@@"):][:60]
    return t


S1 = """Write the list of the work before you compare prices. It is the same list for each database that holds data for people:

| Work | How often | What happens without it |
|---|---|---|
| A broken machine or disk | Once in some years | All orders stop |
| A full disk | Slowly, then at once | No new order can be saved |
| Small new versions of Postgres | At least each two months | Known faults stay open |
| A copy of the data | Each day | A wrong command is final |
| The change to a second copy | Once in some years | The second copy is there, and nobody uses it |

The last line is the dangerous one. The work comes so seldom that nobody learns it, and then it comes at a bad hour.

Why is the change not only one command? We made the mistake on purpose. Both copies took an order, each one from a different customer, and both orders have the number 5004:

| Asked for order 5004 | Answer |
|---|---|
| First copy | Sencha |
| Second copy | Rooibos |

Postgres gave no error in either copy. This is a split brain. No tool can say which order 5004 is the right one, because both are real. So each good guide has two steps in this order: first make sure that the old copy stays off, and then start the new one.

A plan in the head of one person is not a guide. Write the command, the place where it runs, and the person who decides."""

S2 = """RDS runs a normal Postgres, but some doors are closed. This is what you get, and what you do not get:

| You get | You do not get |
|---|---|
| An address and a port | A sign-in on the machine |
| A user with many rights | The superuser of Postgres |
| Extensions from the list of AWS | Each extension that exists |
| Settings through AWS | The files on the disk |

An extension is an extra piece for Postgres, for example for maps. The superuser is the user that may do everything. AWS keeps this user for its own work, because with it you can stop the copies or open the files.

You choose the size with the instance class. Read the name from left to right: `db` is a database, `t4g` is the family of the machine, `small` is the size.

| Class | Processors | Memory | One hour, one zone |
|---|---|---|---|
| `db.t4g.micro` | 2 | 1 GB | $0.019 |
| `db.t4g.small` | 2 | 2 GB | $0.037 |
| `db.t4g.medium` | 2 | 4 GB | $0.074 |

These are the prices for Postgres in Frankfurt on 28 December 2026. The `t` families are for work that comes in short pieces. For a database that works hard all day, look at the `m` families.

A new class gives a pause. The disk is different. You can make it larger while the database works, but AWS never makes it smaller. So begin with a small disk.

Do you want the disk to grow alone? `max_allocated_storage` is the limit that you permit. AWS adds space when less than 10 percent is free for five minutes. Without this line, a full disk is still your problem, also in a managed database."""

S3 = """This is the first text of Kate. Terraform turns it into a database:

```hcl main.tf:12
resource "aws_db_instance" "orders" {
  identifier           = "teashop"
  engine               = "postgres"
  engine_version       = "18"
  instance_class       = "db.t4g.small"
  storage_type         = "gp3"
  allocated_storage    = 20
  db_name              = "teashop"
  db_subnet_group_name = "teashop-private"

  username                    = "teashop"
  manage_master_user_password = true

  final_snapshot_identifier = "teashop-last"
}
```

`gp3` is the normal kind of disk, and 20 GB is its smallest size. `db_subnet_group_name` names a group of subnets in two zones or more. The group is there already in our practice network, with the two private subnets of the lesson [Your first network in the cloud](#d12).

`manage_master_user_password` lets AWS make the password. It goes into Secrets Manager, the store of AWS for secrets. With the line `password = "..."`, the password stands in the text and in the state file of Terraform.

`final_snapshot_identifier` is a name for one last copy. When you delete the database, AWS makes this copy first.

Now read the plan with care. For three settings it says only this:

| Setting | In the plan |
|---|---|
| `backup_retention_period` | `(known after apply)` |
| `maintenance_window` | `(known after apply)` |
| `multi_az` | `(known after apply)` |

This means: your text says nothing about it, so somebody else decides. Ask after the apply, and you see the decision. The practice cloud gave 0 days of backup, one zone, no protection, and a window on Wednesday morning.

moto answers like AWS, but it starts no database. So you cannot connect to the address `teashop.aaaaaaaaaa...`. A real one has other letters at this place, and it is not ready at once."""

S4 = """A second copy follows the journal of the first one, line by line. Ask db1 who listens to it:

```text
$ docker exec teashop-db1 psql -c \\
    "SELECT application_name, state, sync_state
     FROM pg_stat_replication;"
 application_name |   state   | sync_state
------------------+-----------+------------
 db2              | streaming | sync
```

`streaming` means that the lines come at once. `sync` means that db1 waits: it says "saved" only when db2 has the line on its disk. One setting makes the difference, and we tested both values. We took the network of db2 away, and then saved an order in db1:

| | db1 does not wait | db1 waits |
|---|---|---|
| Answer to the shop | `INSERT 0 1` at once | No answer |
| db1 dies now | db2 does not have the order | The shop knows that nothing is sure |

So without the wait, a customer read "saved", and the order was lost. Postgres does not wait by default. RDS with two zones always does.

The wait has a price. On a quiet Mac, one order needed less than 1 ms with it and without it, because both copies are on one computer. Between two zones the way is longer, and AWS says that each change can take more time.

In our lab, db1 stops all changes when db2 is gone, because nobody is there to say yes. A real plan needs a rule for this case. The documentation of AWS does not say what RDS does then.

What does the second zone cost? We take the class small, 720 hours and 20 GB:

| | One zone | Two zones |
|---|---|---|
| Machine | $26.64 | $53.28 |
| Disk | $2.74 | $5.48 |
| One month | $29.38 | $58.76 |

The prices come from the public price file of AWS for Frankfurt, 28 December 2026, with no tax. Copies above the size of your disk and data that leaves the region cost extra. The password in Secrets Manager costs $0.40 a month."""

S5 = """The change has four steps, and their order matters. The script `takeover.sh` does them on the laptop:

| Step | Command in the lab | Reason |
|---|---|---|
| 1. Be sure | Three missing answers | One can be chance, and with ten the customers wait too long |
| 2. Old one off | `docker kill teashop-db1` | No split brain |
| 3. New one on | `SELECT pg_promote();` | db2 now takes orders |
| 4. Move the name | `docker network connect --alias ...` | New connections find db2 |

`pg_promote` ends the waiting of a second copy. After that, it is a normal main copy, and there is no way back. The old db1 cannot come back as it was: its journal ends at a different line. You build a new second copy from db2.

In RDS with two zones, you type none of these commands. AWS sees the fault, changes to the standby, and changes the entry of the name in the DNS. Later it builds a new standby in another zone. The documentation gives 60 to 120 seconds as typical, and more after a large change that is not complete.

The watcher in our lab has one more rule: each question waits up to three seconds for its answer. With one second, it once turned a healthy db1 off, because the computer had too much work and db1 answered late. This can also happen on a slow computer of yours, so close other large programs before the next box.

What starts this change in RDS? A broken disk, a machine that does not answer, a lost zone, a new instance class, or an update of the system. A slow query does not start it.

Our lab is only a stand-in. It has two small databases on one computer, a name in a Docker network and no DNS. Its seconds say nothing about AWS."""

S6 = """The name moves, but an open connection does not. So the cloud can change to the second copy perfectly, and your app still fails. Our shop did this with its first connection: @@KEEP_OKN@@ orders saved, and @@KEEP_BADN@@ lost in 20 seconds.

Your app needs three things:

| Part | Without it | In `shop.py` |
|---|---|---|
| New connection after an error | It fails until a restart | `db = connect()` |
| A limit for silence | It waits for many minutes | `tcp_user_timeout=5000` |
| A number for each order | Two orders in place of one | `ON CONFLICT (number) DO NOTHING` |

Why five seconds for the limit? A good answer comes in less than one second, so five leave room for a slow one. With sixty, each customer waits a full minute. This limit is for one try. The shop must go on with new tries for more than two minutes, because the failover of AWS needs one to two.

The limit is the part that is easy to forget. When a program ends, its computer sends a last message, so the other side gets an error. When a machine loses its power or its network, nobody sends this message. In our test, a shop with no limit still waited after 40 seconds, although db2 was ready long before.

The number is for the worst moment: the order is saved, and the answer is lost. We measured both ways:

| | Orders sent | New rows |
|---|---|---|
| The same number again (5028) | @@SAME_SENT@@ | @@SAME_ROWS@@ |
| A new number for each try | @@NEWN_SENT@@ | @@NEWN_ROWS@@ |

In the second line, one customer has two orders. The lesson [Functions and queues](#d80) goes on with this idea.

How long was the gap? We ran each test some times, on two computers:

@@GAPS@@

About three seconds are our own choice: the watcher waits for three missing answers. A quicker watcher makes the gap shorter, but it also changes for a small fault of the network.

One more trap is the memory for names. Some programs keep an address for many minutes, and old settings of Java keep it for ever. AWS recommends less than 30 seconds."""

S7 = """When the number of days is not zero, RDS copies the database each day. It also copies the journal every five minutes. With both, you can go back to each second in these days, but not to the last minutes before now. The value `LatestRestorableTime` tells you how far you can go.

The number of days depends on who asks:

| You make the database with | Days, if you say nothing |
|---|---|
| Terraform | 0 |
| The AWS command line | 1 |
| The website of AWS | 7 |

Zero means no backup. So write the number down. Kate takes 7, because some mistakes show only days later, and a week has each kind of day one time. The largest one is 35. More days need more space, and AWS takes money for the copies above the size of your disk.

These five lines are missing from the first text:

```hcl main.tf
  multi_az                = true
  backup_retention_period = 7
  deletion_protection     = true
  maintenance_window      = "mon:03:00-mon:03:30"
  max_allocated_storage   = 100
```

Write them before the first customer comes. On the real AWS, a change from 0 to another number of days gives a short pause. Terraform also leaves most changes for the next maintenance window. The line `apply_immediately = true` makes them start at once. moto does not show this: it changes everything at once.

A restore never goes into the old database. You get a second one with a new name and a new address. Look at the data, and then choose. Give the shop the new address, or take back only one table, as in [Backup, and the way back](#d74). Check the settings of the new database too, because some of them come from a default.

Deletion protection stops one wrong command. It does not stop a person who first takes the line away. It also does not protect the rows in the tables. And read this default of Terraform: `delete_automated_backups = true`. With it, the daily copies go away together with the database. Only the last snapshot stays, if you gave it a name."""

S8 = """This is the card of Kate. Take it, and change the names in the second column:

| Work | Who | What you write down |
|---|---|---|
| Machine, system, power | Cloud | Nothing |
| Change to the second copy | Cloud | `multi_az = true` |
| Copy each day | Cloud | The number of days |
| Small new versions | Cloud | The hour in the week |
| Large new versions | You | A date, and a test before it |
| Space on the disk | Cloud | Your limit |
| Tables, users, slow queries | You | A name |
| App: connection, limit, number | You | The date of the last test |
| Failover and restore tested | You | The date and the minutes |

The maintenance window is half an hour in each week, in UTC. If you write none, AWS picks a day at random, and in Frankfurt an hour between 21:00 and 05:00 UTC. The practice cloud does not know this rule: it took 06:38. Three o'clock UTC is four in the winter and five in the summer in Germany.

The window says when the work begins, and not when it ends. Two zones make the pause short for an update of the system, because AWS works on the standby first. But for a new version of Postgres, both copies stop at the same time. You also cannot move the window again and again to escape an important update.

When is a database of your own better? Compare the money with the hours of people:

| One month | Two rented servers | Managed, two zones |
|---|---|---|
| Machines | $27.65 | $53.28 |
| Disks | $3.81 | $5.48 |
| Sum | $31.46 | $58.76 |
| Work of the list | You | Mostly the cloud |

The difference is $27.30 in a month. If the list takes even one hour of a person, the managed one is usually cheaper. With forty large databases, the difference is large, and a team that knows this work can be the better choice. An own database is also right when you need the superuser, an extension that AWS does not have, or a computer in your own house.

And something smaller? For a test or a small tool, one Postgres in a container and a tested backup are enough. A pause of an hour harms nobody there."""


def step(title, minutes, steps, expect, src, where):
    out, o = [], False
    for l in src.split("\n"):      # a command that goes on inside quotes: a backslash ends the line
        if l.count('"') % 2: o = not o
        out.append(l + (" \\" if o and not l.endswith("\\") else ""))
    src = "\n".join(out)
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src, "terminal": {"dir": where, "branch": ""}}}


T1 = step("Make a split brain", 7,
    ["You need Docker. Open the folder `labs/teashop-database/laptop` in the terminal.",
     "Run the first line of the box. It starts two databases, and db2 copies db1.",
     "The next two commands cut the line between them, and tell db1 not to wait for db2.",
     "Tell db2 to be a main copy too. This is what an unsure person does on a bad Sunday.",
     "Save order 5004 in each of the two, and compare them."],
    "Two times `INSERT 0 1`, and no error. db1 says `Sencha`, and db2 says `Rooibos`. The first start gets the images, so it takes longer than the next ones.",
    '''./again.sh
docker network disconnect teashop-inside teashop-db2
docker exec teashop-db1 psql -q -c "ALTER SYSTEM
    SET synchronous_standby_names = '';" \\
    -c "SELECT pg_reload_conf();"
docker exec teashop-db2 psql -c "SELECT pg_promote();"
docker exec teashop-db1 psql -c \\
    "INSERT INTO orders VALUES (5004, 'Sencha');"
docker exec teashop-db2 psql -c \\
    "INSERT INTO orders VALUES (5004, 'Rooibos');"
docker exec teashop-db1 psql -c \\
    "SELECT * FROM orders WHERE number = 5004;"
docker exec teashop-db2 psql -c \\
    "SELECT * FROM orders WHERE number = 5004;"''', "laptop")
T8 = step("A slow question stays yours", 7,
    ["Go back to the folder `laptop`. Start new databases, and fill the table with 300,000 orders.",
     "Ask for the one order with Matcha. `EXPLAIN ANALYZE` shows how Postgres found it, and how long it needed.",
     "Build an index: a sorted list of the teas, each with the way to its rows.",
     "Ask the same question again, and compare the two last lines.",
     "Clean up with the last two lines."],
    "First `Seq Scan`, or `Parallel Seq Scan`: Postgres reads the full table. With the index: `Index Scan`, and a much shorter `Execution Time`. A larger machine does not do this for you.",
    '''./again.sh
docker exec teashop-db1 psql -q -c "INSERT INTO orders
    SELECT n, 'Assam' FROM generate_series(10001, 310000) n;" \\
    -c "INSERT INTO orders VALUES (400000, 'Matcha');" \\
    -c "ANALYZE orders;"
docker exec teashop-db1 psql -c "EXPLAIN ANALYZE
    SELECT * FROM orders WHERE tea = 'Matcha';"
docker exec teashop-db1 psql -c \\
    "CREATE INDEX orders_tea ON orders (tea);"
docker exec teashop-db1 psql -c "EXPLAIN ANALYZE
    SELECT * FROM orders WHERE tea = 'Matcha';"
docker compose down -v
docker rmi teashop-shop:1''', "laptop")
T3 = step("Build it in the practice cloud", 12,
    ["You need Docker, uv, curl and version 2 of the AWS command line. Open the folder `labs/teashop-database` in the terminal.",
     "Run the first two lines of the box. They start moto and connect this terminal to it.", "Type `source practice/env` again in each new terminal window. Without it, the commands go to your real AWS account, if you have one.",
     "Run `terraform init` in the folder `cloud`. The first time, it loads about 1 GB. The file `practice-only.tf` there stops Terraform in each account that is not the practice account.",
     "Read the plan. Look for lines with `known after apply`.",
     "Apply it, and answer `yes`. This needs between one and two minutes, because Terraform asks again and again if the database is ready.",
     "Run the last command. It shows what you did not write."],
    "`Plan: 1 to add, 0 to change, 0 to destroy.`, then an address that ends with `rds.amazonaws.com`. The table says: `Copies 0`, `Protected False`, `TwoZones False`.",
    '''./practice.sh
source practice/env
cd cloud
terraform init
terraform plan
terraform apply
aws rds describe-db-instances --output table \\
    --query 'DBInstances[0].{Copies:BackupRetentionPeriod,
    TwoZones:MultiAZ,Protected:DeletionProtection,
    Window:PreferredMaintenanceWindow}\'''', "teashop-database")
T4 = step("A second copy that follows", 6,
    ["Open the folder `labs/teashop-database/laptop` in a second terminal. Run the first line of the box. It starts new databases and the shop.",
     "Save one order in db1, and ask db2 for all orders.",
     "Now try to save an order in db2.",
     "Ask db1 who follows it."],
    "db2 shows four orders. Then it refuses: `cannot execute INSERT in a read-only transaction`. The last answer is `db2`, `streaming` and `sync`.",
    '''./again.sh
docker exec teashop-db1 psql -c \\
    "INSERT INTO orders VALUES (5004, 'Earl Grey');"
docker exec teashop-db2 psql -c "SELECT * FROM orders;"
docker exec teashop-db2 psql -c \\
    "INSERT INTO orders VALUES (5005, 'Assam');"
docker exec teashop-db1 psql -c \\
    "SELECT application_name, state, sync_state
     FROM pg_stat_replication;"''', "laptop")
T5 = step("Do the change by hand", 6,
    ["Go on in the same terminal. Ask the shop where the name leads.",
     "Stop db1 at once. Ask again: the name leads to nothing now, so you see an empty line.",
     "Make db2 the main copy, and save order 5005 in it.",
     "Give the name to db2, and ask the last time."],
    "First `172.31.79.11`, then nothing. `pg_promote` answers `t`, and the order says `INSERT 0 1`. At the end, the name leads to `172.31.79.12`.",
    '''docker exec teashop-shop getent hosts teashop-db
docker kill teashop-db1
docker exec teashop-shop getent hosts teashop-db
docker exec teashop-db2 psql -c "SELECT pg_promote();"
docker exec teashop-db2 psql -c \\
    "INSERT INTO orders VALUES (5005, 'Assam');"
docker network connect --alias teashop-db \\
    --ip 172.31.79.12 teashop-door teashop-db2
docker exec teashop-shop getent hosts teashop-db''', "laptop")
T6 = step("What the shop feels", 10,
    ["Each line of the box is one full try. It starts new databases, a watcher and a shop for 20 seconds. After 5 seconds, db1 stops.",
     "First, the shop keeps its old connection. Count the lost orders.",
     "Then it opens a new connection. Compare the two results.",
     "In the third try, db1 loses its network, and the shop has no limit. In the fourth one, it has a limit.",
     "The last try stops db1 between the saving and the answer.",
     "Did the watcher write `db1 is off` before the 5 seconds were over? Then your computer was too slow for this moment. Run this line again."],
    "First, most orders are lost. After that, `0 lost`, with a longest wait of 3 to 6 seconds, or more on a busy computer. The third try prints `the shop still waits after 40 seconds`. The last one prints `was there already`.",
    '''./try.sh dead --keep
./try.sh dead
./try.sh silent --no-limit
./try.sh silent
./try.sh worst''', "laptop")
T7 = step("Seven days, a way back, and a no", 12,
    ["Use the first terminal, in the folder `cloud`. Run the first two lines alone. They connect this terminal to the practice cloud.",
     "You must see `http://127.0.0.1:5050`. If not, stop: the next commands can reach a real account.",
     "Run `diff`. `>` marks the lines that your text does not have.",
     "Take the better text, read the plan, and apply it with `yes`.",
     "Try to delete the database.",
     "Build a second one from the copies, and look at the two addresses. moto brings no rows back.",
     "Clean up with the last line, and close this terminal, because it has no practice cloud now. To begin again later, take the first text back: `git checkout main.tf`."],
    "The plan has five lines with `~`, for example `0 -> 7`. The delete says `Cannot delete protected DB Instance`. Then you see two addresses: `teashop...` and `teashop-back...`.",
    '''source ../practice/env
echo $AWS_ENDPOINT_URL
diff main.tf later/main.tf
cp later/main.tf main.tf
terraform plan
terraform apply
aws rds delete-db-instance \\
    --db-instance-identifier teashop --skip-final-snapshot
aws rds restore-db-instance-to-point-in-time \\
    --source-db-instance-identifier teashop \\
    --target-db-instance-identifier teashop-back \\
    --restore-time 2026-12-28T14:29:59Z \\
    --query DBInstance.Endpoint.Address
aws rds describe-db-instances --output text \\
    --query 'DBInstances[].Endpoint.Address'
../practice.sh stop && rm -rf .terraform terraform.tfstate*''', "cloud")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
TABLE = "The things have the same properties, so a table says them."
D = lambda d: {"dir": d, "branch": ""}
SECTIONS = [
    {"h": "The work that nobody wrote down", "steps": [1, 6], "still": "4.96", "body": S1, "try": T1, "terminal": D("laptop"), "no_figure": TABLE,
     "q": "The second copy was ready. Why did the shop stand still for five hours?", "next": "Which part of this work can you give away?",
     "refs": [docs("Postgres: how often new versions come", "https://www.postgresql.org/support/versioning/")]},
    {"h": "What you rent, and what stays closed", "steps": [7, 8], "still": "7.96", "body": S2, "no_figure": TABLE,
     "q": "Which part of this work can you give away?", "next": "How do you order such a database, so that a colleague can read the order?",
     "refs": [docs("AWS: who does what", A + "Welcome.html"), docs("AWS: Postgres on RDS", A + "CHAP_PostgreSQL.html"), docs("AWS: a disk that grows", A + "USER_PIOPS.Autoscaling.html")]},
    {"h": "A database from a text", "steps": [9, 10], "still": "10.96", "body": S3, "try": T3, "terminal": D("cloud"), "no_figure": FILM,
     "q": "How do you order such a database, so that a colleague can read the order?", "next": "It is still one machine. How does a second copy stay equal?",
     "refs": [docs("Terraform: aws_db_instance", TF), docs("AWS: passwords in Secrets Manager", A + "rds-secrets-manager.html")]},
    {"h": "A second copy that is never late", "steps": [11, 15], "still": "12.96", "body": S4, "try": T4, "terminal": D("laptop"), "no_figure": FILM,
     "q": "It is still one machine. How does a second copy stay equal?", "next": "The first copy dies. What must happen, and in which order?",
     "refs": [docs("AWS: a second zone", A + "Concepts.MultiAZSingleStandby.html"), docs("Postgres: synchronous replication", "https://www.postgresql.org/docs/18/warm-standby.html#SYNCHRONOUS-REPLICATION"), docs("AWS: price file for Frankfurt", "https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/eu-central-1/index.csv")]},
    {"h": "First off, then on", "steps": [16, 18], "still": "18.96", "body": S5, "try": T5, "terminal": D("laptop"), "no_figure": FILM,
     "q": "The first copy dies. What must happen, and in which order?", "next": "The second copy takes orders. Does the shop come back by itself?",
     "refs": [docs("AWS: failover", A + "Concepts.MultiAZ.Failover.html"), docs("Postgres: pg_promote", "https://www.postgresql.org/docs/18/functions-admin.html")]},
    {"h": "The part that your app must do", "steps": [19, 23], "still": "20.96", "body": S6, "figure": F6, "try": T6, "terminal": D("laptop"),
     "q": "The second copy takes orders. Does the shop come back by itself?", "next": "A dead machine is no problem now. And a wrong command?",
     "refs": [docs("AWS: best practices, names and a test of the failover", A + "CHAP_BestPractices.html"), docs("AWS: restart with a failover", A + "USER_RebootInstance.html")]},
    {"h": "Days, a second database, and a no", "steps": [24, 27], "still": "25.96", "body": S7, "try": T7, "terminal": D("cloud"), "no_figure": FILM,
     "q": "A dead machine is no problem now. And a wrong command?", "next": "Who does what, from now on?",
     "refs": [docs("AWS: the number of days", A + "USER_WorkingWithAutomatedBackups.BackupRetention.html"), docs("AWS: restore to a point in time", A + "USER_PIT.html"), docs("AWS: when a change begins", A + "USER_ModifyInstance.Settings.html")]},
    {"h": "The card with a name on each line", "steps": [28, 32], "still": "29.96", "body": S8, "try": T8, "terminal": D("laptop"), "no_figure": TABLE,
     "q": "Who does what, from now on?", "next": "One worker is left who waits for work all day: a server for a small job. [Functions and queues](#d80) runs it only when a message comes.",
     "refs": [docs("AWS: maintenance window", A + "USER_UpgradeDBInstance.Maintenance.html"), docs("AWS: price file of the servers", "https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/eu-central-1/index.csv")]},
]

L = {
    "id": "d79", "format": 2, "title": "A database that the cloud runs", "minutes": 90, "film": "d79-concept", "terminal": D("laptop"),
    "lead": "The disk of the Teashop database dies on a Sunday. A second copy is ready, but only one person knows how to use it. Kate gives this work to the cloud, and she finds out what stays hers.",
    "goal": "By the end, you can write a managed database as code, and say for each task if the cloud or your team does it.",
    "before": [
        {"id": "d12", "idea": "A zone is one or more data centers with their own power. A private subnet has no way in from the internet."},
        {"id": "d74", "idea": "Postgres writes each change into its journal first. A copy and the journal give each moment after the copy."},
        {"id": "d35", "idea": "Terraform reads a text and builds it in the cloud. moto answers like AWS on your laptop."}],
    "warmup": {
        "q": "Your database has a second copy in a different zone, and it gets each change at once. Somebody runs a DELETE with no WHERE. What is in the second copy?",
        "options": ["All rows, because it is in a different zone", "No rows", "The rows of yesterday", "An error, because it is read-only"],
        "answer": 1,
        "why": "The second copy follows each line of the journal, also the wrong one. Read-only means only that your app cannot write into it. The part \"Days, a second database, and a no\" shows what helps."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a managed database with a laundry for the uniforms of a restaurant. The laundry washes, repairs and keeps a second set. The restaurant says who gets which uniform. The picture stops at one place: a spot on one uniform is not on the second set, but a wrong command is in both copies.",
    "in_your_world": "Other clouds have the same service: Cloud SQL at Google, and Azure Database for PostgreSQL at Microsoft. The names of the settings are different, but the questions on the card stay the same. They also fit a managed cluster or a managed queue. Who updates it, who brings it back, and who comes on Sunday?",
    "mistake": "The usual mistake is to read \"managed\" as \"nothing to do\". Then the days of the backup are 0, nobody tested the failover, and the app holds a dead connection. The cloud did its part on that day, and the shop still stands still.",
    "compare": {
        "title": "Three ways to run a Postgres",
        "head": ["", "Container", "Own servers", "Managed"],
        "rows": [["Broken machine", "Pause until you repair it", "Your guide and your team", "1 to 2 minutes, with two zones"],
                 ["Updates", "You", "You", "The cloud, in your window"],
                 ["Superuser", "Yes", "Yes", "No"],
                 ["Good for", "Tests, small tools", "Special needs, many databases", "Most live apps"]],
        "note": "The last row is advice, and not a rule. In all three, a tested backup is your work."},
    "worked": {
        "title": "Three bad days: who does what?",
        "steps": [
            {"say": "Read each case, and say who acts before you read on. The first one: at 02:10, the zone of the main copy loses its power. The database has two zones. AWS changes to the standby. You do nothing at the database, but your app must open new connections.\n\nThe events of the last day show the start and the end of the change. This command and the next one are for a real account, so do not run them now.",
             "code": "aws rds describe-events --source-type db-instance \\\n    --source-identifier teashop --duration 1440", "lang": "bash", "terminal": {"dir": "~", "branch": ""}},
            {"say": "The second one: at 09:15, a script writes the price 0 for each tea. Both copies have it. AWS sees no fault, so nobody acts until you do. You build a new database with the moment before the script, compare the table, and take the prices back.",
             "code": "aws rds restore-db-instance-to-point-in-time \\\n    --source-db-instance-identifier teashop \\\n    --target-db-instance-identifier teashop-prices \\\n    --restore-time 2026-12-28T09:14:59Z", "lang": "bash", "terminal": {"dir": "~", "branch": ""}},
            {"say": "The third one: since Monday, the page with old orders needs nine seconds. The machine is healthy, and AWS sees no fault again. A larger class costs more each month. So first ask Postgres how it finds the rows. `Seq Scan` in the answer means that it reads the full table, and then an index can help. This is always your work, because only you know the questions of your app.",
             "code": "EXPLAIN SELECT * FROM orders WHERE tea = 'Assam';", "lang": "sql"}]},
    "lab": {
        "title": "A watcher that is too quick", "minutes": 20,
        "files": ["labs/teashop-database/laptop/takeover.sh", "labs/teashop-database/laptop/try.sh", "labs/teashop-database/laptop/shop.py"],
        "run": "./try.sh dead",
        "steps": ["Work in the folder `labs/teashop-database/laptop`. Run the command above two times, and write down the longest wait of an order.",
                  "In `takeover.sh`, change the limit from three missing answers to one. The number stands at two places.",
                  "Run the try two times again. Compare the wait.",
                  "Now let a healthy db1 stand still for five seconds. Run `./again.sh`, and then `./takeover.sh` in a second terminal. In the first terminal, run `docker pause teashop-db1; sleep 5; docker unpause teashop-db1`.",
                  "Set the two numbers back to 3, and do step 4 again. What does the shorter wait cost? Write one sentence, and press Ctrl+C in the second terminal."],
        "hints": ["Look for `[ \"$missing\" = 3 ]`. The first place ends the loop, and the second one decides if the change begins.",
                  "`docker pause` stops all programs in a container, and `docker unpause` lets them go on. Real machines also stand still sometimes, for example when they have too much work. If Docker says `is not paused`, the watcher was quicker than you.",
                  "To clean up, run `docker compose down -v` and `docker rmi teashop-shop:1`."],
        "done_when": "With one missing answer, the wait is shorter, but the watcher turns a healthy db1 off after a pause of five seconds. With three, db1 stays on after the same pause."},
    "drill": {
        "title": "Five lines from memory", "minutes": 4,
        "prompt": "Close this page. Write the five lines that make the first text of Kate safe. They are about the zone, the days, the delete, the updates and the disk. Write one short reason beside each line. Then compare.",
        "answer": {"lang": "hcl", "src": "multi_az                = true\nbackup_retention_period = 7\ndeletion_protection     = true\nmaintenance_window      = \"mon:03:00-mon:03:30\"\nmax_allocated_storage   = 100\n\n# multi_az    one zone can lose its power\n# backup      a wrong command goes to both copies\n# deletion    one command must not be enough\n# window      if you say nothing, chance chooses the hour\n# max         a full disk stops all orders"}},
    "recap": ["A second copy helps only when somebody, or something, can change to it.",
              "Turn the old copy off before the new one takes orders. Two main copies are a split brain.",
              "A synchronous copy is never late: \"saved\" means that both copies have the change.",
              "The name of the database stays, but your app needs a new connection.",
              "A standby follows each mistake. Only a backup keeps an older moment.",
              "Write the number of days yourself. With Terraform, no line means no backup."],
    "quiz": [
        {"q": "After a failover, the standby works, and its name has the new address. Your app still gets errors for each order. What is the most probable reason?",
         "options": ["The standby has no orders", "The app uses its old connection", "The password is different on the standby", "The app must know the new address"],
         "answer": 1, "why": "A connection is tied to the old machine. The name helps only when the app opens a new connection. The data and the users are equal in both copies, and the name in the settings of the app stays the same."},
        {"q": "Kate makes a database with Terraform and writes no line about backups. How many days can she go back?",
         "options": ["35 days", "7 days", "1 day", "None"],
         "answer": 3, "why": "Terraform uses 0, and 0 turns the backup off. The command of AWS uses 1 and the website uses 7. So write the number down."},
        {"q": "Why does the watcher turn the first copy off, although it already looks dead?",
         "options": ["It can come back and take orders beside the new main copy", "It costs money while it is on", "The standby cannot read its journal in another way", "Postgres needs a restart before each change"],
         "answer": 0, "why": "\"No answer\" can also mean a pause or a broken network. If the first copy comes back, two copies take orders, and the tables get different."},
        {"q": "An order is saved, but the answer is lost, and the shop sends the order again. What prevents two orders?",
         "options": ["A second zone", "A longer time limit", "A number that the shop chooses before the first try", "A new connection"],
         "answer": 2, "why": "With the same number in both tries, the table refuses the second row. A new connection is necessary to send the order again, but it does not see that this order is the same one."},
        {"q": "At 15:00, a wrong UPDATE changes all rows. The daily copy is from 02:00. What more do you need to go back to 14:59:59?", "from": "d74",
         "options": ["The standby", "The journal from 02:00 to 14:59:59", "A dump from 15:00", "The log file of the app"],
         "answer": 1, "why": "The copy gives the start, and the journal has each change after it. Postgres does the lines again and stops before the wrong one. The standby has the wrong change too."}],
    "terms": [
        {"term": "Managed database", "plain": "A database that a cloud runs for you: machine, disk, updates and copies. You get an address and a user."},
        {"term": "Instance class", "plain": "A fixed size of processor and memory, for example `db.t4g.small`."},
        {"term": "Standby", "plain": "A second copy that follows the first one and waits. At AWS, it stands in a different zone."},
        {"term": "Synchronous", "plain": "A change counts as saved only when both copies have it."},
        {"term": "Failover", "plain": "The change to the second copy when the first one fails."},
        {"term": "Split brain", "plain": "Two copies take changes at the same time, so their data gets different."},
        {"term": "Maintenance window", "plain": "The half hour in each week in which the cloud may begin updates."},
        {"term": "Deletion protection", "plain": "A setting that refuses each command to delete the database, until you turn it off."}],
    "commands": [
        {"cmd": "terraform plan", "what": "Show what Terraform wants to change, before it changes anything."},
        {"cmd": "aws rds describe-db-instances", "what": "Show the settings of your databases, also those that you did not write."},
        {"cmd": "aws rds reboot-db-instance --db-instance-identifier teashop --force-failover", "what": "Test the failover of a database with two zones. Do it in a quiet hour."},
        {"cmd": "aws rds describe-events --source-type db-instance --source-identifier teashop", "what": "Show when a failover or an update began and ended."},
        {"cmd": "aws rds restore-db-instance-to-point-in-time ...", "what": "Build a new database with the data of an older moment."},
        {"cmd": "docker exec teashop-db2 psql -c \"SELECT pg_promote();\"", "what": "Make a second copy of Postgres the main copy."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our database is managed and has two zones, so we need no backup and no work on failures.\" Explain in four sentences what is wrong.",
        "answer": "Two zones help when a machine or a building fails, because the standby takes over. A wrong command goes to both copies, so we still need the daily copy with its journal, and we must check that the number of days is not zero. During the change, our app loses its connection, so it must open a new one, have a limit for silence, and send an order again with the same number. Nobody but us can test this, so we force one failover in a quiet hour and bring one backup back."},
    "interview": [
        {"q": "What does Multi-AZ in RDS protect you from, and what not?",
         "a": "It keeps a synchronous standby in a second availability zone. When the main instance or its zone fails, RDS changes to the standby and moves the DNS name, typically in 60 to 120 seconds. It does not protect me from a wrong DELETE, because the standby has it too. With one standby, it also does not make reads quicker, because the standby answers no queries."},
        {"q": "Your app does not recover after a failover. Where do you look?",
         "a": "First I check the events, to see that the failover is complete. Then I look at the app. Does it open a new connection after an error? Does it have a time limit for a silent connection? Does it keep the old address in a cache? I also check that a repeated write has the same key, so it is not saved two times.\n\nAfter the repair, I force a failover and measure the gap."},
        {"q": "When do you run Postgres yourself?",
         "a": "When I need something that the managed service does not permit, for example the superuser or a special extension. Another reason is data that must stay in our own building. A large number of databases and a team that knows the work can also be a reason. For one or two databases, the price difference is usually smaller than the cost of our hours."}],
    "deeper": {"minutes": 6, "body": """How does a watcher know that the other side is dead? It does not. It knows only that no answer came. A dead machine, a machine with too much work and a broken cable look the same from outside.

So each watcher chooses between two mistakes. If it waits for one second, it sometimes changes for no reason. If it waits for ten minutes, the shop stands still for ten minutes. Three questions, one second between them, are our choice for a lab, and not a recommendation.

Turning the old one off has a name of its own: fencing. A fence keeps the old copy away from the customers, also when it wakes up later. In our lab, `docker kill` is the fence. With real servers, a program turns off the power, or closes the way to the disk. If the fence fails, a careful watcher does not change at all.

And who watches the watcher? If it stands beside the first copy, both can lose their power together. If two watchers cannot see each other, each one can start a change. Large systems use three or more of them, and a change needs the yes of more than half. The tools for a Postgres of your own, for example Patroni, do this. It is one more line on your list if you run it yourself.

RDS has a second form with two standbys, the Multi-AZ DB cluster. There, the two copies answer queries that only read. It costs more, and it is not the form of this lesson.

A read replica is again something else. It is a copy that gets the changes a little later, with no wait. It is good for many readers, but its data can be old. Do not confuse it with a standby."""},
    "sources": [
        {"title": "AWS: Multi-AZ with one standby", "url": A + "Concepts.MultiAZSingleStandby.html"},
        {"title": "AWS: failover, its reasons and its time", "url": A + "Concepts.MultiAZ.Failover.html"},
        {"title": "AWS: restore to a point in time", "url": A + "USER_PIT.html"},
        {"title": "AWS: number of days for the backup", "url": A + "USER_WorkingWithAutomatedBackups.BackupRetention.html"},
        {"title": "Terraform: aws_db_instance", "url": TF}],
}


def deep(o):
    if isinstance(o, str): return fill(o)
    if isinstance(o, dict): return {k: deep(v) for k, v in o.items()}
    return [deep(v) for v in o] if isinstance(o, list) else o


if __name__ == "__main__":
    L = deep(L)
    L["stage"] = json.loads((ROOT / "content/stage/d79.stage.json").read_text())
    out = ROOT / "content/lessons/d79.json"
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n, d in {1: "laptop", 3: "teashop-database", 4: "laptop", 6: "laptop", 7: "cloud", 8: "laptop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
    out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out.relative_to(ROOT))
