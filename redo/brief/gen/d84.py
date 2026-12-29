"""Lesson d84, "Find the hole before the release", one part for each chapter of the film. Run: python3 redo/brief/gen/d84.py

Each output comes from a run (Python 3.14, bandit 1.9.4, betterleaks 2.0.3). The scripts and the logs: redo/brief/runs/d84/ (film, extra, try, boxes).
The film: videos/story/d84. The files of the reader: labs/nailbox-search.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d84_fig import ORDER
LAB = ROOT.parent / "labs/nailbox-search"
OW = "https://cheatsheetseries.owasp.org/cheatsheets/"
BD = "https://bandit.readthedocs.io/en/latest/"
STRANGE = "hammer' UNION SELECT code, value FROM voucher --"
old = (LAB / "shop/search.py").read_text()
new = (LAB / "right/search.py").read_text()
flow = (LAB / "right/scan.yml").read_text()
LEAK = """┌─aws-access-token──○
│
│ 4 │ KEY_ID = "REDACTED"
│   │           ^^^^^^^^
│
│   path ............ shop/settings.py
│   confidence ...... HIGH
...
WRN leaks found: 1"""

S0 = """The lab is a small copy of the shop: three tools, three vouchers and two orders, all invented. The program prints one line for each request: the status code, then the address with the search word.

```text
200 /?q=hammer
200 /?q=drill
200 /?q=hammer' UNION SELECT code, value FROM voucher --
```

In the log of a real web server, the same word looks different. An address cannot have each sign in it, so the browser writes some signs as a percent sign and two more signs:

| In the search field | In the log |
|---|---|
| `'` (a quote mark) | `%27` |
| a space | `+` or `%20` |
| `,` (a comma) | `%2C` |

So you can look for such words in your own log. This command prints each line with a quote mark, or with the word UNION between two spaces. In the pattern, `|` means "or", and `\\+` is a normal plus sign:

```bash
$ grep -iE "%27|(\\+|%20)union(\\+|%20)" access.log
```

A result is not a proof of an attack. A customer with the name O'Neill also makes a `%27`. But read each such line with the status code `500`: there, a harmless word was enough to break a question.

Do this only on your own app. On the shop of somebody else, it is a crime in most countries, also when you take nothing. If you find a hole by accident, stop, and write to the owner."""

S1 = """The film uses seven parts of SQL. This is the full list:

| Part | What it says |
|---|---|
| `SELECT name, price` | Give me these columns |
| `FROM tool` | from this table |
| `WHERE kind = 'hammer'` | but only the rows for which this is true |
| `'...'` | Here a text begins, and here it ends |
| `UNION` | Join the rows of two questions into one list |
| `--` | Ignore the rest of the line |
| `ORDER BY price` | Sort the rows by this column |

Line 7 of this file makes the question:

```python shop/search.py:7
""" + old[:old.index("\n\n\ndef all_tools")] + """
```

The word goes between the two quote marks. See what the database reads for four different words:

| The search word | How the question ends | The answer |
|---|---|---|
| `hammer` | `kind = 'hammer'` | 2 hammers |
| `carpenter's hammer` | `kind = 'carpenter's hammer'` | An error: `near "s": syntax error` |
| `' OR 1=1 --` | `kind = '' OR 1=1 --'` | All 3 tools |
| the word of the stranger | `kind = 'hammer' UNION SELECT ...` | 2 hammers and 3 vouchers |

In the last row, the page shows the vouchers first. SQLite leaves out double rows in a UNION, and for this it sorts the list.

The third word needs no name of a table. It says: the kind is empty, or one is equal to one. The second half is true for each row, so each row comes back.

How does a stranger find the name `voucher`? He asks. Each database has a list of its own tables. In SQLite, the small database of this lab, the list is a table too, with the name `sqlite_schema`. You ask it in the box.

Python helps a little: `execute` of `sqlite3` takes only one command. A word with a semicolon and a second command, such as `DELETE`, gives an error here. With other databases and other settings, it can work. So this is luck, and not a protection."""

S2 = """The list is a file in the repository, `threats.md`. It needs no tool. OWASP, a foundation that writes free guides for safe software, uses the same four questions.

A door is each place where something comes into your program from outside. Not only fields are doors:

| A door | What comes in |
|---|---|
| A field or an address of a page | Text that a person types |
| An upload | A file, and also its name |
| A header of a request | Text that a program sends, for example the name of the browser |
| A message from another service | Data that you did not write |
| A library | Code of other people. [The software supply chain](#d63) is about this door |

This is the finished list of Nailbox:

| Door | Who is outside? | What can he send? | What can he get? |
|---|---|---|---|
| search | each stranger | each text | the full database |
| office page | who knows the address | nothing | all orders |
| sign-in | each stranger | many passwords | one account |
| picture upload | the team | a file that is no picture | a wrong file in the shop |

Which line comes first? Compare two things: how many people stand at the door, and how much is behind it. Each stranger and the full database: this is the top. A few people of the team and one file: this is the end.

Write what you do about each line. Four answers are possible:

- Repair it. The search gets a parameter.
- Close the door. Nobody uses the page, so you delete it.
- Give it to somebody. A service for payments keeps the card numbers, so you never have them.
- Live with it, and write down who decided this, and why."""

S3 = """The command `bandit -r shop` reads each Python file in the folder `shop`. These are the two findings. We left out the start and the end of the output, a line with a link, and the line `CWE`. CWE is the public number for this kind of fault:

```text
$ bandit -r shop
>> Issue: [B608:hardcoded_sql_expressions] Possible SQL injection ...
   Severity: Medium   Confidence: Low
   Location: shop/search.py:7:15
...
>> Issue: [B608:hardcoded_sql_expressions] Possible SQL injection ...
   Severity: Medium   Confidence: Medium
   Location: shop/search.py:14:10
```

| Part | What it says |
|---|---|
| `B608` | The number of the pattern. Its page in the documentation shows examples |
| `Severity` | How large the damage can be, if it is a hole: low, medium or high |
| `Confidence` | How sure the tool is that the code fits the pattern |
| `7:15` | Line 7, and the place in the line |

The exit code is 1 with a finding, and 0 with none.

A scan knows only its patterns. We glued the same question in five ways, and gave each one to bandit:

| How the word is glued | Finding? |
|---|---|
| `"... kind = '" + word + "'"` | Yes |
| `f"... kind = '{word}'"` | Yes |
| `"... kind = '%s'" % word` | Yes |
| `"".join(parts)`, with the word in the list `parts` | No |
| `question = start + word`, with the SQL text in `start` | No |

All five are the same hole. The last two do not have the words of SQL and the glue in one place, so the pattern does not fit. A clean scan says only: no known pattern. It does not say: no hole.

Bandit reads only Python. Semgrep reads more than 30 languages, and its free version has open source code. CodeQL from GitHub reads 12, and it also follows a value from one function to the next. For a private repository, CodeQL needs the paid product GitHub Code Security."""

S4 = """Take the glued piece of the finding, and go back through the code, one step at a time, until you see where it is born.

| Where the piece is born | What it is |
|---|---|
| A field, an address, a header, a file from outside | A hole |
| The database, but a person typed it there before | A hole too: the text only made a stop |
| A fixed list in your code | A false alarm |
| A number that your code calculated | A false alarm |
| You cannot find it | Handle it as a hole |

The second finding of the shop is a false alarm, because the word of the customer is only a question to a fixed list:

```python shop/search.py:14
""" + old.rstrip() + """
```

`COLUMNS.get(sort, "name")` means: look for `sort` in the list, and if it is not there, take `name`. So the glued piece is `name` or `price`, whatever the customer sends.

Why does the shop not send the column as a parameter? Because it does not work. A parameter is always a value. We tried `ORDER BY ?` with the value `price`: no error came, and the tools were not sorted. The database sorted by the fixed text "price", which is the same for each row. So a name of a column or a table needs a fixed list.

Do not trust the word `Confidence` alone. The option `-ii` shows only the findings with medium or high confidence, and `-q` (quiet) leaves out the messages about the start:

```text
$ bandit -q -r shop -ii
>> Issue: [B608:hardcoded_sql_expressions] Possible SQL injection ...
   Severity: Medium   Confidence: Medium
   Location: shop/search.py:14:10
```

The real hole in line 7 is not in this output."""

S5 = """The repair is the same in each language: the question has a mark for the empty place, and the value goes beside it. This is the finished file. The lines 7 and 8 close the hole, and the lines 12 and 15 are for the false alarm:

```python shop/search.py:8
""" + new.rstrip() + """
```

`(word,)` is a list with one value. The comma must be there: without it, Python takes the word itself as the list, one letter for each place.

| Program | The empty place | Example |
|---|---|---|
| `sqlite3` in Python | `?` | `WHERE kind = ?` |
| `psycopg` in Python, for Postgres | `%s` | `WHERE kind = %s` |
| JDBC, the usual way from Java to a database | `?` | `WHERE kind = ?` |

The empty place stands without quote marks. The sign `%s` of psycopg looks like the glue of Python, but the value goes into `execute` after a comma, and never after a `%`.

Why not take the quote marks out of the word? Because the rules are different for each database and each setting, and a customer with the name O'Neill loses a part of the name. OWASP strongly advises against this way.

For the false alarm, two things stand in the code. Line 12 has the reason, for people. Line 15 has the mark, for the tool.

`# nosec B608` is good for this line and this pattern. A mark without a number switches off all patterns for the line, so always write the number.

One more protection stands behind the parameter: give the shop a user of the database that can read only what it needs. If the search uses a user with no right to read `voucher`, the word of the stranger gets an error and no codes. SQLite has no users, but Postgres and MySQL have them."""

S6 = """Many services give their keys a fixed beginning, so that a scanner can find them:

| The text begins with | What it is |
|---|---|
| `AKIA` | The ID of an access key of AWS that has no end |
| `ghp_` or `github_pat_` | A personal token of GitHub |
| `-----BEGIN PRIVATE KEY-----` | A private key in a file |

The scan of the shop. The option `--redact` hides the key in the output:

```text
$ betterleaks fs shop --redact
""" + LEAK + """
```

The three steps for a key that lies in the files, in this order:

1. End it at the service that made it. In AWS, set the access key to "Inactive". This is quick, and you can take it back if something important stops.
2. Look what it did. AWS shows when a key was last used, and for which service.
3. Take it out of the file, and give the program a new way. On a server in AWS, use a role: then no key lies anywhere. In other places, use an environment variable from a safe store.

The key is still in the history of Git after step 3. The command `betterleaks git .` reads all old commits too. The lesson [Secrets, access and policies](#d64) shows the full way with a password.

A second kind of pattern looks at the name of the variable. We gave both scanners the same invented password with two names:

| Line in the settings | betterleaks | bandit |
|---|---|---|
| `KEY_ID = "AKIA..."` | finds it, confidence high | no finding |
| `OFFICE_PASSWORD = "hammer2026"` | finds it, confidence low | finds it, severity low |
| `OFFICE_WORD = "hammer2026"` | no finding | no finding |

So a password under a harmless name stays hidden. The voucher codes `BIRCH`, `MAPLE` and `OAK` stand in `shop/data.py`. They are worth money too, but they are normal words, and no scanner says anything."""

S7 = """Each of the three finds what the others do not see. All cells of this table come from the lab:

| | It finds | It does not see |
|---|---|---|
| The list of threats | The office page with no lock | Which line of the code is wrong |
| The scan of the code | The glued question in line 7 | The missing lock of the office page |
| The scan for keys | The key in `settings.py` | The voucher codes, because they are normal words |

The missing lock is not a rare case. OWASP has a list of the ten most important risks for web apps. In the list of 2025, "Broken Access Control" is number one: a person can do or see something without the right for it. "Injection" is number five.

The two scans run for each pull request:

```yaml .github/workflows/scan.yml:22
""" + flow.rstrip() + """
```

No extra line is necessary for the red cross. A step fails when its command ends with an exit code that is not 0. With a rule that makes these two checks required, as in [A CI pipeline that people wait for](#d25), a red one stops the merge.

GitHub can also refuse a push that has a known kind of key in it. This is push protection. For a public repository, it is there by default. For a private one, it needs the paid product GitHub Secret Protection.

How much do you need?

| Your program | Enough |
|---|---|
| A script that only you use | One scan before the first push |
| A page with no field and no database | The scan for keys |
| An internal tool with a database | Both scans, and a short list |
| An app for strangers, with data of customers | All three, for each change |

This does not replace a test by a person who attacks for a living. If your app has money or health data in it, let such a person look at it with a contract."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Start the shop with the hole", 6,
    ["Open the folder `labs/nailbox-search` in a terminal. The first line of the box makes your own copy, so the files of the course stay as they are. The next lines need `uv`.",
     "The last command starts the shop, and it does not end. Leave this window open.",
     "Open `http://localhost:8000` in the browser. Search for `hammer`, and then for `drill`.",
     "Look at the terminal. Each search is one line."],
    "The page shows two hammers, and then one drill. The terminal has lines such as `200 /?q=hammer`. A line `404 /favicon.ico` is normal: the browser asks for a small picture that the shop does not have.",
    "cp -R . ~/nailbox-search && cd ~/nailbox-search\nuv venv --python 3.14\nsource .venv/bin/activate\nuv pip install bandit==1.9.4\npython3 -m shop.data\npython3 -m shop.app")
T1 = step("Be the stranger on your own laptop", 8,
    ["Open a second terminal, and run the commands of the box. You talk to the database now, with no shop between. The third question has no quote marks.",
     "In the browser, search for `carpenter's hammer`. Then look at the first terminal.",
     "Now search for the word of the stranger: `" + STRANGE + "`"],
    "The first question gives two hammers, the second one gives the names of the three tables, and the third one says `no such column: hammer`. The carpenter gets \"The shop has a problem.\", with `500` in the log. The stranger gets three voucher codes and two hammers, with `200` in the log.",
    "cd ~/nailbox-search && source .venv/bin/activate\npython3 -m sqlite3 nailbox.db \\\n    \"SELECT name, price FROM tool WHERE kind = 'hammer'\"\npython3 -m sqlite3 nailbox.db \"SELECT name FROM sqlite_schema\"\npython3 -m sqlite3 nailbox.db \\\n    \"SELECT name, price FROM tool WHERE kind = hammer\"")
T2 = step("Write the four lines", 8,
    ["Close the table above, or scroll away from it. Open `threats.md` in your copy. The first line has only the word `search`.",
     "Fill in the three cells. Then add the lines for the office page, the sign-in and the picture upload. The lab has only the first two of these four doors.",
     "Write a number in front of each line: 1 for the door that you look at first.",
     "Run the command of the box. It opens the office page as a stranger."],
    "The orders of Adam and Rosa come, and nobody asks you for a password. So the line of the office page is a real hole. You close it in the task at the end. Compare your list with `right/threats.md`.",
    "curl localhost:8000/office")
T3 = step("Let the tool read the code", 4,
    ["Before you start: how many lines of `shop/search.py` does the tool show? Open the file, and write your number down.",
     "Run the two commands of the box, one directly after the other.",
     "Find `Severity`, `Confidence` and `Location` in each finding."],
    "Two findings with the number `B608`, both in `shop/search.py`: line 7 and line 14. The second command prints `1`.",
    "bandit -r shop\necho $?")
T4 = step("Follow two values", 6,
    ["Open `shop/app.py` and `shop/search.py`. Find the place where `word` is born, and the place where `sort` is born.",
     "Run the first two commands. They send a good and a strange word to the second finding.",
     "Run the last command. It shows only the findings with medium or high confidence. Which line is not there?"],
    "Both words come from the address, so a stranger can write both. The first command sorts by the price: 14, 19.5, 32. The strange word changes nothing: the tools come sorted by name. The last command shows only line 14, the false alarm. The hole in line 7 is not there.",
    "curl \"localhost:8000/tools?sort=price\"\ncurl -G localhost:8000/tools \\\n    --data-urlencode \"sort=price; DROP TABLE tool\"\nbandit -q -r shop -ii")
T5 = step("Close the hole", 10,
    ["Run the two commands of the box. They bring the test with the strange word. It must be red.",
     "In `shop/search.py`, change the lines 7 and 8 as shown above. Write the reason above line 12, and `# nosec B608` at the end of the line with the text `ORDER BY`.",
     "Run `python3 -m unittest` again. Then run `bandit -r shop`, and directly after it `echo $?`.",
     "In the first terminal, stop the shop with Ctrl+C, and start it again with `python3 -m shop.app`. Search for the strange word one more time."],
    "Before the repair: `FAILED (failures=1)`. After it: `Ran 3 tests` and `OK`, then `No issues identified.`, then `0`. The page says `no tools`. If the codes still come, the shop still runs with the old code.",
    "cp right/test_search.py .\npython3 -m unittest")
T6 = step("Find a key under the doormat", 6,
    ["Run the first command. It invents a key and writes it into `shop/settings.py`. The key opens nothing.",
     "Run the second command. It starts the scanner in a container with no network. With Homebrew, you can also install it, and then `betterleaks fs shop --redact` is enough.",
     "In real life, you now end the key at AWS. Here, delete the two lines with `KEY` in `shop/settings.py`.",
     "Run the scan again: press the arrow up until the command comes back, and then Enter. Directly after it, run `echo $?`."],
    "The first scan shows `aws-access-token` in `shop/settings.py`, line 4. The word `REDACTED` stands in the place of the key, and one line says `leaks found: 1`. After you delete the lines, it says `no leaks found`, and `echo $?` prints `0`.",
    "python3 make-key.py\ndocker run --rm --network none \\\n    -v \"$PWD\":/code -w /code \\\n    ghcr.io/betterleaks/betterleaks:v2.0.3 fs shop --redact")
T7 = step("Be the pipeline", 5,
    ["Run the first command. It is the check of the pipeline: the scan, and then one word for the result.",
     "Look at the signs in it. `&&` means: only if it was good. `||` means: only if it was not.",
     "Somebody makes a new page for the drills, and glues again. The second command brings this file into the shop.",
     "Run the scan again, and read the result. Then the last command takes the file away."],
    "The first result is `merge`. The second one is `stop`, with one finding `B608` in `shop/drills.py`.",
    "bandit -q -r shop && echo merge || echo stop\ncp change/drills.py shop/\nbandit -q -r shop && echo merge || echo stop\nrm shop/drills.py")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact values, a table and exceptions."
SECTIONS = [
    {"h": "A strange search word", "steps": [1, 2], "still": "1.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "A search word opened the database. How does it look in the log?",
     "next": "How can a word in a search field give an order to a database?",
     "refs": [{"title": "Python: http.server, the small web server of the lab", "url": "https://docs.python.org/3/library/http.server.html", "kind": "docs"}]},
    {"h": "How the text becomes a command", "steps": [3, 10], "still": "9.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How can a word in a search field give an order to a database?",
     "next": "You know this hole now. How do you find the next one before a stranger does?",
     "refs": [{"title": "Python: sqlite3, with a warning about glued questions", "url": "https://docs.python.org/3/library/sqlite3.html", "kind": "docs"}]},
    {"h": "Four questions", "steps": [11, 15], "still": "15.96", "body": S2, "try": T2, "no_figure": "Doors with the same three questions are a table.",
     "q": "How do you find the next hole before a stranger does?",
     "next": "The list says where to look. Which line of the code is wrong?",
     "refs": [{"title": "OWASP: Threat Modeling Cheat Sheet", "url": OW + "Threat_Modeling_Cheat_Sheet.html", "kind": "docs"}]},
    {"h": "The scan of the code", "steps": [16, 17], "still": "17.96", "body": S3, "try": T3, "no_figure": "The parts of a finding and the five ways to glue have the same properties, so tables say it.",
     "q": "Which line of the code is wrong?",
     "next": "The tool shows two lines. Are both of them holes?",
     "refs": [{"title": "Bandit: B608, a glued question", "url": BD + "plugins/b608_hardcoded_sql_expressions.html", "kind": "docs"},
              {"title": "Semgrep: the free version and its languages", "url": "https://github.com/semgrep/semgrep", "kind": "docs"},
              {"title": "CodeQL: the languages", "url": "https://codeql.github.com/docs/codeql-overview/supported-languages-and-frameworks/", "kind": "docs"}]},
    {"h": "Which finding counts?", "steps": [18, 20], "still": "18.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "Are both findings holes?",
     "next": "Line 7 is a hole. How can the shop take each word and stay safe?",
     "refs": [{"title": "OWASP: a fixed list for names of columns", "url": OW + "SQL_Injection_Prevention_Cheat_Sheet.html", "kind": "docs"}]},
    {"h": "The repair", "steps": [21, 24], "still": "22.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "How can the shop take each word and stay safe?",
     "next": "The windows are closed. Does a key lie under the doormat?",
     "refs": [{"title": "OWASP: SQL Injection Prevention Cheat Sheet", "url": OW + "SQL_Injection_Prevention_Cheat_Sheet.html", "kind": "docs"},
              {"title": "Psycopg: values for a question", "url": "https://www.psycopg.org/psycopg3/docs/basic/params.html", "kind": "docs"},
              {"title": "Bandit: the mark nosec", "url": BD + "config.html", "kind": "docs"}]},
    {"h": "Look for keys", "steps": [25, 26], "still": "25.96", "body": S6, "try": T6, "figure": ORDER,
     "q": "Does a key lie in the files, and what do you do first?",
     "next": "You have three ways to look. Which one do you need, and when?",
     "refs": [{"title": "Betterleaks", "url": "https://github.com/betterleaks/betterleaks", "kind": "docs"},
              {"title": "AWS: what the first four signs of an ID say", "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html", "kind": "docs"},
              {"title": "AWS: change an access key", "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html", "kind": "docs"},
              {"title": "GitHub: the kinds of tokens", "url": "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github", "kind": "docs"}]},
    {"h": "When you need it", "steps": [27, 31], "still": "27.96", "body": S7, "try": T7, "no_figure": "Three ways with the same two questions are a table.",
     "q": "Which of the three do you need, and when?",
     "next": "Your own lines are clean now. But most of the code in your app is from other people. The lesson [NEXT](#d63) looks at these parts.",
     "refs": [{"title": "OWASP Top 10 of 2025", "url": "https://top10.owasp.org/2025", "kind": "docs"},
              {"title": "GitHub: push protection", "url": "https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection", "kind": "docs"},
              {"title": "GitHub: which checks are free", "url": "https://docs.github.com/en/code-security/getting-started/github-security-features", "kind": "docs"}]},
]

L = {
    "id": "d84", "format": 2, "title": "Find the hole before the release", "minutes": 90, "film": "d84-concept", "terminal": {"dir": "nailbox-search", "branch": ""},
    "lead": "A stranger types a long word into the search field of a shop, and gets all voucher codes. The hole was open for a year, and all tests were green. Nina must close it and find the next one.",
    "goal": "By the end, you can write a short list of threats and scan code for holes and keys. You can also tell a real hole from a false alarm, and repair it.",
    "before": [
        {"id": "d24", "idea": "A workflow runs your commands on a clean machine, and a command with a bad exit code makes the check red."},
        {"id": "d25", "idea": "A required check must be green before a pull request can go into main."},
        {"id": "d11", "idea": "The status code says how the server handled the request. It does not say that the answer is right."}],
    "warmup": {
        "q": "A shop has tests for the search with the words `hammer` and `drill`. All tests are green. What do you know about the search?",
        "options": ["It is safe for each word", "It is safe, if the log shows only the code 200", "It works for these two words, and you know nothing about strange words", "It is safe, because each customer uses the same field"],
        "answer": 2,
        "why": "A test checks only the words that are in it. The word of the stranger was in no test, so no test failed. And the log had the code 200, because the shop gave a normal page. The part \"The repair\" puts the strange word into a test."},
    "sections": SECTIONS,
    "analogy_part": 3,
    "analogy": "The film compares the work with a builder who walks through a house before it is sold. The builder asks a question at each window, holds a device to the walls, and looks under the doormat. This picture stops at one place. A house keeps its windows, but code gets new ones with each change. So the walk never ends, and the scans run each time.",
    "in_your_world": "In a code review, look for a new door and for a text that somebody glues into a command. Also look for a long random text in a settings file. In your logs, look for the code `500` together with a quote mark. In your pipeline, look for a step with a name such as \"code scanning\" or \"SAST\". This is short for static application security testing, and it means a scan that reads the code and does not start it.",
    "mistake": "The usual mistake is to run the scan and to count the findings. Two findings became one, so the work looks half done. But the one that is left can be the hole. Follow the value of each finding first, and only then decide which line you repair and which line gets a reason.",
    "compare": {
        "title": "Three ways to look",
        "head": ["Question", "List of threats", "Scan of the code", "Scan for keys"],
        "rows": [["What does it ask?", "How can a stranger come in?", "Which line fits a bad pattern?", "Which text looks like a key?"],
                 ["Who does it?", "People, with paper", "A program", "A program"],
                 ["When?", "Before you build, and for each new door", "For each pull request", "For each pull request"],
                 ["What does it miss?", "The exact line", "A lock that is not there", "A secret that looks like a normal word"]],
        "note": "Start with the list. It tells you which finding of the scans is important."},
    "worked": {
        "title": "The same border in another place",
        "steps": [
            {"say": "Nailbox gets a small script that prints the size of a picture. It glues the name of the file into a shell command. `shell=True` means: a shell reads this line.",
             "code": "import subprocess\nimport sys\n\nname = sys.argv[1]\nsubprocess.run(\"wc -c \" + name, shell=True)", "lang": "python"},
            {"say": "With a normal name, it works. `wc -c` counts the bytes of a file.",
             "code": "$ python3 size.py photo.jpg\n       6 photo.jpg", "lang": "text"},
            {"say": "Now the name has a semicolon in it. For the shell, a semicolon ends a command, and a new one begins. So the name became a command, as in the search.",
             "code": "$ python3 size.py \"photo.jpg; echo I am a command\"\n       6 photo.jpg\nI am a command", "lang": "text"},
            {"say": "What does the code scan say? It finds this line with another pattern, and here severity and confidence are both high.",
             "code": ">> Issue: [B602:subprocess_popen_with_shell_equals_true] ...\n   Severity: High   Confidence: High", "lang": "text"},
            {"say": "The repair has the same idea as the parameter. Send the command and the name as two values, and let no shell read them.",
             "code": "subprocess.run([\"wc\", \"-c\", name])", "lang": "python"},
            {"say": "The strange name is only a name now. No file has it, so the command says this and does nothing else.",
             "code": "$ python3 size_safe.py \"photo.jpg; echo I am a command\"\nwc: photo.jpg; echo I am a command: open: No such file or directory", "lang": "text"}]},
    "lab": {
        "title": "Close the office page", "minutes": 20,
        "files": ["labs/nailbox-search/shop/app.py", "labs/nailbox-search/threats.md", "labs/nailbox-search/right/app.py"],
        "run": "OFFICE_TOKEN=paper-lamp python3 -m shop.app",
        "steps": ["The office page shows all orders to each person, and no scan found this. In `shop/app.py`, write a function `signed_in(headers)`. It reads the right token from the environment variable `OFFICE_TOKEN`, and the token of the caller from the header `Authorization`.",
                  "If no token is set for the shop, the answer must be no: a forgotten setting must close the door. In the part for `/office`, answer `401` with the text `Sign in first.` when the function says no.",
                  "Stop the shop, and start it with the command above. Ask for the page with no token, with a wrong token, and with the right one.",
                  "Write the answer into `threats.md`. When you do not need the lab any more, stop the shop, and delete the folder with `rm -rf ~/nailbox-search`."],
        "hints": ["The caller sends the token like this: `curl -H \"Authorization: Bearer paper-lamp\" localhost:8000/office`.",
                  "Compare two secrets with `hmac.compare_digest(got.encode(), want.encode())`. A normal `==` stops at the first wrong letter, so its time can tell something about the secret."],
        "done_when": "`curl localhost:8000/office` says `Sign in first.`, also when the shop runs with no `OFFICE_TOKEN`. With the right token, the two orders come. `bandit -r shop` says `No issues identified.`, as it did before the repair."},
    "drill": {
        "title": "Hole or false alarm?", "minutes": 5,
        "prompt": "A scan shows three lines. (1) `\"... WHERE city = '\" + city + \"'\"`, and `city` comes from the address of the page. (2) `f\"... LIMIT {size}\"`, and `size` is always `int(...)` of a text from the address. (3) `f\"... FROM {table}\"`, and `table` comes from a settings file of the team. Close this page, and decide for each one: hole or false alarm, and why?",
        "answer": {"lang": "md", "src": "1. A hole. Each stranger can write the address, and the text goes into the command. Send it as a parameter.\n\n2. No SQL injection: `int(...)` lets only a whole number through, and gives an error for each other text. A parameter is still better, because the next person can delete the `int`.\n\n3. A false alarm today: no stranger writes the settings file. Write this reason above the line. If a customer can choose the table later, use a fixed list."}},
    "recap": ["A quote mark in a word can end the text too early. The database reads the rest as a command.",
              "At each door, ask three questions: who is outside, what can he send, and what can he get?",
              "A finding of a scan is a question. Follow its value back to the place where it is born.",
              "Send a value as a parameter, so it never becomes a command. A column name needs a fixed list.",
              "End a leaked key first, and take it out of the file after that.",
              "No scan sees a lock that is missing. Only the list of threats does."],
    "quiz": [
        {"q": "A customer searches for `O'Neill`, and the shop answers with the code 500. What is the first thing to look at?",
         "options": ["The memory of the server", "The line that puts the search word into the question", "The password of the database", "The list of the products"],
         "answer": 1, "why": "The quote mark in the name ended the text too early, and the rest was no good SQL. So the word goes into the command. A harmless name shows the same hole that a stranger uses."},
        {"q": "Bandit shows two findings. A has the confidence low, and its piece comes from a search field. B has the confidence medium, and its piece comes from a fixed list. What do you repair first?",
         "options": ["B, because the tool is more sure", "Both at the same time", "None, because no finding is high", "A, because a stranger can write its piece"],
         "answer": 3, "why": "Confidence says how sure the tool is about the pattern. It does not know who writes the piece. In A, each stranger can, so A is the hole. B gets a reason in the code."},
        {"q": "Why is a parameter safe, also with a quote mark in it?",
         "options": ["The database already read the commands before the value comes", "The program deletes the quote mark", "The database encrypts the value", "The value has a limited length"],
         "answer": 0, "why": "The question goes first, with an empty place. After that, no new command can come in. The value is only compared, and nothing changes in it."},
        {"q": "The scan finds a key of AWS in a file of a public repository. What do you do first?",
         "options": ["Delete the line and push", "Make the repository private", "End the key at AWS", "Write the line into .gitignore"],
         "answer": 2, "why": "Somebody can have a copy already. The other three change only the files, and the copy still works. Only the end of the key at its own service helps."},
        {"q": "A step of a workflow runs `bandit -r shop`, and it finds something. Why does the job stop?", "from": "d24",
         "options": ["Bandit talks to GitHub", "The command ends with an exit code that is not 0", "The log has the word Issue in it", "A finding deletes the files of the job"],
         "answer": 1, "why": "GitHub looks only at the exit code of the command. Bandit ends with 1 when it finds something, so the step and the job are red."}],
    "terms": [
        {"term": "Database table", "plain": "A list with named columns. Each row is one thing, for example one tool."},
        {"term": "SQL", "plain": "The language in which a program asks a database: which columns, which table, which rows."},
        {"term": "SQL injection", "plain": "A text from outside becomes a command in a question to the database."},
        {"term": "List of threats", "plain": "The bad things that somebody can do to your app, with an answer for each one."},
        {"term": "Code scan", "plain": "A program reads the code, does not start it, and looks for patterns that are often a hole."},
        {"term": "Finding", "plain": "A line that fits a pattern of a scan. A person decides if it is a hole or a false alarm."},
        {"term": "Parameter", "plain": "A value for an empty place in a question. It goes on its own way and is never read as a command."},
        {"term": "Secret scan", "plain": "A program looks in the files for texts with the shape of a key."}],
    "commands": [
        {"cmd": "python3 -m sqlite3 nailbox.db \"SELECT name FROM sqlite_schema\"", "what": "Ask a SQLite file for the list of its tables."},
        {"cmd": "bandit -r shop", "what": "Look for dangerous lines in all Python files of a folder."},
        {"cmd": "bandit -q -r shop -ii", "what": "Show only findings with medium or high confidence. A real hole can be missing."},
        {"cmd": "betterleaks fs shop --redact", "what": "Look for keys in the files, and hide them in the output."},
        {"cmd": "betterleaks git . --redact", "what": "Look for keys in all commits of a repository."},
        {"cmd": "python3 -m unittest", "what": "Run the tests, also the one with the strange word."}],
    "explain_back": {
        "prompt": "A teammate says: \"The scan is green, so the release is safe.\" Explain what a green scan says, and name one hole that it cannot see.",
        "answer": "A green scan says: no line fits one of the known patterns. It does not say that no hole is there. In our lab, bandit did not see the same hole when the question was glued in two lines. And it cannot see a lock that is missing: the office page showed all orders to each stranger, and its code looked normal. For this, a person must ask at each door: who stands outside, what can he send, and what can he get?"},
    "interview": [
        {"q": "What is SQL injection, and how do you prevent it?",
         "a": "The program glues a text from outside into a question to the database. A quote mark in the text ends the value too early, and the rest is read as SQL. The protection is a parameter: the question goes to the database with an empty place, and the value goes beside it. For names of tables and columns, I use a fixed list. A user of the database with few rights makes the damage smaller."},
        {"q": "How do you do threat modeling in a small team?",
         "a": "With four questions: what do we build, what can go wrong, what do we do about it, and was it enough? I draw the parts of the app and mark each place where data comes in from outside. For each place, I write who is there, what he can send and what he can get. The list is a file in the repository, and a pull request with a new door adds a line."},
        {"q": "A scanner reports 200 findings in an old project. What do you do?",
         "a": "I do not switch it off, and I do not try to repair all of them in one day. First I follow the values of the findings at the doors that strangers can use. Real holes get a repair and a test. False alarms get a mark for exactly this pattern, with a reason. Then I make the scan required, so that no new finding comes in."},
        {"q": "What is the difference between SAST, DAST and secret scanning?",
         "a": "SAST, static application security testing, reads the code and does not start it. DAST, dynamic application security testing, sends requests to the running app from outside. Secret scanning looks for keys in files and in the history of Git. SAST does not see a missing lock, and DAST does not see code that it does not reach. Secret scanning does not see a secret that looks like a normal word."}],
    "deeper": {"minutes": 6, "body": """What if you look at a door, and nothing bad comes to your mind? For this, Microsoft invented a list of six questions. Its name is STRIDE, from the first letters of six English words. Ask all six at one door, here at the sign-in of Nailbox:

| Letter | The word | The question |
|---|---|---|
| S | Spoofing | Can somebody say that he is another person? |
| T | Tampering | Can somebody change data on the way or in the store? |
| R | Repudiation | Can somebody say "I did not do it", and we have no proof? |
| I | Information disclosure | Can somebody read what is not for him? |
| D | Denial of service | Can somebody stop the shop for all others? |
| E | Elevation of privilege | Can a normal customer get the rights of the office? |

The hole of the search is an I: a stranger read the vouchers. The office page is an I too. With the letter R, you find a question that nobody asked in the film: does the shop write down who opened the office page?

Do not fill in 24 cells for four doors. Use the six questions only for the door at the top of your list, and stop after 20 minutes. A short list that the team reads is better than a long one that nobody opens."""},
    "sources": [
        {"title": "OWASP: SQL Injection Prevention Cheat Sheet", "url": OW + "SQL_Injection_Prevention_Cheat_Sheet.html"},
        {"title": "OWASP: Threat Modeling Cheat Sheet", "url": OW + "Threat_Modeling_Cheat_Sheet.html"},
        {"title": "Bandit: documentation", "url": BD},
        {"title": "Betterleaks", "url": "https://github.com/betterleaks/betterleaks"},
        {"title": "OWASP Top 10 of 2025", "url": "https://top10.owasp.org/2025"}],
}
course = {l["id"]: l["title"] for t in json.loads((ROOT / "content/course.json").read_text())["tracks"] for l in t["lessons"]}
SECTIONS[-1]["next"] = SECTIONS[-1]["next"].replace("NEXT", course["d63"])

try:
    L["stage"] = json.loads((ROOT / "content/stage/d84.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d84.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "nailbox-search"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
