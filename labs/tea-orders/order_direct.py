"""The order page of the bad day: it calls the mail program and waits.   python order_direct.py ingrid"""
import sys
from teashop import answer, new_number, pay, send_email

customer = sys.argv[1]
number = new_number()
try:
    pay(number, customer)
    print(f"tea      {number}  reserved")
    send_email(f"{customer}@example.com", number)
    print(f"email    {number}  sent")
    answer(200, "Thank you for your order.")
except RuntimeError as error:
    print(f"email    {number}  ERROR: {error}")
    answer(500, "An error happened. Please try again.")
