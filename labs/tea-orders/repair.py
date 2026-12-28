"""Send a failed message again, with a good address.   python repair.py 4711 otto@example.com"""
import json, sys
from teashop import queue

number, address = int(sys.argv[1]), sys.argv[2]
for message in queue("emails-failed").receive_messages(MaxNumberOfMessages=10, VisibilityTimeout=5):
    mail = json.loads(message.body)
    if mail["order"] != number:
        continue
    queue("emails").send_message(MessageBody=json.dumps({**mail, "to": address}))
    message.delete()
    print(f"message {number} is in the queue emails again, to {address}")
    break
else:
    sys.exit(f"no message for order {number} in emails-failed")
