"""Lesson d16, "Read an API to its last page", one part for each chapter of the film. Run: python3 redo/brief/gen/d16.py

Each output comes from a run on the test Mac (macOS 27, uv 0.13.15 with Python 3.13.15, curl 8.7.1, pytest 9.2.0) against the stand-in
labs/repo-list/stand_in.py. The public API of GitHub was read with no token, to prove the form. The scripts and the logs:
redo/brief/runs/d16/ (film, github, libs, slow, boxes, github/paginate). The film: videos/story/d16. The files of the reader: labs/repo-list.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d16_fig import LIMITS
LAB = ROOT.parent / "labs/repo-list"


def part(name, start, end=None):
    """The lines of a lab file from the line that begins with `start` to the line before `end`."""
    t = (LAB / name).read_text(); a = t.index(start); return (t[a:t.index(end, a)] if end else t[a:]).rstrip()


PAGES = "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api"
RATE = "https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api"
REPOS = "https://docs.github.com/en/rest/repos/repos#list-organization-repositories"
KEYS = "https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure"
URLLIB = "https://docs.python.org/3/library/urllib.request.html"
S3DOC = "https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html"
BOTO = "https://docs.aws.amazon.com/boto3/latest/guide/paginators.html"

S0 = """A list with 30 names, no error and exit code 0 can be the first page of a longer list. Count the entries, and compare the number with a second source.

This is the function that stopped too early:

```python gh_repos.py:2
""" + part("steps/1-one-page.py", "def all_repos", "\n\nif __name__") + """
```

`ask` sends one request and gives back two things: the entries of the page, and the header `Link`. The function returns the first one and forgets the second one.

A round number is the best sign of a cut list. These are normal sizes of one page:

| The list | Entries in one answer | The most that you can ask for |
|---|---|---|
| Repositories at GitHub | 30 | 100 |
| Objects in a bucket of AWS S3 | 1,000 | 1,000 |

GitHub does not say that you asked for too much. We asked its public API for 500 entries on a page. The answer had 100 entries, and the code was 200.

You do not need an account here. The file `stand_in.py` answers in the form of GitHub, and it has the 112 repositories of the story. We read the real API some times and compared the two: the size of a page, the header, and the codes for a wrong address."""

S1 = """API is short for application programming interface. An interface is the place where two sides meet, and here the two sides are two programs. So the form of each question and of each answer is fixed.

An address of an API has a path and, after the sign `?`, the wishes. Write each wish that your result needs into the address.

```text
https://api.github.com/orgs/fjord-shop/repos?sort=created&page=4
```

| Part | Meaning |
|---|---|
| `https://api.github.com` | The server of the API |
| `/orgs/fjord-shop/repos` | The path: the repositories of this organization |
| `sort=created` | The newest repository first |
| `page=4` | The fourth page. Without it, you get the first page |

Do not trust a normal order. The documentation of GitHub names "created" and "descending" as the normal order of this list. In our test with three public organizations, the answer with no wish began with the oldest repository. With `sort=created`, it began with the newest one.

The status code has three digits, and the first one names the group:

| Code | Group | What you do |
|---|---|---|
| 200 to 299 | The request was good | Read the body, and look for more pages |
| 300 to 399 | The address moved | Most programs follow by themselves; `curl` needs `-L` |
| 400 to 499 | Your request has a problem | Change the request |
| 500 to 599 | The server has a problem | Try again later |

What does a page after the last one give? It gives the code 200 and an empty list, `[]`. So a wrong page number is not an error for GitHub. The lesson [HTTPS and the server in front](#d11) has more about the codes."""

S2 = """Show the headers with `curl -sI`. The option `-I` asks for the headers only, and `-s` removes the line of progress.

This is the header `Link` of page 1, from the stand-in. We put it on four lines:

```text
link: <http://localhost:8000/organizations/112/repos?sort=created&page=2>;
      rel="next",
      <http://localhost:8000/organizations/112/repos?sort=created&page=4>;
      rel="last"
```

GitHub changes the path from the name to a number, `/organizations/112`. So do not build the next address yourself. Take it from the header as it is.

The word after `rel` says where an address goes:

| Word | It goes to | It is missing on |
|---|---|---|
| `next` | the next page | the last page |
| `last` | the last page | the last page |
| `prev` | the page before | the first page |
| `first` | the first page | the first page |

When all entries fit on one page, GitHub sends no header `Link`.

A **token** is a secret text that says who you are. The script reads it from the environment, and sends it in the header `Authorization`:

```python gh_repos.py:3
""" + part("steps/1-one-page.py", '    request = Request(url)', "    with urlopen") + """
```

Where does the token live?

- On your laptop: `export GITHUB_TOKEN="$(gh auth token)"`. The tool `gh` keeps the token, and the history of your terminal has only this line.
- In a pipeline: as a secret, and the step gives it to the script with `env`. The ready token of GitHub Actions sees only its own repository, so it is not enough for a full organization.
- Never in the code, and never in a message on the screen.

Give the token only the rights that the script needs, and an end date."""

S3 = """Ask while a next address is there. This is the complete change from the first script to the second one:

```python gh_repos.py:10
""" + part("steps/2-all-pages.py", "def next_page", "\n\nif __name__") + """
```

`next_page` looks for the text between `<` and `>` that stands directly before `rel="next"`. On the last page it finds nothing, and gives back `None`. For Python, `None` counts as "no", so `while url` ends.

The wish `per_page=100` makes fewer requests. It does not replace the loop:

| Entries on a page | Requests for 112 names | Names without the loop |
|---|---|---|
| 30 | 4 | 30 |
| 100 | 2 | 100 |

The number of requests counts. GitHub gives 60 requests in one hour with no token, and 5,000 with a normal token.

Can you count the pages yourself, and stop at a page with fewer than 100 entries? This works for this list at GitHub. But an API can put fewer entries on a page before the end, and many services have no page numbers. The next address is the safe way."""

S4 = """Give each request a time limit, and try again only when the next answer can be different. This is the heart of the complete script:

```python gh_repos.py:8
""" + part("steps/3-complete.py", "def ask_again", "\n\ndef next_page") + """
```

`WAITS` is `(1, 2, 4)`, and `TRY_AGAIN` has the codes 429, 500, 502, 503 and 504. A request that only reads, such as this one, can go out two times with no damage. Do not repeat a request that pays or creates something, if the documentation does not allow it.

| Answer | Try again? | Reason |
|---|---|---|
| 502, 503, 504 | Yes, after 1, 2 and 4 seconds | The server or the way to it has a problem now |
| 429 | Yes, after the time in `Retry-After` | You sent too many requests |
| 401 | No | The token is wrong or too old |
| 404 | No | The name is wrong, or the token cannot see it |

GitHub can also send a 403 when you have no requests left. Then the header `x-ratelimit-remaining` is `0`, and `x-ratelimit-reset` has the time when you can start again. This can be one hour away, so our script stops and writes the time.

What happens with no time limit in the code? We asked a server that never answers:

| Python client | With no time limit in the code |
|---|---|
| `urllib`, comes with Python | still waits after 60 seconds, when we stopped it |
| `requests` | still waits after 60 seconds, when we stopped it |
| `httpx` | stops after about 5 seconds, its normal setting |

Read the figure before you choose the number of seconds. The limit counts the time in which nothing comes. A server that sends a small piece now and then can hold the script much longer."""

S5 = """Put a function with ready answers in the place of the request, and test the loop with no network.

This is the first of the three tests, with its answers:

```python test_gh_repos.py:2
""" + part("test_gh_repos.py", "PAGE_1 =", "\n\ndef error") + """


""" + part("test_gh_repos.py", "def names", "\n\ndef test_bad") + """
```

`github(PAGE_1, PAGE_2)` puts the two answers in a row. The stand-in takes the place of the function `ask`. The first call gets page 1, and the second call gets page 2. A tool of pytest, `monkeypatch`, does this, and it puts the real function back after the test.

The three tests find different faults. The scripts are the three files in `steps`:

| Test | Script 1 | Script 2 | Script 3 |
|---|---|---|---|
| Two pages | red | green | green |
| First a 502 | red | red | green |
| A 404 is final | green | green | green |

The first script is green in the last test, because it never asks again. So one green test says little. Try each new test with code that has the fault.

A stand-in has a limit: it knows only what you wrote. If GitHub changes the form of its answer, the tests stay green. So also run the script against the real API from time to time."""

S6 = """Look in the documentation for the word "pagination" before you use a list of an API. The place of the hint is different at each service:

| Service | The hint for more entries | The ready loop |
|---|---|---|
| GitHub | the header `Link` with `rel="next"` | `gh api --paginate` |
| AWS S3 | `IsTruncated` in the body | a paginator of `boto3` |
| Kubernetes | `continue` in the body, when you set a `limit` | `kubectl get` does it |

With `boto3`, the AWS library for Python, the full list needs two lines:

```python aws_pages.py:1
""" + "\n".join(l[4:] for l in part("aws_pages.py", "    pages = s3", "    print(\"all").split("\n")) + """
```

`page.get("Contents", [])` is necessary, because the answer for an empty bucket has no field `Contents`.

Do you need your own script at all?

| Your case | Use |
|---|---|
| One entry by its name | One request with a time limit |
| A list, one time, and you read it yourself | `gh api --paginate` |
| A list that other work depends on | A script with the loop, a time limit and a test |

For the list one time, this line is enough. It needs `gh` with your login:

```text
$ gh api --paginate "/orgs/YOUR-ORG/repos?per_page=100" --jq '.[].name'
```

We ran it on 28 December 2026 with the public organization `open-telemetry`. It gave 113 names, from two pages. Without `--paginate`, the same line gave only 100."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Get the short list", 4,
    ["Open two terminals in the folder `labs/repo-list`. In the first one, run `uv run stand_in.py`, and leave it open.",
     "In the second one, run the first two lines of the box. They send the script to the stand-in, and make your copy of the first script.",
     "Run the last three lines. They write the list, count its lines, and look for the old service."],
    "The script says `gh_repos: 30 repositories`. The file has 30 lines, and `grep -c` finds `0` lines with `photo-import`.",
    "export GITHUB_API_URL=http://localhost:8000\ncp steps/1-one-page.py gh_repos.py\nuv run gh_repos.py fjord-shop > repos.txt\nwc -l repos.txt\ngrep -c photo-import repos.txt")
T1 = step("Ask the API with curl", 4,
    ["Stay in the second terminal. Run the first two lines of the box. They keep the long address, and show one entry.",
     "Run the third line. It counts the entries of page 4.",
     "Run the fourth line. It asks for a page that does not exist.",
     "Run the last line. It has a wrong name, and it shows only the status code."],
    "One entry with the name `accounts-tools`. Then `22`, then `[]`, then `404`.",
    "LIST=\"$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created\"\ncurl -s \"$LIST&per_page=1\" | jq .\ncurl -s \"$LIST&page=4\" | jq length\ncurl -s \"$LIST&page=5\"; echo\ncurl -s -o /dev/null -w '%{http_code}\\n' \"$GITHUB_API_URL/orgs/fjord-shopp/repos\"")
T2 = step("Read the header of the first and the last page", 4,
    ["Run the first two lines of the box. Find the word `next` and the page number before it.",
     "Run the third line. It shows the same header for page 4.",
     "Run the last line. It asks the real GitHub for a public organization, and it needs the network but no account."],
    "Page 1 has `next` with `page=2` and `last` with `page=4`. Page 4 has only `prev` and `first`. The real GitHub answers in the same form. In our run, `last` had `page=20`, and your number can be different.",
    "LIST=\"$GITHUB_API_URL/orgs/fjord-shop/repos?sort=created\"\ncurl -sI \"$LIST\" | grep -i '^link'\ncurl -sI \"$LIST&page=4\" | grep -i '^link'\ncurl -sI \"https://api.github.com/orgs/github/repos\" | grep -i '^link'")
T3 = step("Get the full list", 4,
    ["Run the first two lines of the box. The second script reads all pages.",
     "Run the third line. It counts the names that are in the file only one time.",
     "Run the last line. It shows the line number of the old service.",
     "Look at the first terminal. The stand-in wrote one line for each request."],
    "The script says `gh_repos: 112 repositories`. The count is `112`, and the last line is `104:photo-import`. The last two requests of the stand-in have `per_page=100`, and one of them has `page=2`.",
    "cp steps/2-all-pages.py gh_repos.py\nuv run gh_repos.py fjord-shop > repos.txt\nsort repos.txt | uniq -u | wc -l\ngrep -n photo-import repos.txt")
T4 = step("Meet a silent, a busy and a broken server", 5,
    ["Run the first line of the box. It makes your copy of the complete script.",
     "In the first terminal, stop the stand-in with Ctrl+C, and run `uv run stand_in.py --mode silent`. Then run the second line of the box.",
     "Do the same with `--mode busy`, and run the third line.",
     "Do the same with `--mode down`, and run the fourth line.",
     "Start the stand-in with no mode, and run the last line."],
    "The silent server gives `no answer after 10 seconds` and the code 2. The busy one gives one line with `code 502`, then 112 repositories and the code 0. The broken one gives three lines with a new try, then `code 502: Bad Gateway` and the code 2. The wrong name gives a 404 at once, and the code 2.",
    "cp steps/3-complete.py gh_repos.py\nuv run gh_repos.py fjord-shop > repos.txt; echo $?\nuv run gh_repos.py fjord-shop > repos.txt; echo $?\nuv run gh_repos.py fjord-shop > repos.txt; echo $?\nuv run gh_repos.py fjord-shopp; echo $?")
T5 = step("Let the test find the fault", 4,
    ["In the first terminal, stop the stand-in with Ctrl+C. The tests do not need it.",
     "Run the first two lines of the box. They test the first script, and the test must be red.",
     "Run the last two lines. They test the complete script."],
    "First `test_next_page FAILED`, with the line `Right contains one more item: 'photo-import'`. Then three lines with `PASSED`, and `3 passed`.",
    "cp steps/1-one-page.py gh_repos.py\nuvx pytest -k next_page -v\ncp steps/3-complete.py gh_repos.py\nuvx pytest -v")
T6 = step("See the same trap at AWS", 3,
    ["Run the line of the box. uv gets the library of AWS and `moto`, a stand-in for AWS. You need no account.",
     "Compare the two numbers. Then open `aws_pages.py`, and find the line that makes the difference."],
    "`one call:  1000 photos, more: True`, and then `all pages: 1200 photos`.",
    "uv run aws_pages.py")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact address, the header and the tables."
SECTIONS = [
    {"h": "Thirty of one hundred and twelve", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why did a list with no error miss 82 repositories?",
     "next": "What does an answer of an API say, and what does it not say?",
     "refs": [{"title": "GitHub REST API: list organization repositories", "url": REPOS, "kind": "docs"}]},
    {"h": "What an API answers", "steps": [5, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": "The parts of an address and the groups of codes have the same properties, so two tables say it.",
     "q": "What does an answer of an API say, and what does it not say?",
     "next": "Where does GitHub write that more pages come?",
     "refs": [{"title": "GitHub REST API: list organization repositories", "url": REPOS, "kind": "docs"}]},
    {"h": "Headers and the token", "steps": [9, 11], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Where does GitHub write that more pages come?",
     "next": "How does a script follow this address to the end?",
     "refs": [{"title": "GitHub REST API: pagination", "url": PAGES, "kind": "docs"},
              {"title": "GitHub: keep your API credentials secure", "url": KEYS, "kind": "docs"}]},
    {"h": "The loop to the last page", "steps": [12, 14], "still": "12.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How does a script follow this address to the end?",
     "next": "What does the script do when a page does not come?",
     "refs": [{"title": "GitHub REST API: rate limits", "url": RATE, "kind": "docs"}]},
    {"h": "Wait, but not forever", "steps": [15, 17], "still": "16.96", "body": S4, "figure": LIMITS, "try": T4,
     "q": "What does the script do when a page does not come?",
     "next": "How do you test page two and a 502 with no network?",
     "refs": [{"title": "Python: urlopen and its timeout", "url": URLLIB, "kind": "docs"},
              {"title": "GitHub REST API: rate limits", "url": RATE, "kind": "docs"}]},
    {"h": "A test with no network", "steps": [18, 20], "still": "18.96", "body": S5, "try": T5, "no_figure": "Three scripts with three tests each are a table.",
     "q": "How do you test page two and a 502 with no network?",
     "next": "Which other lists have this trap, and when is one request enough?",
     "refs": [{"title": "pytest: monkeypatch", "url": "https://docs.pytest.org/en/stable/how-to/monkeypatch.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [21, 24], "still": "22.96", "body": S6, "try": T6, "no_figure": "Three services and three cases with one answer each are two tables.",
     "q": "Which other lists have this trap, and when is one request enough?",
     "next": "The script runs on your laptop with your Python. How does it run in the same way on each computer? The lesson [Your first container](#d17) shows it.",
     "refs": [{"title": "boto3: paginators", "url": BOTO, "kind": "docs"},
              {"title": "AWS: ListObjectsV2", "url": S3DOC, "kind": "docs"},
              {"title": "Kubernetes: large lists in chunks", "url": "https://kubernetes.io/docs/reference/using-api/api-concepts/#retrieving-large-results-sets-in-chunks", "kind": "docs"}]},
]

L = {
    "id": "d16", "format": 2, "title": "Read an API to its last page", "minutes": 80, "film": "d16-concept", "terminal": {"dir": "repo-list", "branch": ""},
    "lead": "Zoe must repair a library in all repositories of the Fjord Shop. Her script finds thirty, and the team repairs thirty. The company has one hundred and twelve, and the API never gave an error.",
    "goal": "By the end, you can read each page of an API, with a time limit and new tries. You can also prove it with a test that needs no network.",
    "before": [
        {"id": "d15", "idea": "A script sends its result to standard output and its messages to standard error, and ends with an exit code."},
        {"id": "d11", "idea": "A program sends a request to a server, and the answer has a status code."},
        {"id": "d13", "idea": "A long-lived key in a file is a risk, because each person who finds it can use it."}],
    "warmup": {
        "q": "A script asks GitHub for the repositories of a company that has 112. The address names no page. What comes back?",
        "options": ["All 112 entries and the code 200", "An error, because the list is too long", "30 entries and the code 200", "30 entries and a code that means \"more\""],
        "answer": 2,
        "why": "GitHub puts 30 entries on a page, and the code of this page is 200. The only hint is the header `Link`. The part \"Headers and the token\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the script with a shopkeeper who asks a supplier for a long list on the telephone. The lines that the supplier reads in one go are one page. \"Are there more?\" is the request for the next page. To hang up is the time limit, and a second call to a busy line is a retry. This picture stops at one place: a person tells you that more lines come. An API writes it in a header, and a script that does not look there sees no hint.",
    "in_your_world": "You meet pages when a script reads issues, pull requests, users, images in a registry or files in a bucket. In a code review, look for a request that gets a list, and then for the word `next`, `paginate` or `while`. In a report, be careful with a total of exactly 30, 100 or 1,000. It is often the size of a page.",
    "mistake": "The usual mistake is to write `per_page=100` and no loop. The team has 60 repositories, so the list is complete, and the review finds nothing. Two years later it has 112, and the script gives 100. No line of the code changed. Write the loop on the first day, and test it with two small pages.",
    "compare": {
        "title": "Three ways to ask for a list",
        "head": ["Question", "One request", "One request with 100", "The loop"],
        "rows": [["Names in the list", "30", "100", "112"],
                 ["Is `photo-import` there?", "No", "No, it is number 104", "Yes"],
                 ["Status code", "200", "200", "200 and 200"],
                 ["Requests", "1", "1", "2"],
                 ["When is it wrong?", "From 31 entries", "From 101 entries", "It reads to the end"]],
        "note": "All three have the same code and no error. Only the number of names shows the difference."},
    "worked": {
        "title": "Be the loop for one minute",
        "steps": [
            {"say": "Your list is empty. Your address is the first page, with 100 entries for each page."},
            {"say": "You ask. The answer has 100 names, and you put them into the list. The header has two addresses.",
             "code": "<...&page=2>; rel=\"next\",\n<...&page=2>; rel=\"last\"", "lang": "text"},
            {"say": "The word `next` is there. So your address is now page 2, and you start again."},
            {"say": "You ask. The answer has 12 names, and the list has 112. The header has two other words.",
             "code": "<...&page=1>; rel=\"prev\",\n<...&page=1>; rel=\"first\"", "lang": "text"},
            {"say": "The word `next` is not there. You have no address, so you stop. 100 and 12 are 112."}]},
    "lab": {
        "title": "Refuse a list that is too short", "minutes": 15,
        "files": ["labs/repo-list/steps/3-complete.py", "labs/repo-list/stand_in.py"],
        "run": "cp steps/3-complete.py gh_repos.py",
        "steps": ["Open `labs/repo-list`, and run the command above. Start the stand-in in a second terminal, and set `GITHUB_API_URL` as before.",
                  "Add an option `--at-least` with a number to `main`. Its normal value is 1.",
                  "If the list has fewer names than this number, write one message to standard error, and end with 1. Do not print the names.",
                  "Run the script with `--at-least 112`, then with `--at-least 113`. After each run, read the code with `echo $?`.",
                  "Run `uvx pytest -v`. The three tests must stay green."],
        "hints": ["`parser.add_argument(\"--at-least\", type=int, default=1)` adds the option. In the code, its name is `args.at_least`.",
                  "Now you need two values from the command. Write `args = parser.parse_args()`, and use `args.org`.",
                  "Put the new check directly after the check for an empty list, and before the loop that prints the names."],
        "done_when": "112 gives the code 0 and the full list. 113 gives the code 1, one message and no names. The three tests are green."},
    "drill": {
        "title": "Write the loop from memory", "minutes": 5,
        "prompt": "Close this page. You have the functions `ask(url)`, which gives back the entries and the header `Link`, and `next_page(link)`, which gives back an address or `None`. Write a function that gives back all entries. Then compare your lines with the answer.",
        "answer": {"lang": "python", "src": "def all_entries(url):\n    entries = []\n    while url:\n        page, link = ask(url)\n        entries += page\n        url = next_page(link)\n    return entries"}},
    "recap": ["A list with the code 200 can be the first page only, so count the entries and compare.",
              "An API answers with a code, headers and a body, and the body has one page.",
              "GitHub writes the next address into the header `Link`, and the token stands in the environment.",
              "The loop asks as long as a next address is there. `per_page=100` only makes fewer requests.",
              "A time limit ends the silence. A new try helps after a 502, and does not help after a 404.",
              "A stand-in gives ready answers, so a test reads page two with no network. Test each list that can grow."],
    "quiz": [
        {"q": "Your script lists the open issues of a repository and finds exactly 100 on each day. It uses `per_page=100`. What do you do first?",
         "options": ["Set `per_page=500` in the address", "Look at the header `Link` of the answer", "Add a time limit to the request", "Send the request again after one second"],
         "answer": 1, "why": "Exactly 100 is the size of the largest page. If the header has `rel=\"next\"`, the list goes on. GitHub cuts 500 down to 100 and gives no error."},
        {"q": "The API answers with a 401. Your script tries again after 1, 2 and 4 seconds. What is wrong?",
         "options": ["The waits are too short for GitHub", "It must try ten times and not four", "Nothing, because each error can go away", "The token stays wrong, so new tries do not help"],
         "answer": 3, "why": "A 401 says that the token is wrong or too old. The same request gets the same answer. The script must stop at once and say it."},
        {"q": "You put a list into a test: one page with three names and no header `Link`. The test is green. What did it not show?",
         "options": ["That the script reads a second page", "That the script starts", "That the script reads the names", "That the script can end"],
         "answer": 0, "why": "With one page, a script with no loop gives the same three names. The test needs a page 1 with a next address, and a page 2."},
        {"q": "A pipeline step with `requests.get(url)` runs for two hours and writes nothing. What is the likely cause?",
         "options": ["The status code is 404", "The list has too many pages", "The server is silent, and the code has no time limit", "The token is not in the environment"],
         "answer": 2, "why": "`requests` has no normal time limit, so it waits as long as the connection stays open. A 404 or a missing token gives an answer at once."},
        {"q": "The new script cannot get the list. It writes a message and ends with 2. The step is `uv run gh_repos.py fjord-shop | sort > repos.txt` with no `shell` key. Which color has the step?", "from": "d15",
         "options": ["Red, because the script ends with 2", "Green, because the code comes from `sort`", "Red, because `repos.txt` is empty", "Green, because the message goes to standard error"],
         "answer": 1, "why": "With no `shell` key, GitHub starts the step with `bash -e`, and the code of a pipe is the code of its last program. `shell: bash` switches `pipefail` on, and then the step is red."}],
    "terms": [
        {"term": "API", "plain": "The door of a service for programs. A program sends a request to an address and gets data."},
        {"term": "Status code", "plain": "A number in each answer that says how the request went, for example 200, 404 or 502."},
        {"term": "Page", "plain": "One piece of a long list. Each page needs a request of its own."},
        {"term": "Header", "plain": "A line with a name and a value on a request or on an answer. It stands beside the data."},
        {"term": "Token", "plain": "A secret text that says who the program is. It works like a key."},
        {"term": "Time limit", "plain": "The longest time that a program waits for an answer. In code, its name is `timeout`."},
        {"term": "Retry", "plain": "A new try after a failure that can go away, with a wait before it."},
        {"term": "Mock", "plain": "A stand-in for a real service in a test. It gives answers that you wrote before."}],
    "commands": [
        {"cmd": "uv run stand_in.py", "what": "Start the stand-in for GitHub on port 8000."},
        {"cmd": "uv run gh_repos.py fjord-shop > repos.txt", "what": "Write the names of all repositories into a file."},
        {"cmd": "curl -sI \"$LIST\" | grep -i '^link'", "what": "Show the header `Link` of an answer."},
        {"cmd": "curl -s \"$LIST&page=4\" | jq length", "what": "Count the entries on one page."},
        {"cmd": "curl -s -o /dev/null -w '%{http_code}\\n' \"$LIST\"", "what": "Show only the status code."},
        {"cmd": "uvx pytest -k next_page -v", "what": "Run only the tests with `next_page` in the name."},
        {"cmd": "gh api --paginate \"/orgs/YOUR-ORG/repos\" --jq '.[].name'", "what": "Get all pages with the tool of GitHub."}],
    "explain_back": {
        "prompt": "A teammate says: \"The request gave a 200 and a good list, so we have all repositories.\" Explain what is missing in this argument.",
        "answer": "The 200 says that this one answer is good. It says nothing about the rest of the list. An API gives a long list in pages, and GitHub puts 30 entries on a page if you ask for no other number. I look at the header `Link`. If it has an address with `next`, more pages come, and the script must ask for them until no next address is there."},
    "interview": [
        {"q": "How do you read a long list from a REST API?",
         "a": "I read the part about pagination in its documentation first. Then I ask for the largest page, and follow the next address or the next mark until the answer has none. At GitHub this is the header `Link` with `rel=\"next\"`. I do not count pages myself, and I write the total, so that a person can compare it."},
        {"q": "Which failures do you retry, and how?",
         "a": "I retry failures that can go away: 429, 502, 503 and 504. I wait longer before each try, I obey `Retry-After`, and I stop after a small number of tries. I do not retry a 401 or a 404. I also do not repeat a request that creates or pays something, because it can do the work two times."},
        {"q": "Why does each call need a timeout?",
         "a": "A server can take the connection and never answer. Some clients, such as `requests`, then wait with no end, and the job looks slow, not broken. A timeout turns the silence into an error. It counts the time between two pieces of data, so for the full time I also set a limit on the job."},
        {"q": "How do you test code that calls an API?",
         "a": "I put a stand-in in the place of the request, with answers that I wrote. It has two pages, a 502 before a good answer, and a 404. The tests are quick and need no token. I also run the script against the real API from time to time, because the stand-in does not know about changes there."}],
    "deeper": {"minutes": 6, "body": """What if somebody creates a repository while your script reads the pages?

With the newest entry first, the new one goes to place 1. Each other entry moves one place back. The last entry of page 1 is now the first entry of page 2, so you read it two times. If somebody deletes an entry, the list moves the other way, and you miss one name.

Three ways help:

- Sort the oldest entry first. Then new entries come at the end, and the pages before them do not move.
- Keep the entries by their `id`, so that an entry can come two times with no damage.
- Prefer an API with a mark in place of a page number. A mark says "continue after this entry". AWS S3 and Kubernetes work with marks.

A list that is empty is also a sign. If the token is not there, GitHub shows only the public repositories. For a company with only private ones, this is the code 200 and an empty list. So our complete script does not write "0 repositories" and end with 0. It says that the list is empty, asks for the token, and ends with 2.

One more limit is worth a line. A job on a machine of GitHub can run for 6 hours. Set `timeout-minutes` in the workflow to a small number, for example 10. Then the full job has an end too, even when each piece of the answer comes in time."""},
    "sources": [
        {"title": "GitHub REST API: pagination", "url": PAGES},
        {"title": "GitHub REST API: list organization repositories", "url": REPOS},
        {"title": "GitHub REST API: rate limits", "url": RATE},
        {"title": "Python: urllib.request", "url": URLLIB},
        {"title": "AWS: ListObjectsV2", "url": S3DOC}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d16.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d16.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "repo-list"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
