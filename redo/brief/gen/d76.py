"""Lesson d76, "Release to a few customers first", one part for each chapter of the film. Run: python3 redo/brief/gen/d76.py

Each output comes from a run on the test Mac (Docker Compose, nginx:1.28, python:3.13-slim).
The scripts and the logs: redo/brief/runs/d76/ (film, extra, boxes). The film: videos/story/d76. The files of the reader: labs/wheelhouse-canary.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d76_fig import CHANCE
LAB = ROOT.parent / "labs/wheelhouse-canary"
FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."

S0 = """To see why no error comes, look at the program inside the page. It runs in the browser of the customer, and the server does not see it.

A page of a shop is a text file. The part between `<script>` and `</script>` is a small program in the language JavaScript. This is the program of the new payment page:

```html pages/pay-new.html:4
<button id="pay">Pay now</button>
<script>
pay.onclick = async () => {
  const number = crypto.randomUUID();
  const reply = await fetch("/pay", { method: "POST",
    headers: { "Payment-Number": number } });
  answer.textContent = await reply.text();
};
</script>
```

Read it from the top to the bottom:

| Line | What it does |
|---|---|
| `pay.onclick = ...` | When somebody presses the button, do the lines below |
| `crypto.randomUUID()` | Make a long random number. It is the number of this payment |
| `fetch("/pay", ...)` | Send a request to the server: `POST /pay` |
| `answer.textContent = ...` | Show the answer of the server under the button |

A browser does the lines one after the other. When it does not know a command, it stops at this line and writes an error into its own console. The console is a hidden window of the browser, and no customer opens it. The line with `fetch` never runs, so the server gets no request.

We opened this page in Chromium 87, a browser from the end of 2020, and pressed the button. The console said `crypto.randomUUID is not a function`, and no second request went out.

`randomUUID` is a real example. These are the first versions that know it:

| Browser | First version |
|---|---|
| Chrome | 92 |
| Firefox | 95 |
| Safari | 15.4, from March 2022 |

An old phone often gets no new browser, because the maker sends no new software for it.

The status codes that you know do not help here. A `200` says "the server gave a good answer to this request". It says nothing about a request that never came."""

S1 = """Count how many customers open the page, and how many of them pay. Divide the second number by the first one.

```text
9 paid : 10 opened = 0.9 = 90 of 100
```

This is the success rate. *Of 100* and *percent* are the same thing: 90 percent is 90 of 100.

You know two numbers that look like it. They answer other questions:

| Number | Its question | A dead button |
|---|---|---|
| Readiness check | Can this copy take customers? | Yes |
| Share of good answers (SLI) | How many requests got a good answer? | 100 percent |
| Success rate | How many customers got what they came for? | It goes down |

The first two look at requests. A request that never comes is not in them. The third one looks at people, from the first page to the last step.

A success rate is almost never 100. People open a payment page to see the price, and then they leave. So one number alone says little. You need a second number to compare it with: the same rate for the old page, in the same hours.

That is the reason for the two groups. Yesterday is a weaker comparison, because yesterday had other customers, other weather and maybe an advertisement.

A canary release makes the damage small, but not zero. Calculate it for 1,000 customers, when 8 of 100 have a dead button:

| New page for | Customers with the new page | Dead buttons |
|---|---|---|
| All | 1,000 | 80 |
| 5 of 100 | 50 | 4 |"""

S2 = """Give each browser a number, and make a group from this number. Then send each group to its own shop. nginx does this with a few lines.

The first file has the weights:

```nginx nginx/groups.conf:3,4
""" + (LAB / "nginx/groups.conf").read_text().rstrip() + """
```

The second file has the number and the way to the shops. This is its first half:

```nginx nginx/shop.conf:3,4,9
# The number of a customer: from the cookie,
# or a new one at the first visit.
map $cookie_visitor $visitor {
    ""       $request_id;
    default  $cookie_visitor;
}
# At the first visit, the answer carries the number back.
map $cookie_visitor $new_cookie {
    ""       "visitor=$request_id; Path=/; Max-Age=2592000; ...";
    default  "";
}
upstream old { server shop-old:8000; }
upstream new { server shop-new:8000; }
```

A word with a dollar sign is a variable: a name for a value that is different for each request. `map` is a small table. It looks at the first variable, and it fills the second one.

| Variable | Its value |
|---|---|
| `$cookie_visitor` | The cookie `visitor` of this request. Empty at the first visit |
| `$request_id` | 32 random characters that nginx makes for each request |
| `$visitor` | The cookie, or at the first visit the new random characters |
| `$group` | `new` or `old`, from `split_clients` |

The other half has the line `proxy_pass http://$group;`. It sends the request to the `upstream` with this name.

In the film, the rule is easy: the last two digits. How does `split_clients` choose? It makes a number from the text in `$visitor`. This calculation is a hash: the same text always gives the same number, and a small change in the text gives a very different one. The number lies between 0 and 4,294,967,295. The first 5 percent of this line are `new`.

`Max-Age=2592000` is the life of the cookie in seconds: 30 days. A cookie is not a person. One customer with a phone and a laptop has two cookies, and can see two versions.

In many countries, a shop must tell its customers which cookies it uses. Ask the person who looks after privacy in your company."""

S3 = """Compare the two rates only when the new group is large enough. Write the size and the limit down before you look.

The script `compare.py` reads the log of nginx. Each line of the log is one request, as JSON:

```json
{"visitor": "8f3c...", "group": "new", "method": "GET",
 "path": "/pay", "status": 200, "browser": "Mozilla/5.0 ..."}
```

@@LOG@@

The customers are a script, so say it when you show such a table to somebody. `customers.py` throws dice for each customer: 8 of 100 get an old phone, and 2 of 100 go away. Your numbers are a little different each time.

Now the question of chance. We made groups of customers who all have the same good page. So each difference between them is only chance. The figure of this part shows the groups.

@@FIGURE@@

What does this mean for a decision? The script `limit.py` plays 10,000 releases with a good page, and 10,000 with a bad page (90 of 100 pay). The rule is always the same: go back when the new group is 5 points lower than 98, or more.

| Customers in the new group | A good page goes back | A bad page goes back |
|---|---|---|
| 20 | 6.1 of 100 releases | 60.8 of 100 |
| 50 | 1.8 of 100 | 75.1 of 100 |
| 100 | 0.4 of 100 | 88.6 of 100 |
| 200 | 0 of 100 | 94.2 of 100 |
| 500 | 0 of 100 | 99.2 of 100 |

With 20 customers, the rule is wrong very often, in both directions. With 100, it finds a fault of this size in about nine of ten releases.

Why 5 points? The limit must be larger than the jumps of chance, and smaller than the fault that you want to find. The fault here is 8 points. We tried three limits with 100 customers:

| Limit | A good page goes back | A bad page goes back |
|---|---|---|
| 2 points | 14.1 of 100 releases | 99.2 of 100 |
| 3 points | 5.4 of 100 | 97.9 of 100 |
| 5 points | 0.4 of 100 | 88.6 of 100 |

A low limit finds more, but chance alone sends more good pages back. A smaller fault needs a larger group. If only 1 of 100 customers has a dead button, a group of 100 cannot show it."""

S4 = """Go back first, then look for the cause. For nginx, the way back is one line less and one reload.

```nginx nginx/groups.conf
split_clients $visitor $group {
    *     old;
}
```

Do not write `0%`. @@ZERO@@

A reload is not a restart. nginx reads the files again, and it starts new workers with the new settings. The old workers finish their open requests, and then they end.

@@RELOAD@@

To find the cause, make the groups smaller. Each request has the header `User-Agent`: a text in which the browser says its name and its version. The log has it, so `compare.py --browser` counts each browser alone:

@@BROWSER@@

The rate of the full new group hides this. Most of its customers have a new phone, so the few with an old phone change it only a little.

Good things to split a group by: the browser, the country, the language, new and old customers. Each smaller group needs enough customers too, or you see only chance again.

The repaired page gets the number from the server. The old browser finds no unknown command in it:

```js pages/pay-repaired.html
const number = "{{number}}";     // shop.py writes the number here
```

Then the weight grows in steps:

@@STEPS@@

A customer who is `new` at 5 percent is also `new` at 25 percent, because the part for `new` only gets longer. @@STICKY@@"""

S5 = """In Kubernetes, write two weights into an HTTPRoute. This example is from the documentation of the Gateway API, with the names of our shop. We did not run it:

```yaml route.yaml:9,12
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: shop }
spec:
  parentRefs: [{ name: shop-gateway }]
  rules:
    - backendRefs:
        - name: shop-old
          weight: 95
          port: 8000
        - name: shop-new
          weight: 5
          port: 8000
```

`backendRefs` is the list of Services that can get the request. A weight is not a percentage. The tool adds all weights and divides: 5 of 95 + 5. With the weights 19 and 1, you get the same share. Here, `weight: 0` is allowed, and this Service gets nothing.

The weights count requests, not customers. We played this with nginx: the wheel turned for each request. @@WHEEL@@

To keep a customer in one group, the tool must recognize the customer. The name of this is *session persistence* or *sticky sessions*. In the Gateway API, it is still an experiment, so each tool has its own way. If your tool cannot do it, give the choice to the app: use a feature flag.

Blue-green is the other way with two versions. Compare the three ways that you know now:

| Question | Rollout | Canary | Blue-green |
|---|---|---|---|
| Who gets the new version first? | More customers with each copy | A few customers | All, at one moment |
| What decides? | A check of the copy | The success of the customers | A test of the team |
| The way back | A second rollout | One weight | One switch |
| Extra copies | One, for example | A few | A second full shop |

One thing is the same for all of them: the two versions often use one database. The switch goes back in a second, but the data that the new version wrote stays. The lesson [Change a database with no pause](#d75) is about this."""

S6 = """Put a new part of the app behind an `if`, and read the answer from a setting that can change while the app runs.

This is the complete flag of the lab:

```python shop_flag.py:4
def flag_on(name, visitor):
    flags = json.loads((HERE / "flags/flags.json").read_text())
    place = zlib.crc32(f"{name} {visitor}".encode()) % 100  # 0 to 99
    return place < flags.get(name, 0)       # no such flag: off
```

`zlib.crc32` is a hash, as in nginx. `% 100` keeps only the last two digits, so the result lies between 0 and 99. The name of the flag is part of the text. So a different flag gives different customers, and the same few people do not get each new thing.

The last line has a safe end: when the file has no such flag, the answer is `off`. Do this in your code too. A shop must also work when nobody can read the flags.

The page asks the flag at one place:

```python shop_flag.py:2
button = ""
if flag_on("pay-by-invoice", visitor):
    button = INVOICE
```

@@FLAG@@

A canary and a flag are two tools, and many teams use both:

| Question | Canary | Feature flag |
|---|---|---|
| What goes back? | The full version | One part of the app |
| Where is the switch? | In front of the app | In the code |
| It helps when the new version does not start | Yes | No |
| It can choose a person, a team or a city | Only with extra rules | Yes |
| Work that stays | None, when the old version is gone | Remove the `if` and the flag |

Our flag is a file, and this is enough for one small app. With many apps, teams use a service for flags, with a page to switch them and a list of who did it. OpenFeature is an open standard for the question in your code. With it, you can change the service, and the code stays the same."""

S7 = """First count your customers, then choose the tool. The group must get large enough in a time that you can wait.

```text
a day  x  weight  =  new group
2,000  x     5 %  =  100 in one day
   10  x     5 %  =  0.5 in one day
```

This also answers the question "why 5 percent?". You want 100 customers in the new group. With 1 percent, the shop with 2,000 customers a day waits five days for them. With 50 percent, 1,000 customers get a page that you do not trust yet. So take the smallest weight that fills the group in a time that you can wait.

| Your case | Use |
|---|---|
| Ten customers a day | A test on one old phone, and the undo of the Deployment |
| Thousands a day, and a full new version | A canary with a number for the success |
| Two versions must never work for customers at one time | Blue-green |
| One part of the app must have its own switch | A feature flag |

A canary does not replace a test. An old phone on the desk finds this fault in one minute, before any customer sees it. The canary is for the faults that nobody thought of.

Some faults need more than ten minutes. A page that slowly fills the memory looks good in the first hour. A fault in the monthly bill comes at the end of the month. So keep the old version ready for a time that fits your change."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


LOGS = "docker compose logs --no-log-prefix nginx | python3 compare.py "
# "< /dev/null": exec takes the next pasted lines as its input in a terminal that sends them one by one (paste.log)
RELOAD = "docker compose exec -T nginx nginx -s reload < /dev/null\nsleep 2"
T0 = step("Make your own browser old", 6,
    ["Open the folder `labs/wheelhouse-canary` in the terminal. Run the box. It starts nginx and the two shops, and it shows the command in the new page.",
     "Open `http://localhost:8082/pay` in Chrome on your computer. This is the new page, without nginx. Press \"Pay now\".",
     "Open the console: press the right mouse button on the page, choose \"Inspect\", then \"Console\". Type `delete Crypto.prototype.randomUUID` and press Enter. Now your browser does not know the command, as an old one.",
     "Press \"Pay now\" two more times, and look at the page and at the console."],
    "The first time, the page says `Lamp is paid`. After the third step, the button does nothing more. Only the console has a red line: `crypto.randomUUID is not a function`. When you load the page again, your browser is new again.",
    "docker compose up -d --wait\ncurl -s localhost:8082/pay | grep randomUUID")
T1 = step("The release to all, played again", 5,
    ["Run the first three lines of the box. They give the new page to all customers.",
     "Run the next line. A script plays 1,000 customers.",
     "Run the next line. It counts the requests for the payment page that did not get the status 200.",
     "Run the next line, and look at the success rate.",
     "Run the last three lines. They bring the 5 percent back."],
    "@@T1@@",
    "sed -i.bak 's/5%/100%/' nginx/groups.conf\n" + RELOAD + "\npython3 customers.py 1000\ndocker compose logs --no-log-prefix nginx | grep '/pay' | grep -vc '\"status\": 200'\n" + LOGS + "1000\nsed -i.bak 's/100%/5%/' nginx/groups.conf\n" + RELOAD)
T2 = step("One number, one group", 5,
    ["Run the first line of the box. It shows the cookie that nginx gives at the first visit.",
     "Run the second line. Customer 4703 opens the page five times.",
     "Run the last line. It opens the page for 200 customers with the numbers 1 to 200, and it counts the new pages."],
    "@@T2@@",
    "curl -s -D - -o /dev/null localhost:8080/pay | grep Set-Cookie\nfor i in 1 2 3 4 5; do curl -s -H 'Cookie: visitor=4703' localhost:8080/pay | grep '<button'; done\nfor n in $(seq 1 200); do curl -s -H \"Cookie: visitor=$n\" localhost:8080/pay; done | grep -c 'Pay now'")
T3 = step("Two thousand customers, two groups", 5,
    ["Run the first two lines of the box. The script plays 2,000 customers, and then you see the two groups.",
     "Write down the difference between the two rates. Is it more than 5 points?",
     "Run the next two lines. All these groups have the same good page.",
     "Run the last line. Try it again with your own group size in place of 100."],
    "@@T3@@",
    "python3 customers.py 2000\n" + LOGS + "2000\npython3 chance.py 20\npython3 chance.py 100\npython3 limit.py 100 5")
T4 = step("Go back, find the cause, start again", 8,
    ["Run the first four lines of the box. They take the line `new` out, test the file and give the reload. Then they wait two seconds.",
     "Run the next line. It looks at the 2,000 customers from before, one row for each browser.",
     "Run the next two lines. They give shop-new the repaired page.",
     "Run the next three lines. The new page gets 25 percent.",
     "Run the last two lines, and compare the groups."],
    "@@T4@@",
    "sed -i.bak '/new;/d' nginx/groups.conf\ndocker compose exec -T nginx nginx -t < /dev/null\n" + RELOAD + "\n" + LOGS + "2000 --browser\nsed -i.bak 's/pay-new/pay-repaired/' compose.yaml\ndocker compose up -d --wait shop-new\nprintf 'split_clients $visitor $group {\\n    25%%   new;\\n    *     old;\\n}\\n' > nginx/groups.conf\n" + RELOAD + "\npython3 customers.py 2000\n" + LOGS + "2000")
T5 = step("Turn the wheel for each request", 4,
    ["Run the first three lines of the box. Now nginx chooses with the number of the request, not of the customer.",
     "Run the next line. One customer opens the page 40 times, and the line counts each kind of button.",
     "Run the next three lines. They bring the number of the customer back.",
     "Run the last line, and compare."],
    "@@T5@@",
    "sed -i.bak 's/$visitor/$request_id/' nginx/groups.conf\n" + RELOAD + "\nfor i in $(seq 1 40); do curl -s -H 'Cookie: visitor=4703' localhost:8080/pay | grep '<button'; done | sort | uniq -c\nsed -i.bak 's/$request_id/$visitor/' nginx/groups.conf\n" + RELOAD + "\nfor i in $(seq 1 40); do curl -s -H 'Cookie: visitor=4703' localhost:8080/pay | grep '<button'; done | sort | uniq -c")
FLAGLOG = "docker compose -f compose.flag.yaml logs --no-log-prefix shop | python3 compare.py 2000"
T6 = step("Switch a button off with no release", 5,
    ["Run the first line of the box. It starts the shop with the flag, on port 8090.",
     "Run the next two lines. In this table, `on` and `off` are the two groups of the flag.",
     "Run the next two lines. They write a zero into the file, and wait two seconds.",
     "Run the last three lines. Look at the table, and at the time since the start of the shop."],
    "@@T6@@",
    "docker compose -f compose.flag.yaml up -d --wait\npython3 customers.py 2000 http://localhost:8090\n" + FLAGLOG + "\nsed -i.bak 's/5/0/' flags/flags.json\nsleep 2\npython3 customers.py 2000 http://localhost:8090\n" + FLAGLOG + "\ndocker compose -f compose.flag.yaml ps --format 'table {{.Service}}\\t{{.Status}}'")
T7 = step("Is your group large enough?", 3,
    ["Run the first line of the box. It plays releases with 20 customers in the new group.",
     "Run the second line, with 500 customers. Compare the two last rows.",
     "Run the last two lines. They remove the containers of this lesson."],
    "With 20 customers, `bad page goes back` is `60.8 of 100 releases`. With 500, it is `99.2`. The dice of this script begin with the same number each time, so you get the same results.",
    "python3 limit.py 20 5\npython3 limit.py 500 5\ndocker compose down\ndocker compose -f compose.flag.yaml down")

ref = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SPLIT = ref("nginx: split_clients", "https://nginx.org/en/docs/http/ngx_http_split_clients_module.html")
SECTIONS = [
    {"h": "A button that does nothing", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does a dead button make no error?", "next": "Which number shows a fault that sends no request?",
     "refs": [ref("MDN: crypto.randomUUID", "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID")]},
    {"h": "A few customers first", "steps": [5, 9], "still": "9.96", "body": S1, "try": T1, "no_figure": "Three numbers with one question each are a table.",
     "q": "Which number shows a fault that sends no request?", "next": "How does a server choose the few customers?", "refs": []},
    {"h": "One customer, one group", "steps": [10, 15], "still": "14.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does a server choose the few customers?", "next": "The new group is worse. Is this the page, or chance?",
     "refs": [SPLIT, ref("nginx: map", "https://nginx.org/en/docs/http/ngx_http_map_module.html")]},
    {"h": "Compare the two groups", "steps": [16, 20], "still": "17.96", "body": S3, "figure": CHANCE, "try": T3,
     "q": "Is the difference the page, or only chance?", "next": "How do you go back, and who has the fault?", "refs": []},
    {"h": "Back in seconds", "steps": [21, 23], "still": "21.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How do you go back, and who has the fault?", "next": "Does Kubernetes do the same?",
     "refs": [ref("nginx: what a reload does", "https://nginx.org/en/docs/control.html")]},
    {"h": "Kubernetes, and blue-green", "steps": [24, 25], "still": "25.96", "body": S5, "try": T5, "no_figure": "Three ways with the same four questions are a table.",
     "q": "Does Kubernetes do the same?", "next": "What if only one part of a version must go back?",
     "refs": [ref("Gateway API: split the traffic", "https://gateway-api.sigs.k8s.io/guides/traffic-splitting/"), ref("Martin Fowler: blue-green", "https://martinfowler.com/bliki/BlueGreenDeployment.html")]},
    {"h": "A switch in the code", "steps": [26, 29], "still": "27.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "What if only one part of a version must go back?", "next": "Do you need all this for your app?",
     "refs": [ref("OpenFeature: what a feature flag is", "https://openfeature.dev/docs/reference/intro/")]},
    {"h": "When you need it", "steps": [30, 32], "still": "30.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need all this for your app?",
     "next": "The app goes back in seconds. But what if the new version changed the database? The lesson [Change a database with no pause](#d75) shows it.", "refs": []},
]

L = {
    "id": "d76", "format": 2, "title": "Release to a few customers first", "minutes": 80, "film": "d76-concept", "terminal": {"dir": "wheelhouse-canary", "branch": ""},
    "lead": "All customers of the shop get a new payment page at noon. On old phones, its button is dead. The server counts no error, and the team hears of it only after two days.",
    "goal": "By the end, you can give a new version to a few customers, compare two groups with one number, and go back in seconds.",
    "before": [
        {"id": "d40", "idea": "A rollout changes the copies of an app one after the other, and asks each copy: can you work?"},
        {"id": "d11", "idea": "nginx stands in front of an app. A reload lets it read its settings again."},
        {"id": "d21", "idea": "One file, `compose.yaml`, starts some containers, and they find each other by name."}],
    "warmup": {
        "q": "The new payment page has a button that does nothing on old phones. What does the log of the server show for a customer with such a phone?",
        "options": ["One good request, and then nothing", "An error 500 for each press of the button", "A request that waits with no end", "No line at all"],
        "answer": 0,
        "why": "The phone asked for the page, and the server sent it with the status 200. The browser stopped before it sent the payment. So the log has one good line, and the missing second line looks like a customer who went away."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the new version with a new soup. The cook gives it to one table first, and she looks at the plates that come back. This picture stops at one place: the cook can ask the guests. A customer with a dead button says nothing and leaves, so in a shop, the numbers must speak.",
    "in_your_world": "You meet this in the plan of a release: \"5 percent on Tuesday, all on Thursday\". You meet flags in code reviews, as an `if` with a name such as `new-checkout`. And you meet the two groups in a meeting, when somebody says that the new page is better. Then ask: how many customers were in each group, and in which hours?",
    "mistake": "The usual mistake is to look too early. The new group has only 20 customers, and all of them paid. The team is happy and gives the page to all. But with 20 customers, our rule missed the bad page in 39 of 100 releases. Write down the size of the group first, and wait for it.",
    "compare": {
        "title": "Which question does each tool ask?",
        "head": ["Tool", "It asks", "It finds", "It misses"],
        "rows": [["Test before the release", "Does it do what we thought of?", "Known faults", "A phone that nobody tried"],
                 ["Rollout", "Does the copy run?", "A version that cannot start", "A dead button"],
                 ["Canary", "Do the customers succeed?", "A fault for some customers", "Very small or very slow faults"],
                 ["Feature flag", "Is this part on?", "Nothing alone", "It only switches"]],
        "note": "They work together. The test finds the most faults, and it costs no customer anything."},
    "worked": {
        "title": "Be nginx for five customers",
        "steps": [
            {"say": "Your rule is: take the last two digits of the number. Below 05 is `new`, and all others are `old`. Your weight is 5 percent."},
            {"say": "A customer comes with no cookie. You make a number, 4703, and you send it back with the page.", "code": "4703 -> 03 -> new", "lang": "text"},
            {"say": "Two more customers come, 4761 and 1204.", "code": "4761 -> 61 -> old\n1204 -> 04 -> new", "lang": "text"},
            {"say": "Customer 4703 comes again and wants to pay. The browser shows the cookie, so you calculate the same group. The payment goes to the new shop.", "code": "4703 -> 03 -> new", "lang": "text"},
            {"say": "Tom changes the weight to 25 percent. Now, below 25 is `new`. Customer 4703 stays `new`, and customer 8812 changes from `old` to `new`.", "code": "4703 -> 03 -> new\n8812 -> 12 -> new", "lang": "text"},
            {"say": "Tom takes the new line out. All numbers are `old`, also 4703. You keep no list, so you have nothing to clean up."}]},
    "lab": {
        "title": "The team goes first", "minutes": 20,
        "files": ["labs/wheelhouse-canary/nginx/groups.conf", "labs/wheelhouse-canary/nginx/shop.conf"],
        "run": "docker compose up -d --wait",
        "steps": ["The team always wants the new shop, and each person of the team has a cookie `team=yes`. Add a `map` to `groups.conf`. It looks at `$cookie_team` and fills a new variable `$shop`: `new` for `yes`, and `$group` for all others.",
                  "In `shop.conf`, use `$shop` in place of `$group`, in the line `proxy_pass` and in the log.",
                  "Test the file with `docker compose exec nginx nginx -t`, and give the reload.",
                  "Ask ten times as a person of the team: `for i in $(seq 1 10); do curl -s -H 'Cookie: team=yes' localhost:8080/pay | grep '<button'; done`.",
                  "Remove all with `docker compose down`."],
        "hints": ["The cookie `team` has the variable `$cookie_team`, as the cookie `visitor` has `$cookie_visitor`.",
                  "The map has two lines: `yes  new;` and `default  $group;`.",
                  "If the test says `unknown \"shop\" variable`, the name in `groups.conf` is not the same as in `shop.conf`."],
        "done_when": "All ten answers have the button \"Pay now\". Without the cookie, most answers have the button \"Pay\"."},
    "drill": {
        "title": "Write the two groups from memory", "minutes": 5,
        "prompt": "Close this page. Write the block for nginx that gives 10 percent of the visitors to the group `new`, and all others to `old`. The number of the visitor is in `$visitor`. Then compare your lines with the answer.",
        "answer": {"lang": "nginx", "src": "split_clients $visitor $group {\n    10%   new;\n    *     old;\n}"}},
    "recap": ["A server counts only what comes to it. A dead button sends nothing, so it makes no error.",
              "The success rate counts people: how many of 100 customers who try get to the end.",
              "A canary gives the new version to a few customers and compares them with the others. A cookie keeps each customer in one group.",
              "A small group jumps by chance. Write down the size and the limit before you look.",
              "Go back first. Then split the group, for example by browser, and find who has the fault.",
              "A feature flag switches one part of the app with no release. Take it out when all customers have the part."],
    "quiz": [
        {"q": "All copies of the new version are ready, and the server has no error. But fewer customers pay. What do you look at first?",
         "options": ["The memory of the servers", "How many of the customers who open the page also pay, in the old and in the new group", "The number of requests for each second", "The certificate of the shop"],
         "answer": 1, "why": "The steps before the payment are good, so the missing thing is a request that never comes. Only the two counts, opened and paid, show it."},
        {"q": "The new group has 20 customers, and 18 of them paid. The old group has 98 of 100. What do you do?",
         "options": ["Go back, because 90 is lower than 98", "Give the new version to all, because 18 is almost 20", "Remove the two customers from the count", "Wait for the group size that you wrote down before"],
         "answer": 3, "why": "In a group of 20, two people who go away make 10 points. A good page showed 90 in our test too. If your limit for a group of 20 says something else, you wrote it down for this size."},
        {"q": "nginx splits by `$request_id` in place of the cookie. What happens to a customer?",
         "options": ["The customer can open the new page and pay in the old shop", "The customer always gets the new page", "Nothing, because the weight is the same", "nginx sends an error"],
         "answer": 0, "why": "`$request_id` is new for each request, so the choice is new for each request too. One payment is two requests."},
        {"q": "A release has five changes. One of them must go away, and the other four must stay. Which tool does this in one minute?",
         "options": ["The undo of the Deployment", "The weight of the canary", "A feature flag for this change", "The switch of blue-green"],
         "answer": 2, "why": "The first, the second and the fourth tool bring the full old version back. Only a flag switches one part. But somebody must put it into the code before the release."},
        {"q": "During a rollout, a new copy runs, but its readiness check says no. What does the Deployment do?", "from": "d40",
         "options": ["It deletes all old copies", "It waits, and the old copies go on", "It goes back to the old version by itself", "It sends the customers to the new copy"],
         "answer": 1, "why": "A Deployment takes an old copy away only when a new one is ready. This check finds a copy that cannot work. It does not find a dead button."}],
    "terms": [
        {"term": "Live system", "plain": "A system that real customers use now. You cannot stop it for a repair."},
        {"term": "Success rate", "plain": "Of 100 customers who try, how many get to the end."},
        {"term": "Canary release", "plain": "A few real customers get the new version first, and you compare them with the others."},
        {"term": "Weight", "plain": "The share of the customers or requests that a version gets."},
        {"term": "Cookie", "plain": "A small text that a server gives to a browser. The browser brings it back with each request."},
        {"term": "Hash", "plain": "A calculation that makes a number from a text. The same text always gives the same number."},
        {"term": "Blue-green", "plain": "Two complete copies of an app and one switch. All customers change at one moment."},
        {"term": "Feature flag", "plain": "An `if` in the code that reads a setting while the app runs. It switches one part on or off."}],
    "commands": [
        {"cmd": "docker compose exec nginx nginx -t", "what": "Test the settings of nginx, and change nothing."},
        {"cmd": "docker compose exec nginx nginx -s reload", "what": "Let nginx read its settings again, with no pause."},
        {"cmd": "python3 customers.py 2000", "what": "Play 2,000 customers with new and old phones."},
        {"cmd": LOGS + "2000", "what": "Compare the two groups of the last 2,000 customers."},
        {"cmd": LOGS + "2000 --browser", "what": "The same, with one row for each browser."},
        {"cmd": "python3 chance.py 20", "what": "Ten groups of the same page: this is only chance."},
        {"cmd": "python3 limit.py 100 5", "what": "How often does a limit of 5 points find a bad page?"}],
    "explain_back": {
        "prompt": "A teammate says: \"The rollout was green and we have no errors, so the new page is good for all customers.\" Explain why this can be wrong, and what you want to do next time.",
        "answer": "Green means that each copy runs. No error means that each request that came got a good answer. A button that is dead on some phones sends no request, so both signs stay good. Next time I give the page to 5 percent of the customers. I count how many of them open the page and how many pay, and I compare this with the other customers in the same hours."},
    "interview": [
        {"q": "What is the difference between a rolling update and a canary release?",
         "a": "A rolling update changes the copies one after the other, and it asks each copy if it is ready. It goes on when the copies run. A canary gives the new version to a small part of the customers and stops there. It goes on only when these customers succeed as often as the others."},
        {"q": "Why must a customer stay in one group?",
         "a": "One action of a customer is often more than one request, for example open and pay. With a new choice for each request, the two versions mix, and a request can come to a version that does not know it. The count is wrong too, because the customer belongs to no group. So I choose with a cookie or with the number of the account."},
        {"q": "How large must the canary group be?",
         "a": "It depends on the fault that I want to see. In a group of 20, one customer is 5 points, so chance alone makes large jumps. I take a fault of 8 points and a limit of 5. With 100 customers, I find it in about nine of ten releases. With 200, I find it in 94 of 100. A smaller fault needs a larger group."},
        {"q": "When do you use a feature flag in place of a canary?",
         "a": "When one part of the app must have its own switch, or when I want to choose the people. The code is on the server, and the flag shows it to nobody, to some or to all. The price is a second way through the code, so each flag gets an end date."}],
    "deeper": {"minutes": 7, "body": """**A machine can take the steps.** Argo Rollouts and Flagger are two tools for Kubernetes. They change the weight, ask Prometheus for a number, and go on or go back. The thinking stays with you: which number, which limit, how many customers.

To count the errors in the browser too, let the page report them. The program in the page can see its own fault. This small part sends the error text to the server:

```js
window.addEventListener("error", (e) => {
  navigator.sendBeacon("/browser-error", e.message);
});
```

`sendBeacon` sends a small message and waits for no answer. Now the dead button makes a line in a log. We did not run this part, and our button needs one thing more. An error in an `async` function comes as the event `unhandledrejection`, so listen for this one too.

The limit of 5 points is a choice. A lower limit finds smaller faults, but it also sends more good pages back. We tried 200 customers and a limit of 4 points. The script found 98.3 of 100 bad pages. It sent 0.1 of 100 good pages back.

**Do not look again and again with a small group.** Each look is a new chance for a bad accident. We played 10,000 releases of a good page. A team that looks one time, at 100 customers, sent 0.4 of 100 back. A team that looks after each 5 customers, and stops at the first bad number, sent 22.2 of 100 back. So decide only at the group size that you wrote down."""},
    "sources": [
        {"title": "nginx: split_clients", "url": "https://nginx.org/en/docs/http/ngx_http_split_clients_module.html"},
        {"title": "nginx: control, and what a reload does", "url": "https://nginx.org/en/docs/control.html"},
        {"title": "Gateway API: split the traffic", "url": "https://gateway-api.sigs.k8s.io/guides/traffic-splitting/"},
        {"title": "MDN: crypto.randomUUID", "url": "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID"},
        {"title": "OpenFeature: introduction", "url": "https://openfeature.dev/docs/reference/intro/"}],
}

FACTS = {}          # the texts with numbers of a run: d76_facts.py
try:
    from d76_facts import FACTS
except ImportError:
    print("no facts yet")
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "wheelhouse-canary"
txt = json.dumps(L, ensure_ascii=False)
for k, v in FACTS.items():
    assert f"@@{k}@@" in txt, k
    txt = txt.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
txt = txt.replace("@@FIGURE@@\\n\\n", "")
import re
print("open:", re.findall(r"@@\w+@@", txt))
L = json.loads(txt)
try:
    L["stage"] = json.loads((ROOT / "content/stage/d76.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")
out = ROOT / "content/lessons/d76.json"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
