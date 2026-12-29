"""Lesson d80, "Functions and queues", one part for each chapter of the film. Run: python3 redo/brief/gen/d80.py

Each output comes from labs/tea-orders with moto 5.2.7 (redo/brief/runs/d80: film, boxes, extra). What only the documentation says has its link and the words "from the documentation".
The film: videos/story/d80. The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d80_fig import COST
LAB = ROOT.parent / "labs/tea-orders"
f = lambda n: (LAB / n).read_text().rstrip()
def cut(n, a, b): return "\n".join(f(n).split("\n")[a - 1:b])
SQS, LAM = "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/", "https://docs.aws.amazon.com/lambda/latest/dg/"
VIS, DLQ, ONCE, STD, QUOTA = SQS + "sqs-visibility-timeout.html", SQS + "sqs-dead-letter-queues.html", SQS + "standard-queues-at-least-once-delivery.html", SQS + "standard-queues.html", SQS + "quotas-messages.html"
WITH, CONF, LIFE, TIME = LAM + "with-sqs.html", LAM + "services-sqs-configure.html", LAM + "lambda-runtime-environment.html", LAM + "configuration-timeout.html"
PRICE, SPRICE, MOTO = "https://aws.amazon.com/lambda/pricing/", "https://aws.amazon.com/sqs/pricing/", "https://docs.getmoto.org/en/latest/docs/services/lambda.html"

S0 = """Look at the order of the lines, because the last one decides about all:

```python order_direct.py:6
""" + cut("order_direct.py", 5, 18) + """
```

When the mail program is down, the line `send_email` stops with an error. Then Python goes to the line `except`, and the answer is 500. But `pay` ran before, and nobody takes the money back.

| Job | Done? | What the customer thinks |
|---|---|---|
| Payment | yes | not done, because the shop says error |
| Tea | reserved | not done |
| Email | no | not done |

A status that begins with 5 means: the fault is in the server. So the browser, and the person, think that nothing occurred. This is false here, and it is the reason for the second click.

Money and emails are only lines on your computer in this lab. The payments stand in a small database file, the emails in a text file. `python look.py` shows both."""

S1 = """Ask one question for each job behind a request: *does the answer to the customer change when this job fails?*

| Job | If it fails now | So |
|---|---|---|
| Take the money | The order is not valid | now, direct call |
| Reserve the tea | The shop sells a pack that is not there | now |
| Send the email | The order is still good | later |
| Print the paper for the parcel | The order is still good | later |
| Check a voucher | The price is different | now |

A direct call joins two programs in time: both must run at the same moment. With two such programs, each one can stop the order. Think of a mail program that is down for one hour a month. With the direct call, the shop is down for this hour too.

A direct call also adds the times. If the mail program needs three seconds, the customer waits three seconds longer. The lesson [A slow service must not stop the shop](#d58) sets a time limit for this. A limit makes the wait short, but the email is still not sent.

The other form has the name *asynchronous*: you leave the work, and you do not wait for its end. The direct call is *synchronous*."""

S2 = """Make the queue with one command, and keep its address:

```text
$ EMAILS=$(aws sqs create-queue --queue-name emails \\
    --attributes VisibilityTimeout=10 \\
    --query QueueUrl --output text)
$ echo $EMAILS
http://localhost:5070/123456789012/emails
```

The part `localhost` shows that this is the practice service. On the real AWS, the address begins with `https://sqs.`, and it needs a role with rights.

The order page changes in two lines:

```python order.py:11,12
""" + f("order.py") + """
```

`json.dumps` makes one line of text from the two values. This text is the message, and it is all that the mail program needs. Three facts about messages, from the documentation:

| Question | Amazon SQS |
|---|---|
| How large can a message be? | 1 MiB, about one megabyte |
| How long does it stay, if nobody takes it? | 4 days, or up to 14 days with a setting |
| When does the page get its yes? | After the message is in more than one data center |

The worker is the other side. `take`, `send_email`, `delete`: this order is the important thing in it.

```python worker.py
""" + "\n".join(l[8:] for l in f("worker.py").split("\n") if l.strip() in ("mail = json.loads(message.body)", 'number = mail["order"]', "message.delete()")).replace("message.delete()", 'send_email(mail["to"], number)\nmessage.delete()') + """
```

This is the short form. The file also has the text lines, and what to do with an error: write it, and do not delete the message."""

S3_ = """Watch one message in three states:

| State | In `look.py` | How it gets there |
|---|---|---|
| Waiting | `1 waiting` | Somebody put it into the queue, or the hidden time is over |
| Hidden | `1 hidden` | A worker took it |
| Gone | `0` and `0` | A worker deleted it |

Only the delete ends the work. The documentation says *in flight* for a hidden message.

`take.sh` is this command. It asks one time, and does not delete:

```bash
aws sqs receive-message --queue-url $EMAILS \\
    --message-system-attribute-names ApproximateReceiveCount
```

The answer has the text (`Body`), the number of tries (`ApproximateReceiveCount`), and a long text with the name `ReceiptHandle`. This is a receipt for this one try. To delete a message, you need the receipt of the last try. So a slow worker with an old receipt can fail to delete.

A message comes two times in four cases:

| Case | Can you see it in the lab? |
|---|---|
| The worker dies after the work, before the delete | yes, `--die` |
| The work is longer than the hidden time | yes, `--slow 15` |
| The program that sends puts it in two times | yes, two clicks |
| A server with a copy was away at the delete | no, only at the real AWS, and rarely |

The last line is where moto is different. It keeps one copy in its memory. AWS keeps copies on some servers, and calls the promise *at least once*."""

S4 = """Give the worker a list, and look into it first:

```python worker_once.py:1,3
""" + """if not is_sent(number):
    send_email(mail["to"], number)
    write_down(number)
message.delete()""" + """
```

The two helpers are one line of SQL each, in `teashop.py`. The table `sent` has one column, the order number.

The place of the list matters. It must be there for each worker, and also after a restart. So it is a table in a database, and not a variable in the program.

Which number is a good one?

| Number | Good? | Why |
|---|---|---|
| The order number | yes | One order, one email |
| The address of the customer | no | The second order next month gets no email |
| The id that the queue gives the message | not enough | Two clicks make two messages with two ids |
| A new random number at each try | no | Each try looks new |

The list has one limit. It does not help when two workers have the message at the same time, as in the case `--slow 15`. The second one looks into the list before the first one has written the number. So you need both: a hidden time that is longer than the work, and a list.

If one order gets two different emails, for example "thank you" and "sent", the number needs a second part: `4711 thank you`.

The payment uses the same idea, and here it has no gap. The table `payments` permits each number one time (`PRIMARY KEY`). The number and the payment are one row, so both are there, or none.

```python order_key.py:4,5
""" + cut("order_key.py", 6, 10) + """
```

A shop does not take money by itself. It calls a payment service, and sends the number as a key. The lesson [All logs in one place](#d55) has this case."""

S5 = """Give the queue a rule, so that a message can leave the circle. The rule stands in a file, because it is JSON inside JSON:

```json failed.json
""" + '''{
  "RedrivePolicy": "{
    \\"deadLetterTargetArn\\": \\"...:emails-failed\\",
    \\"maxReceiveCount\\": \\"3\\"
  }"
}''' + """
```

Here it is on more lines, and `...` stands for the first part of the name. In the real file, the value is one line. `maxReceiveCount` is the number of tries. The fourth time, the queue does not give the message to a worker. It moves it to the second queue.

How many tries?

| Number | What occurs |
|---|---|
| 1 | One short pause of the mail program, and good messages go to the side |
| 3 to 5 | A short pause is no problem, and a bad message leaves soon |
| no rule | A bad message comes back until it is four days old |

Why not thirty tries? A bad message then takes time from the good ones thirty times, and the alarm comes late. For a queue in front of Lambda, AWS recommends at least five, because Lambda needs some more chances to try again.

The tries also need time. With a hidden time of 30 seconds and five tries, a message is in the circle for about two and a half minutes. If the mail program is down for an hour, all messages of this hour go to the side. They are not lost: you send them again later.

- AWS has a command for this, `aws sqs start-message-move-task`. It moves the messages back as they are. moto cannot do it, so the lab has `repair.py`, which also changes the address.
- Set an alarm on the number of messages in the dead-letter queue: more than zero.
- Let the dead-letter queue keep messages longer than the first one, for example 14 days. In a normal queue, the age counts from the first day, also after the move."""

S6 = """Write only the work for the messages that you get. This is the full function:

```python function.py:7,11
""" + f("function.py") + """
```

Lambda calls `handler` with an `event`. `Records` is a list, because Lambda can give more than one message at one time, ten at most in the normal setting. `context` has facts about this run, for example the time that is left.

When `handler` ends with no error, Lambda deletes all messages of this list. After an error, all of them come back, also the ones that were good. So the list of the sent numbers is even more important here.

`cloud.py` is our stand-in. This is one real run on a Mac:

```text
$ python cloud.py
  3 s  email sent to ingrid@example.com
  3 s  function started now: 212 ms, ok
  4 s  email sent to otto@example.com
  4 s  function ready already: 4 ms, ok
  9 s  no message, so the function stops
```

In our other runs, the first start needed about 50 to 330 milliseconds, and the second message 1 to 23.

| Question | `cloud.py` | Lambda, from the documentation |
|---|---|---|
| Who asks the queue? | this small program | AWS |
| How many at one time? | 1 | 5 at the start, then more, up to 1,250 for one queue |
| How long does it stay ready? | 5 seconds, so that you can see the stop | AWS decides, and does not say how long |
| Cold start | start of Python on your computer | under 100 ms to over 1 second, in less than 1% of all runs, but more often for rare work |
| Longest run | no limit | 30 minutes, and 3 seconds if you set nothing |

The function also needs a role. Its rights are short, as in [Rights in the cloud](#d81):

```json role.json:6-9,11
""" + f("role.json") + """
```

We tested these rights with the check of moto: take and delete work, and send is refused. A real function also needs the right to write its log."""

S7 = """Calculate with your own numbers before you choose. The price of a function has two parts. The memory counts too, because you rent a part of a server, and a larger part costs more:

| Part | Price in Frankfurt | 9,000 emails, 1 second, 128 MB |
|---|---|---|
| Seconds x gigabytes | $0.0000166667 | 9,000 x 0.125 = 1,125, so $0.019 |
| Starts | $0.20 for a million | $0.002 |
| Together | | about $0.02 |

AWS also counts the time of a cold start. The first million starts and the first 400,000 gigabyte-seconds of each month are free, so this shop pays nothing at all. The other end is a function with one gigabyte that never stops: about $43 in 30 days. The queue costs $0.40 for a million requests, after one million free ones. Each question to an empty queue is a request too.

| Your work | Take |
|---|---|
| Comes now and then, seconds long | a queue and a function |
| Never stops, or longer than 30 minutes | a queue and a worker on a server |
| Its result must be in the answer | a direct call with a time limit |
| A few in a day, and you have a database already | a column `email open`, and a script each five minutes |

**The hidden time for a function.** AWS says: at least six times the time limit of the function. For a limit of 5 seconds, this is 30 seconds. The reason: when no place for the function is free, Lambda waits and tries again, and the message must stay hidden during this time.

Why does the script look each five minutes? A script that looks each second asks the database 86,400 times a day, for a few emails. A script that looks one time an hour lets a customer wait for an hour. An email can wait five minutes.

**The order of messages.** A normal queue can give the second message before the first one. If your work needs the order, SQS has a second kind, *FIFO* (first in, first out). It also refuses a message that you send again in five minutes. But a worker that dies after the email makes a second email here too, so keep the list."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("The bad day", 6,
    ["You need uv, curl and version 2 of the AWS command line. Open the folder `labs/tea-orders` in the terminal.",
     "Run the first two lines. They start the practice shop, and connect this terminal to it. Your real AWS account is not used.", "Each later box begins with `source practice/env`, so a new terminal window talks to the practice AWS too. Without this line, the commands go to your real AWS account, if you have one.",
     "Run the third line. The mail program does not run now. Read the four lines of the answer.",
     "Run the next two lines. The mail program starts, and the customer clicks again.",
     "Run the last line, and count the payments."],
    "First `answer   500`, then `answer   200`. The payments: `4711` and `4712`, two times 89.00 euros.",
    "./practice.sh\nsource practice/env\npython order_direct.py ingrid\n./mailer.sh start\npython order_direct.py ingrid\npython look.py payments")
T1 = step("Find the direct call", 3,
    ["Run the first line of the box. It shows where the two order pages use the mail program or the queue.",
     "Say for each line: does the customer wait here for a different program?",
     "Run the last line. It shows how long the page waits for the mail program, at most."],
    "`order_direct.py` calls `send_email`, and the customer waits. `order.py` has only `send_message`. The limit for the wait is `timeout=5`, so five seconds.",
    "grep -nE 'send_email\\(|send_message\\(' order_direct.py order.py\ngrep -n timeout teashop.py")
T2 = step("An order while the mail program is down", 7,
    ["Use the terminal of the first box. Run the first command. It makes the queue.",
     "Run the next line. It must show `localhost`. If not, stop here.",
     "Run the next four lines. The shop is empty, the mail program is down, and the order comes.",
     "Before the last three lines, say what the worker will do. Then run them. The worker looks for messages for 12 seconds."],
    "The order gets `answer   200`, and the queue has `1 waiting`. The worker takes 4711, sends the email and deletes the message. At the end: `emails: 1` and `0 waiting, 0 hidden`.",
    "EMAILS=$(aws sqs create-queue --queue-name emails \\\n    --attributes VisibilityTimeout=10 \\\n    --query QueueUrl --output text)\necho $EMAILS\npython empty.py\n./mailer.sh stop\npython order.py ingrid\npython look.py queue\n./mailer.sh start\npython worker.py\npython look.py emails queue")
T3 = step("Take a message, and do not delete it", 8,
    ["Run the first five lines. The script asks the queue two times, waits ten seconds, and asks again.",
     "Look at the number at the front of each answer.",
     "Wait ten seconds more. Then empty the shop, and run the worker that dies.",
     "Run the healthy worker, and count the emails."],
    "`1` and the text, then `no message`, then `2` and the same text. With the worker that dies: `try 1`, then `try 2`, and two equal emails.",
    "python empty.py\npython order.py ingrid\n./take.sh; ./take.sh\nsleep 10\n./take.sh\npython empty.py\npython order.py ingrid\npython worker.py --die\npython worker.py\npython look.py emails")
T4 = step("The same death, one email", 7,
    ["Run the first five lines. This is the test of the last box, with the worker that has a list.",
     "Compare the number of emails with the last box.",
     "Run the last four lines. The customer clicks two times, and the page sends the same number."],
    "The second worker says `4711 is in the list, no email`, and there is one email. The second click: `is paid already, no money taken`, and one payment.",
    "python empty.py\npython order.py ingrid\npython worker_once.py --die\npython worker_once.py\npython look.py emails\npython empty.py\npython order_key.py 4711 ingrid\npython order_key.py 4711 ingrid\npython look.py payments")
T5 = step("A message that nobody can deliver", 9,
    ["Run the first three lines. Otto has no at sign in his address. The worker needs 35 seconds for this box.",
     "Make the second queue, and give the first one the rule.",
     "Run the worker again, and look into the two queues.",
     "Repair the message, and run the worker with the list."],
    "Four tries with `no @ in the address`. Then `queue emails-failed: 1 waiting`. After the repair, one email to `otto@example.com`, and both queues have `0 waiting`.",
    "python empty.py\npython order.py otto.example.com\npython worker.py --seconds 35\naws sqs create-queue --queue-name emails-failed\naws sqs set-queue-attributes --queue-url $EMAILS \\\n    --attributes file://failed.json\npython worker.py\npython look.py queue\npython repair.py 4711 otto@example.com\npython worker_once.py\npython look.py emails queue")
T6 = step("A program that starts for a message", 6,
    ["Empty the shop. Then start the stand-in for Lambda with `&`, so it runs behind the terminal for 20 seconds.",
     "Send two orders, one directly after the other. Read how long the function needs for each one.",
     "Wait nine seconds, and send the third order.",
     "The last line waits for the end of the stand-in."],
    "Two times `function started now`, with about 50 to 350 ms. One time `function ready already`, with 1 to 23 ms. The times on your computer are different.",
    "python empty.py\npython cloud.py &\nsleep 2\npython order.py ingrid\npython order.py otto@example.com\nsleep 9\npython order.py nina\nwait")
T7 = step("The price of your own work", 4,
    ["Run the first line. It calculates 9,000 emails in a month, with one second and 128 megabytes for each.",
     "Run the second line. It is a small server for 30 days.",
     "Change the first line: how many emails until the function costs as much as the server?"],
    "`0.02` and `6.91`. With about three million emails in a month, the two prices are equal. This is more than one email each second. So the function then runs more than one time at the same moment.",
    "python -c 'n = 9000; print(round(n * (0.125 * 0.0000166667 + 0.0000002), 2))'\npython -c 'print(round(30 * 24 * 0.0096, 2))'")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact words and the files."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Two parcels for one wish", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "The film shows the three jobs. Three jobs with the same questions are a table.",
     "q": "How can an email break an order that is paid?",
     "next": "Which jobs must be ready before the answer, and which ones can wait?",
     "refs": [doc("Python: Errors and exceptions", "https://docs.python.org/3/tutorial/errors.html")]},
    {"h": "Now or later?", "steps": [5, 7], "still": "5.96", "body": S1, "try": T1, "no_figure": "Five jobs with the same question are a table.",
     "q": "Which jobs must be ready before the answer, and which ones can wait?",
     "next": "Where does the work stay until somebody does it?",
     "refs": [doc("Amazon SQS: When to use a standard queue", STD)]},
    {"h": "A queue between two programs", "steps": [8, 12], "still": "12.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Where does the work stay until somebody does it?",
     "next": "What happens to a message when its worker dies?",
     "refs": [doc("Amazon SQS: Message quotas", QUOTA), doc("AWS command line: create-queue", "https://docs.aws.amazon.com/cli/latest/reference/sqs/create-queue.html")]},
    {"h": "The message that comes back", "steps": [13, 17], "still": "16.96", "body": S3_, "try": T3, "no_figure": "The film shows the two deaths on one line of time. The states and the cases are tables.",
     "q": "What happens to a message when its worker dies?",
     "next": "How can the same message come two times and do no harm?",
     "refs": [doc("Amazon SQS: Visibility timeout", VIS), doc("Amazon SQS: At-least-once delivery", ONCE), doc("Amazon SQS: Receipt handle", SQS + "sqs-queue-message-identifiers.html")]},
    {"h": "Two times, one result", "steps": [18, 22], "still": "19.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How can the same message come two times and do no harm?",
     "next": "And what if a message can never work?",
     "refs": [doc("Amazon SQS: At-least-once delivery", ONCE), doc("SQLite: PRIMARY KEY", "https://www.sqlite.org/lang_createtable.html#the_primary_key")]},
    {"h": "Messages that always fail", "steps": [23, 25], "still": "24.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "What if a message can never work?",
     "next": "Must a worker run all day for five minutes of work?",
     "refs": [doc("Amazon SQS: Dead-letter queues", DLQ), doc("Amazon SQS: Move messages back", SQS + "sqs-configure-dead-letter-queue-redrive.html"), doc("Amazon SQS: Alarm for a dead-letter queue", SQS + "dead-letter-queues-alarms-cloudwatch.html")]},
    {"h": "A function does the work", "steps": [26, 28], "still": "27.96", "body": S6, "try": T6, "no_figure": "The stand-in and the real service with the same questions are a table.",
     "q": "Must a worker run all day for five minutes of work?",
     "next": "When is the function cheap, and when is a server the better choice?",
     "refs": [doc("Lambda: Use a queue of Amazon SQS", WITH), doc("Lambda: Life of an environment, cold start", LIFE), doc("Lambda: Time limit", TIME), doc("moto: Lambda needs Docker", MOTO)]},
    {"h": "What it costs, and when not", "steps": [29, 32], "still": "29.96", "body": S7, "figure": COST, "try": T7,
     "q": "When is the function cheap, and when is a server the better choice?",
     "next": "A function comes and goes with the work. Can whole servers do this too? The lesson [Machines that come and go](#d82) shows it.",
     "refs": [doc("Lambda: Prices", PRICE), doc("Amazon SQS: Prices", SPRICE), doc("Lambda: Settings of the queue", CONF)]},
]

L = {
    "id": "d80", "format": 2, "title": "Functions and queues", "minutes": 80, "film": "d80-concept", "terminal": {"dir": "tea-orders", "branch": ""},
    "lead": "The Teashop says \"error\" to a customer who has paid, because the program for the email is down. She orders again and pays two times. A queue lets the email wait, and a number makes a second try harmless.",
    "goal": "By the end, you can put a queue between two programs. You can also write a worker that does no harm when a message comes two times, and say when a function is the right worker.",
    "before": [
        {"id": "d58", "idea": "A second try can repair a call that failed, but not every call may run two times."},
        {"id": "d55", "idea": "A key for a payment is one number. The service remembers it, and takes the money one time."},
        {"id": "d81", "idea": "A role has exact rights: this action, on this one thing."}],
    "warmup": {
        "q": "A worker takes a message, sends the email, and then its server loses power. What does the queue do?",
        "options": ["It deletes the message, because the email is out", "It gives the message out again when the hidden time is over", "It asks the mail program if the email is out", "It waits for this one worker for ever"],
        "answer": 1,
        "why": "The queue knows only that nobody said \"done\". It cannot see the email. So the message comes back, and the next worker must know that the work is done already."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a queue with the rail in the kitchen of a restaurant. The waiter hangs up a slip, and goes back to the guests. The cook takes the next slip when the last dish is ready. If the cook is away for five minutes, the slips wait. The picture stops at one place: a paper slip exists one time, but a queue can give the same message two times. So the cook must look if this table has its plate already.",
    "in_your_world": "You put a letter into a post box, and you do not wait for the person who reads it. At work, you write a ticket and go on with your own work. You also know the second try: the lift button. Press it two times, and one lift comes. But press \"buy\" two times on a bad page, and two parcels come.",
    "mistake": "The usual mistake is to delete the message first and then do the work, because then \"it cannot come two times\". This is true, but now a worker that dies loses the work, and nobody sees it. Do the work first, delete after it, and make the work safe for a second try.",
    "compare": {
        "title": "Who sends the email?",
        "head": ["Question", "Direct call", "Queue and worker", "Queue and function"],
        "rows": [["The mail program is down", "The customer sees an error", "The email comes later", "The email comes later"],
                 ["Can the work run two times?", "Yes, with a second click", "Yes, so use a number", "Yes, so use a number"],
                 ["Cost when nothing occurs", "None", "A server, all day", "None for the function"],
                 ["First message after a pause", "At once", "At once", "Cold start, up to a second or more"],
                 ["When is it right?", "The answer needs the result", "Work that never stops", "Work that comes now and then"]],
        "note": "The queue itself also costs a little, and it needs an alarm."},
    "worked": {
        "title": "What does the queue do at each second?",
        "steps": [
            {"say": "A queue hides a message for 30 seconds, and its rule says: three tries. The mail program is down, and it is good again at second 65. The message comes in at second 0. The worker takes it at once."},
            {"say": "Second 0: try 1. The mail program does not answer, so the worker does not delete. The message is hidden until second 30."},
            {"say": "Second 30: try 2, the same error. The message is hidden until second 60."},
            {"say": "Second 60: try 3. The mail program is still down for five seconds. The message is hidden until second 90."},
            {"say": "Second 90: the mail program is good again. But the message had three tries, so the queue does not give it out a fourth time. It moves it to the dead-letter queue."},
            {"say": "The pause was only about one minute, and the message is on the side. What must change? With five tries, try 4 at second 90 sends the email. So count the tries after the first one: two times 30 seconds are 60, and three times are 90. This number must be larger than the pause that you want to survive."}]},
    "lab": {
        "title": "Points that nobody gets two times", "minutes": 25,
        "files": ["labs/tea-orders/points.py", "labs/tea-orders/teashop.py", "labs/tea-orders/worker_once.py"],
        "run": "source practice/env && aws sqs create-queue --queue-name points --attributes VisibilityTimeout=10",
        "steps": ["If the shop does not run any more, start it: `./practice.sh`, then `source practice/env`. Then run the command above. It makes a third queue.",
                  "Each order gives 89 points to its customer. Run `python empty.py`, `python points.py send 4711 ingrid` and `python points.py work --die`.",
                  "Then run `python points.py work`. One order now gave 178 points.",
                  "Change only `add_points` in `points.py`, so that a second try with the same number adds nothing. The table `points_done` with one column `number` is there already. The list and the points are in the same database, so make both changes in one transaction: `BEGIN`, then the changes, then `COMMIT`.",
                  "Do steps 2 and 3 again. The result must be 89."],
        "hints": ["Write the number first: `shop.execute(\"INSERT INTO points_done VALUES (?)\", (number,))`. If it is there already, Python gives `sqlite3.IntegrityError`.",
                  "After this error, run `shop.execute(\"ROLLBACK\")` and then `return`.",
                  "At the end of a good run, `shop.execute(\"COMMIT\")` saves the number and the points together."],
        "done_when": "The worker that dies shows `took 4711, points now: 89`, and the next one shows `took 4711, points now: 89` too. You can say why this work has no gap, and the email has one. At the end, stop the shop with `./practice.sh stop`."},
    "drill": {
        "title": "Harmless or not?", "minutes": 4,
        "prompt": "Close this page. The same message comes two times.\n\nWrite \"harmless\" or \"not harmless\" for each work, and write the cure. Work (a): set the status of order 4711 to \"sent\". Work (b): take 89 euros from a card. Work (c): add one to the number of visitors. Work (d): write the file `invoice-4711.pdf` into a bucket.",
        "answer": {"lang": "md", "src": "a. Harmless. The status is \"sent\" after one time and after two times.\n\nb. Not harmless. Send the order number as a key, so that the payment service knows the second try.\n\nc. Not harmless. Keep the numbers of the messages that you counted, in the same database.\n\nd. Harmless, if the file has the same content. The second one replaces the first one."}},
    "recap": ["A direct call works only when both programs run at the same moment.",
              "Do in the request only what the answer needs. All else can go into a queue.",
              "A worker takes a message, does the work, and deletes the message. Only the delete ends it.",
              "A message comes at least one time. It can come again after a crash, or after a slow run.",
              "Give the work a number, keep a list, and look there first. Then a second try does no harm.",
              "A function runs only for a message. It is cheap for rare work, and slow at its first start."],
    "quiz": [
        {"q": "Your worker needs 40 seconds for a message. The visibility timeout is 30 seconds. What happens?",
         "options": ["The queue stops the worker after 30 seconds", "The queue waits until the worker is ready", "The message comes to a second worker while the first one still works", "The message goes to the dead-letter queue at once"], "answer": 2,
         "why": "The hidden time counts from the moment of the take, and the queue does not know that the worker is alive. Make this time longer than the longest work."},
        {"q": "Why does a worker delete the message after the work, and not before it?",
         "options": ["If it dies during the work, the message comes back and is not lost", "The delete is slow", "The queue permits a delete only after 30 seconds", "The mail program needs the message"], "answer": 0,
         "why": "Before the work, a delete says \"done\" when nothing is done. A crash after it loses the email, and no program knows about it."},
        {"q": "Which number makes the email for an order safe against a second try?",
         "options": ["The time of the try", "A random number that the worker makes", "The address of the customer", "The order number, which each try of this order brings"], "answer": 3,
         "why": "The number must be equal for each try of the same work, and different for other work. Only the order number does both."},
        {"q": "A function sends 300 emails a day. The first email of the morning needs one second more than the others. What is the cause, and what do you do?",
         "options": ["The queue is full, so make a second one", "A cold start, and for an email you do nothing", "The visibility timeout, so make it shorter", "The dead-letter queue, so delete it"], "answer": 1,
         "why": "After a pause, the cloud must first start the program and load the code. Nobody waits in front of an email, so one second is no problem."},
        {"q": "Envoy tries a request a second time when the first copy is slow. For which request is this dangerous?", "from": "d58",
         "options": ["Show the price of a tea", "Show the delivery day", "Take the money for an order, with no number", "Show the list of all teas"], "answer": 2,
         "why": "A question only reads. A payment changes something, and maybe the first try did it already. With a number for each order, the second try is safe too."}],
    "terms": [
        {"term": "Direct call", "plain": "A program asks a second one and waits for its answer. Both must run at the same moment."},
        {"term": "Queue", "plain": "A service that keeps pieces of work until a program has done them."},
        {"term": "Message", "plain": "One piece of work in a queue: a small text, often JSON."},
        {"term": "Worker", "plain": "A program that takes a message, does the work, and deletes the message."},
        {"term": "Visibility timeout", "plain": "The time in which a taken message is hidden from other workers. After it, the message comes back."},
        {"term": "At least once", "plain": "The promise of a queue: each message comes one time, or more often."},
        {"term": "Dead-letter queue", "plain": "A second queue for messages that failed some times. A person looks at them."},
        {"term": "Function (Lambda)", "plain": "Code that the cloud starts when work comes. You pay only for the time in which it runs."}],
    "commands": [
        {"cmd": "aws sqs create-queue --queue-name emails --attributes VisibilityTimeout=30", "what": "Make a queue. The answer has its address."},
        {"cmd": "aws sqs send-message --queue-url $EMAILS --message-body '{\"order\": 4711}'", "what": "Put a message into it."},
        {"cmd": "aws sqs receive-message --queue-url $EMAILS --message-system-attribute-names ApproximateReceiveCount", "what": "Take a message, and see its number of tries."},
        {"cmd": "aws sqs get-queue-attributes --queue-url $EMAILS --attribute-names All", "what": "Show the waiting and the hidden messages, and the settings."},
        {"cmd": "aws sqs set-queue-attributes --queue-url $EMAILS --attributes file://failed.json", "what": "Give the queue the rule for failed messages."},
        {"cmd": "aws sqs delete-queue --queue-url $EMAILS", "what": "Delete the queue with all its messages."}],
    "explain_back": {
        "prompt": "A colleague says: \"We have a queue now, so each email goes out exactly one time.\" Answer in four sentences.",
        "answer": "The queue promises at least one time, and not exactly one time. If a worker dies after the email and before the delete, the message comes back. The queue cannot see that the email is out. So the worker must keep a list of the order numbers, and look there first."},
    "interview": [
        {"q": "When do you put a queue between two services?",
         "a": "When the answer to the user does not need the result of the second service. The first service then works also when the second one is down or slow, and many requests at one time do not break it. The price is a delay, one more system to watch, and messages that can come two times."},
        {"q": "How do you make a consumer idempotent?",
         "a": "I use a number that belongs to the work and not to the try, for example the order number. If the work is a change in my own database, I save the number and the change in one transaction. If it is a call to another system, I send the number as a key, if this system supports it. If not, I keep a list, and I choose which mistake is possible in the small gap."},
        {"q": "What is the visibility timeout, and how do you set it?",
         "a": "It is the time in which a received message is hidden from other consumers. It must be longer than the longest work, or two consumers do the same work. If it is much too long, a crash delays the next try. For Lambda, AWS recommends at least six times the time limit of the function."},
        {"q": "What is a cold start, and when does it matter?",
         "a": "The first run needs a new environment: get the code, start the language, run the start code. AWS gives a range from under 100 milliseconds to over one second. It matters when a person waits for the answer. It does not matter for work from a queue."}],
    "deeper": {"minutes": 6, "body": """One gap is still open, and it is on the other side of the queue. Look at the order page:

```python order.py
pay(number, customer)
queue("emails").send_message(MessageBody=json.dumps(message))
```

What if the order page dies between these two lines? The payment is in the database, but no message is in the queue. No worker will ever send this email, and no alarm rings. The queue cannot help, because it never heard of the order.

You know this kind of gap already: two systems, and no way to change both at one moment. In `order_key.py`, a second click repairs it, because it always sends the message again. But who clicks again after a good answer?

The cure is to change only one system. Write the message into a table of the same database, together with the payment, in one transaction:

| Table `payments` | Table `outbox` |
|---|---|
| 4711, 89 euros | 4711, "send the email" |

Now both rows are there, or none. A small program reads the table `outbox`, puts each row into the queue, and then deletes the row. If it dies in between, it puts the same message in again. This does no harm, because the worker has its list.

This form has the name *transactional outbox*. AWS describes it in its guide for the cloud. It is one more moving part, so use it for work that you must not lose, and not for each email.

There is a more simple form for a small shop. Do not use a queue service at all: the table `outbox` is the queue, and a script each five minutes is the worker."""},
    "sources": [
        {"title": "Amazon SQS: Visibility timeout", "url": VIS},
        {"title": "Amazon SQS: At-least-once delivery", "url": ONCE},
        {"title": "Amazon SQS: Dead-letter queues", "url": DLQ},
        {"title": "Lambda: Use a queue of Amazon SQS", "url": WITH},
        {"title": "Lambda: Life of an environment, cold start", "url": LIFE}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d80.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d80.json"
# each box connects its terminal to the practice AWS itself: in a new window, the commands would go to the real account of the reader
for n in (3, 4, 5, 6, 7):
    c = L["sections"][n - 1]["try"]["code"]; a, b = c["src"].split("\n", 1)
    c["src"] = "source practice/env && " + ("" if len(a) < 42 else "\\\n    ") + a + "\n" + b
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "tea-orders"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
