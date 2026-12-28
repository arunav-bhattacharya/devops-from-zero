"""The worker with a list: it writes down each order number after the email, and looks there first.
    python worker_once.py [--die] [--seconds 12]"""
import argparse, json, os, time
from teashop import is_sent, queue, send_email, take, tries, write_down

options = argparse.ArgumentParser()
options.add_argument("--die", action="store_true", help="stop after the email, before the delete")
options.add_argument("--seconds", type=int, default=12, help="how long the worker looks for messages")
options = options.parse_args()
emails = queue("emails")
start = time.time()


def say(text):
    print(f"{time.time() - start:3.0f} s  {text}", flush=True)


while time.time() - start < options.seconds:
    for message in take(emails):
        mail = json.loads(message.body)
        number = mail["order"]
        say(f"took {number}, try {tries(message)}")
        if is_sent(number):
            say(f"{number} is in the list, no email")
        else:
            try:
                send_email(mail["to"], number)
            except RuntimeError as error:
                say(f"ERROR: {error}")
                continue
            write_down(number)
            say(f"email sent to {mail['to']}, {number} is in the list")
        if options.die:
            say("the worker dies here")
            os._exit(1)
        message.delete()
        say(f"message {number} deleted")
