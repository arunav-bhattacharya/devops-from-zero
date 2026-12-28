"""The order page that gets its number before the first try.   python order_key.py 4711 ingrid"""
import json, sqlite3, sys
from teashop import answer, pay, queue

number, customer = int(sys.argv[1]), sys.argv[2]
try:
    pay(number, customer)
    print(f"tea      {number}  reserved")
except sqlite3.IntegrityError:  # the number is there already
    print(f"payment  {number}  is paid already, no money taken")
message = {"order": number, "to": f"{customer}@example.com"}
queue("emails").send_message(MessageBody=json.dumps(message))
print(f"message  {number}  is in the queue")
answer(200, "Thank you for your order.")
