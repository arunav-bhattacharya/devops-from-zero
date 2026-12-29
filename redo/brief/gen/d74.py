"""Lesson d74, "Backup, and the way back": one part for each group of steps of the film. Run: python3 redo/brief/gen/d74.py (after d74_stage.py)

Each output comes from labs/practice-desk-backup with postgres:18 on a Mac with 12 cores. The commands and the logs: brief/runs/d74/.
The film: videos/story/d74. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d74_fig import F4
V = {}
exec((ROOT / "brief/gen/d74_values.py").read_text())
D = "https://www.postgresql.org/docs/18/"


def fill(t):
    for k, v in V.items(): t = t.replace(f"@@{k}@@", str(v))
    assert "@@" not in t, t[t.index("@@"):][:60]
    return t


S1 = """A green sign tells you the exit code of a script. Zero means that no command failed. It does not mean that your data is in the file.

You can see this in one minute. `pg_dump` writes the data of a Postgres database into one file. The option `--schema-only` is a normal one: it writes only the commands for the tables, for example to build an empty test database. Somebody copies such a line into the night job, and this is the result:

| Command | Exit code | Patients in the file |
|---|---|---|
| `pg_dump > night.sql` | 0 | 1,000 |
| `pg_dump --schema-only > night.sql` | 0 | 0 |

Both nights are green. In the lesson [Scripts that you can trust](#d07), a wrong setting gave an empty folder, and a check of the file found it. Here the file is not empty, so that check is not enough.

Four questions tell you what your green sign is worth:

1. Does the test look into the file, or only at the exit code?
2. Did somebody make a working database from it?
3. How many minutes did this take?
4. Who saw the result, and when?

If the answer to the second question is no, you have a file. You do not know if you have a backup."""

S2 = """Write down two limits before you choose a tool. Ask the people who work with the data, not only the engineers.

| | How much may be lost? | How long may it take? |
|---|---|---|
| Name | RPO, recovery point objective | RTO, recovery time objective |
| On the line of time | From the last good moment to the accident | From the accident to a database that works |
| Practice Desk | 5 minutes | 1 hour |

Both are lengths of time, and the accident stands between them. So calculate them from a real case. The backup is from 01:00, the accident comes at 15:00, and the app is back at 02:00:

- Lost work: 15:00 minus 01:00 is 14 hours.
- Waiting time: from 15:00 to 02:00 is 11 hours.

Where do the limits come from? The doctors can write the last five minutes again from memory, but not the last hour. And after one hour on paper, the sheets are so many that nobody finds the right one. Ask your own users for such a reason. A limit without a reason is only a wish.

The two limits need different cures. More copies in a day make the lost piece shorter, but not the way back. A quicker way back does not bring one more row.

Do not write zero for both. Each limit costs money: more disk, a second computer, more work. Ask for each kind of data, because the answers are different. The search history of an app can lose a day. A list of medicines cannot.

Count the full waiting time. It begins with the accident, and not with your command. The minutes in which somebody sees the fault, finds the key and decides what to do are a part of it."""

S3 = """A dump is a text with commands. Open `night.sql`, and you find three kinds of lines in this order:

```sql night.sql
CREATE TABLE public.medicine (
    ...
COPY public.medicine (id, patient, name, written_at) FROM stdin;
1	patient-0001	Metformin	...
...
CREATE INDEX medicine_patient ON public.medicine ...
```

`COPY` is the quick way of Postgres to load rows: one line of text for each row. `CREATE INDEX` builds an index: a sorted list of one column, here of the patients. Each entry points to its row, so a search does not read all rows. The line comes after all rows, because one sort at the end is quicker than a change of the sorted list for each row.

What does this cost? We measured the dump and its way back for three sizes, three times each. The middle value stands in the table:

@@TABLE_OLD@@

A dump also has good sides. It is small, you can read it, and a newer version of Postgres can load it. It can hold one single table. You need this in the part "Only one table goes back".

But a dump knows only the moment at which it began. You cannot go to a later moment with it. For this you need the files of the database and its journal."""

S4 = """Postgres writes each change two times: first one line into the journal, later the change in the file of the table. The answer "saved" comes between the two.

Why not directly into the table? The rows of ten patients are at ten places of a large file, and their index entries are at ten more places. The journal needs only one place: its end. Postgres keeps the other changes in the memory of the computer, which is quick but empty after a stop. Later, it writes them to the files together. This moment is called a checkpoint, and with the standard settings it comes after five minutes at the latest.

So for up to five minutes, a new row is only in two places: in the memory, and in the journal. The script `look.sh` of the lab shows it. It counts a word in the files on the disk:

```text
$ ./look.sh Magnesium
in the file of the table: 0
in the journal: @@LOOKJ@@
```

Then we stopped the container with `docker kill`, and started it again. The log has these lines, here without their times:

```text
@@REDO@@
```

"Redo" means: do it again. Postgres takes the last checkpoint, and does each line of the journal after it one more time. After that, `look.sh` finds the word in the file of the table too.

`docker kill` ends only the program. Does a row also survive when the power of the computer goes? Yes, with the standard settings: Postgres waits until the disk says that it has the line. The setting `fsync = off` takes this protection away. Do not use it for data that you need."""

S5 = """Two things go to the second place: a copy of all files, and each piece of the journal after it.

| | Base copy | Archive of the journal |
|---|---|---|
| Made by | `pg_basebackup`, for example each night | Postgres itself, piece after piece |
| Has | All files: tables, indexes, all databases of this Postgres | Each change, with the time of its transaction |
| Alone | One moment: the end of the copy | Nothing, because it needs a start |

In the command of the base copy, `-D /base/monday` is the folder for the copy. `-c fast` says: write the changes from the memory to the files now. Without it, the copy can wait up to five minutes before it begins.

These lines of `compose.yaml` turn the archive on:

```yaml compose.yaml:4
      - -c
      - archive_mode=on
      - -c
      - archive_command=test ! -f /archive/%f && cp %p /archive/%f
      - -c
      - archive_timeout=60
```

Postgres writes the path of the piece in place of `%p`, and its name in place of `%f`. The first half of the command asks: is this name not there yet? Only then `cp` copies. The exit code decides: zero means that Postgres can use the old piece again. With each other code, it keeps the piece and tries again later.

Look at the archive one time a day, because the app does not feel a fault here:

```text
@@STAT@@
```

`failed_count` grows when the second place is full or closed. Here we closed it for a test. Postgres keeps all these pieces on the live disk. When that disk is full, the database stops.

What does the minute cost? A piece always has 16 MB, also when it is nearly empty. One piece in each minute is 1,440 × 16 MB, about 23 GB in a day. A nearly empty piece packs well: @@GZ@@.

Why not ten seconds? This is six times as much, about 138 GB. Why not five minutes? Then the full limit is used up, and no time is left for a copy that fails and is tried again.

`cp` in this lab is only an example. In one of our runs, the disk was full in the middle of a copy, and a half piece stayed in the archive. After that, the command refused each new try, because the name was there. The cure is to delete the half piece. Postgres then copies it again.

In production, take a tool such as pgBackRest or Barman. It checks each piece, packs it, sends it to a different computer and deletes old ones."""

S6 = """First the accident. `UPDATE` changes rows, and `WHERE` says which ones:

| Command | Rows that change |
|---|---|
| `UPDATE medicine SET name = 'Vitamin D' WHERE patient = 'Otto Lind';` | 1 |
| `UPDATE medicine SET name = 'Vitamin D';` | All: 1,003 |

The second command is correct for Postgres, so it gives no error. Postgres saves all 1,003 rows as one change: all of them, or none. Such a change is a transaction, and it has a number. The log below stops before number @@XID@@.

Now the way back. Build a second database beside the live one, and tell it the time at which it must stop. Four things are necessary:

| Thing | In the lab | Without it |
|---|---|---|
| A copy of the base copy | `/restore/data` | You change your only base copy |
| An empty file | `recovery.signal` | Postgres starts as normal, at the moment of the copy |
| The way to the archive | `restore_command` | Postgres does not start |
| The target | `recovery_target_time` | It does the full journal, also the accident |

The command that gives the time is short, because `compose.yaml` has the rest:

```text
$ TARGET="@@TARGET@@" \\
    docker compose up -d --wait second
```

`+00` is the time zone: this is the clock with no shift, and its name is UTC. The log of Postgres uses it in this container. Always write the zone. Without it, one hour of difference is enough to land after the accident.

The log of the second database tells you where it stopped:

```text
@@STOP@@
```

Three facts save you a bad hour:

- The target must be before the accident. The time in the log is the start of the UPDATE. We took the start of this second, so the target was @@MS@@ milliseconds earlier.
- The target must be after the end of the base copy. For an older moment, take an older base copy.
- The piece with the accident must be in the archive. Postgres must see a line that is later than the target. With a target in the year 2030, our second database stopped: `recovery ended before configured recovery target was reached`.

The setting `recovery_target_action=promote` makes a normal database of it after the stop. The default is `pause`: you can look, but you cannot write.

In our lab, all rows had one wrong UPDATE, and the log showed it. The log has it because of the setting `log_statement=mod`. It writes each change with its values, so the log now has data of patients. Protect it like the database."""

S7 = """Compare all tables of the two databases before you decide what goes back. The way back with the journal brings the full Postgres to one moment, never a single table. So work that came after the accident is not in the second database.

| Table | Live | Second |
|---|---|---|
| `medicine`, different names | 1, wrong | 9, good |
| `appointment`, rows | 2, good | 0, too old |

So the good table goes back alone, with a new name. In this way, nothing in the live database is lost before you looked at it. Then one UPDATE takes each name over:

```sql
UPDATE medicine SET name = medicine_good.name
FROM medicine_good
WHERE medicine.id = medicine_good.id;
```

`FROM` names a second table. `WHERE` says which rows belong together: the ones with the same number. A row that came after the accident has no partner in `medicine_good`, so it stays as it is.

Did a doctor correct a row by hand after the accident? Then this UPDATE writes the older name over the correction. One more line prevents it, because it takes only rows that are still wrong:

```sql
  AND medicine.name = 'Vitamin D';
```

Tables with links are harder. If each appointment has the number of a medicine, the two tables must fit together after the change. Then write down the links first, and test the change in a third database.

How long did it take? We measured the two ways back for the same data:

@@TABLE_NEW@@

The new way needs time for two things: the copy of the files, and the journal. We changed rows after the base copy, and measured again:

@@TABLE_J@@

This is the reason for a new base copy each night. But do not make one each hour: each copy reads the full database again, and needs the full disk space again."""

S8 = """A script brings the backup back each week. Why each week? A backup that works today can break tomorrow: a disk is full, or somebody changes a password. Nobody sees this before the next test. So the time between two tests is the longest time in which you trust a broken backup. For Practice Desk, it was two years.

The script says GREEN only when three things are true:

| Check | Limit | The red text |
|---|---|---|
| A new mark reaches the archive | `MAX_LOST`, 300 seconds | `the journal did not reach the archive` |
| A new database works | `MAX_TIME`, 3,600 seconds | `no database after ...` |
| The mark and all rows are in it | None missing | `the mark is not there: a piece is missing` |

The mark is one row with a new name, and the script writes it at the start of each test. Why not only count the rows? We took one piece out of the archive. The new database started with no error, and it had all 1,000 medicines. But it stopped at the hole. Only the mark, which came after the hole, was not there:

```text
@@REDS@@
```

A test that can never be red is only one more green sign. So make it red one time by hand, before you trust it.

Start the script from a timetable, for example with `cron`. It ends with the exit code 1 when it is red, and it writes each result into `restore-test.log`. Send this code to the place where your team sees its alarms. Also give an alarm when no new line came for eight days, because a test that does not run is never red. This is one week, and one day for a late start.

A follower is not a backup. We gave the live database a second one that copies the journal all the time. After the wrong UPDATE, it also had one medicine for all patients. Such a follower takes over when a computer breaks. Against a wrong command, you need a copy that waits.

A managed database in a cloud does the base copies and the journal for you, with a limit: at Amazon RDS, 35 days at most. The test is still your work, because the cloud does not know your tables. The lesson [A database that the cloud runs](#d79) shows it."""


def step(title, minutes, steps, expect, src):
    out, o = [], False
    for l in src.split("\n"):      # a command that goes on inside quotes: a backslash ends the line
        if l.count('"') % 2: o = not o
        out.append(l + (" \\" if o else ""))
    src = "\n".join(out)
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


COUNT = 'docker exec desk-live psql -c "SELECT count(*), count(DISTINCT name) FROM medicine;"'
COUNT2 = COUNT.replace("desk-live", "desk-second")
T1 = step("Two green nights", 6,
    ["Open a terminal in the folder `labs/practice-desk-backup`. Run the first line of the box: it starts the live database.",
     "Write a dump, and print the exit code. Count the patients in the file.",
     "Do the same with `--schema-only`.",
     "Compare the two codes and the two numbers."],
    "Both times the code is `0`. The first file has `1000` patients, the second one has `0`. The first start gets the image of Postgres if it is not on your computer.",
    'docker compose up -d --build --wait\ndocker exec desk-live pg_dump > night.sql; echo "code $?"\ngrep -c patient- night.sql\ndocker exec desk-live pg_dump --schema-only > empty.sql; echo "code $?"\ngrep -c patient- empty.sql')
T3 = step("Take a dump all the way back", 5,
    ["Find the three kinds of lines in the dump with the first line of the box.",
     "Make a new, empty database with the name `try`, and load the dump. `time` shows how long this takes.",
     "Count the medicines in it.",
     "Remove the database `try`."],
    "`grep` shows the table, the rows and the index in this order. The count is `1000`. With so few rows, `real` is less than one second.",
    "grep -nE '^(CREATE TABLE|COPY|CREATE INDEX)' night.sql\ndocker exec desk-live createdb try\ntime docker exec -i desk-live psql -q -d try < night.sql\n"
    'docker exec desk-live psql -d try -c "SELECT count(*) FROM medicine;"\ndocker exec desk-live dropdb try')
T4 = step("Stop Postgres in the middle", 5,
    ["Save one medicine with the first command of the box.",
     "Look at the disk with `./look.sh`. Do this in the next minute, before the next checkpoint.",
     "Stop the container at once, and start it again.",
     "Read the lines with `redo` in the log, and look at the disk again.",
     "Remove the test row with the last command."],
    "Before the stop, the word is `0` times in the file of the table. After the start, it is there one time. The log has a line `redo starts` and a line `redo done`. The box waits three seconds before it reads the log, because the start needs a second or two.",
    '''docker exec desk-live psql -c "INSERT INTO medicine (patient, name)
VALUES ('Test Person', 'Magnesium');"
./look.sh Magnesium
docker kill desk-live
docker start desk-live
sleep 3
docker logs desk-live 2>&1 | grep "LOG:  redo"
./look.sh Magnesium
docker exec desk-live psql -c "DELETE FROM medicine
WHERE name = 'Magnesium';"''')
T5 = step("Make a base copy, and three rows after it", 5,
    ["Make the base copy, and look at its size.",
     "Save three new medicines.",
     "Count the rows and the different names. Write both numbers down.",
     "Wait one minute, and look into the archive."],
    "`1003` rows and `9` different names. The archive has some pieces with 16777216 bytes each. One small file ends with `.backup`, and it says where the base copy begins and ends.",
    '''docker exec desk-live pg_basebackup -D /base/monday -c fast
docker exec desk-live du -sh /base/monday
docker exec desk-live psql -c "INSERT INTO medicine (patient, name)
VALUES ('Ines Holm', 'Iron'), ('Otto Lind', 'Ibuprofen'),
('Mila Berg', 'Insulin');"
''' + COUNT + "\nsleep 65\ndocker exec desk-live ls -l /archive")
T6 = step("The accident, and the second before it", 10,
    ["Run the wrong UPDATE, and count again.",
     "Save one appointment: this is the work after the accident. Then wait one minute, so that the archive gets the piece.",
     "The next line takes the time of the accident out of the log, and keeps it in `T`.",
     "Build the second database with the next three commands.",
     "Read where it stopped, and count its medicines."],
    "Live: `1003` rows and `1` name. Second: `1003` rows and `9` names. The log says `recovery stopping before commit of transaction`, with a number and a time.",
    'docker exec desk-live psql -c "UPDATE medicine SET name = \'Vitamin D\';"\n' + COUNT + '''
docker exec desk-live psql -c "INSERT INTO appointment (patient, day)
VALUES ('Ines Holm', '2027-01-11');"
sleep 65
T=$(docker logs desk-live 2>&1 | grep "UPDATE medicine" | tail -1 | cut -c1-19)
docker compose run --rm second cp -r /base/monday /restore/data
docker compose run --rm second touch /restore/data/recovery.signal
TARGET="$T+00" docker compose up -d --wait second
docker logs desk-second 2>&1 | grep recovery
''' + COUNT2)
T7 = step("Give the live table its names back", 5,
    ["Make a copy of the good table in the second database, and write it into a dump.",
     "Load this dump into the live database.",
     "Take the names over with the UPDATE.",
     "Count the names and the appointments in the live database.",
     "Remove the second database, and the table that you do not need any more."],
    "`UPDATE 1003`, then `1003` rows and `9` names. The appointment from after the accident is still there.",
    '''docker exec desk-second psql -c "CREATE TABLE medicine_good AS
SELECT * FROM medicine;"
docker exec desk-second pg_dump -t medicine_good > good.sql
docker exec -i desk-live psql -q < good.sql
docker exec desk-live psql -c "UPDATE medicine
SET name = medicine_good.name FROM medicine_good
WHERE medicine.id = medicine_good.id;"
''' + COUNT + '''
docker exec desk-live psql -c "SELECT patient, day FROM appointment;"
docker exec desk-live psql -c "DROP TABLE medicine_good;"
docker compose rm -sfv second
docker volume rm desk-restore''')
T8 = step("Green, red, green", 8,
    ["Run the test, and print its exit code. It needs about one minute, because it waits for the archive.",
     "The next four commands save one more row, close its piece, wait three seconds, and take this piece out of the archive.",
     "Run the test again. Read the reason.",
     "Put the piece back, and run the test one more time."],
    "`GREEN` with the code `0`, then `RED` with the code `1` and `a piece is missing`, then `GREEN`. The number of seconds is different on your computer.",
    '''./restore-test.sh; echo "code $?"
docker exec desk-live psql -c "INSERT INTO appointment (patient, day)
VALUES ('Mila Berg', '2027-01-12');"
P=$(docker exec desk-live psql -qAt -c "SELECT pg_walfile_name(pg_switch_wal());")
sleep 3
docker exec desk-live mv /archive/$P /tmp/lost
./restore-test.sh; echo "code $?"
docker exec desk-live mv /tmp/lost /archive/$P
./restore-test.sh; echo "code $?"''')

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
SECTIONS = [
    {"h": "What green means", "steps": [1, 4], "still": "2.96", "body": S1, "try": T1, "no_figure": "Two commands with the same properties are a table.",
     "q": "The backup was green for two years. What did this sign test?", "next": "What must the team know before the bad day?",
     "refs": [docs("Google: data integrity, and why people want restores", "https://sre.google/sre-book/data-integrity/")]},
    {"h": "Two limits: how much, and how long", "steps": [5, 6], "still": "6.96", "body": S2, "no_figure": "The film and the diagram show the line of time. The part adds the calculation.",
     "q": "What must the team know before the bad day?", "next": "Why does the way back from a dump need so many hours?",
     "refs": [docs("Google: data integrity", "https://sre.google/sre-book/data-integrity/")]},
    {"h": "A dump is a list of work", "steps": [7, 9], "still": "9.96", "body": S3, "try": T3, "no_figure": "The film shows the bars. The table has all numbers.",
     "q": "Why does the way back from a dump need so many hours?", "next": "What does a database do when it writes, and can this help?",
     "refs": [docs("Postgres: SQL dump", D + "backup-dump.html")]},
    {"h": "First the journal, then the tables", "steps": [10, 12], "still": "12.96", "body": S4, "figure": F4, "try": T4,
     "q": "What does a database do when it writes, and can this help?", "next": "The journal is on the same disk. How do the copy and the journal get away from it?",
     "refs": [docs("Postgres: write-ahead log", D + "wal-intro.html"), docs("Postgres: checkpoints", D + "wal-configuration.html")]},
    {"h": "A base copy and an archive", "steps": [13, 16], "still": "14.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "The journal is on the same disk. How do the copy and the journal get away from it?", "next": "A wrong command overwrites all rows. How do you stop one moment before it?",
     "refs": [docs("Postgres: continuous archiving", D + "continuous-archiving.html"), docs("Postgres: pg_basebackup", D + "app-pgbasebackup.html")]},
    {"h": "Back to the second before the accident", "steps": [17, 24], "still": "23.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "A wrong command overwrites all rows. How do you stop one moment before it?", "next": "The good rows are in the second database. How do they get into the live one?",
     "refs": [docs("Postgres: recovery target", D + "runtime-config-wal.html#RUNTIME-CONFIG-WAL-RECOVERY-TARGET")]},
    {"h": "Only one table goes back", "steps": [25, 27], "still": "26.96", "body": S7, "try": T7, "no_figure": "The numbers have different properties, so tables say them.",
     "q": "The good rows are in the second database. How do they get into the live one?", "next": "Emma did all this by hand. Who does it each week?",
     "refs": [docs("Postgres: UPDATE with a second table", D + "sql-update.html"), docs("Postgres: pg_dump of one table", D + "app-pgdump.html")]},
    {"h": "A test that can be red", "steps": [28, 32], "still": "28.96", "body": S8, "try": T8, "no_figure": FILM,
     "q": "Emma did all this by hand. Who does it each week?", "next": "One database is safe now. Next comes the hour in which something breaks and all people look at you: [The first 30 minutes of an incident](#d73).",
     "refs": [docs("Postgres: the counters of the archive", D + "monitoring-stats.html#MONITORING-PG-STAT-ARCHIVER-VIEW")]},
]

L = {
    "id": "d74", "format": 2, "title": "Backup, and the way back", "minutes": 90, "film": "d74-concept", "terminal": {"dir": "practice-desk-backup", "branch": ""},
    "lead": "A wrong command gives all patients of Practice Desk the same medicine. The backup was green for two years, and nobody ever brought it back. Emma builds a way back, and she measures it.",
    "goal": "By the end, you can set limits for lost data and lost time, restore Postgres to a chosen second, and test this each week.",
    "before": [
        {"id": "d07", "idea": "A script ends with an exit code. Zero means that no command failed."},
        {"id": "d21", "idea": "`docker compose up` starts all containers of the file `compose.yaml`."},
        {"id": "d75", "idea": "A table has rows and columns, and a program asks for a column by its name."}],
    "warmup": {
        "q": "A script writes a backup each night. In the morning, the sign is green. What do you know for sure?",
        "options": ["The backup can bring the app back", "No command of the script failed", "All rows are in the file", "The way back is quick"],
        "answer": 1,
        "why": "The sign shows the exit code. It does not look into the file, and it does not try the way back. The part \"What green means\" shows a green night with no patient in the file."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a backup with a spare wheel that lies in a car for years. The picture stops at one place: a spare wheel is as good as the old one. A backup is older than today, so you must also ask what is missing since then.",
    "in_your_world": "Each database that keeps its data has a journal like this. MySQL calls it the binary log, and the Redis of the lesson [Where the data of a container lives](#d20) has its append-only file. The two questions also fit a folder with photos. How much is lost, and how long is the way back?",
    "mistake": "The usual mistake is to build the way back in the live database. It feels quicker, but it deletes the good work that came after the accident, and a second fault has no way back at all. Build it beside the live one, look at it, and then move only the part that you need.",
    "compare": {
        "title": "Three second copies, and what each one is good for",
        "head": ["", "Dump each night", "Base copy and journal", "Follower"],
        "rows": [["Goes back to", "The start of the dump", "Each moment after the copy", "Nothing: it shows only now"],
                 ["After a wrong UPDATE", "Good, but old", "Good, up to the second", "Wrong too"],
                 ["After a broken computer", "Good, if it is on another one", "Good, if it is on another one", "Good, and the quickest"],
                 ["One single table", "Yes", "Only through a second database", "No"],
                 ["Other version of Postgres", "A newer one can load it", "Only the same main version", "Only the same main version"]],
        "note": "Many teams use all three. The follower is for a broken computer, and the base copy with the journal is for mistakes. The dump is for a move to a new version."},
    "worked": {
        "title": "Which way back for which accident?",
        "steps": [
            {"say": "Read three accidents, and choose the way back before you read on. The first one: the disk of the live database is dead at 11:20. The base copy is from 01:00, and the archive has each piece until 11:19. There is no wrong command here, so you want all lines of the journal. Give no target. Postgres does the journal to its end, and about one minute of work is lost.",
             "code": "docker compose run --rm second \\\n    cp -r /base/monday /restore/data\ndocker compose run --rm second \\\n    touch /restore/data/recovery.signal\ndocker compose up -d --wait second", "lang": "bash"},
            {"say": "The second one: at 14:05:12, somebody runs `DROP TABLE appointment;` in the wrong window. You find the time in the log. The target is the start of this second. The full table is gone in the live database, so no UPDATE is necessary: a dump of this one table brings it back. First run the `cp` and the `touch` command of the first accident again.",
             "code": "TARGET=\"2026-12-28 14:05:12+00\" \\\n    docker compose up -d --wait second\ndocker exec desk-second \\\n    pg_dump -t appointment > appointment.sql\ndocker exec -i desk-live psql -q \\\n    < appointment.sql", "lang": "bash"},
            {"say": "The third one: a fault in the app wrote wrong medicines for nine days, and somebody sees it only now. Your base copies are only seven days old at most. No copy is from before the fault, so no target helps. This is why you keep some older base copies too, with their journal, for example one for each month.",
             "code": "$ docker exec desk-live ls /base\nmonday", "lang": "text"}]},
    "lab": {
        "title": "A bad day, with a clock", "minutes": 20,
        "files": ["labs/practice-desk-backup/compose.yaml", "labs/practice-desk-backup/restore-test.sh", "labs/practice-desk-backup/look.sh", "labs/practice-desk-backup/tables.sql"],
        "run": "docker compose up -d --build --wait",
        "steps": ["Write down your two limits for this database. With an empty lab, first make a base copy: `docker exec desk-live pg_basebackup -D /base/monday -c fast`. Then note the time.",
                  "Run the accident: `DELETE FROM medicine WHERE id > 500;` with `psql`, as in the boxes. Save two appointments after it.",
                  "Find the time in the log, wait one minute, and build the second database.",
                  "Bring back only the rows that are missing from the live database.",
                  "Note the time again. Compare the minutes with your limit."],
        "hints": ["The box \"The accident, and the second before it\" has the commands. Look for `DELETE` in place of `UPDATE medicine`, and take the last line of the result with `tail -1`.",
                  "The number of a row comes from Postgres. To bring it back with its old number, write `INSERT INTO medicine OVERRIDING SYSTEM VALUE SELECT * FROM medicine_good WHERE id > 500;`.",
                  "To clean up, run `docker compose --profile second down -v` and `rm -f night.sql empty.sql good.sql restore-test.log`. Then `docker rmi desk-db:1` removes the image."],
        "done_when": "The live database has 1,003 medicines with 9 different names again. If you began with an empty lab, it has 1,000 and 8. Your two appointments are there, and you know your minutes."},
    "drill": {
        "title": "Write the way back from memory", "minutes": 4,
        "prompt": "Close this page. A wrong command ran at 09:30:05 UTC. Write the steps to a second database that stops before it. Write one short reason beside each step. Then compare.",
        "answer": {"lang": "bash", "src": "docker compose run --rm second \\\n    cp -r /base/monday /restore/data\ndocker compose run --rm second \\\n    touch /restore/data/recovery.signal\nTARGET=\"2026-12-28 09:30:05+00\" \\\n    docker compose up -d --wait second\n# cp       the base copy stays as it is, for the next try\n# touch    Postgres does the journal before it starts\n# TARGET   the start of this second, with its time zone"}},
    "recap": ["A green sign tells you only what the script tested. Only a restore proves a backup.",
              "The RPO says how much work may be lost, and the RTO says how long the way back may take.",
              "A dump is a list of work. Its way back writes each row, and builds each index again.",
              "Postgres writes each change into the journal first. So it can do the change again.",
              "A base copy plus the journal gives each moment after the copy.",
              "Build the way back beside the live database, and move only the part that you need."],
    "quiz": [
        {"q": "Backups run each day at 02:00. The accident is at 20:00, and the app is back at 23:00. Which two numbers are correct?",
         "options": ["Lost work 3 hours, waiting time 18 hours", "Lost work 18 hours, waiting time 3 hours", "Lost work 21 hours, waiting time 3 hours", "Lost work 24 hours, waiting time 1 hour"],
         "answer": 1, "why": "The lost work goes from the last backup to the accident: 02:00 to 20:00 is 18 hours. The waiting time goes from the accident to the app that works: 20:00 to 23:00 is 3 hours."},
        {"q": "Postgres said \"saved\", and one second later its container is killed. Where is the new row now?",
         "options": ["Only in the memory, so it is lost", "In the file of the table", "In the journal, and the next start does it again", "In the archive"],
         "answer": 2, "why": "Postgres answers after the line is in the journal on the disk. The file of the table gets the change later. The archive gets the piece only when it is full, or when `archive_timeout` ends."},
        {"q": "The base copy is from 01:00. The archive has all pieces from 01:00 to 09:00, but one piece from 05:00 is missing. To which moments can you go?",
         "options": ["01:00 to 09:00", "Only 01:00", "05:00 to 09:00", "From the end of the copy to about 05:00"],
         "answer": 3, "why": "Postgres does the lines of the journal in their order, so it stops at the hole. The pieces after the hole do not help. A new base copy is the cure for the time from now on."},
        {"q": "A teammate says: we have a follower that copies the live database in less than a second, so we need no backup. Which accident shows that this is wrong?",
         "options": ["An UPDATE with no WHERE", "A dead disk in the live computer", "A restart of the live database", "A slow network"],
         "answer": 0, "why": "The follower does each line of the journal, also the wrong one. After a dead disk, a follower is good: it takes over."},
        {"q": "The night script has `set -euo pipefail` at its top, and it ends with the code 0. Which fault can still be in the backup?", "from": "d07",
         "options": ["A command in the script was not found", "The disk was full, and pg_dump stopped", "The export has an option that leaves all rows out", "A variable had no value"],
         "answer": 2, "why": "Strict mode stops at a command that fails, at a missing command and at a variable with no value. An option that you did not want is no error, so the code is 0."}],
    "terms": [
        {"term": "Dump", "plain": "A file with commands and rows. A database can do them again, one after the other."},
        {"term": "Index of a table", "plain": "A sorted list of one column. Each entry points to its row, so a search does not read all rows."},
        {"term": "Journal (WAL)", "plain": "The file where Postgres writes each change first. The long name is write-ahead log."},
        {"term": "Base copy", "plain": "A copy of all files of a database server, made while it works."},
        {"term": "Archive", "plain": "The second place for the full pieces of the journal."},
        {"term": "Point in time recovery", "plain": "The way back to a chosen moment: a base copy, and the journal up to this moment."},
        {"term": "RPO and RTO", "plain": "How much work may be lost, and how long the way back may take."},
        {"term": "Transaction", "plain": "One saved change, also when it has many rows. All of it counts, or nothing."}],
    "commands": [
        {"cmd": "docker exec desk-live pg_dump > night.sql", "what": "Write a dump of one database into a file."},
        {"cmd": "docker exec desk-live pg_basebackup -D /base/monday -c fast", "what": "Copy all files of the database server, while it works."},
        {"cmd": "docker exec desk-live pg_verifybackup /base/monday", "what": "Check that each file of a base copy is complete."},
        {"cmd": "docker exec desk-live ls -l /archive", "what": "List the pieces of the journal in the archive."},
        {"cmd": "docker logs desk-live 2>&1 | grep UPDATE", "what": "Find the time of a wrong command."},
        {"cmd": "docker exec desk-second pg_dump -t medicine_good > good.sql", "what": "Write a dump of one table."},
        {"cmd": "./restore-test.sh", "what": "Bring the newest backup back, and say GREEN or RED."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our database is 200 GB, and the backup is green each night. We are safe.\" Explain which two numbers you ask for, and how you get them.",
        "answer": "I ask how much work can be lost, and how long the way back takes. With one backup in a night, up to a full day of work is lost. The second number comes only from a test: I bring the newest backup back beside the live database, look for the newest row, and read the clock. If the two numbers are larger than the limits of the people who use the data, we need the journal in an archive, a newer base copy, or both."},
    "interview": [
        {"q": "What are RPO and RTO?",
         "a": "RPO is the recovery point objective: how much work may be lost, as a length of time before the accident. RTO is the recovery time objective: how long the way back may take, from the accident to an app that works. An archive of the journal makes the first one short. The second one depends on the size of the data, on the journal since the last base copy, and on the people. I know both only from a test."},
        {"q": "How does point in time recovery work in Postgres?",
         "a": "I need a base copy from pg_basebackup and each piece of the write-ahead log after it. I build a second database from the base copy, and set restore_command and recovery_target_time. The file recovery.signal tells Postgres to do the log first. It stops before the first transaction that is later than my target. I look at the result, and then I decide if the full database or only one table goes back."},
        {"q": "Why is a replica not a backup?",
         "a": "A replica does each change of the main database, also a wrong one, usually in less than a second. It protects me from a dead computer. A backup protects me from a mistake, because it keeps an older moment."}],
    "deeper": {"minutes": 7, "body": """Why can Postgres copy its files while the app writes? The copy of a large file is not ready at once, and in this time a part of the file changes. So the files in the copy do not fit together at first.

But the journal of these seconds has each change. `pg_basebackup` puts this journal into the copy, and at its first start, Postgres does these lines again. After that, all files are at one moment: the end of the copy. A normal `cp` of the folder of a live database does not have this help. Do not use it.

How do you know that a base copy is complete? `pg_basebackup` writes a list of all files with a checksum. This is a number that Postgres calculates from the bytes of a file, and one changed byte gives another number. `pg_verifybackup` calculates the numbers again:

```text
$ docker exec desk-live pg_verifybackup /base/monday
backup successfully verified
```

This is the question "is there air in the wheel?". It is quick, and it finds a broken file. It does not find a missing piece of the archive, so it does not replace the weekly test.

After a way back, Postgres starts a new timeline. The names of the pieces begin with a number of eight digits, and this number grows from `00000001` to `00000002`. So the new pieces never have the same name as the old ones, and you can go back to the old line later. In our lab, the second database does not write into the archive at all: it has a read-only mount, and its `archive_mode` is off.

How long do you keep the copies? A base copy is useful only with all pieces after it, so delete the two together. First delete the old base copy. Then delete the pieces that are older than the oldest base copy that stays. The tool `pg_archivecleanup` does this for you."""},
    "sources": [
        {"title": "Postgres 18: continuous archiving and point in time recovery", "url": D + "continuous-archiving.html"},
        {"title": "Postgres 18: write-ahead log", "url": D + "wal-intro.html"},
        {"title": "Postgres 18: pg_basebackup", "url": D + "app-pgbasebackup.html"},
        {"title": "Postgres 18: settings of the log and of the recovery target", "url": D + "runtime-config-wal.html"},
        {"title": "Google SRE book: data integrity", "url": "https://sre.google/sre-book/data-integrity/"}],
}

def deep(o):
    if isinstance(o, str): return fill(o)
    if isinstance(o, dict): return {k: deep(v) for k, v in o.items()}
    return [deep(v) for v in o] if isinstance(o, list) else o
L = deep(L)
L["stage"] = json.loads((ROOT / "content/stage/d74.stage.json").read_text())
out = ROOT / "content/lessons/d74.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 4, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "practice-desk-backup"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
