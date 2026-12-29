"""Lesson d75, "Change a database with no pause": one part for each chapter of the film. Run: python3 redo/brief/gen/d75.py

Each output comes from a run of labs/wheelaway on a Mac (where.log and where-again.log say which one; postgres:18, python:3.13-slim, psycopg 3.3.11).
The commands and the logs: brief/runs/d75/ (film, boxes, task, locks, update, pairs). numbers.py there takes the numbers out of the logs.
The film: videos/story/d75. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d75_fig import F4, F6
P = "https://www.postgresql.org/docs/18/"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
N = json.loads((ROOT / "brief/runs/d75/numbers.json").read_text())

S1 = """A database gives you a value only when you use its exact names: the name of the table and the name of the column.

The table `booking` has three rows and two columns. `psql` prints it like this:

```text
$ docker compose exec db psql -c "SELECT * FROM booking"
@TABLE1@
```

`docker compose exec db` runs a program in the container of the database. `psql` is the program that talks to Postgres, and `-c` gives it one command. The star means: all columns.

The SQL of this lesson has only a few commands. Read this table one time, and come back when you need it:

| SQL | What it does |
|---|---|
| `SELECT code FROM booking WHERE number = 2` | Reads one value: this column, this table, this row |
| `INSERT INTO booking (number, code) VALUES (4, '7230')` | Adds a row |
| `UPDATE booking SET code = '9052' WHERE number = 4` | Writes a new value into a row |
| `ALTER TABLE booking ...` | Changes the form of the table: its columns and its rules |

The file `start.sql` made the table. Two words in it are rules:

```sql start.sql:2
CREATE TABLE booking (
    number integer PRIMARY KEY,
    code   text NOT NULL
);
```

- `PRIMARY KEY`: each number comes only one time, so a number always means one booking.
- `NOT NULL`: each booking must have a code. An empty place in a table is called `NULL`.

The app has the same question in its code. This is version 1. For Frank, the app puts a 2 in the place of `%(number)s`:

```python versions/v1.py:2
# Version 1: the app of today. It knows only the column "code".
READ = "SELECT code FROM booking WHERE number = %(number)s"
```

So the name `code` stands in two places, and you cannot change two programs in one moment."""

S2 = """A rename breaks each running program that uses the old name. No order of the steps helps.

We tried both orders with one old and one new copy of the app:

| Table | Old copy (version 1) | New copy (version 4) |
|---|---|---|
| Column `code` | 5 of 5 good | 0 of 5 good |
| Column `key_code` | 0 of 5 good | 5 of 5 good |

The new name works in the table directly after the command. No old program hears about it:

```text
$ python3 look.py
@LOOKBAD@
```

Two versions at one time are normal. A [Deployment](#d40) changes the copies one after the other, so that the app stays open. With a [canary release](#d76), the two versions run together for hours or for days.

Why did no test find it? A pipeline starts one version with a table that fits it. To see this fault, a test needs the new table and the old version together. This is a cheap test: change the table first, and then run the tests of the version that customers use today.

You can also stop all copies, rename the column, and start the new version. Then nobody sees a wrong answer, but nobody has an app in this time."""

S3 = """Between two versions that run together, change only one thing: what the app writes, or what it reads.

This gives four versions. Each one is a small file in `versions/`:

| Version | Reads | Writes |
|---|---|---|
| 1 | `code` | `code` |
| 2 | `code` | `code` and `key_code` |
| 3 | `key_code` | `code` and `key_code` |
| 4 | `key_code` | `key_code` |

Which two can run together? We saved a booking with one version and read it with the other one, on a table with both columns. The answer must be the code, and not `None`:

@PAIRS@

`None` is the word of Python for an empty place. No version gives an error here. The customer sees no code, and your log shows nothing.

So the rule is: go only one version at a time, forward or back. Versions 1 and 4 never run together, and versions 1 and 3 do not fit either. Version 3 reads the new column, and version 1 does not write it.

These steps have some names in other texts: "expand and contract", or "parallel change". Add makes the table larger (expand), and remove makes it smaller again (contract).

Many teams write each change of a table as a numbered file, the migration. A tool runs each file one time, in the same order on each database. Examples are Flyway, Liquibase and Alembic. Put add and remove into two files, because they run on different days."""

S4 = """Before each `ALTER TABLE`, ask two questions: which lock does it take, and how long does it hold it?

A lock is a mark on a table or on a row: this transaction works here. A lock that does not fit beside it must wait. The lock stays until its transaction ends.

We ran each command three times on two million rows, and read its lock from the view `pg_locks` of Postgres. Nobody else used the table in this time, on a Mac with 18 cores:

@LOCKS@

The strongest lock is `ACCESS EXCLUSIVE`, and it stops each reader too. Look at the times: most of these commands only change the list of the columns. But a default that is different in each row, or most changes of a type, makes Postgres write each row again.

The last two locks are weaker. `CREATE INDEX` stops the writers, and the readers go on. An index is a sorted list that makes a search fast, and `CREATE INDEX CONCURRENTLY` builds it while writers go on. `VALIDATE CONSTRAINT` stops nobody who reads or writes.

A fast command also stops the app when it must wait itself. A report held its weak lock for 20 seconds, and `ALTER TABLE` waited behind it. Then each new question waited behind `ALTER TABLE`.

The setting `lock_timeout` ends the wait. It is for one connection, so it stands in the same `psql` command:

```text
$ docker compose exec db psql -c "SET lock_timeout = '2s'" -c "ALTER TABLE booking ADD COLUMN key_code text"
@TIMEOUT@
```

Why two seconds? The customers wait as long as your command waits. Two seconds are slow, but most people stay. The change itself needed 6.8 milliseconds in our run, so it needs no more time than this.

After this error, nothing in the table is different. Run the command again later. With no setting, the value is 0, and this means: wait with no end."""

S5 = """The new column must accept an empty place, and the app must fill it in each write.

Add the column, and look at the first rows:

```text
$ docker compose exec db psql -c "SELECT * FROM booking ORDER BY number LIMIT 3"
@ADDED@
```

The old version does not know the column. If you add it with `NOT NULL` and no default, Postgres refuses the command, because the old rows have no value. With `NOT NULL` and a fixed default, the old version works, but its bookings get the default and not the real code.

Version 2 differs from version 1 only in what it writes:

```python versions/v2.py:4
READ = "SELECT code FROM booking WHERE number = %(number)s"

SAVE = \"\"\"INSERT INTO booking (number, code, key_code)
          VALUES (%(number)s, %(code)s, %(code)s)\"\"\"
```

Look for each place in your code that writes the column. A `SAVE` is easy to find, and a `CHANGE` is easy to forget.

While version 1 still runs, the two columns can become different. We saved booking 4 with version 2, and changed it with version 1:

```text
$ curl -d 7230 localhost:8002/code/4
saved
$ curl -X PUT -d 9052 localhost:8001/code/4
saved
$ docker compose exec db psql -c "SELECT * FROM booking WHERE number = 4"
@ROW4@
```

Nobody gets an error. So wait until the last copy of version 1 is gone, and only then copy the old values.

Postgres can also write both columns itself, with a trigger: a small function that runs at each write. It helps when many programs write the table and you cannot change them all. The price is code in the database, which your developers can forget."""

S6 = """Copy the old values in small groups, and count the rows that are different at the end.

An `UPDATE` puts a lock on each row that it changes. Readers go on, and they see the old value. But a second writer of the same row waits, until the transaction ends. So one `UPDATE` for all rows locks all rows until its last one:

| Run | One `UPDATE` needs | Slowest write beside it | Slowest write beside the batches |
|---|---|---|---|
@UPDATES@

In each run, `look.py` played customers who get a different car: many times each second, the code of a different booking. With batches, a write waits for one small group at most. In run 2, the computer had much other work, so all was slower. The difference stays the same: a write beside the big `UPDATE` waits about ten times longer, or more.

This is the command of one batch:

```python batches.py:3
COPY = \"\"\"UPDATE booking SET key_code = code
          WHERE number BETWEEN %s AND %s
            AND key_code IS DISTINCT FROM code\"\"\"
```

- `BETWEEN 1 AND 10000` takes one group of numbers. Postgres finds it fast, because the primary key has an index.
- `IS DISTINCT FROM` means: different, also when one of the two is empty. The sign `<>` does not find an empty place, because SQL gives no answer for "is NULL different from 4417".
- `autocommit=True` stands in the same file. It makes each batch a transaction of its own.

Why 10,000? In our runs, all 201 groups needed 11 to 26 seconds, and 58 on the busy computer of run 2. So one group normally needs 0.05 to 0.13 seconds, and a writer hardly waits. With larger groups, each wait is longer. With smaller groups, the full copy needs more time, because there are more saves and more rests. The rest of 0.02 seconds lets other work use the database.

Why not only `WHERE key_code IS NULL`? Then the program never repairs booking 4, because its new column is full, but wrong.

The program can stop at each moment. Start it again, and it does only the rows that are still different. Then count:

```text
$ docker compose exec db psql -c "SELECT count(*) FROM booking WHERE key_code IS DISTINCT FROM code"
@ZERO@
```

Each changed row leaves its old version on the disk. Postgres cleans it up later: this job is called vacuum. So keep free space on the disk, about the size of the table."""

S7 = """Read the new column first, stop the old writes second, and remove the old column last.

Each step has its own way back:

| Running versions | Before you start it | The way back |
|---|---|---|
| 2 and 3 | The count of different rows is 0 | Version 2 |
| 3 and 4 | `code` accepts an empty place | Version 3 |
| Only 4, no column `code` | No program uses the old name | Only a backup |

Version 4 does not fill the old column. With the rule `NOT NULL`, Postgres refuses each new booking:

```text
$ curl -d 6618 localhost:8002/code/5
@NOTNULL@
```

This is a fault that a quick look does not find: `look.py` only reads, and it is green. So test a save too. The cure is one short command, before version 4 starts:

```sql
ALTER TABLE booking
    ALTER COLUMN code DROP NOT NULL;
```

Before you remove the column, look for the old name in the code, in the reports, and in the programs of other teams. If you do not find a user, wait one week more: some reports run only one time a week. The old column costs only space.

`DROP COLUMN` needed @DROPT@ ms with two million rows, because Postgres only hides the column. The space comes back later, when the rows are written again. The documentation says it so: the command is quick, but it does not make the table smaller at once.

Do it with `lock_timeout` too. The lock is short, but it is the strong one."""

S8 = """Use the four steps when the app stays open and a change takes something away from the old version. For all other changes, there is a shorter way:

| Change | What is enough |
|---|---|
| A new column that can be empty | Add it, then start the new version |
| A new table | Make it, then start the new version |
| A column that nobody needs | First a version that does not use it, then remove it |
| A new name, a pause is allowed | Stop the app, rename, start the new version |
| A new name, no pause | The four steps |
| A new type, no pause | The four steps, with a column of the new type |
| One column becomes two | The four steps, with two new columns |

Perhaps you need no new name in the table at all. SQL can give a column a different name in the answer, and the table stays as it is:

```sql
SELECT code AS key_code
FROM booking WHERE number = 2;
```

Where do you meet this in your work?

- In a pull request with a migration. Ask the author: does the version that runs now still work after it?
- In the plan of a release. Add and remove stand in two releases.
- In an alarm directly after a release, with the text `column ... does not exist`.

A tool that makes migrations from your code sees a new name often as "remove one column, add a new one". Then all values are lost. Read each file before you run it."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


def box(n):      # the commands of a box stand in one place only: brief/runs/d75/boxes.cmds
    t = (ROOT / "brief/runs/d75/boxes.cmds").read_text().split(f"## box {n}:")[1].split("## box")[0].split("\n")[1:]
    out, behind = [], ""      # the reader has one terminal: what the log runs in a second one runs behind the others, with "&"
    for l in t:
        if l.startswith("... "): out.append("sleep " + l[4:]); continue
        if l == "=2": out.append("wait" + behind); continue
        if not l.startswith(("$ ", "&2 ")): continue
        c = l.split(" ", 1)[1].replace("docker compose exec ", "docker compose exec -T ")
        look = "look.py" in c
        if l[0] == "&": behind = "\ncat look.txt" if look else ""; c += " > look.txt" if look else " > /dev/null"
        if "exec -T" in c: c += " < /dev/null"      # without this, the command reads the rest of a pasted box as its input
        out.append(c + (" &" if l[0] == "&" else ""))
    return "\n".join(out)


T1 = step("Ask the table", 5,
    ["Open a terminal in the folder `labs/wheelaway`. Run the first line of the box. It makes the image, and starts the database and two copies of the app.",
     "Run the second line, and find the row of Frank: number 2.",
     "Ask for his code with the third line.",
     "Run the fourth line. It asks for a name that is not there.",
     "Ask the app with the last line. It sends the same question as your third line.",
     "In the boxes, `-T` and `< /dev/null` say: this command gets no input. Without them, it takes the next line of the box as its input."],
    "The table has three rows. Then `4417`, then `ERROR:  column \"key_code\" does not exist`, and `4417` from the app. The first start takes longer, because Docker gets the images.", box(1))
T2 = step("Make the error, and take it back", 6,
    ["Rename the column with the first line of the box.",
     "Start the new version in one copy with the second line. `OLD` and `NEW` give each copy its version.",
     "Run `python3 look.py`, and find the copy that fails.",
     "Give the column its old name back, and look again.",
     "Run the last line. Both copies are version 1 again."],
    "First: the old copy has `0 of 5 good` and the new copy has `5 of 5 good`. After the old name is back, it is the opposite.", box(2))
T3 = step("Find the one difference", 4,
    ["Run the three lines of the box. Each one compares a version with the next one.",
     "`<` is a line of the first file, and `>` is a line of the second file.",
     "For each pair, say what is new: the read or the write."],
    "From 1 to 2 only `SAVE` and `CHANGE` are new. From 2 to 3 only `READ` is new. From 3 to 4 again only `SAVE` and `CHANGE`.", box(3))
T4 = step("See who waits", 10,
    ["Run the first two lines of the box. They add two million bookings and one empty column, and `Time` shows how long the column needs.",
     "Run the next five lines, to `cat look.txt`. The sign `&` starts `look.py` behind the other commands, so the customers ask while you add the random column. `wait` waits until `look.py` ends.",
     "Read the slowest answer in the last two lines.",
     "Run the next four lines, to `wait`. The report starts behind the others, and your `ALTER TABLE` gives up after two seconds.",
     "The report is over. Run the last two lines, and remove the two test columns."],
    "The empty column needs less than 0.1 seconds. The random one needs 2 to 24 seconds, and the slowest answer is about as long. Beside the report: `ERROR:  canceling statement due to lock timeout`. After the report: `ALTER TABLE`, two times.", box(4))
T5 = step("Add, and write to both", 6,
    ["Add the new column with the first line of the box.",
     "Start version 2 in one copy.",
     "Save booking 4 with version 2, which has the port 8002.",
     "Change its code with version 1, which has the port 8001.",
     "Read the first four rows with the last line."],
    "The rows 1 to 3 have an empty `key_code`. Row 4 has `9052` in the old column and `7230` in the new one.", box(5))
T6 = step("Copy, and count", 6,
    ["Run the first two lines of the box. Now both copies write both columns, and Postgres counts the rows that are different.",
     "Start `look.py 20 change` behind the other commands. It plays customers who get a different car: each time, it writes the code of a different booking.",
     "Two seconds later, run `batches.py`.",
     "Wait for `look.py`, and read the slowest write in `look.txt`.",
     "Count again with the last line."],
    "First `2000004` different rows, and at the end `0`. The slowest write needs about one second or less.", box(6))
T7 = step("Change, and remove", 8,
    ["Start version 3 beside version 2 with the first line of the box, and look.",
     "Start version 4 beside version 3, and save booking 5. Postgres refuses it.",
     "Take the rule `NOT NULL` away, save booking 5 again, and read it with version 3.",
     "Start version 4 in both copies, and remove the old column.",
     "Look one last time."],
    "The first try prints `error: null value in column \"code\" ...`, and the second one prints `saved`. Version 3 finds `6618`. At the end, both copies of version 4 have `5 of 5 good, 4417`.", box(7))
T8 = step("Give a new name only in the answer", 3,
    ["Run the first line of the box. The word `AS` gives the column a different name in the answer.",
     "Run the last two lines. They remove the containers, the data and the image, so the task starts from zero. The file `look.txt` can go too."],
    "The head of the answer is `box_code`, and the value is `4417`. The table still has the column `key_code`.", box(8))

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "One name in two places", "steps": [1, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How does a program get one value out of a database?",
     "next": "What happens when the name changes in only one of the two places?",
     "refs": [docs("PostgreSQL: the concepts of a table", P + "tutorial-concepts.html"), docs("PostgreSQL: ask a table", P + "tutorial-select.html")]},
    {"h": "Two versions at one time", "steps": [5, 7], "still": "6.96", "body": S2, "try": T2, "no_figure": "The two orders and the two versions have the same properties, so a table says it.",
     "q": "What happens when the name changes in only one of the two places?",
     "next": "Is there a way with no error, also when two versions run?",
     "refs": [docs("PostgreSQL: rename a column", P + "ddl-alter.html#DDL-ALTER-RENAMING-COLUMN")]},
    {"h": "Four versions, one change each", "steps": [8, 10], "still": "10.96", "body": S3, "try": T3, "no_figure": "Each pair of versions has one answer, so a table says it.",
     "q": "Is there a way with no error, also when two versions run?",
     "next": "The table is in use all day. Which command makes the customers wait?",
     "refs": [{"title": "Martin Fowler: parallel change", "url": "https://martinfowler.com/bliki/ParallelChange.html", "kind": "read"}]},
    {"h": "Which change makes others wait", "steps": [11, 17], "still": "16.96", "body": S4, "figure": F4, "try": T4,
     "q": "The table is in use all day. Which command makes the customers wait?",
     "next": "Now you know the short commands. What must the app do?",
     "refs": [docs("PostgreSQL: the locks and which ones fit together", P + "explicit-locking.html"), docs("PostgreSQL: lock_timeout", P + "runtime-config-client.html#GUC-LOCK-TIMEOUT")]},
    {"h": "Add, and write to both", "steps": [18, 20], "still": "20.96", "body": S5, "try": T5, "no_figure": "The two columns of booking 4 are different, and the output shows it.",
     "q": "Now you know the short commands. What must the app do?",
     "next": "How do two million old values come over, and nobody waits?",
     "refs": [docs("PostgreSQL: triggers", P + "triggers.html")]},
    {"h": "Copy in batches", "steps": [21, 22], "still": "22.96", "body": S6, "figure": F6, "try": T6,
     "q": "How do two million old values come over, and nobody waits?",
     "next": "Both columns are equal. When can the old one go?",
     "refs": [docs("PostgreSQL: NULL and IS DISTINCT FROM", P + "functions-comparison.html")]},
    {"h": "Change, and remove", "steps": [23, 26], "still": "26.96", "body": S7, "try": T7, "no_figure": FILM,
     "q": "Both columns are equal. When can the old one go?",
     "next": "Does each change of a table need all this?",
     "refs": [docs("PostgreSQL: ALTER TABLE, with the notes about DROP COLUMN", P + "sql-altertable.html")]},
    {"h": "When you need all four steps", "steps": [27, 29], "still": "27.96", "body": S8, "try": T8, "no_figure": "Each change has one answer, so a table says it.",
     "q": "Does each change of a table need all this?",
     "next": "One question stays open: the old column is gone, and you need it back. How do you get a table of yesterday? The lesson [Backup, and the way back](#d74) does it.",
     "refs": [docs("PostgreSQL: a different name in the answer", P + "queries-select-lists.html#QUERIES-COLUMN-LABELS")]},
]

L = {
    "id": "d75", "format": 2, "title": "Change a database with no pause", "minutes": 85, "film": "d75-concept", "terminal": {"dir": "wheelaway", "branch": ""},
    "lead": "Frank needs the code of his rental car, and the app shows an error. A column in the database has a new name, and most copies of the app are old. Grace wants this change with no error.",
    "goal": "By the end, you can give a column of Postgres a new name in small steps, while two versions of the app work.",
    "before": [
        {"id": "d40", "idea": "A rollout changes the copies of an app one after the other, so two versions run at the same time."},
        {"id": "d21", "idea": "Docker Compose starts all containers of one file with `docker compose up -d`."},
        {"id": "d20", "idea": "A database keeps its data outside of the app, so a new copy of the app finds the same data."}],
    "warmup": {
        "q": "The table `booking` has the column `code`. You rename it to `key_code`, and you change nothing in the app. What does the app get when it asks for `code`?",
        "options": ["The value, because Postgres knows the old name", "An empty value", "An error, because this column does not exist", "The value of the first column"],
        "answer": 2,
        "why": "Postgres finds a column only by its current name. It keeps no old name and it does not guess. The part \"Two versions at one time\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 3,
    "analogy": "The film compares the change with a street that gets a new name: for one year, both signs hang there. The picture stops at one place. A sign only shows a name. Two columns hold two values, and they become different when one version of the app does not write both.",
    "in_your_world": "In Kubernetes, a rollout with ten Pods has two versions until the last Pod is new, and a canary has them for days. The same rule is true for all other things that two versions share. Examples are a message in a queue and a JSON answer between two services. Add the new field, use it, and remove the old field later.",
    "mistake": "The usual mistake is one migration file with add, copy and remove together. It is green in each test, because the test table is small and only one version runs. In production, the old copies fail, and the copy locks all rows. Make one file for each step, and one release between them.",
    "compare": {
        "title": "Which change needs what?",
        "head": ["Change", "Old version works?", "Long lock?"],
        "rows": [["Add a column that can be empty", "Yes", "No"],
                 ["Add a column with a fixed default", "Yes", "No"],
                 ["Add a column with a random default", "Yes", "Yes, it writes all rows"],
                 ["Rename a column", "No", "No"],
                 ["Change text to integer", "Perhaps", "Yes, it writes all rows"],
                 ["Remove a column", "Only if it does not use it", "No"]],
        "note": "Two different questions: does the app fail, and do the customers wait? A rename is short, and it still breaks the old version."},
    "worked": {
        "title": "Read a migration before it runs",
        "steps": [
            {"say": "A teammate sends this file for a table with two million rows. Read it line by line. The first line is good: the column can be empty, the old version does not see it, and the lock is short.",
             "code": "ALTER TABLE booking\n    ADD COLUMN key_code text;", "lang": "sql"},
            {"say": "The second line copies all rows in one command. It locks each row until the end, so writers wait. And version 1 still runs, so it can write a different code after the copy. This line belongs in a program with batches, after the last copy of version 1.",
             "code": "UPDATE booking SET key_code = code;", "lang": "sql"},
            {"say": "The third line reads all rows to see that no place is empty, and it holds the strong lock in this time. It also stops version 1, because this version gives no value for the new column. It belongs to the very end.",
             "code": "ALTER TABLE booking\n    ALTER COLUMN key_code\n    SET NOT NULL;", "lang": "sql"},
            {"say": "The last line removes the old column in the same release. Each copy of version 1 fails at once, and there is no way back. It belongs in a different file, one week later or more.",
             "code": "ALTER TABLE booking\n    DROP COLUMN code;", "lang": "sql"},
            {"say": "So the file of today has only two lines. All other lines wait for their release.",
             "code": "SET lock_timeout = '2s';\nALTER TABLE booking\n    ADD COLUMN key_code text;", "lang": "sql"}]},
    "lab": {
        "title": "Do the full way while customers ask", "minutes": 20,
        "files": ["labs/wheelaway/compose.yaml", "labs/wheelaway/look.py", "labs/wheelaway/batches.py", "labs/wheelaway/versions/v2.py"],
        "run": "docker compose up -d --build --wait",
        "steps": ["Start the app with the command above, and add two million bookings with `fill.sql`.",
                  "Start `python3 look.py 600` in a second terminal. It asks for ten minutes.",
                  "Go from version 1 to version 4, and from the column `code` to `key_code`. Do not look at the boxes.",
                  "On the way, play one fault: version 3 is bad, so go back from 3 to 2, and then forward again.",
                  "Remove the old column. Wait until `look.py` ends, and read its two lines."],
        "hints": ["Only one copy changes at a time: `OLD=1 NEW=2`, then `OLD=2 NEW=2`, then `OLD=2 NEW=3`, until both are 4.",
                  "Two things stand between the versions: the copy of the old values before version 3, and `DROP NOT NULL` before version 4.",
                  "`look.py` does not count the second in which a copy starts again. A real load balancer sends the customer to a different copy then."],
        "done_when": "In both lines of `look.py`, the two numbers before the word `good` are equal, and the table has only `number` and `key_code`. Then clean up with `docker compose down -v` and `docker image rm wheelaway:1.0`."},
    "drill": {
        "title": "Write the order from memory", "minutes": 4,
        "prompt": "Close this page. Write the full way from `code` to `key_code` as a list: the commands for the table, and the versions of the app between them. Write one short reason beside each line. Then compare.",
        "answer": {"lang": "md", "src": "1. Set `lock_timeout`, then add `key_code`, empty. Version 1 does not see it.\n2. Start version 2. It writes both columns, and reads the old one.\n3. Wait until the last copy of version 1 is gone. It writes only the old column.\n4. Copy the old values in batches, and count the different rows: 0.\n5. Start version 3. It reads the new column and still writes both, so the way back is open.\n6. Take `NOT NULL` from `code`, because version 4 does not fill it.\n7. Start version 4. It uses only the new column.\n8. Wait one week, because some reports run weekly. Look for the old name, then drop `code`."}},
    "recap": ["The name of a column stands in the table and in the code of the app, and the two never change in one moment.",
              "In each rollout, two versions use one table, so the table must fit both.",
              "Add, copy, change, remove: after each step, the version before still works.",
              "A lock stays until its transaction ends. Most forms of `ALTER TABLE` take a lock that stops the readers too.",
              "`lock_timeout` stops the wait for a lock, so a long report cannot stop the app through your command.",
              "Copy old values in batches, and count the different rows before you go on."],
    "quiz": [
        {"q": "Version 1 reads and writes `code`. You added `key_code`, and version 3 (reads `key_code`, writes both) starts beside version 1. What do the customers see?",
         "options": ["An error in version 1", "No difference", "An error in version 3", "In version 3, no code for bookings that version 1 saved"],
         "answer": 3, "why": "Version 1 fills only the old column, and version 3 reads only the new one. It finds an empty place, with no error. Version 2 must stand between them."},
        {"q": "An `ALTER TABLE` needs 5 ms on your table. One day, all customers wait for 40 seconds when you run it. What is the most probable cause?",
         "options": ["A long transaction held a lock, and your command waited with all others behind it", "The table has too many columns", "Postgres wrote all rows again", "The app sent too many questions"],
         "answer": 0, "why": "The strong lock does not fit beside any other lock. Your command waits in the line, and each new question waits behind it. With `lock_timeout`, your command gives up."},
        {"q": "The copy of the old values is complete, and the count of different rows is 12. All copies of the app run version 2. What do you do?",
         "options": ["Start version 3, because 12 of two million rows are few", "Remove the old column", "Run the batches again, and look why these rows were different", "Go back to version 1"],
         "answer": 2, "why": "Version 3 shows the wrong code for these 12 bookings, with no error. The batches repair them. Then look for the writer: a different program perhaps writes only the old column."},
        {"q": "Which of these steps has no quick way back?",
         "options": ["Add the new column", "Remove the old column", "Start version 2", "Start version 3"],
         "answer": 1, "why": "After `DROP COLUMN`, the values are gone for you, and only a backup has them. You can undo each other step with one command or one rollout."},
        {"q": "In a rollout with `maxUnavailable: 0`, Kubernetes starts a new Pod before it stops an old one. What does this mean for your database?", "from": "d40",
         "options": ["Two versions use the same table at the same time", "Each version gets its own database", "The database restarts too", "Kubernetes changes the table for you"],
         "answer": 0, "why": "Kubernetes changes only the Pods. During the rollout, old and new Pods ask one database, so the table must fit both."}],
    "terms": [
        {"term": "Table, row, column", "plain": "A table is a list in a database. Each row is one thing, and each column has a name and one kind of value."},
        {"term": "SQL", "plain": "The language in which you ask and change a database, for example `SELECT` and `UPDATE`."},
        {"term": "Migration", "plain": "A planned change of a table, written as a file that runs one time on each database."},
        {"term": "Transaction", "plain": "A group of commands that a database saves together, or not at all."},
        {"term": "Lock", "plain": "A mark on a table or a row that makes other commands wait until the transaction ends."},
        {"term": "Default", "plain": "The value that a database writes when nobody gives one."},
        {"term": "Batch", "plain": "A small group of rows that a program changes and saves together."},
        {"term": "lock_timeout", "plain": "The longest time that a command waits for a lock. After it, the command stops with an error."}],
    "commands": [
        {"cmd": "docker compose exec db psql", "what": "Open the console of the database. `\\q` closes it."},
        {"cmd": "SELECT * FROM booking LIMIT 5;", "what": "Show five rows of a table."},
        {"cmd": "\\d booking", "what": "In psql: show the columns and the rules of a table."},
        {"cmd": "\\timing on", "what": "In psql: show the time of each command."},
        {"cmd": "SET lock_timeout = '2s';", "what": "Wait two seconds at most for a lock, in this connection."},
        {"cmd": "ALTER TABLE booking ADD COLUMN key_code text;", "what": "Add an empty column."},
        {"cmd": "SELECT count(*) FROM booking WHERE key_code IS DISTINCT FROM code;", "what": "Count the rows with two different values."},
        {"cmd": "ALTER TABLE booking ALTER COLUMN code DROP NOT NULL;", "what": "Permit an empty place in a column."},
        {"cmd": "ALTER TABLE booking DROP COLUMN code;", "what": "Remove a column. Only a backup brings it back."}],
    "explain_back": {
        "prompt": "A teammate says: \"The rename needs only a millisecond, so I put it into the release. Nobody sees a millisecond.\" Explain what is right, what is wrong, and what you do.",
        "answer": "The time is right: a rename only changes the list of the columns. But the length of the command is not the problem. After it, each old copy of the app asks for a name that is gone, and old copies run until the rollout ends. So the errors take minutes, not a millisecond. I add a new column, let the app write both, copy the old values, change the read, and remove the old column in a later release."},
    "interview": [
        {"q": "How do you rename a column with no downtime?",
         "a": "I do not rename it. I add a new column that can be empty. Then a version of the app writes both columns and reads the old one. When no older copy runs, I copy the old values in batches and count the differences. The next version reads the new column and still writes both, so I can go back. The last version uses only the new column, and later I drop the old one."},
        {"q": "Why can a fast `ALTER TABLE` stop a busy app?",
         "a": "It needs the lock `ACCESS EXCLUSIVE`, which fits with no other lock. If a long transaction reads the table, my command waits. All new questions stand behind it in the line, also simple reads. I set `lock_timeout` to two seconds, and try again when it fails."},
        {"q": "How do you fill a new column in a very large table?",
         "a": "In batches, by ranges of the primary key, with a commit after each one and a short rest. So row locks are short, and the job can stop and start again. I update only rows that are different. At the end I count them, and the answer must be zero."}],
    "deeper": {"minutes": 6, "body": """How does the new column get its strict rule back?

At the end, `key_code` accepts an empty place, and `code` did not. `ALTER COLUMN key_code SET NOT NULL` reads all rows with the strong lock: up to @SETNN@ ms for two million small rows, and much more for a large table. Postgres 18 can do it in two short steps:

```text
$ docker compose exec db psql -c '\\timing on' \\
    -c "ALTER TABLE booking ADD CONSTRAINT key_code_there
        NOT NULL key_code NOT VALID" \\
    -c "ALTER TABLE booking VALIDATE CONSTRAINT key_code_there"
@CONSTRAINT@
```

`NOT VALID` means: check each new row from now on, and do not look at the old ones. This needs the strong lock, but only for 2 milliseconds in our run. `VALIDATE CONSTRAINT` then reads the old rows with a weaker lock, and readers and writers go on.

Do it only when no running version leaves the column empty.

Why is one line for all locks necessary? Postgres looks at the locks that others hold, and also at the ones that wait in front. A question that fits beside the report does not fit beside the waiting `ALTER TABLE`. If readers go past it, a busy table always has a reader, and the change never comes.

An open console can be such a "report". Someone types `BEGIN`, reads one row, and goes to lunch. The weak lock stays until the console ends the transaction. This question shows which transaction is the oldest one:

```sql
SELECT pid, state, xact_start, query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start;
```

Other databases have other rules. In MySQL, many changes run while the table is in use, but not all of them. Read the page about `ALTER TABLE` of your database, and measure with a table of the real size. The four steps are the same everywhere, because the two versions of the app are the same problem everywhere."""},
    "sources": [
        docs("PostgreSQL 18: ALTER TABLE", P + "sql-altertable.html"),
        docs("PostgreSQL 18: explicit locking", P + "explicit-locking.html"),
        docs("PostgreSQL 18: lock_timeout and other settings of a client", P + "runtime-config-client.html"),
        docs("PostgreSQL 18: constraints", P + "ddl-constraints.html")],
}


def fill(o):
    if isinstance(o, str):
        for k, v in N.items(): o = o.replace(f"@{k}@", v)
        return o
    return {k: fill(v) for k, v in o.items()} if isinstance(o, dict) else [fill(v) for v in o] if isinstance(o, list) else o


L = fill(L)
for s in L["sources"]: s.pop("kind", None)
import re
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "wheelaway"
left = set(re.findall(r"@[A-Z0-9]+@", json.dumps(L)))
assert not left, left
try:
    L["stage"] = json.loads((ROOT / "content/stage/d75.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")
out = ROOT / "content/lessons/d75.json"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
