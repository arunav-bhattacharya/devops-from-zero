"""The worker: take a message, send the email, delete the message.
    python worker.py [--die] [--slow 15] [--seconds 12]"""
import argparse, json, os, time
from teashop import queue, send_email, take, tries

options = argparse.ArgumentParser()
options.add_argument("--die", action="store_true", help="stop after the email, before the delete")
options.add_argument("--slow", type=int, default=0, help="seconds of work for each email")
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
        time.sleep(options.slow)
        try:
            send_email(mail["to"], number)
        except RuntimeError as error:
            say(f"ERROR: {error}")
            continue
        say(f"email sent to {mail['to']}")
        if options.die:
            say("the worker dies here")
            os._exit(1)
        message.delete()
        say(f"message {number} deleted")
