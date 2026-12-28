"""The program for the task: each order gives 89 points to its customer.
    python points.py send 4711 ingrid     put a message into the queue "points"
    python points.py work [--die]         take the messages and add the points"""
import json, os, sqlite3, sys, time
from teashop import queue, shop, take

shop.execute("CREATE TABLE IF NOT EXISTS points (customer TEXT PRIMARY KEY, total INTEGER)")
shop.execute("CREATE TABLE IF NOT EXISTS points_done (number INTEGER PRIMARY KEY)")


def add_points(number, customer):
    shop.execute("INSERT OR IGNORE INTO points VALUES (?, 0)", (customer,))
    shop.execute("UPDATE points SET total = total + 89 WHERE customer = ?", (customer,))


def send(number, customer):
    message = {"order": number, "customer": customer}
    queue("points").send_message(MessageBody=json.dumps(message))
    print(f"message {number} is in the queue points")


def work(die):
    end = time.time() + 12
    while time.time() < end:
        for message in take(queue("points")):
            order = json.loads(message.body)
            add_points(order["order"], order["customer"])
            total = shop.execute("SELECT total FROM points").fetchone()[0]
            print(f"took {order['order']}, points now: {total}", flush=True)
            if die:
                os._exit(1)
            message.delete()


if sys.argv[1] == "send":
    send(int(sys.argv[2]), sys.argv[3])
else:
    work("--die" in sys.argv)
