"""Lesson d58, "Why a service mesh", one part for each chapter of the film. Run: python3 redo/brief/gen/d58.py

Each output comes from a run on the test Mac (Docker 29.5.3, Compose 5.1.4, Envoy 1.38.9, python:3.13-slim, nginx:1.28).
The scripts and the logs: redo/brief/runs/d58/ (film, extra, boxes). The film: videos/story/d58. The files of the reader: labs/wheelhouse.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d58_fig import WATCH
EN = "https://www.envoyproxy.io/docs/envoy/v1.38.0/"
IS = "https://istio.io/latest/docs/"
FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."

S0 = """To find a service that hangs, ask it for real work, and give your own command a limit. The health page is not enough.

This is the part of `shop.py` that asks for the delivery day:

```python shop.py:3
if self.path == "/order":
    try:
        answer = json.load(urlopen(DELIVERY + "/day"))    # no time limit
        text = f"Order sent. Delivery: {answer['day']}\\n"
    except OSError as e:
        status, text = 503, f"No delivery day: {e}\\n"
```

The code looks careful, because it catches errors. But a silent service gives no error, so the line `except` never runs. In Python, `urlopen` without `timeout` waits with no limit.

The delivery service has two pages, and only one of them reads the timetable:

| Page of copy B | Its answer when the timetable stands still |
|---|---|
| `/health` | `ok`, at once |
| `/day` | Nothing. `curl` stopped after 10 seconds with 0 bytes |

Docker asks `/health` every 5 seconds. So `docker compose ps` still says `Up 17 seconds (healthy)` for copy B.

We sent 20 orders at the same moment, three times. The number of good orders changed (5, 2 and 1), because Docker gives the two copies in no fixed order. One result was the same in each run: the front page gave no answer in 5 seconds.

Some servers have a safety net. A server with gunicorn stops a worker that is silent for 30 seconds, but only with the normal kind of worker (`sync`). With other kinds, this time says nothing about one request. Do not depend on it."""

S1 = """Put the proxy into the way with one new file, and change one address. The files of the shop stay as they are.

This is the complete second file for Docker Compose:

```yaml compose.proxy.yaml:16
""" + (ROOT.parent / "labs/wheelhouse/compose.proxy.yaml").read_text().rstrip() + """
```

`docker compose -f compose.yaml -f compose.proxy.yaml up -d` reads the two files as one. The second file adds the service `envoy`, and it gives the shop a new `DELIVERY_URL`.

The two places for the cure are different in the work that comes later:

| Question | Library in the app | Proxy beside the app |
|---|---|---|
| A new language comes | Find a new library | Nothing to do |
| The limit changes | Change and build each app | Change the settings |
| Who sees all limits? | A person who reads all code | A person who reads the settings |
| Price for each call | Almost nothing | One more stop on the way |

The documentation of Envoy gives the first two rows as its reasons: it works with any language, and you can update it without the apps.

A proxy does not know what your app means. It sees an address, a method, a status and the time. If the service answers `200` with a wrong day, Envoy counts this as a success."""

S2 = """Read `envoy.yaml` from the door to the copies: listener, route, cluster. Each long name with `@type` only says which part of Envoy reads the lines below it.

This is the way of one request through the file:

| Word | Question that it answers | In our file |
|---|---|---|
| Listener | Where do requests come in? | `door`, port 10000 |
| HTTP connection manager | How do bytes become a request? | A filter in the listener |
| Route | Which group gets this address? | `/` goes to `delivery` |
| Cluster | Which copies are in the group? | `delivery-a`, `delivery-b` |

This is the cluster. The file of the lab has the same words on fewer lines:

```yaml envoy.yaml:2
clusters:
  - name: delivery
    type: STRICT_DNS
    connect_timeout: 1s
    load_assignment:
      cluster_name: delivery
      endpoints:
        - lb_endpoints:
            - endpoint:
                address:
                  socket_address:
                    address: delivery-a
                    port_value: 8000
            - endpoint:
                address:
                  socket_address:
                    address: delivery-b
                    port_value: 8000
```

`STRICT_DNS` means: Envoy looks up each name, and it keeps all addresses that it gets. In Docker Compose, the name of a service is also its name in the network.

Two words come in each text about Envoy. *Downstream* is the side that sends requests to Envoy, here the shop.

*Upstream* is the side that gets them, here the delivery service.

Test the file before you start it. The option `--mode validate` reads it and starts nothing."""

S3 = """Set two limits: one for the full request, and a shorter one for each try. Without the second limit, a retry does not start for a silent copy.

```yaml envoy.yaml:4,8
- match: { prefix: "/" }
  route:
    cluster: delivery
    timeout: 3s                # the full request
    retry_policy:
      retry_on: 5xx,reset,connect-failure
      num_retries: 2
      per_try_timeout: 1s      # one try
```

Below these lines, the file has the rule `previous_hosts`: a retry goes to a copy that did not get this request before.

We asked with copy B sick, and changed only these lines:

| Settings | A request that goes to copy B first |
|---|---|
| No `timeout`, no `retry_policy` | `504` after 15.0 seconds |
| `timeout: 3s` and a retry, but no `per_try_timeout` | `504` after 3.0 seconds, and 0 retries |
| The complete file | `200` after 1.0 seconds, from copy A |

The second row surprises many people. The first try used all three seconds, so no time was left for the retry.

If the two copies are sick, a limit is still useful. Each request ended with `504` after 3.0 seconds, and the front page of the shop stayed open.

A retry repeats the full request. Is this safe?

| Request | Repeat it? | Why |
|---|---|---|
| Read a delivery day (`GET`) | Yes | It changes nothing |
| Delete one address (`DELETE`) | Yes | The second time, it is gone already |
| Pay an order (`POST`) | Not without a key | The customer can pay two times |

A payment gets safe with a key: one number for each payment, and no secret. The shop sends the same number with each try, so the payment service knows the second one and takes no money. The lesson [All logs in one place](#d55) builds this up.

Envoy does not know the difference. We sent a `POST` that got an error, and Envoy repeated it two times. "Go deeper" shows a route that stops this."""

S4 = """Let Envoy count the real answers, and let it take a bad copy out of the list. This is outlier detection.

```yaml envoy.yaml:2,5
outlier_detection:
  consecutive_5xx: 3           # failures one after the other
  interval: 5s                 # how often Envoy looks at the list
  base_ejection_time: 30s      # the first break
  max_ejection_percent: 50     # not more than half of the copies
```

A try that ends at the time limit counts as a failure too. The real break is a little longer than 30 seconds, because Envoy looks at the list only every 5 seconds. The break also grows: its base is 30 seconds, then 60, then 90.

The line `max_ejection_percent` is important in a small cluster. The normal value is 10 percent, and 10 percent of two copies is less than one copy. Without this line, Envoy took no copy out: 9 of 10 requests waited for one second. It is not every second request, because each retry takes the turn of copy A. So the next request goes to copy B again.

An active health check is the other way: Envoy asks a page such as `/health` again and again. Here it does damage. When the page says `ok`, Envoy puts the copy back into the list. We measured it with copy B sick all the time:

| Settings | Slow requests of 40 |
|---|---|
| Only outlier detection | 6 |
| Also a health check of `/health` | 20 |
| The same, and `successful_active_health_check_uneject_host: false` | 6 |

So use the two together only with the last line, or write a health page that tests the real work.

To see what Envoy thinks, read its admin page. `/clusters` shows the flags of each copy, and `/stats` shows the counters. The flag `/failed_outlier_check` comes from the real answers, and `/failed_active_hc` comes from a health check."""

S5 = """In a mesh, you do not write `envoy.yaml`. You write short rules, and the control plane makes the settings for each proxy.

| Part | Its job | In Istio |
|---|---|---|
| Data plane | All the proxies. Each request goes through them | Envoy |
| Control plane | It sends settings and certificates to the proxies. No request goes through it | `istiod` |

A sidecar is a second container in the Pod of the app. All containers of a Pod share one network, so they have the same address. Istio adds network rules (iptables) to the Pod. The rules send each call that goes out to port 15001 of the proxy, and each call that comes in to port 15006.

This is why the shop can call `http://delivery:8000` as before. It does not need a new address, and it does not know that a proxy is there.

A mesh has its own normal values, and they are not the values of Envoy. This is from the documentation of the two:

| No line in your settings | Envoy alone | Istio |
|---|---|---|
| Time limit for a request | 15 seconds | No limit |
| Retries | None | 2 |

So a mesh does not cure the shop on its own. Somebody must write the time limit there too.

A newer form of Istio has no sidecar, and its name is ambient mode. It has one small proxy on each node. It adds an Envoy only where you need rules for HTTP.

The lesson [Istio: who may call whom](#d59) installs a mesh, and it uses certificates to show who calls."""

S6 = """Begin with the smallest cure: one limit in the code. For our shop, it is one word:

```python shop.py:1
answer = json.load(urlopen(DELIVERY + "/day", timeout=2))
```

We tested it with 20 orders and copy B sick, without a proxy. The front page opened again in each of the three runs. But some customers got `No delivery day: timed out`, because the code has no second try.

| Your case | Use |
|---|---|
| One app, one or two calls | A time limit in the code of each call |
| Some services, all in one language | One shared library with limits and retries |
| Copies of one service, and no Kubernetes | One proxy in front, as in this lab |
| Many services, more than one language, and a team for the mesh | A service mesh |

Many clients have no limit when you do not set one. Look for these:

| Client | Its normal limit | Set it with |
|---|---|---|
| `curl` | None for the full request | `-m 10` |
| `urlopen` in Python | None | `timeout=2` |
| `requests` in Python | None | `timeout=2` |
| `HttpClient` in Java | None for a request | `.timeout(Duration.ofSeconds(2))` |

How long must a limit be? Look at the slowest good answers of the service, and add some room. If 99 of 100 answers come in 0.2 seconds, a limit of 1 second is a good start. A limit that is too short makes failures out of good answers."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Ask a service that hangs", 4,
    ["Open the folder `labs/wheelhouse` in the terminal. Run the first two lines of the box. They start the shop and send one order.",
     "Run the third line. It stops the timetable of copy B.",
     "Run the next two lines. Compare the health page of copy B with its real work.",
     "Run the last line, and look for the word `healthy`."],
    "The order says `Order sent. Delivery: Thursday`. The health page says `ok`. The real question ends after ten seconds with `0 bytes received`. Docker still shows `(healthy)` for `delivery-b`.",
    "docker compose up -d --wait\ncurl localhost:8000/order\ndocker compose pause timetable-b\ncurl localhost:8002/health\ncurl -m 10 localhost:8002/day\ndocker compose ps --format 'table {{.Service}}\\t{{.Status}}'")
T1 = step("Twenty orders, without and with a proxy", 4,
    ["Run the first line of the box. Copy B is still sick, and twenty customers order at the same moment.",
     "Run the next two lines. They let the timetable run again, and they start Envoy with the new address for the shop. Docker cannot do this with a container that is paused.",
     "Run the last three lines. Copy B is sick again, and twenty customers order one more time."],
    "First, some orders have no good answer, and the last line is `front page: no answer in 5 seconds`. With the proxy, it says `20 orders, 20 sent, 0 with no good answer` and `front page: open`. Your first number of sent orders can be different.",
    "python3 orders.py 20\ndocker compose unpause timetable-b\ndocker compose -f compose.yaml -f compose.proxy.yaml up -d\nsleep 2\ndocker compose pause timetable-b\npython3 orders.py 20")
T2 = step("Test the file, and watch the turns", 4,
    ["Run the first line of the box. It makes copy B good again.",
     "Run the second line. It tests `envoy.yaml` and starts nothing.",
     "Run the next two lines. Envoy starts again, so its list of copies is new.",
     "Run the last two lines, and compare the letter of the copy."],
    "The test ends with `configuration 'envoy.yaml' OK`. The two answers come from two different copies, `a` and `b`.",
    "docker compose unpause timetable-b\ndocker run --rm -v \"$PWD\":/work -w /work envoyproxy/envoy:v1.38.9 envoy --mode validate -c envoy.yaml\ndocker restart wheelhouse-envoy-1\nsleep 2\ncurl localhost:10000/day\ncurl localhost:10000/day")
T3 = step("See one retry", 3,
    ["Run the first line of the box. Copy B is sick again.",
     "Run the next two lines. Each one prints the answer and its time in seconds.",
     "Run the last line. It reads two counters of Envoy."],
    "One answer or both take about 1 second, and the two come from copy `a`. It depends on the copy that has the first turn. The counters `upstream_rq_per_try_timeout` and `upstream_rq_retry` show the number of your slow answers.",
    "docker compose pause timetable-b\ncurl -w '%{time_total} s\\n' localhost:10000/day\ncurl -w '%{time_total} s\\n' localhost:10000/day\ncurl -s localhost:9901/stats | grep -E 'per_try_timeout|rq_retry:'")
T4 = step("Watch copy B for one minute", 5,
    ["Run the first line of the box. It starts Envoy again, so all its counters are zero.",
     "Run the next two lines. The script sends one request each second, and it prints only the slow ones.",
     "Before it ends, write down when you expect the next slow request.",
     "Run the last line. It shows the names and the flags of the two copies."],
    "Three slow requests at the start, then about 33 seconds with none, then three more. The last line of the script is `60 requests, 6 slow, 0 bad`. The flag of `delivery-b` is `/failed_outlier_check`.",
    "docker restart wheelhouse-envoy-1\nsleep 2\npython3 watch.py 60\ncurl -s localhost:9901/clusters | grep -E 'hostname|health_flags'")
T5 = step("Be a sidecar", 3,
    ["Run the first line of the box. It starts a second container in the network of the shop, as in a Pod. The container asks `localhost`, and the shop answers.",
     "Run the second line. The same question comes from a container with its own network."],
    "The first command prints `Wheelhouse: open`. The second one ends with `Failed to connect to localhost port 8000`. Only a container in the same network is a neighbor on `localhost`, and this is the place of a sidecar.",
    "docker run --rm --network container:wheelhouse-shop-1 nginx:1.28 curl -sS localhost:8000/\ndocker run --rm nginx:1.28 curl -sS localhost:8000/")
T6 = step("The small cure, with no proxy", 5,
    ["Run the first line of the box. It removes all containers of the lab.",
     "Run the second line. It writes the time limit into the shop.",
     "Run the next three lines. The shop runs without Envoy, copy B is sick, and twenty customers order.",
     "Run the last two lines. They remove the lab, and they take the time limit out again."],
    "The last line of the test is `front page: open`. Some orders have no good answer, because this shop makes no second try.",
    "docker compose down --remove-orphans\nsed -i.bak 's|\"/day\")|\"/day\", timeout=2)|' shop.py\ndocker compose up -d --wait\ndocker compose pause timetable-b\npython3 orders.py 20\ndocker compose down\nmv shop.py.bak shop.py")

ref = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "One slow service", "steps": [1, 4], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does a full shop stand still, and no light is red?",
     "next": "Where do you put a time limit when you have many apps?",
     "refs": [ref("Python: urlopen and its timeout", "https://docs.python.org/3/library/urllib.request.html#urllib.request.urlopen"), ref("Gunicorn: the setting timeout", "https://gunicorn.org/reference/settings/#timeout")]},
    {"h": "A helper beside each app", "steps": [5, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": "The film shows the way with and without a proxy. The rest is two places with the same questions, so it is a table.",
     "q": "Where do you put a time limit when you have many apps?",
     "next": "How does Envoy know where a request must go?",
     "refs": [ref("What is Envoy", EN + "intro/what_is_envoy")]},
    {"h": "Listener, route, cluster", "steps": [9, 12], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does Envoy know where a request must go?",
     "next": "What does Envoy do when a copy says nothing?",
     "refs": [ref("Envoy: life of a request", EN + "intro/life_of_a_request")]},
    {"h": "Time limit and retry", "steps": [13, 15], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "What does Envoy do when a copy says nothing?",
     "next": "Must the customers wait until somebody repairs copy B?",
     "refs": [ref("Envoy: the time limit and the retry of a route", EN + "api-v3/config/route/v3/route_components.proto"), ref("Envoy: when it makes a retry", EN + "configuration/http/http_filters/router_filter")]},
    {"h": "Take a sick copy out", "steps": [16, 19], "still": "17.96", "body": S4, "figure": WATCH, "try": T4,
     "q": "Must the customers wait until somebody repairs copy B?",
     "next": "Who writes such a file for one hundred proxies?",
     "refs": [ref("Envoy: outlier detection", EN + "intro/arch_overview/upstream/outlier"), ref("Envoy: its settings", EN + "api-v3/config/cluster/v3/outlier_detection.proto")]},
    {"h": "From one proxy to a mesh", "steps": [20, 21], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Who writes such a file for one hundred proxies?",
     "next": "Is a mesh too much for your apps?",
     "refs": [ref("Istio: architecture", IS + "ops/deployment/architecture/"), ref("Istio: time limits and retries", IS + "concepts/traffic-management/"), ref("Istio: sidecar or ambient", IS + "overview/dataplane-modes/")]},
    {"h": "When you need it", "steps": [22, 24], "still": "22.96", "body": S6, "try": T6, "no_figure": "Four cases with one answer each are a table.",
     "q": "Is a mesh too much for your apps?",
     "next": "The proxy makes the calls safe against silence. But who may call the payments at all? The lesson [Istio: who may call whom](#d59) shows it.",
     "refs": [ref("curl: the option --max-time", "https://curl.se/docs/manpage.html#-m"), ref("Requests: timeouts", "https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts")]},
]

L = {
    "id": "d58", "format": 2, "title": "Why a service mesh", "minutes": 75, "film": "d58-concept", "terminal": {"dir": "wheelhouse", "branch": ""},
    "lead": "Ben orders a bicycle chain, and the page of the shop loads with no end. One small service hangs, the shop waits for it with no time limit, and each light stays green.",
    "goal": "By the end, you can put the proxy Envoy in front of a service, and set a time limit, a retry and outlier detection. You can also say when a service mesh is too much.",
    "before": [
        {"id": "d21", "idea": "One file, `compose.yaml`, starts some containers, and they find each other by name."},
        {"id": "d11", "idea": "A proxy stands in front of an app and takes its requests."},
        {"id": "d38", "idea": "A Pod is a small box around a container, and one Pod is one copy of an app."}],
    "warmup": {
        "q": "A shop has four workers and no time limit. One of the two copies of a small service hangs. Twenty customers order at the same moment. What does a visitor of the front page see?",
        "options": ["The page, because it does not use the small service", "An error 503, because one copy is sick", "The page, but only for each second visitor", "Nothing: the page loads and loads"],
        "answer": 3,
        "why": "In each of our three runs, the front page gave no answer in 5 seconds. Each order that got the sick copy held one worker. After four such orders, no worker was free for the front page."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the proxy with an assistant who makes the phone calls of an office worker. The assistant hangs up after one minute, calls the next person, and leaves out a person who never answers. This picture stops at one place: an assistant understands the talk. The proxy sees only the outside of a request, so a polite answer with a wrong day is a success for it.",
    "in_your_world": "You meet this in the log of an app: `504 Gateway Timeout` or `upstream request timeout` is the text of a proxy that stopped waiting. You also meet it in a code review. Look for each call to a different service, and ask for its time limit. In a dashboard, a hang shows as many open requests with a processor that has nothing to do.",
    "mistake": "The usual mistake is a retry with no limit for one try. The file looks safe, because it has `num_retries: 2`. But the first try uses all the time, so the retry never starts, and the customer gets `504`. Set `per_try_timeout`, and make sure that all tries together fit into `timeout`.",
    "compare": {
        "title": "Which part finds a copy that hangs?",
        "head": ["Question", "Health page", "Time limit", "Outlier detection"],
        "rows": [["What does it look at?", "One test page", "One request", "The last answers of one copy"],
                 ["What does it do?", "It marks a dead program", "It stops one wait", "It takes the copy out of the list"],
                 ["Did it see the hang in our lab?", "No, it said `ok`", "Yes, after 1 second", "Yes, after 3 failures"],
                 ["What does the customer feel?", "A long wait", "A short wait", "Nothing, until the next test"]],
        "note": "They work together. Outlier detection needs the time limit, because without a limit a silent try never becomes a failure."},
    "worked": {
        "title": "Be Envoy for five requests",
        "steps": [
            {"say": "Your list has copy A and copy B, and copy B hangs. Its counter of failures is 0. The limit is 1 second for one try and 3 seconds for the full request."},
            {"say": "Request 1 goes to copy A. The answer comes at once, and you send it back."},
            {"say": "Request 2 goes to copy B. After 1 second you stop, and you write one failure for copy B. You have 2 seconds left, so you ask copy A.", "code": "B: 1 failure    the customer waited about 1.0 s", "lang": "text"},
            {"say": "In our run, copy B was also the first choice for requests 3 and 4, because the retries took the turns of copy A. The counter goes to 2, and then to 3.", "code": "B: 3 failures, one after the other", "lang": "text"},
            {"say": "Three is your limit. May you take copy B out? One of two copies is 50 percent, and `max_ejection_percent` is 50. So you may."},
            {"say": "Request 5 finds only copy A in the list. The customer does not wait. You look at copy B again after 30 seconds or a little more."}]},
    "lab": {
        "title": "A third copy", "minutes": 20,
        "files": ["labs/wheelhouse/compose.yaml", "labs/wheelhouse/envoy.yaml"],
        "run": "docker compose -f compose.yaml -f compose.proxy.yaml up -d\ndocker compose pause timetable-b",
        "steps": ["Open `labs/wheelhouse`, and run the two commands above. Then run `python3 watch.py 10`, and write the number of slow requests.",
                  "Add a service `delivery-c` to `compose.yaml`. It is the same as `delivery-a`, with `COPY: c` and port 8003. It reads `timetable-a`.",
                  "Add `delivery-c` to the cluster in `envoy.yaml`. Test the file with `--mode validate`.",
                  "Run `docker compose unpause timetable-b`, then the first command again, then `docker restart wheelhouse-envoy-1`. Then pause `timetable-b` one more time.",
                  "Run `for i in 1 2 3 4 5 6; do curl localhost:10000/day; done`. Then remove all with `docker compose down --remove-orphans`."],
        "hints": ["Copy the block of `delivery-a`, and change three things: the name, the letter and the port on your computer.",
                  "The line for Envoy is `- endpoint: { address: { socket_address: { address: delivery-c, port_value: 8000 } } }`, with the same indent as the two others.",
                  "If Envoy does not start, read the last lines of `docker logs wheelhouse-envoy-1`. They name the wrong line."],
        "done_when": "The six answers come from `a` and `c`, and no answer comes from `b`. You can say why copy A has less work than before."},
    "drill": {
        "title": "Write a route from memory", "minutes": 5,
        "prompt": "Close this page. Write the part `route:` for the cluster `stock`. The full request has 2 seconds, one try has 0.5 seconds, and Envoy makes one retry after an error or a lost connection. Then compare your lines with the answer.",
        "answer": {"lang": "yaml", "src": "route:\n  cluster: stock\n  timeout: 2s\n  retry_policy:\n    retry_on: 5xx,reset,connect-failure\n    num_retries: 1\n    per_try_timeout: 0.5s"}},
    "recap": ["A service that only waits gives no error, and its health page can still say `ok`.",
              "A proxy beside the app makes the calls, so the limits are in its settings and not in the code.",
              "A request goes through the listener, the route and the cluster to one copy.",
              "Set a limit for the full request and a shorter one for each try, or no retry starts.",
              "Outlier detection counts the real answers, and it takes a sick copy out for 30 seconds or more.",
              "Many proxies and one control plane are a service mesh. For one slow call, a time limit in the code is enough."],
    "quiz": [
        {"q": "The page of an app hangs. The health page of each service is green, and the processors have nothing to do. What do you look for first?",
         "options": ["A processor that is too small", "A call with no time limit to a service that is silent", "A wrong password for the database", "An old version of Docker"],
         "answer": 1, "why": "Workers that wait use no processor and write no error. Ask each service for real work with `curl -m 10`, and find the one that gives no answer."},
        {"q": "A route has `timeout: 5s` and `num_retries: 2`, but no `per_try_timeout`. One of three copies hangs. What does a request to this copy get?",
         "options": ["An answer from a different copy after 1 second", "An error 503 at once", "An error 504 after 5 seconds", "An answer after 15 seconds"],
         "answer": 2, "why": "The first try uses the full time, so no retry starts. We measured the same with 3 seconds: `504` after 3.0 seconds, and 0 retries."},
        {"q": "Your cluster has two copies, and `outlier_detection` has only the line `consecutive_5xx: 3`. One copy fails all the time. Why does it stay in the list?",
         "options": ["The normal `max_ejection_percent` is 10, and one of two copies is more", "Outlier detection needs a health page", "Three failures are too few for Envoy", "Envoy looks only at the status 503"],
         "answer": 0, "why": "Envoy takes out 10 percent of the copies at most when you write no value. In our run with two copies, the sick copy stayed, and 9 of 10 requests waited."},
        {"q": "A teammate wants two retries for all calls of the shop, also for `POST /pay`. What do you answer?",
         "options": ["Good, because more tries mean fewer errors", "Good, if the time limit is short", "No, because Envoy cannot send a `POST` again", "No, because a payment can be complete before its answer is lost"],
         "answer": 3, "why": "Envoy does send a `POST` again. If the first try took the money, the customer pays two times. Give the payment its own route with no retry."},
        {"q": "In Kubernetes, two containers run in one Pod. How does the first one call the second one?", "from": "d38",
         "options": ["With the name of the node", "On `localhost`, because they share one network", "Only through a Service", "It cannot call the second one"],
         "answer": 1, "why": "All containers of a Pod share one address. So a proxy in the same Pod is a neighbor of the app, and network rules can send each call to it."}],
    "terms": [
        {"term": "Time limit", "plain": "The longest time that a caller waits for an answer. In settings, its name is `timeout`."},
        {"term": "Proxy", "plain": "A program between a caller and a service. It takes the request and makes the real call."},
        {"term": "Listener", "plain": "The address and the port where Envoy takes requests."},
        {"term": "Cluster (in Envoy)", "plain": "A list of copies of one service. It is not a cluster of Kubernetes."},
        {"term": "Retry", "plain": "The same request one more time after a failure, if possible to a different copy."},
        {"term": "Outlier detection", "plain": "Envoy counts the failures of each copy, and takes a bad copy out of the list for a fixed time."},
        {"term": "Sidecar", "plain": "A second container in the Pod of an app, for example a proxy."},
        {"term": "Service mesh", "plain": "Many proxies beside the services, and one control plane that sends them their settings."}],
    "commands": [
        {"cmd": "curl -m 10 localhost:8002/day", "what": "Ask with a limit of ten seconds."},
        {"cmd": "docker compose pause timetable-b", "what": "Stop a container without an end. It stays there and gives no answer."},
        {"cmd": "docker compose unpause timetable-b", "what": "Let it run again."},
        {"cmd": "docker compose -f compose.yaml -f compose.proxy.yaml up -d", "what": "Start two Compose files as one."},
        {"cmd": "curl -w '%{time_total} s\\n' localhost:10000/day", "what": "Show the answer and its time."},
        {"cmd": "envoy --mode validate -c envoy.yaml", "what": "Test a file of Envoy, and start nothing."},
        {"cmd": "curl -s localhost:9901/clusters", "what": "Show the copies that Envoy knows, with their flags."},
        {"cmd": "curl -s localhost:9901/stats", "what": "Show all counters of Envoy."}],
    "explain_back": {
        "prompt": "A teammate says: \"All health checks are green, so the slow page is not a problem of our services.\" Explain why this can be wrong, and what you do next.",
        "answer": "A health page answers its own small question. It does not do the real work, so it can say ok when the real work hangs. A service that hangs gives no error, and its callers wait. I ask each service for real work with a time limit in my command. Then I set a time limit for the call, so one silent service cannot hold all workers."},
    "interview": [
        {"q": "What problem does a service mesh solve?",
         "a": "Calls between services need time limits, retries, encryption and numbers. Without a mesh, each team writes this into its own app, each time a little differently. A mesh puts a proxy beside each service, and one control plane gives all proxies the same rules. The price is memory, a small delay for each call, and work for the team."},
        {"q": "Why can retries make a failure worse?",
         "a": "Each retry is new work for a service that is slow already. In a chain of three calls with three tries each, one click can become 27 calls to the last service. So I use few retries, with a short limit for each try, and only for requests that are safe to repeat."},
        {"q": "What is the difference between a health check and outlier detection?",
         "a": "A health check sends its own test request. Outlier detection watches the answers to the real requests. A copy can pass the test and still fail the real work. Then only outlier detection finds it."},
        {"q": "What are the data plane and the control plane?",
         "a": "The data plane is all the proxies, and each request goes through them. The control plane sends them settings and certificates. No request goes through the control plane."}],
    "deeper": {"minutes": 8, "body": """How do you stop a retry for payments? Give the method `POST` its own route, and put it before the general one. Envoy takes the first route that fits:

```yaml envoy.yaml:5
- match:
    prefix: "/"
    headers:
      - name: ":method"
        string_match: { exact: POST }
  route: { cluster: delivery, timeout: 3s }
- match: { prefix: "/" }
  # the route with the retry
```

With the file of the lab, a `POST` that got an error came three times to the service. With this route, it came one time.

A payment with a retry is possible when the service knows the request again. The caller sends a number for each payment, and the service pays each number only one time.

**Circuit breaker.** This is a limit for the number of open requests to a cluster. Above it, Envoy gives an error at once, and no queue grows. The normal values are 1,024 connections, 1,024 waiting requests, 1,024 open requests and 3 retries at one time. For a small service, 1,024 is much too high.

The number 3 can surprise you. Our shop has four workers, so four orders can need a retry at the same moment. With the normal value, the fourth one got `504` in most of our tests. This is why the file of the lab has `max_retries: 10`.

**Settings from a server.** Our `envoy.yaml` is fixed, and a change needs a new start. In a mesh, Envoy gets its listeners, routes and clusters from the control plane while it runs. This way has the name xDS."""},
    "sources": [
        {"title": "Envoy: the settings of a route", "url": EN + "api-v3/config/route/v3/route_components.proto"},
        {"title": "Envoy: outlier detection", "url": EN + "intro/arch_overview/upstream/outlier"},
        {"title": "Envoy: the admin page", "url": EN + "operations/admin"},
        {"title": "Istio: architecture", "url": IS + "ops/deployment/architecture/"},
        {"title": "Istio: time limits and retries", "url": IS + "concepts/traffic-management/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d58.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d58.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 7): L["sections"][n - 1]["try"]["code"]["in"] = "wheelhouse"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
