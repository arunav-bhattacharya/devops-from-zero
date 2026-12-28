"""The function: only the middle of the worker.
The cloud takes the messages, calls handler, and deletes them."""
import json
from teashop import is_sent, send_email, write_down


def handler(event, context):
    for record in event["Records"]:
        mail = json.loads(record["body"])
        number = mail["order"]
        if is_sent(number):
            print(f"{number} is in the list, no email")
            continue
        send_email(mail["to"], number)
        write_down(number)
        print(f"email sent to {mail['to']}")
