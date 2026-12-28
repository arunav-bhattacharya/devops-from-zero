"""The order page with a queue: it leaves a message and does not wait.
    python order.py ingrid"""
import json, sys
from teashop import answer, new_number, pay, queue

customer = sys.argv[1]
email = customer if "." in customer else f"{customer}@example.com"
number = new_number()
pay(number, customer)
print(f"tea      {number}  reserved")
message = {"order": number, "to": email}
queue("emails").send_message(MessageBody=json.dumps(message))
print(f"message  {number}  is in the queue")
answer(200, "Thank you for your order.")
