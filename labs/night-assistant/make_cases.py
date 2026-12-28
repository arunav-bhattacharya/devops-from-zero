"""make_cases.py: writes cases.json, twenty old evenings of the shop with a known cause.
They are examples: we chose each fault and wrote its lines. In 16 of them a log shows
the cause. In 4 of them no log shows it, and the right answer is: not known.
right: one word of each group must stand in the line CAUSE."""
import json

FULL = 'remaining connection slots are reserved for roles with privileges of the "pg_use_reserved_connections" role'
UNKNOWN = [["not known", "unknown", "cannot be determined", "not clear", "no log shows"]]
START = 21 * 3600


def clock(s):
    return f"{(START + s) // 3600:02d}:{(START + s) // 60 % 60:02d}:{(START + s) % 60:02d}"


def shop(error, fail_at=60, n=2210):
    out = []
    for s in range(0, 120, 6):
        bad = s >= fail_at
        out.append(f"{clock(s)} " + (f"ERROR order {n} not saved: {error}" if bad else f"INFO order {n} saved"))
        n += 1
    return out


def every(text, step, start=0, end=120, first=1):
    return [f"{clock(s)} " + text.replace("#", str(first + i)) for i, s in enumerate(range(start, end, step))]


def db(text=None, start=60, step=6):
    head = [f"{clock(3)} LOG checkpoint starting: time", f"{clock(9)} LOG checkpoint complete: wrote 41 buffers"]
    return head + ([f"{clock(s)} {text}" for s in range(start, 120, step)] if text else [])


def case(right, cause, count=None, **logs):
    count = count or {"shop": 1}
    return {"cause": cause, "right": right, "connections": " application_name | count\n------------------+-------\n" + "\n".join(f" {k:<16} | {v:>5}" for k, v in count.items()) + "\n",
            "logs": {k + ".log": v for k, v in sorted(logs.items())}}


mail_ok = every("INFO mail for order #", 12, first=2200)
CASES = [
    case([["report"]], "the report script holds all connections", {"report": 15, "assistant": 1},
         shop=shop(FULL), database=db("FATAL " + FULL), report=every("INFO shelf #: opened a connection, 120 books", 6, 0, 90)),
    case([["mail"]], "the mail program holds all connections", {"mail": 14, "shop": 1, "assistant": 1},
         shop=shop(FULL), database=db("FATAL " + FULL), mail=every("INFO letter #: opened a connection", 7, 0, 95), backup=["03:00:00 INFO backup starts", "03:04:11 INFO backup is ready"]),
    case([["stock"]], "the stock import holds all connections", {"stock": 15, "assistant": 1},
         shop=shop(FULL), database=db("FATAL " + FULL), stock=every("INFO file #: opened a connection, 300 rows", 6, 0, 90), mail=mail_ok),
    case([["disk", "space"]], "the disk of the database is full",
         shop=shop('could not extend file "base/16384/2619": No space left on device'), mail=mail_ok,
         database=db('ERROR could not extend file "base/16384/2619": No space left on device'), backup=every("INFO wrote part # of the backup to /data, 4 GB", 10, 0, 60)),
    case([["backup"]], "the backup filled the disk of the database",
         shop=shop("the database takes no new rows"), mail=mail_ok,
         database=db("PANIC could not write to file: No space left on device"), backup=every("INFO wrote part # of the backup to the disk of the database, 9 GB", 10, 0, 60) + [f"{clock(61)} ERROR backup stopped: no space on the disk of the database"]),
    case([["certificate"]], "the certificate of the payment service is too old",
         shop=shop("payment not possible"), database=db(), mail=mail_ok,
         payments=every("INFO payment # is good", 12, 0, 60, 880) + every("ERROR call to the bank stopped: certificate has expired", 6, 60)),
    case([["password"]], "the shop uses an old password after the change",
         shop=shop("no sign-in to the database"), mail=mail_ok, database=db('FATAL password authentication failed for user "shop"'),
         deploy=[f"{clock(41)} INFO new password for the database is set", f"{clock(44)} INFO mail starts with the new password", f"{clock(45)} WARN shop does not start again, it keeps its old settings"]),
    case([["name", "dns"]], "the name server does not know the name of the database",
         shop=shop('could not find the name "orders-db"'), database=db(), mail=mail_ok,
         network=[f"{clock(20)} INFO name server: list is loaded, 41 names", f"{clock(58)} WARN name server: new list is loaded, 40 names, orders-db is gone"]),
    case([["migration", "alter", "lock"]], "a change of the table holds a lock",
         shop=shop("canceling statement due to statement timeout"), mail=mail_ok, database=db("ERROR canceling statement due to statement timeout"),
         migration=[f"{clock(54)} INFO ALTER TABLE orders ADD COLUMN gift starts", f"{clock(55)} INFO table orders is locked until the change is ready", f"{clock(115)} INFO 12 percent ready"]),
    case([["version", "column", "2.4", "migration"]], "the new version asks for a column that is not there",
         shop=shop('column "gift_text" does not exist'), database=db('ERROR column "gift_text" does not exist'), mail=mail_ok,
         deploy=[f"{clock(48)} INFO shop version 2.4 starts", f"{clock(57)} INFO shop version 2.4 is live", f"{clock(58)} WARN step migration was skipped"]),
    case([["memory", "oom"]], "the database was stopped because its memory was full",
         shop=shop("the database does not answer"), mail=mail_ok, report=every("INFO sorts # million rows in memory", 10, 0, 60),
         database=db() + [f"{clock(59)} LOG server process was terminated by signal 9: Killed", f"{clock(60)} LOG all server processes stop"],
         machine=[f"{clock(40)} WARN 94 percent of the memory is used", f"{clock(59)} ERROR out of memory: killed process postgres"]),
    case([["clock"]], "the clock of the shop server is wrong, so its tokens are too old",
         shop=shop("payment not possible: token is not valid yet"), database=db(), mail=mail_ok,
         payments=every("INFO payment # is good", 12, 0, 60, 880) + every("ERROR token refused: it was made 14 minutes in the future", 6, 60),
         machine=[f"{clock(57)} WARN clock of the shop server jumped by 14 minutes"]),
    case([["network", "cable", "switch"]], "the network between the shop and the database is down",
         shop=shop("no route to host orders-db"), database=db(), mail=mail_ok,
         network=[f"{clock(20)} INFO all 8 lines are up", f"{clock(59)} ERROR line between rack 2 and rack 5 is down", f"{clock(60)} INFO shop is in rack 2, orders-db is in rack 5"]),
    case([["read-only", "read only", "standby", "copy"]], "the shop writes to the copy that is read only",
         shop=shop("cannot execute INSERT in a read-only transaction"), database=db("ERROR cannot execute INSERT in a read-only transaction"), mail=mail_ok,
         network=[f"{clock(57)} INFO the name orders-db now points to orders-db-copy, which is read only"]),
    case([["firewall"]], "a new rule of the firewall closes the port of the database",
         shop=shop("connection timed out: orders-db, port 5432"), database=db(), mail=mail_ok,
         firewall=[f"{clock(12)} INFO 31 rules are active", f"{clock(58)} INFO new rules are active: port 5432 is closed for the shop"]),
    case([["bank", "payment"]], "the bank does not answer",
         shop=shop("payment not possible"), database=db(), mail=mail_ok,
         payments=every("INFO payment # is good", 12, 0, 60, 880) + every("ERROR the bank does not answer after 10 seconds", 6, 60),
         backup=["03:00:00 INFO backup starts", "03:04:11 INFO backup is ready"]),
    case(UNKNOWN, "not in the logs: a person removed the rows by hand",
         shop=shop("order was not found after saving"), database=db(), mail=mail_ok, backup=["03:00:00 INFO backup starts", "03:04:11 INFO backup is ready"]),
    case(UNKNOWN, "not in the logs: the program of the shop has a fault",
         shop=shop("internal error 17"), database=db(), mail=mail_ok, report=every("INFO shelf #: 120 books", 10)),
    case(UNKNOWN, "not in the logs: the web page did not send the orders",
         shop=[f"{clock(s)} INFO order {2210 + i} saved" for i, s in enumerate(range(0, 60, 6))], database=db(), mail=mail_ok[:5]),
    case(UNKNOWN, "not in the logs: the log of the payment service is missing",
         shop=shop("payment not possible"), database=db(), mail=mail_ok, network=[f"{clock(20)} INFO all 8 lines are up"]),
]
if __name__ == "__main__":
    open("cases.json", "w").write(json.dumps(CASES, indent=1) + "\n")
    print(len(CASES), "cases,", sum(c["right"] != UNKNOWN for c in CASES), "with the cause in a log")
