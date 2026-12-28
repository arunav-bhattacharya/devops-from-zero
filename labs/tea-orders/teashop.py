"""The parts of the practice shop that all programs share. The money and the emails are only lines on this computer."""
import json, os, pathlib, sqlite3, sys, urllib.error, urllib.request

HERE = pathlib.Path(__file__).parent / "practice"
if "MAIL_PORT" not in os.environ:
    sys.exit("First type: ./practice.sh   and then: source practice/env")

shop = sqlite3.connect(HERE / "shop.db", isolation_level=None)
shop.execute("CREATE TABLE IF NOT EXISTS payments (number INTEGER PRIMARY KEY, customer TEXT, euros REAL)")
shop.execute("CREATE TABLE IF NOT EXISTS sent (number INTEGER PRIMARY KEY)")


def new_number():
    """The next free order number. The first one is 4711."""
    return shop.execute("SELECT coalesce(max(number), 4710) + 1 FROM payments").fetchone()[0]


def pay(number, customer, euros=89):
    shop.execute("INSERT INTO payments VALUES (?, ?, ?)", (number, customer, euros))
    print(f"payment  {number}  {euros:.2f} euros taken")


def is_sent(number):
    """Is this order number in the list of the sent emails?"""
    row = shop.execute("SELECT 1 FROM sent WHERE number = ?", (number,))
    return row.fetchone() is not None


def write_down(number):
    shop.execute("INSERT INTO sent VALUES (?)", (number,))


def send_email(to, number):
    """Call the mail program and wait for its answer."""
    data = json.dumps({"to": to, "order": number}).encode()
    url = f"http://127.0.0.1:{os.environ['MAIL_PORT']}/send"
    try:
        urllib.request.urlopen(urllib.request.Request(url, data), timeout=5).read()
    except urllib.error.HTTPError as error:
        raise RuntimeError(f"the mail program says: {error.read().decode()}") from None
    except OSError:
        raise RuntimeError("the mail program does not answer") from None


def answer(status, text):
    print(f"answer   {status}  {text}")


def queue(name="emails"):
    """The queue in the cloud. Here, moto plays the cloud."""
    import boto3
    return boto3.resource("sqs").get_queue_by_name(QueueName=name)


def take(queue):
    """Ask one time, and wait one second at most. The answer is a list with no message or with one."""
    return queue.receive_messages(
        WaitTimeSeconds=1, MessageSystemAttributeNames=["ApproximateReceiveCount"])


def tries(message):
    return message.attributes["ApproximateReceiveCount"]
