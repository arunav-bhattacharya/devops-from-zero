"""Lesson d11, "HTTPS and the server in front", one part for each chapter of the film. Run: python3 redo/brief/gen/d11.py

Each output comes from a run on the test Mac (nginx 1.28.3 and Python 3.13 in containers, curl 8.7.1, OpenSSL 4.1.1). The scripts and
the logs: redo/brief/runs/d11/ (film, extra, boxes, chrome). The film: videos/story/d11. The files of the reader: labs/city-power.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d11_fig import LIFE
LAB = ROOT.parent / "labs/city-power"
code = lambda name: (LAB / name).read_text().rstrip()
NGX = "https://nginx.org/en/docs/"
MDN = "https://developer.mozilla.org/en-US/docs/Web/"
LE = "https://letsencrypt.org/docs/"
CERTBOT = "https://eff-certbot.readthedocs.io/en/stable/using.html"

S0 = """Read the reason before you repair something. A red page has more than one possible cause, and `curl` names the cause in one line.

We asked the test server in three wrong ways. Each time curl stopped with exit code 60 and sent no request:

| What was wrong | The line of curl |
|---|---|
| The last day is over | `certificate has expired` |
| The name is a different one | `no alternative certificate subject name matches target host name` |
| Nobody on this laptop trusts the signature | `unable to get local issuer certificate` |

The browser has the same large title for all three: "Your connection is not private". Click **Advanced** to see the code. Chrome uses `NET::ERR_CERT_DATE_INVALID` for a date, `NET::ERR_CERT_COMMON_NAME_INVALID` for a name and `NET::ERR_CERT_AUTHORITY_INVALID` for a signature.

The lab plays the server of City Power on your laptop. Docker starts nginx and the payment app in containers. You only copy these commands now. The lesson [Your first container](#d17) explains them.

A public authority does not sign a certificate for a practice server. So the script `certs.sh` makes a small authority of its own, and this authority signs. No program on your laptop trusts it. The file `laptop.curl` gives the authority to curl, and to nobody else:

```text laptop.curl:2
""" + code("laptop.curl") + """
```

Do not add this authority to the trusted authorities of your computer. A person with its private key can then make a card for each name, also for your bank.

If you open `https://127.0.0.1:20110` in a browser, you see a red page too. But its cause is the authority, and the date can be good."""

S1 = """A request has a first line, some headers and an empty line. Look at it with `curl -v`. A line with `>` goes out, and a line with `<` comes back:

```text
> GET /bill HTTP/1.1
> Host: pay.citypower.example
> User-Agent: curl/8.7.1
> Accept: */*
>
< HTTP/1.1 200 OK
< Server: nginx/1.28.3
< Content-Type: text/plain
< Content-Length: 34
<
Bill for November: 64.20 (copy 1)
```

`GET` is the method: read something. `POST` sends something, for example a payment. The first digit of the status code gives the group:

| Status | Group | A frequent one |
|---|---|---|
| 200 to 299 | It worked | `200 OK` |
| 300 to 399 | Go to a different address | `301 Moved Permanently` |
| 400 to 499 | The question is wrong | `404 Not Found` |
| 500 to 599 | The server has a problem | `502 Bad Gateway` |

HTTP uses port 80, and HTTPS uses port 443. The practice server answers on port 80 with `301` and the address with `https`, so no bill goes out as plain text.

To encrypt is to change a text with a secret number. The tool `tr` can do the small example of the film. It writes one letter in place of another one, three places on:

```text
$ echo BILL | tr 'A-Z' 'D-ZA-C'
ELOO
$ echo ELOO | tr 'D-ZA-C' 'A-Z'
BILL
```

The alphabet has 26 letters, so there are only 25 useful secret numbers. A real connection uses a method such as AES. Its secret number has 128 binary digits or more. So there are 2 to the power of 128 possible numbers, and this count has 39 digits. For `letsencrypt.org`, the test Mac used a method with this length: `TLS_AES_128_GCM_SHA256`.

How do two computers get the same secret number, when a stranger reads each message? Both calculate it. This is the example of the film:

| | The phone | The server |
|---|---|---|
| Its own secret | 2 | 3 |
| It sends | 10 × 10 = 100 | 10 × 10 × 10 = 1,000 |
| It calculates | 1,000 × 1,000 | 100 × 100 × 100 |
| The result | 1,000,000 | 1,000,000 |

A stranger counts the zeros and knows the secrets. So a real calculation hides them. It divides each result by a fixed number and keeps only the rest. Take 97 as this number:

- The phone sends the rest of 100 : 97. This is 3.
- The server sends the rest of 1,000 : 97. This is 30.
- The phone calculates 30 × 30 = 900, and the rest is 27.
- The server calculates 3 × 3 × 3 = 27. The rest is 27 too.

No zeros are left in 3 and 30. But with 97, there are fewer than 97 secrets to try. With numbers of hundreds of digits, no computer can try them all. The name of this method is Diffie-Hellman. Most connections now use a newer form of it, which calculates with points on a curve."""

S1B = """The secret number protects the messages. But with whom did you calculate it? A stranger who stands in the middle can calculate too. So the server must prove its name.

In TLS 1.3, the start of a connection has three steps. It is called the handshake:

1. The client sends the name of the server that it wants, a new number that nobody knew before, and its result for the common secret.
2. The server sends its own result, its certificate, and a signature of all these messages. Only its private key can make this signature.
3. The client checks the certificate, and it checks the signature with the public key from the certificate. Then all data is encrypted.

The three things have three jobs:

| Thing | Who has it | Its job |
|---|---|---|
| The certificate, with the public key | everybody | It says: this public key belongs to this name |
| The private key | only the server | It signs, and so it proves that the server is the owner of the certificate |
| The common secret number | the two sides of one connection | It encrypts the messages. The next connection has a new one |

A thief can copy the first thing, because each visitor gets it. Without the second thing, the copy is of no use.

The name in step 1 is not encrypted. So a computer on the way can see which server you visit, but not which page. The browser gets the certificate only from the server. It does not ask the authority again. It uses its own list, and this list comes with the browser or with the system."""

S2 = """Ask two times for the date: one time at the door, and one time at the file. If the two dates are different, the server did not load the file.

The door:

```text
$ openssl s_client -connect 127.0.0.1:20110 \\
    -servername pay.citypower.example </dev/null 2>/dev/null \\
    | openssl x509 -noout -enddate
notAfter=Nov 30 23:59:59 2026 GMT
```

The file:

```text
$ openssl x509 -in certs/pay.crt -noout -enddate
notAfter=Jan 29 23:59:59 2027 GMT
```

These are the dates of the film. Your lab counts from today, so your dates are different: yesterday at the door, and 60 days from now in the file.

What do the parts of the first command do?

- `s_client` opens a connection with TLS and prints what the server sends.
- `-servername` says which name you want. One server can have many names, each with its own certificate. The `openssl` of macOS does not send the name without this option.
- `</dev/null` gives the tool an empty input, so it ends directly and does not wait for you.
- `2>/dev/null` throws the messages away. `/dev/null` is a special file: it is always empty, and it keeps nothing that you write into it.
- `x509 -noout -enddate` reads the certificate and prints only its end date.

The time is in GMT. For a person in Berlin in winter, this certificate ends one hour after midnight.

`openssl x509` can print more. This is the certificate at the door:

```text
$ openssl s_client -connect 127.0.0.1:20110 \\
    -servername pay.citypower.example </dev/null 2>/dev/null \\
    | openssl x509 -noout -subject -issuer -dates \\
    -ext subjectAltName
subject=CN=pay.citypower.example
issuer=CN=Example Authority
notBefore=Sep  2 00:00:00 2026 GMT
notAfter=Nov 30 23:59:59 2026 GMT
X509v3 Subject Alternative Name:
    DNS:pay.citypower.example
```

The `openssl` that comes with macOS does not know `-ext`. There, use `-text`, and look for the same two lines.

A browser reads the name in the last line, and not the name in `subject`. A certificate can have many names there. If `www.example.com` is not in the list, the red page comes for `www.example.com` only."""

S3 = """After each new certificate, do a reload. Then ask at the door.

This is the complete renewal of the film, with the new line:

```bash renew.sh:5
""" + code("renew.sh") + """
nginx -s reload
```

The command only gives the order and ends at once. In one of our runs, a check directly after it still got the old date. So wait one second before you ask the door.

The reload also protects you from a bad file. We put a key on the disk that did not fit the certificate, and did a reload:

```text
$ nginx -s reload
nginx: [emerg] SSL_CTX_use_PrivateKey("/srv/city-power/certs/pay.key")
failed (SSL: error:05800074:x509 certificate routines::key values mismatch)
```

The exit code was 1, and nginx continued with the old settings: the next request got 200. The task below shows what a restart does with the same bad file.

This is the check at the door:

```bash check-door.sh:4
""" + code("check-door.sh") + """
```

`-checkend` counts in seconds, and 14 days have 1,209,600 seconds. If the server does not answer, no certificate comes, and the exit code is also 1. Start this check from a different computer, because a check on the same server stops together with it.

On a real server, a tool gets the certificate. A frequent one is certbot, and Let\u2019s Encrypt is a free authority. These facts are from their documentation:

- `certbot renew --deploy-hook "nginx -s reload"` runs the reload after each renewal that worked, and only then.
- The authority must see that you control the name. With HTTP-01, it reads a file from your server on port 80. With DNS-01, it reads a TXT record of your name.
- HTTP-01 cannot give a certificate for all names of a domain, such as `*.example.com`. DNS-01 can.
- A certificate has 90 days at most now. The plan is 45 days by February 2028."""

S4 = """Give the outside world one door, and keep each app behind it. These are the complete settings of nginx for one copy of the app:

```nginx conf/pay.conf:9
""" + code("conf/pay.conf") + """
```

- `listen 443 ssl` opens the door for HTTPS, and `ssl_certificate` says which file nginx reads at its start.
- `proxy_pass` gives each request to the app as plain HTTP.
- `Host` tells the app which name the customer used.
- `X-Forwarded-For` tells the app the address of the customer. Without this line, the app sees only the address of nginx.

The app listens on `127.0.0.1`. Only programs on the same server get to this address, so plain HTTP is safe on this short way. If the app is on a different server, the way between the two needs its own protection.

What does a status from the server in front tell you?

| Status | What occurred | Look first at |
|---|---|---|
| 502 | nginx got no good answer from the app | the app: does it run, and on which port? |
| 504 | nginx waited, and the app did not answer in time | the app: which request is slow? |
| 500 | The app answered, with a failure | the log of the app |

The log of nginx has the exact reason for a 502. This is the line from the test, shortened:

```text
[error] connect() failed (111: Connection refused) while connecting
to upstream, request: "GET / HTTP/1.1", upstream: "http://127.0.0.1:8001/"
```

"Upstream" is the word of nginx for the app behind it. `Connection refused` means that no program listens on port 8001. The lesson [Names, addresses and ports](#d10) has more about this error."""

S5 = """Write the copies into an `upstream` block, and use the name of the block in `proxy_pass`. The other lines of the file do not change:

```nginx steps/two-copies.conf:2
upstream payment {
    zone payment 64k;
    server 127.0.0.1:8001;
    server 127.0.0.1:8002;
}
```

`zone` is easy to forget. On the test Mac, nginx had 12 workers, and we sent six requests, five times:

| Settings | The copy that answered |
|---|---|
| No `zone` | `1 1 1 1 1 1`, two times, then `2 1 2 1 2 1`, three times |
| With `zone` | `1 2 1 2 1 2`, five times |

Without `zone`, each worker has its own count, and each worker begins with copy 1. Your order can be different.

What happens to a request when its copy stops? We stopped copy 1 in the middle of a request of five seconds, three times for each method:

| Request | Result | Why |
|---|---|---|
| No request was open | 200 from copy 2, in 5 to 19 milliseconds | No connection to copy 1, so nginx took copy 2 |
| `GET` in the middle | 200 from copy 2, after 6 seconds | nginx sent the request again |
| `POST` in the middle | 502, after 1 second | nginx did not send it again |

A `GET` only reads, so a second try is safe. A `POST` can take money. nginx does not know if copy 1 already did the work, so it does not try again. The customer sees an error, and a person must look if the payment is there.

nginx leaves a copy out for 10 seconds after one failure. Then it tries this copy again with a real request. It does not ask a copy "are you well?" between requests. The open version of nginx cannot do this.

Two copies must know the same things. If copy 1 keeps the login of Edith in its memory, copy 2 does not know her. Keep such data in a database that the two copies use."""

S6 = """Use the smallest thing that keeps a program, and not a person, responsible for the date.

| Your case | Use |
|---|---|
| A static page, or an app on a hosting service | The certificate of the service |
| One app on a server of your own | nginx in front, a timer for the renewal, a check at the door |
| Each stop of the app costs money | The same, with two copies |
| The server itself must not be a risk | Two servers, and a load balancer of the cloud |
| Many apps in a cluster | An entry for the full cluster: [One door for all apps](#d44) |

Before you say that HTTPS works, do these four checks:

1. Ask the door for the end date, from a computer that is not the server.
2. Ask for each name that your customers use, also the name with `www`.
3. Ask with `http://`, and look for `301` and an address with `https`.
4. Start the renewal one time by hand, and then ask the door again.

The fourth check is the important one. City Power had a renewal that worked and a check that was green. Nobody ever tried the full way from the timer to the door.

A valid certificate does not say that a site is honest. It says that you speak with the owner of this name. A thief can own `pay-citypower.example` and get a good certificate for it. So read the name in the address line, and do not look only for the lock.

The private key is a secret, as a password is. The lesson [Secrets, access and policies](#d64) shows where a team keeps such files."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


ASK = "openssl s_client -connect 127.0.0.1:20110 \\\n    -servername pay.citypower.example </dev/null 2>/dev/null \\\n    | openssl x509 -noout -enddate"
FOUR = "for i in 1 2 3 4; do \\\n    curl -K laptop.curl https://pay.citypower.example/bill; done"
T0 = step("Make the server of City Power, with its fault", 6,
    ["Start Docker. Open the folder `labs/city-power` in the terminal.",
     "Run the first two lines of the box. They make a certificate that ended yesterday, and start the server with it.",
     "Run the third line. It puts a new certificate on the disk of the server.",
     "Run the last line. It asks for the page, as a customer does."],
    "`curl: (60) SSL certificate problem: certificate has expired`, with some lines of help under it. The new file is there, and the customer still gets the old one.",
    "docker compose run --rm web ./certs.sh old\ndocker compose up -d\ndocker compose exec web ./certs.sh new\ncurl -K laptop.curl -I https://pay.citypower.example")
T1 = step("Hide a word, then read a request on its way", 6,
    ["Run the first two lines of the box. They hide a word, and bring it back.",
     "Run the first line with `listen.py`. The sign `&` lets the script run in the background.",
     "Run the line below it. `sleep 2` waits until the script says `port 20112 is open`. Then curl sends a request with HTTP, and `-m 2` stops it after 2 seconds.",
     "Read the line that begins with `b'`. This is all that the script got.",
     "Run the last two commands in the same way. This request uses HTTPS.",
     "Look for the words `bill` and `pay.citypower.example` in the second output."],
    "First `ELOO`, then `BILL`. The first output of the script has the full request: `b'GET /bill HTTP/1.1\\r\\nHost: 127.0.0.1:20112`, and more. Its second output has bytes such as `\\x16\\x03\\x01`. You find the name of the server in it, but not the word `bill`. Then curl prints an error. This is correct, because the script never answers.",
    "echo BILL | tr 'A-Z' 'D-ZA-C'\necho ELOO | tr 'D-ZA-C' 'A-Z'\npython3 listen.py &\nsleep 2; curl -m 2 http://127.0.0.1:20112/bill\npython3 listen.py &\nsleep 2; curl -m 2 https://pay.citypower.example/bill \\\n    --connect-to pay.citypower.example:443:127.0.0.1:20112")
T1B = step("Sign a number, as the server does", 4,
    ["Run the first line of the box. You are the browser, and this is your new number.",
     "Run the second line. Now you are the server: it signs the number with the private key.",
     "Run the next two lines. The browser takes the public key out of the certificate, and checks the signature.",
     "Run the next two lines. The number is a new one, and the signature is the old one.",
     "Run the last line. It removes the three files."],
    "First `Verified OK`. For the second number, `Verification failure`: an old signature does not help a thief. A new version of `openssl` prints some lines with `error` above it.",
    "echo 58214 > number.txt\nopenssl dgst -sha256 -sign certs/pay.key -out sign.bin number.txt\nopenssl x509 -in certs/pay.crt -noout -pubkey > public.key\nopenssl dgst -sha256 -verify public.key -signature sign.bin number.txt\necho 90377 > number.txt\nopenssl dgst -sha256 -verify public.key -signature sign.bin number.txt\nrm number.txt sign.bin public.key")
T2 = step("Find the two dates", 3,
    ["Run the first command of the box. It asks the server.",
     "Run the second command. It reads the file.",
     "Compare the two dates, and say which one a customer gets."],
    "The first date is yesterday. The second one is 60 days from now. A customer gets the first one.",
    ASK + "\nopenssl x509 -in certs/pay.crt -noout -enddate")
T3 = step("Load the certificate, and repair the renewal", 6,
    ["Run the first line of the box. It is the check at the door, before the repair.",
     "Run the second line. It adds the reload to the end of the renewal.",
     "Run the third line. It does the full renewal on the server, and waits one second for the new workers.",
     "Run the last two lines, and compare them with the first one."],
    "First `Certificate will expire` and the code 1. After the renewal, the date is 60 days from now, then `Certificate will not expire` and the code 0. The last line gives `HTTP/1.1 200 OK`. The `openssl` of macOS prints only the date and the code.",
    "./check-door.sh 127.0.0.1:20110; echo $?\necho 'nginx -s reload' >> renew.sh\ndocker compose exec web ./renew.sh; sleep 1\n./check-door.sh 127.0.0.1:20110; echo $?\ncurl -K laptop.curl -I https://pay.citypower.example")
T4 = step("Get a 502, and find its reason", 4,
    ["Run the first line of the box. It stops the app, and nginx continues.",
     "Run the second line, and read the status.",
     "Run the third line. It shows the last lines of the log of nginx.",
     "Run the last two lines. They start the app and ask again."],
    "`HTTP/1.1 502 Bad Gateway`. The log has `connect() failed (111: Connection refused)` and the address `http://127.0.0.1:8001/`. At the end, the bill comes from copy 1.",
    "docker compose stop app-one\ncurl -K laptop.curl -I https://pay.citypower.example\ndocker compose logs web --tail 2\ndocker compose start app-one; sleep 1\ncurl -K laptop.curl https://pay.citypower.example/bill")
T5 = step("Stop a copy, and lose no request", 6,
    ["Run the first two lines of the box. They start copy 2, and give nginx the settings for two copies.",
     "Run the next two lines. They test the settings and load them.",
     "Run the loop. It sends four requests.",
     "Stop copy 1 with the next line, and run the last loop."],
    "The first loop gives copy 1, copy 2, copy 1, copy 2. After the stop, all four answers come from copy 2, and no request fails.",
    "docker compose up -d app-two\ncp steps/two-copies.conf conf/pay.conf\ndocker compose exec web nginx -t\ndocker compose exec web nginx -s reload; sleep 1\n" + FOUR + "\ndocker compose stop app-one\n" + FOUR)
T6 = step("Read the date of a real site", 3,
    ["Run the first command of the box. It asks a public site for its certificate.",
     "Put the name of your own site into the two places, and run it again.",
     "If fewer than 14 days are left, find out who renews this certificate."],
    "One line with `issuer=` and one line with `notAfter=`. The date must be in the future. If no line comes, the name or the port is wrong.",
    "openssl s_client -connect letsencrypt.org:443 \\\n    -servername letsencrypt.org </dev/null 2>/dev/null \\\n    | openssl x509 -noout -issuer -enddate")

FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."
SECTIONS = [
    {"h": "Not private", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": "Three causes with one line each are a table.",
     "q": "What does the red page say, and what does it not say?",
     "next": "How does a bank number stay secret on its way?",
     "refs": [{"title": "curl: SSL certificate verification", "url": "https://curl.se/docs/sslcerts.html", "kind": "docs"}]},
    {"h": "A text that nobody else can read", "steps": [5, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How does a bank number stay secret on its way?",
     "next": "How do you know who is at the other end?",
     "refs": [{"title": "MDN: HTTP messages", "url": MDN + "HTTP/Guides/Messages", "kind": "docs"},
              {"title": "MDN: HTTP status codes", "url": MDN + "HTTP/Reference/Status", "kind": "docs"},
              {"title": "Wikipedia: Diffie-Hellman, with small numbers", "url": "https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange", "kind": "read"}]},
    {"h": "What HTTPS proves", "steps": [9, 11], "still": "10.96", "body": S1B, "try": T1B, "no_figure": "Three things with one job each are a table.",
     "q": "What does a browser check before it shows a page?",
     "next": "Which date does the server show?",
     "refs": [{"title": "MDN: Transport Layer Security", "url": MDN + "Security/Transport_Layer_Security", "kind": "docs"},
              {"title": "RFC 8446: TLS 1.3, the proof of the server (4.4.3)", "url": "https://www.rfc-editor.org/rfc/rfc8446.html", "kind": "docs"}]},
    {"h": "The date at the door", "steps": [12, 13], "still": "13.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Which date does the server show?",
     "next": "How does the new file get to the door?",
     "refs": [{"title": "OpenSSL: openssl x509", "url": "https://docs.openssl.org/3.5/man1/openssl-x509/", "kind": "docs"}]},
    {"h": "Load the new certificate", "steps": [14, 17], "still": "15.96", "body": S3, "figure": LIFE, "try": T3,
     "q": "How does the new file get to the door?",
     "next": "Who writes the page behind this door?",
     "refs": [{"title": "nginx: change the settings with a signal", "url": NGX + "control.html", "kind": "docs"},
              {"title": "Certbot: renew, and the deploy hook", "url": CERTBOT, "kind": "docs"},
              {"title": "Let\u2019s Encrypt: challenge types", "url": LE + "challenge-types/", "kind": "docs"},
              {"title": "Let\u2019s Encrypt: the life of a certificate", "url": LE + "cert-lifetimes/", "kind": "docs"}]},
    {"h": "One server in front", "steps": [18, 19], "still": "18.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "Who writes the page behind this door?",
     "next": "How do you stop one copy, and lose no customer?",
     "refs": [{"title": "nginx: the proxy module", "url": NGX + "http/ngx_http_proxy_module.html", "kind": "docs"}]},
    {"h": "Two copies", "steps": [20, 22], "still": "21.96", "body": S5, "try": T5, "no_figure": "The film shows the way of the requests. The results of the test are a table.",
     "q": "How do you stop one copy, and lose no customer?",
     "next": "Do you need all this for your own page?",
     "refs": [{"title": "nginx: the upstream module", "url": NGX + "http/ngx_http_upstream_module.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [23, 25], "still": "24.96", "body": S6, "try": T6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need all this for your own page?",
     "next": "City Power has one server with one door. How do you build a network with public and private places for many servers? The lesson [A small network in the cloud](#d12) shows it.",
     "refs": [{"title": "Let\u2019s Encrypt: questions and answers", "url": LE + "faq/", "kind": "docs"}]},
]

L = {
    "id": "d11", "format": 2, "title": "HTTPS and the server in front", "minutes": 80, "film": "d11-concept", "terminal": {"dir": "city-power", "branch": ""},
    "lead": "Edith cannot pay her electricity bill, because the certificate of the payment page ended last night. The new certificate was on the server for thirty days, but nginx never loaded it, and the check of the team was green.",
    "goal": "By the end, you can read the certificate that a server shows, and load a new one with no break. You can also put nginx in front of two copies of an app.",
    "before": [
        {"id": "d10", "idea": "A name leads to an address, and a port is the number of a door on a server."},
        {"id": "d06", "idea": "A service runs a program on a server, and a timer starts a job at a fixed time."},
        {"id": "d05", "idea": "A pipe, the sign `|`, gives the output of one program to the next one."}],
    "warmup": {
        "q": "nginx runs with a certificate that ended last night. You copy a new certificate over the old file. What does the next customer get?",
        "options": ["The new certificate, because the file is new", "No certificate, because the file changed", "The old certificate, because nginx has it in its memory", "The new certificate, but only after one hour"],
        "answer": 2,
        "why": "On the test Mac, the new file was good until 29 January. The server still sent the certificate of 30 November, and curl said `certificate has expired`. nginx reads the file at its start and at a reload. The part \"The date at the door\" has the two commands."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares nginx with a receptionist. The sealed letter is the encrypted connection, and the identity card is the certificate. The office that stamps the card is the authority. Two clerks behind the door are the two copies of the app. This picture stops at one place: you look at a card one time and believe it. A browser checks the name, the signature and the date at each new connection.",
    "in_your_world": "You meet a certificate in the log of a pipeline, when `curl` or `git` stops with `SSL certificate problem`. You also meet it in the settings of a cloud load balancer, where you pick a certificate for a name. In a review, look at the renewal: is there a reload after it? And look at the alarm: does it read a file, or does it ask the door?",
    "mistake": "The usual mistake is `curl -k`. This option switches the check off, so the command works again, and the script keeps it for years. Then the script also accepts the certificate of a thief. Give curl the correct authority with `--cacert`, as `laptop.curl` does, or repair the certificate.",
    "compare": {
        "title": "A new file, a reload or a restart?",
        "head": ["Question", "Only a new file", "Reload", "Stop and start"],
        "rows": [["Which date is at the door?", "The old one", "The new one", "The new one"],
                 ["What happens to an open request?", "It ends normally", "It ends normally", "It breaks: `Empty reply from server`"],
                 ["The new key does not fit. What now?", "Nobody sees it", "nginx refuses it, and the old one continues", "nginx does not start"]],
        "note": "We tried each case on the test Mac. For the stop, we used `nginx -s stop`. The softer `nginx -s quit` waits for open requests, but it takes no new ones."},
    "worked": {
        "title": "Be the browser for one minute",
        "steps": [
            {"say": "You want `https://pay.citypower.example/bill`. You connect to port 443, and say the name of the server. It is 1 December, 08:00 GMT."},
            {"say": "The server sends its certificate. You read four facts.",
             "code": "subjectAltName: DNS:pay.citypower.example\nissuer:         Example Authority\nnotBefore:      Sep  2 00:00:00 2026 GMT\nnotAfter:       Nov 30 23:59:59 2026 GMT", "lang": "text"},
            {"say": "The name: you asked for `pay.citypower.example`, and this name is in the list. Yes."},
            {"say": "The signature: Example Authority is in your list, and its public key fits the signature. Yes."},
            {"say": "The date: 1 December, 08:00 is after 30 November, 23:59:59. The certificate ended 8 hours ago. No."},
            {"say": "One no is enough. You send no request, and you show the red page. The server never hears that Edith wanted the page `/bill`."}]},
    "lab": {
        "title": "A key that does not fit", "minutes": 15,
        "files": ["labs/city-power/conf/pay.conf", "labs/city-power/check-door.sh"],
        "run": "cp certs/pay.key good.key && openssl genrsa -out certs/pay.key 2048",
        "steps": ["Start with a server that works: the boxes of the parts 1 to 7 are done. Run the command above. It saves the good key, and puts a wrong one in its place.",
                  "Run `docker compose exec web nginx -s reload; echo $?`. Write the error and the exit code. Then ask with `curl -K laptop.curl https://pay.citypower.example/bill`.",
                  "Now run `docker restart city-power-web-1`, wait 3 seconds, and ask again. Write what a customer gets.",
                  "Put the good key back with `mv good.key certs/pay.key`. Run `docker compose --profile two up -d --force-recreate`, and ask again.",
                  "Write one sentence: why is a reload safer than a restart?"],
        "hints": ["The reload reads the files first. Look at the words after `[emerg]`.",
                  "After the restart, `docker compose logs web --tail 3` says why nginx did not start.",
                  "`--force-recreate` makes all containers again. The copies of the app use the network of `web`, so they must start again with it."],
        "done_when": "After the reload, the bill still comes. After the restart, no answer comes. At the end, the bill comes again."},
    "drill": {
        "title": "Ask the door from memory", "minutes": 4,
        "prompt": "Close this page. Write the command that prints the end date of the certificate at `pay.citypower.example`, port 443. Then write the command that lets nginx read its files again. Compare with the answer.",
        "answer": {"lang": "bash", "src": "openssl s_client -connect pay.citypower.example:443 \\\n    -servername pay.citypower.example </dev/null 2>/dev/null \\\n    | openssl x509 -noout -enddate\nnginx -t && nginx -s reload"}},
    "recap": ["A red page can come from the date, the name or the signature, and curl says which one it is.",
              "TLS encrypts the messages, and the certificate proves the name of the server.",
              "The door and the file can have different dates, so a check from outside asks the door.",
              "A reload lets nginx read the new certificate, and open requests end normally.",
              "A reverse proxy has the certificate and gives each request to the app behind it.",
              "With two copies in an `upstream` block, one copy can stop and the page stays open."],
    "quiz": [
        {"q": "The file on the server is good for 60 days, but customers see a red page with `ERR_CERT_DATE_INVALID`. What do you do first?",
         "options": ["Ask the authority for one more certificate", "Tell the customers to click on Advanced", "Do a reload of nginx, and ask the door", "Switch the check off with `curl -k`"],
         "answer": 2, "why": "The file is good, so a new one does not help. nginx still shows the old certificate from its memory. A reload loads the file, and the question at the door proves it."},
        {"q": "Which part of `https://shop.example/orders/42` can a computer on the way read?",
         "options": ["The name `shop.example`", "The page `/orders/42`", "The name and the page", "Nothing at all"],
         "answer": 0, "why": "The client sends the name in its first message, before the encryption starts. The path and all other parts of the request come later, and they are encrypted. In the box, the script found the name but not the word `bill`."},
        {"q": "All customers get `502 Bad Gateway`. Which sentence is true?",
         "options": ["The certificate of the server ended last night", "nginx works, but it gets no good answer from the app", "The app works, but nginx does not run", "The customers use a wrong address"],
         "answer": 1, "why": "The number 502 comes from the server in front, so nginx runs and its certificate was good. The log of nginx gives the reason, for example `Connection refused`."},
        {"q": "Copy 1 dies while it works on a `POST` for a payment. Copy 2 is well. What does nginx do?",
         "options": ["It sends the payment to copy 2, and the customer sees 200", "It waits until copy 1 is back", "It sends the payment to the two copies", "It gives 502, and does not send the payment again"],
         "answer": 3, "why": "nginx cannot know if copy 1 already took the money. So it does not repeat a `POST` that it sent. We tried it three times, and each time 502 came. A `GET` was sent again to copy 2."},
        {"q": "`curl` says `Connection refused` for port 443 of a server. What do you know about its certificate?", "from": "d10",
         "options": ["Nothing, because no program listens on this port", "It ended, so the server closed the port", "It has the wrong name", "Its authority is not in the list"],
         "answer": 0, "why": "The certificate comes only after the connection. Here no connection came. First find out why no program listens on port 443."}],
    "terms": [
        {"term": "HTTP", "plain": "The rules for the messages between a browser and a web server. The messages are text, and each answer begins with a status code, such as 200 or 502."},
        {"term": "Encrypt", "plain": "To change a text with a secret number, so that only a person who knows the number can read it."},
        {"term": "TLS", "plain": "The rules for an encrypted connection that also proves the name of the server. HTTP with TLS is HTTPS."},
        {"term": "Certificate", "plain": "A small signed file with a name, two dates and a public key."},
        {"term": "Private key", "plain": "The secret partner of the public key. It stays on the server, and only it can make the signature that proves the server."},
        {"term": "Certificate authority", "plain": "An office that checks who controls a name and then signs the certificate."},
        {"term": "Reverse proxy", "plain": "A server in front of your apps. It takes each request and gives it to one of them."},
        {"term": "Load balancer", "plain": "A server that shares the requests between copies of an app."}],
    "commands": [
        {"cmd": "curl -I https://pay.citypower.example", "what": "Show only the status and the headers of the answer."},
        {"cmd": "openssl s_client -connect HOST:443 -servername HOST </dev/null | openssl x509 -noout -enddate", "what": "Print the end date of the certificate that a server shows."},
        {"cmd": "openssl x509 -in certs/pay.crt -noout -enddate", "what": "Print the end date of a certificate file."},
        {"cmd": "nginx -t", "what": "Test the settings, the certificate and the key. Nothing changes."},
        {"cmd": "nginx -s reload", "what": "Read the settings and the certificates again. Open requests end normally."},
        {"cmd": "./check-door.sh 127.0.0.1:20110", "what": "Fail when the server shows a certificate with fewer than 14 days."},
        {"cmd": "docker compose --profile two down", "what": "Stop the practice server and remove its containers."}],
    "explain_back": {
        "prompt": "A teammate says: \"The certificate cannot be the problem, because the renewal ran last month.\" Explain why this is not enough, and what you check.",
        "answer": "The renewal writes a new file to the disk. nginx reads the file only at its start and at a reload, so it can show the old certificate for weeks. I ask the server itself for its end date, from a different computer. If this date is older than the date of the file, a reload is missing in the renewal."},
    "interview": [
        {"q": "What happens between the address in the browser and the first byte of an HTTPS page?",
         "a": "The browser finds the address of the name and opens a connection to port 443. In the TLS handshake, it sends the name, and gets the certificate and a proof of the private key. It checks the name, the dates and the signature against its list of authorities. Then the two sides have a common secret, and the HTTP request goes out encrypted."},
        {"q": "How do you renew a certificate with no break for the customers?",
         "a": "A timer gets the new certificate long before the end, for example with 30 days left. A hook does a reload of the web server, so new workers use the new file and the old workers finish their requests. A check from outside reads the date at the door and gives an alarm at 14 days."},
        {"q": "What is the difference between a reverse proxy and a load balancer?",
         "a": "A reverse proxy stands in front of apps, takes the requests and gives them to an app. A load balancer shares requests between copies. One nginx can do the two jobs. A load balancer that works only with connections, and does not read HTTP, is not a reverse proxy for HTTP."},
        {"q": "You see many 502 answers after each new version. Why, and what do you do?",
         "a": "The server in front works, but the app stops for the new version and nobody listens on its port. I run two copies and change one after the other. A payment that is open at the stop still fails, so the app must finish its open requests before it ends."}],
    "deeper": {"minutes": 6, "body": """Where does TLS end, and what does a load balancer read?

In this lesson, TLS ends at nginx: nginx opens the envelope and sees the request. So it can choose an app by the name or by the path, for example `/bill` to one app and `/help` to another one. This is a load balancer on layer 7, the layer of HTTP.

A load balancer on layer 4 does not open the envelope. It sees addresses and ports, and it moves complete connections. It works for each protocol, also for a database. But it cannot choose by the path, and it cannot send a failed `GET` again.

Two exceptions to the rule "nginx reads the certificate one time":

- `ssl_certificate` can have a variable in the file name, for example `certs/$ssl_server_name.crt`. Then nginx reads the file when a connection comes. The documentation of nginx says this. We did not test it.
- Some web servers get and load their certificates by themselves, for example Caddy and Traefik. Then the renewal and the reload are one thing.

Why do certificates have a short life? A stolen private key works only until the end date. The rules of the browsers go down to 47 days for each public certificate from 15 March 2029. With such a life, a renewal by hand is not possible for a team with many names.

The app gets the address of the customer in `X-Forwarded-For`. Each client can also send this header with a false address. The setting `$proxy_add_x_forwarded_for` adds the true address at the end of the list. So read the last entry when one nginx stands in front, and do not trust the first one."""},
    "sources": [
        {"title": "nginx: control nginx with signals", "url": NGX + "control.html"},
        {"title": "nginx: the upstream module", "url": NGX + "http/ngx_http_upstream_module.html"},
        {"title": "nginx: the proxy module", "url": NGX + "http/ngx_http_proxy_module.html"},
        {"title": "Certbot: user guide", "url": CERTBOT},
        {"title": "Let\u2019s Encrypt: the life of a certificate", "url": LE + "cert-lifetimes/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d11.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d11.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "city-power"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
