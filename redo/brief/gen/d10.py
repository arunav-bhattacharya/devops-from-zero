"""Lesson d10, "Names, addresses and ports", one part for each chapter of the film. Run: python3 redo/brief/gen/d10.py

Each output comes from a run on the test Mac (NSD 4.8.0, Unbound 1.19.2, nginx 1.24.0, dig 9.18 and curl 8.5.0 in containers of ubuntu:24.04).
The scripts and the logs: redo/brief/runs/d10/ (film, short, extra, public, boxes). The film: videos/story/d10. The files of the reader: labs/shop-move.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d10_fig import WAY
LAB = ROOT.parent / "labs/shop-move"
code = lambda name: (LAB / name).read_text().rstrip()
RFC = "https://www.rfc-editor.org/rfc/"
DIG = "https://bind9.readthedocs.io/en/stable/manpages.html"
UNB = "https://unbound.docs.nlnetlabs.nl/en/latest/manpages/unbound.conf.html"
NGX = "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"

S0 = """Ask two questions when a customer sees a different shop than you: which address did this customer get, and which server answered?

The lab has the shop from the film, with seven small computers in containers. You only copy the Docker commands now. The lesson [Your first container](#d17) explains them.

| Computer | What it is | Address |
|---|---|---|
| `names` | the name server of the shop | 203.0.113.10 |
| `mobile-dns`, `office-dns` | two resolvers, each with its own cache | 203.0.113.53 and .54 |
| `old`, `new` | the two web servers | 203.0.113.20 and .80 |
| `phone`, `laptop` | a computer in the mobile network, and one in the office | |

`docker compose exec phone` starts a command on the computer `phone`. So this line asks for the address, as the phone of Laura does:

```text
$ docker compose exec phone dig +noall +answer www.bookshop.example
www.bookshop.example.   86400   IN   A   203.0.113.20
```

`curl` shows which server answered. The shop writes the name of its server into the last header:

```text
$ docker compose exec phone curl -sI https://www.bookshop.example
HTTP/1.1 200 OK
Server: nginx/1.24.0 (Ubuntu)
Content-Type: text/plain
Content-Length: 9
X-Served-By: old
```

We left out two headers here. Many teams add such a header to their servers. It costs one line in the settings, and it answers the second question at once.

The addresses that begin with `203.0.113` are reserved for examples in documents. They work only between the containers, and no server on the internet has them."""

S1 = """A network is a group of computers that are joined by cable or by radio. Each one has an address in this network.

A router belongs to two networks or more, and it has an address in each of them. Your own computer knows one way to the outside: the address of its router. On a Mac, this command shows it. The last number is different in each home:

```text
$ route -n get default | grep gateway
    gateway: 192.168.1.1
```

`gateway` is a different word for this router. It is the box that your internet company gave you. It passes your messages on to the next router, and this one does the same.

An address has four parts. In the lab, all addresses begin with `203.0.113`, because all computers of the lab are in one network. The lesson [A small network in the cloud](#d12) shows how you choose the addresses of a network.

People do not type addresses. The owner of a name writes the records into a zone file on a name server. This is the complete file of the shop:

```text bookshop.zone:5
""" + code("steps/1-start.zone") + """
```

The marked line is the record of the film: name, time to live, type, address. `IN` means internet, and it is always there. The line with `SOA` has facts about the zone, and `NS` names the name server.

You meet these types of records:

| Type | The answer is | Example |
|---|---|---|
| A | an address with four parts (IPv4) | `203.0.113.20` |
| AAAA | a long address (IPv6) | `2001:db8::20` |
| CNAME | a different name: look there | `dyna.wikimedia.org` |
| TXT | a text, for example a proof that you own the name | `"site=4711"` |

How does a resolver find the correct name server, out of millions? It reads the name from the right to the left. First it asks a root server for `org`, then a server of `org` for `wikipedia.org`, and then the name server of Wikipedia. The figure shows this way.

The cache is the reason that this works for the full internet. On the test Mac, the phone asked five times. The name server counted one question.

Two places come before DNS, and they can confuse you:

- The file `/etc/hosts` on your own computer has names and addresses too, and it wins. We wrote the new address into this file on `phone`. `curl` went to the new server, and `dig` still showed the old address, because `dig` does not read the file.
- Your browser can have a small cache of its own. So test with a tool that you know, such as `curl`."""

S2 = """Calculate one number after each move: the time of the move, plus one full time to live. Until then, an old answer can live.

The resolver starts to count when it gets the answer, and not when you change the record. In the film it asked at 18:00, one hour before the move:

| Time | Seconds left | The address that the phone gets |
|---|---|---|
| 18:00, the resolver asks | 86400 | 203.0.113.20 |
| 19:00, the move | 82800 | 203.0.113.20 |
| 08:10, Laura orders | 35400 | 203.0.113.20 |
| 10:00, Sam asks | 28800 | 203.0.113.20 |
| 18:00, five seconds later | 86400 | 203.0.113.80 |

All these numbers come from a real resolver, except the one for 19:00, which we calculated. We set the clock of the containers forward, so the test did not need a day.

A smaller number does not help after the move. We tried it: we wrote 60 into the record at the name server. The resolver of the mobile network continued to count from 26,993. It reads the new number only with the next answer.

Who can empty a cache?

- The owner of the resolver. Sam did it in the office with `unbound-control flush www.bookshop.example`.
- You, on your own computer. A restart of the browser or of the computer is the simple way.
- Not you, in the network of a customer.

A resolver also keeps the answer "this name does not exist". If you ask for a new name too early, you wait too. In our test, the name `new.bookshop.example` was at the name server, and the resolver still said `NXDOMAIN`. The zone file permits 60 seconds for this answer, and after 62 seconds the address came."""

S3 = """A connection is an agreement between two programs: one asks "do you listen?", and the other one says yes. The rules for it are called TCP. Three short messages go over the line before the first data:

| Message | From | In words | The name in TCP |
|---|---|---|---|
| 1 | you | Do you listen? | SYN |
| 2 | the server | Yes, I listen | SYN-ACK |
| 3 | you | Good, I heard you | ACK |

You can send your data directly after message 3. So a new connection costs you the time for one way there and one way back. On the test Mac, this took about 0.03 seconds for `www.wikipedia.org`. This is why many programs keep a connection open, and use it for more than one request.

`nc -zv` opens a connection and closes it again. It sends no data. Do this test before you search in the app:

```text
$ docker compose exec phone nc -zv 203.0.113.80 443
Connection to 203.0.113.80 443 port [tcp/https] succeeded!
$ docker compose exec phone nc -zv 203.0.113.80 8080
nc: connect to 203.0.113.80 port 8080 (tcp) failed: Connection refused
$ docker compose exec phone nc -zv -w 3 203.0.113.80 5432
nc: connect to 203.0.113.80 port 5432 (tcp) timed out: ...
```

- `-z` means: only test the connection.
- `-v` means: say what happened.
- `-w 3` means: wait three seconds at most. Without it, you can wait for more than one minute.

A port is a number from 0 to 65535. These are the ones that you see most:

| Port | Program |
|---|---|
| 22 | the login with SSH |
| 53 | DNS |
| 80 and 443 | web pages with HTTP and HTTPS |
| 5432 | PostgreSQL, a database |
| 6379 | Redis, a store in memory |

A program can run and still refuse you. The shop itself listens on port 8000. From the phone, this port is refused. On the server, it is open. The command `ss -tln` on the server shows the reason. We left out some columns, and one line of Docker:

```text
$ docker compose exec new ss -tln
State    Local Address:Port
LISTEN         0.0.0.0:443
LISTEN       127.0.0.1:8000
LISTEN         0.0.0.0:5432
```

`127.0.0.1` always means "this same machine". So port 8000 takes connections only from programs on the server. `0.0.0.0` means "each address of this machine", so other computers can connect. Port 5432 listens for all, but the firewall throws the messages away.

This is a frequent fault with containers: an app listens on `127.0.0.1` in its container, and nobody outside gets an answer."""

S4 = """Read the error before you change something. Each text names one part of the way:

| Error of curl | The part | Look at |
|---|---|---|
| `Could not resolve host` (6) | look up | the letters of the name, the record, the resolver |
| `Couldn't connect to server` (7) | connect: refused | does the program run, on which port, for which address? |
| `Timeout was reached` (28) | connect: no answer | the address, the firewall, the network |
| A page, but the wrong one | none of them | the address in the cache, and the server that answered |

The number is the exit code of curl. A script can read it. The refusal came after 24 milliseconds, and the timeout only after the three seconds that we permitted. So the time to the error is a clue too.

If a firewall answers with a refusal, you see `refused` and not a timeout. And if a server is off, a timeout can come. So the text shows you where to look first, and it is not a proof.

Do these four tests in this order, and stop at the first one that fails:

1. `dig +noall +answer NAME`: which address do I get, and how old is it?
2. `dig @NAMESERVER +noall +answer NAME`: which address is in the record?
3. `nc -zv ADDRESS PORT`: does a program listen there?
4. `curl -I https://NAME`: does the page come, and from which server?

If the first two tests give different addresses, you found an old answer in a cache. No error message says this. Each part works, and this is why Laura saw a normal shop.

`ping` is not in the list. Many firewalls stop it, so a server can be well and not answer to `ping`."""

S5 = """Let the old server send all requests on, before you change the record. These are the complete settings for nginx on the old server:

```nginx send-on.conf:8
""" + code("steps/send-on.conf") + """
```

- `proxy_pass` has the address of the new server, and not its name. With the name, the old server can get its own address and ask itself.
- `Host` gives the new server the name that the customer used.
- The four lines with `proxy_ssl` check that the new server is the correct one. The lesson [HTTPS and the server in front](#d11) explains a certificate.

This is the full plan for a move. In the example, the old time to live is one day:

| When | What you do | Why |
|---|---|---|
| One day before, or earlier | Set the time to live to 60 | The resolvers learn the short time only with their next answer |
| Before the move | Test the new server with `curl --resolve` | You see the page before a customer does |
| The move, 1 | Stop new orders, and copy the data | Then only one list of orders grows |
| The move, 2 | The old server sends all on | Old addresses lose no order |
| The move, 3 | Change the record | New customers go to the new server |
| After the move | Read the log of the old server. If it stays empty for one day, stop the server | Some programs keep an address for longer |
| At the end | Set the time to live back to a higher number | The name server gets fewer questions |

How fast is the short time? We changed the record directly after the resolver asked, so this is the slowest case. The new address came after 61, 61 and 62 seconds in three runs.

`curl --resolve` gives curl an address for one name and one port. Then curl does not ask DNS:

```text
$ docker compose exec phone curl -sI \\
    --resolve www.bookshop.example:443:203.0.113.80 \\
    https://www.bookshop.example | grep X-Served
X-Served-By: new
```"""

S6 = """Use the smallest plan that loses no data.

| Your change | The plan |
|---|---|
| A new version of the program, the same address | Do not touch DNS |
| A new server behind a load balancer | Change the list of the load balancer. The name stays |
| A page that only shows text, on a new address | Change the record, and let the two servers run for one time to live |
| An app that writes data, on a new address | The full plan of the part before |

Which time to live is good? These are values that we use as a start, not rules:

| Case | Seconds | Reason |
|---|---|---|
| A name that seldom changes | 3600 to 86400 | few questions, and a copy in the cache helps when the name server is off |
| The days before a move | 60 | a change comes to the customers in about one minute |

Ask for the number of your own app now, not on the day of the move. This is a real answer for Wikipedia. The first command finds the name servers, and the second one asks one of them:

```text
$ dig +short NS wikipedia.org
ns0.wikimedia.org.
ns1.wikimedia.org.
ns2.wikimedia.org.
$ dig @ns0.wikimedia.org +noall +answer www.wikipedia.org
www.wikipedia.org.   86400   IN   CNAME   dyna.wikimedia.org.
```

The answer from the name server always has the full number. Your resolver shows the seconds that are left. On the test Mac, it showed 12891 for this name, and four seconds later 12887.

Not every resolver shows the true rest. For `example.com`, the network of the test Mac gave 30 two times, again with four seconds between the questions. So take the full number from the name server."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


X = "docker compose exec "
ASK = X + "phone dig +noall +answer www.bookshop.example"
HEAD = X + "phone curl -sI https://www.bookshop.example"
ORDER = lambda who, book, price: X + f"phone curl -s https://www.bookshop.example/orders \\\n    -d customer={who} -d book={book} -d price={price}"
T0 = step("Start the shop, and ask for its address", 6,
    ["Start Docker. Open the folder `labs/shop-move` in the terminal.",
     "Run the first line of the box. The first start takes one or two minutes.",
     "Run the second line. Read the address and the number of seconds.",
     "Run the last line, and look for `X-Served-By`."],
    "The address is 203.0.113.20 with 86400 seconds. The shop answers with `200 OK` and `X-Served-By: old`.",
    "docker compose up -d --build\n" + ASK + "\n" + HEAD)
T1 = step("Look into the cache", 4,
    ["Run the first line of the box, and find the record with the name `www`.",
     "Run the second line. It asks the name server directly.",
     "Run the last two lines. They ask the resolver of the mobile network, with three seconds between them.",
     "Compare the numbers of seconds. Which computer counts down?"],
    "The name server always says 86400. The resolver says less, because it counts from the first question of the box before. The second number is 3 or 4 seconds smaller than the first one.",
    "cat dns/bookshop.zone\n" + X + "phone dig @203.0.113.10 +noall +answer www.bookshop.example\n" + ASK + "; sleep 3\n" + ASK)
T2 = step("Move the shop, and lose an order", 6,
    ["Run the first two lines of the box. They change the record, and the name server reads it again.",
     "Run the next two lines. Compare the answer for the laptop with the answer for the phone.",
     "Run the command with `customer=Laura`. It sends an order from the phone.",
     "Run the last two lines. They show the end of the two lists of orders."],
    "The laptop gets 203.0.113.80, because nobody in the office asked before. The phone still gets 203.0.113.20. The answer is `Thank you. Your order is 3119.`, and this order is only in the list of `old`.",
    "cp steps/2-moved.zone dns/bookshop.zone\n" + X + "names nsd-control reload; sleep 1\n" + X + "laptop dig +noall +answer www.bookshop.example\n" + ASK + "\n"
    + ORDER("Laura", "The_Blue_Harbour", "18.00") + "\n" + X + "old tail -n 2 /data/orders.txt\n" + X + "new tail -n 2 /data/orders.txt")
T3 = step("Test four ports", 4,
    ["Run the first three lines of the box, one after the other.",
     "Say for each one: open, refused or no answer?",
     "Run the last two lines. They test port 8000, one time from the phone and one time on the server itself."],
    "443 is open, 8080 is refused at once, and 5432 gives no answer for three seconds. Port 8000 is refused for the phone and open on the server.",
    X + "phone nc -zv 203.0.113.80 443\n" + X + "phone nc -zv 203.0.113.80 8080\n" + X + "phone nc -zv -w 3 203.0.113.80 5432\n" + X + "phone nc -zv 203.0.113.80 8000\n" + X + "new nc -zv 127.0.0.1 8000")
T4 = step("Make each error one time", 5,
    ["Run the first line of the box. The name has only two letters `w`.",
     "Run the second line. It shows how DNS says that a name does not exist.",
     "Run the last two lines. They connect to a port with no program, and to a port behind the firewall.",
     "Write the exit code and the part of the way for each error of curl."],
    "`curl: (6) Could not resolve host`, then `status: NXDOMAIN`, then `curl: (7) Failed to connect`, and after three seconds `curl: (28)` with `Timeout was reached`.",
    X + "phone curl -sSI https://ww.bookshop.example\n" + X + "phone dig ww.bookshop.example | grep status\n" + X + "phone curl -sSI https://www.bookshop.example:8080\n"
    + X + "phone curl -sSI --connect-timeout 3 https://203.0.113.80:5432")
T5 = step("Let the old server send all on", 6,
    ["Run the first three lines of the box. They give nginx on the old server its new settings.",
     "Run the next two lines. The address is the old one, and the server is the new one.",
     "Send the order of Rita from the phone, and look into the list of the new server.",
     "Run the last line. It writes the lost order of Laura into the new list, with no second payment."],
    "The phone still gets 203.0.113.20, and the header says `X-Served-By: new`. The order of Rita has the number 3119 on the new server. The order of Laura gets the number 3120.",
    "cp steps/send-on.conf old/site.conf\n" + X + "old nginx -t\n" + X + "old nginx -s reload; sleep 1\n" + ASK + "\n" + HEAD + " | grep X-Served\n"
    + ORDER("Rita", "A_Garden_in_May", "15.50") + "\n" + X + "new tail -n 2 /data/orders.txt\n" + X + "new python3 shop.py add 08:10 Laura The_Blue_Harbour 18.00")
T6 = step("Find the time to live of a real name", 3,
    ["Run the three lines of the box on your own computer.",
     "Compare the number of the name server with the number of your resolver.",
     "Do the same for your own app. Take one of its name servers for the second line."],
    "Three name servers, then one line with 86400, then one or more lines with a smaller number. The numbers can change, because this is a real site. If `dig` is not on your computer, put `docker compose exec phone` before each line.",
    "dig +short NS wikipedia.org\ndig @ns0.wikimedia.org +noall +answer www.wikipedia.org\ndig +noall +answer www.wikipedia.org")

FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."
SECTIONS = [
    {"h": "The order that nobody sees", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does a customer see a different shop than you?",
     "next": "Who tells the phone the address of the shop?",
     "refs": [{"title": "RFC 5737: addresses for documents", "url": RFC + "rfc5737.html", "kind": "docs"}]},
    {"h": "A name becomes an address", "steps": [5, 10], "still": "10.96", "body": S1, "figure": WAY, "try": T1,
     "q": "Who tells the phone the address of the shop?",
     "next": "How long can a resolver give an old answer?",
     "refs": [{"title": "Cloudflare: what is DNS?", "url": "https://www.cloudflare.com/learning/dns/what-is-dns/", "kind": "read"},
              {"title": "RFC 1034: names, resolvers and caches", "url": RFC + "rfc1034.html", "kind": "docs"}]},
    {"h": "How long the old address lives", "steps": [11, 13], "still": "12.96", "body": S2, "try": T2, "no_figure": "The film shows the line of time. Five times with their numbers are a table.",
     "q": "How long can a resolver give an old answer?",
     "next": "The address leads to a machine. Which program on it answers?",
     "refs": [{"title": "dig: all options", "url": DIG, "kind": "docs"},
              {"title": "Unbound: the settings of the cache", "url": UNB, "kind": "docs"}]},
    {"h": "The port and the connection", "steps": [14, 17], "still": "17.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The address leads to a machine. Which program on it answers?",
     "next": "A connection fails. Which part is it?",
     "refs": [{"title": "nc: the manual", "url": "https://man.openbsd.org/nc.1", "kind": "docs"},
              {"title": "RFC 9293: TCP, how a connection opens", "url": RFC + "rfc9293.html", "kind": "docs"}]},
    {"h": "Find the step that fails", "steps": [18, 19], "still": "18.96", "body": S4, "try": T4, "no_figure": "Four errors with the same three properties are a table.",
     "q": "A connection fails. Which part is it?",
     "next": "How do you move a shop, and lose no order?",
     "refs": [{"title": "curl: the exit codes", "url": "https://curl.se/docs/manpage.html#EXIT", "kind": "docs"}]},
    {"h": "A move with no lost order", "steps": [20, 22], "still": "22.96", "body": S5, "try": T5, "no_figure": "The film shows the plan on a line of time. The page has it as a table that you can use at work.",
     "q": "How do you move a shop, and lose no order?",
     "next": "Do you need this plan for each change?",
     "refs": [{"title": "nginx: the proxy module", "url": NGX, "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [23, 25], "still": "23.96", "body": S6, "try": T6, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need this plan for each change?",
     "next": "The phone found the correct server. How does it know that this server is no thief? The lesson [HTTPS and the server in front](#d11) shows it.",
     "refs": [{"title": "Cloudflare: DNS records", "url": "https://www.cloudflare.com/learning/dns/dns-records/", "kind": "read"}]},
]

L = {
    "id": "d10", "format": 2, "title": "Names, addresses and ports", "minutes": 75, "film": "d10-concept", "terminal": {"dir": "shop-move", "branch": ""},
    "lead": "The Bookshop moved to a new server. Laura orders on the next morning, and her mobile network still has the old address. The old server takes her order and her money, and nobody sees it.",
    "goal": "By the end, you can find the address of a name and see how old the answer is. You can also say which part of a connection fails, and move an app with no lost data.",
    "before": [
        {"id": "d05", "idea": "A pipe, the sign `|`, gives the output of one program to the next one."},
        {"id": "d06", "idea": "A service runs a program on a server, even when nobody is logged in."}],
    "warmup": {
        "q": "The record of a shop can stay in a cache for one day. At 19:00, you change it to a new address. When does the last customer get the new address?",
        "options": ["At once, because the record is new", "At midnight, when the day ends", "At 19:00 on the next day, at the latest", "After the customer starts the phone again"],
        "answer": 2,
        "why": "A resolver can ask one second before the change. Then it keeps the old address for one full day. In our test, a resolver asked at 18:00 and got the new address at 18:00 on the next day. The part \"How long the old address lives\" has all numbers."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the move of the shop with a move to a new flat. DNS is the address book of the town, and the cache is the note of a friend. The time to live is the time that she can use this note. The port is the number of the door in the house. The post that brings old letters to the new house is the old server that sends requests on. This picture stops at one place: you can call a friend, but nobody can call the cache of a network.",
    "in_your_world": "You meet a record in the settings of a cloud or of the company where you bought your name. You meet an address and a port in each settings file, for example `DB_HOST` and `DB_PORT`. In the log of an app, look for `could not resolve`, `refused` and `timed out`: these words tell you which team to ask. In a review of a move, ask one question: what does the old server do after the change?",
    "mistake": "The usual mistake is to change the record and to stop the old server in the same minute. Then each customer with an old answer gets an error for up to one day. The opposite is worse: the old server continues to take orders, and nobody sees them. Let the old server send all requests on until its log stays empty.",
    "compare": {
        "title": "What can the old server do after the move?",
        "head": ["Question", "It works as before", "It is off", "It sends all on"],
        "rows": [["What does a customer with the old address see?", "A normal shop", "An error", "A normal shop"],
                 ["Where does the order go?", "Into the old list", "Nowhere", "Into the new list"],
                 ["Who sees a problem?", "Nobody", "The customer, at once", "There is no problem"]],
        "note": "We ran the first case and the third case in the lab. For the second case, a server that is off gives no answer, or a refusal when only the program stopped."},
    "worked": {
        "title": "Be the cache for one minute",
        "steps": [
            {"say": "You are the resolver of the mobile network. It is 18:00, and your cache is empty. A phone asks for `www.bookshop.example`."},
            {"say": "You ask the name server and get one line. You write down the end of its life: 18:00 plus 86,400 seconds is 18:00 tomorrow.",
             "code": "www.bookshop.example.   86400   IN   A   203.0.113.20", "lang": "text"},
            {"say": "At 19:00, the record changes. Nobody tells you."},
            {"say": "At 08:10, the phone of Laura asks. 14 hours and 10 minutes are gone. This is 51,000 seconds. You have 86,400 - 51,000 = 35,400 seconds left."},
            {"say": "35,400 is more than zero, so you do not ask the name server. You give the old address, and the number 35400.",
             "code": "www.bookshop.example.   35400   IN   A   203.0.113.20", "lang": "text"},
            {"say": "At 18:00, your number is zero. The next question goes to the name server, and you get 203.0.113.80."}]},
    "lab": {
        "title": "The same move, in the correct order", "minutes": 15,
        "files": ["labs/shop-move/compose.yaml", "labs/shop-move/shop.py"],
        "run": "cp steps/3-short-time.zone dns/bookshop.zone && cp steps/shop.conf old/site.conf && docker compose up -d --force-recreate",
        "steps": ["Run the command above. All computers start again, with empty caches. The record has the old address and a time to live of 60.",
                  "Test the new server from `phone` with `curl -sI --resolve`, before any name leads to it.",
                  "Let the old server send all on: copy `steps/send-on.conf` to `old/site.conf`, and do a reload of nginx on `old`.",
                  "Ask for the address from `phone`. Then copy `steps/4-short-time-moved.zone` to `dns/bookshop.zone`, and reload the name server.",
                  "Send an order from `phone` at once. Then ask for the address each ten seconds, and write how long the old one lives. Compare the two lists of orders."],
        "hints": ["The box of the part \"A move with no lost order\" has the commands for nginx. The box of the part \"How long the old address lives\" has the command for the name server.",
                  "This loop asks eight times: `for i in 1 2 3 4 5 6 7 8; do docker compose exec phone dig +noall +answer www.bookshop.example; sleep 10; done`.",
                  "If no answer comes from the name server, look at `docker compose logs names`."],
        "done_when": "The new address comes after about 60 seconds or less. The list of `old` still ends with order 3118, and your order is in the list of `new`."},
    "drill": {
        "title": "Three tests from memory", "minutes": 4,
        "prompt": "Close this page. A page at `www.bookshop.example` does not open. Write three commands: one for the name, one for the port 443 of 203.0.113.80, and one for the page. Then compare.",
        "answer": {"lang": "bash", "src": "dig +noall +answer www.bookshop.example\nnc -zv 203.0.113.80 443\ncurl -I https://www.bookshop.example"}},
    "recap": ["If a customer sees a different shop, ask which address this customer got and which server answered.",
              "DNS gives an address for a name, and a resolver keeps the answer in its cache.",
              "An old answer can live for one full time to live after a change.",
              "The address finds the machine, the port finds the program, and each error names the part that failed.",
              "Before a move, make the time to live short, and wait until the old time is over. Then let the old server send all on, and change the record.",
              "If the address stays the same, do not touch DNS."],
    "quiz": [
        {"q": "`dig` at your desk gives the new address. A customer still sees the old shop. The time to live is one hour, and you changed the record 20 minutes ago. What is the best answer?",
         "options": ["The record is wrong, so write it again", "The resolver of the customer still has the old answer, for 40 minutes at most", "The phone of the customer has a defect", "The new server refuses the customer"],
         "answer": 1, "why": "Your resolver and the resolver of the customer have different caches. The last possible question with the old answer was 20 minutes ago, so the old answer ends in 40 minutes at the latest."},
        {"q": "`nc -zv 203.0.113.80 443` says `Connection refused`, at once. Where do you look first?",
         "options": ["At the record in DNS", "At the cache of the resolver", "At the cable of the server", "At the program that must listen on port 443"],
         "answer": 3, "why": "You used an address, so DNS had no part in it. A fast refusal came back, so the machine is there. Most of the time, no program listens on this port, or it listens only for its own machine."},
        {"q": "Your record has a time to live of one day. You want to move tomorrow at 19:00. When do you set it to 60 seconds?",
         "options": ["Today, before 19:00", "Tomorrow at 18:59", "Directly after the move", "Never, because the move does this alone"],
         "answer": 0, "why": "A resolver that asks one second before your change keeps the old answer, with the long time, for one full day. So the short time must be there one old time to live before the move."},
        {"q": "An app runs in a container and listens on `127.0.0.1:8000`. From outside, the port does not work. What do you change?",
         "options": ["The name of the app in DNS", "The time to live of its record", "The address on which it listens, to `0.0.0.0`", "The number of the port, to 443"],
         "answer": 2, "why": "`127.0.0.1` takes connections only from the same machine, and a container counts as a machine of its own. `0.0.0.0` means each address of the container. The number of the port is not the problem."},
        {"q": "`dig +noall +answer new.bookshop.example | wc -l` prints 0. What does this tell you?", "from": "d05",
         "options": ["The pipe is broken", "The resolver found no address for this name", "The server has zero open ports", "The time to live is zero"],
         "answer": 1, "why": "`wc -l` counts the lines that come through the pipe. The two options of `dig` print only the lines of the answer. Zero lines mean that there is no answer for this name."}],
    "terms": [
        {"term": "Network", "plain": "A group of computers that are joined by cable or by radio. A router passes a message on to the next network."},
        {"term": "IP address", "plain": "The number of a machine on a network, for example 203.0.113.80."},
        {"term": "DNS", "plain": "The address book of the internet. One line in it, a record, gives the address for a name."},
        {"term": "Resolver", "plain": "A helper in your network. It asks the name servers for you, and keeps the answers."},
        {"term": "Cache", "plain": "A store of answers, so that nobody must ask again."},
        {"term": "Time to live", "plain": "The number of seconds that a resolver can keep an answer. Its short name is TTL."},
        {"term": "Port", "plain": "A number from 0 to 65535 that leads to one program on a machine."},
        {"term": "Connection", "plain": "An agreement between two programs: one asks if the other one listens, and it says yes. Data goes only after this."}],
    "commands": [
        {"cmd": "dig +noall +answer www.bookshop.example", "what": "Show the address that your resolver gives, and the seconds that are left."},
        {"cmd": "dig @203.0.113.10 +noall +answer www.bookshop.example", "what": "Ask one name server directly, with no cache."},
        {"cmd": "dig +short NS wikipedia.org", "what": "Show the name servers of a name."},
        {"cmd": "nc -zv 203.0.113.80 443", "what": "Test if a program listens on this port."},
        {"cmd": "curl -I --resolve NAME:443:ADDRESS https://NAME", "what": "Ask one server for the page, before its name leads there."},
        {"cmd": "ss -tln", "what": "On a Linux server: show which ports have a program that listens."},
        {"cmd": "docker compose down --rmi local", "what": "Stop the lab, and remove its containers and its image."}],
    "explain_back": {
        "prompt": "A teammate says: \"I changed the record yesterday evening, and I see the new server. So the move is done, and we can remove the old one.\" Explain what is missing.",
        "answer": "You see the answer of your own resolver. Other networks have other caches, and an old answer lives for up to one full time to live after the change. Some programs keep an address for longer. First the old server must send all requests on. When its log stays empty, we can remove it."},
    "interview": [
        {"q": "What happens between the name in the browser and an open connection?",
         "a": "The browser and the system look into their own caches and into the hosts file. Then they ask the resolver of the network. If the resolver has no answer, it asks a root server. Then it asks the servers for the ending of the name, and then the name server of the owner. The answer has an address and a time to live. With this address and the port, 443 for HTTPS, the browser opens a TCP connection."},
        {"q": "What is the difference between `connection refused` and a timeout?",
         "a": "With refused, an answer came back: the machine is there, but no program listens on this port, or a firewall refuses. It is fast. With a timeout, no answer came: a firewall drops the packets, the address is wrong, or the machine is off. So I look at the program first for refused, and at the address and the firewall for a timeout."},
        {"q": "How do you move a service to a new address with no lost data?",
         "a": "I set the time to live to 60 seconds at least one old time to live before the move. I test the new server with `curl --resolve`. At the move, I copy the data, let the old server send all requests on, and change the record. I stop the old server when its log stays empty, and then I set the time to live back."},
        {"q": "Why is the word \"propagation\" for a DNS change not exact?",
         "a": "Nothing travels to the resolvers. The new record is at the name server at once. Each resolver keeps its old answer until the time to live is over, and then it asks again. So I can calculate the latest time, and I can make it short before the change."}],
    "deeper": {"minutes": 6, "body": """Who keeps an address for longer than the time to live?

- A program that asks only one time. Many programs look up a name at their start. Then they keep the address until they stop. nginx does this with a name in `proxy_pass` that has no variable.
- A program with its own cache. Java keeps an address for 30 seconds, says its documentation. The setting is `networkaddress.cache.ttl`. A value of -1 keeps it for all time.
- An open connection. An app with a pool of connections to a database asks DNS only for a new connection. The old connections stay at the old server until somebody closes them.
- A resolver with its own rules. Unbound can give an old answer when the name server does not answer (`serve-expired`). This is off at the start. It also keeps no answer for longer than one day (`cache-max-ttl`), even when the record says one week.

So the log of the old server is the only proof that nobody uses the old address.

The first standard for DNS already had the plan of this lesson. RFC 1034 from 1987 says that you can make the time shorter before a change that you expect, and set it back after the change.

DNS uses port 53. Most questions go with UDP: one small message goes out, and one comes back, with no connection. `nc -zv` tests TCP, which first makes a connection. So for a name server, use `dig` as the test, and not `nc`."""},
    "sources": [
        {"title": "RFC 1034: names, caches and the time to live", "url": RFC + "rfc1034.html"},
        {"title": "BIND 9: the manual of dig", "url": DIG},
        {"title": "Unbound: the settings file", "url": UNB},
        {"title": "Oracle: Java networking, the cache for addresses", "url": "https://docs.oracle.com/en/java/javase/25/core/java-networking.html"},
        {"title": "nginx: the proxy module", "url": NGX}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d10.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d10.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "shop-move"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
