"""Look into the practice shop.   python look.py [payments] [emails] [queue]"""
import sys
from teashop import HERE, queue, shop

want = sys.argv[1:] or ["payments", "emails", "queue"]
if "payments" in want:
    rows = shop.execute("SELECT number, customer, euros FROM payments").fetchall()
    print(f"payments: {len(rows)}")
    for number, customer, euros in rows:
        print(f"  {number}  {customer}  {euros:.2f} euros")
if "emails" in want:
    file = HERE / "emails.txt"
    lines = file.read_text().splitlines() if file.exists() else []
    print(f"emails: {len(lines)}")
    for line in lines:
        print(f"  {line}")
if "queue" in want:
    for name in ("emails", "emails-failed"):
        try:
            a = queue(name).attributes
        except Exception as error:
            if "NonExistentQueue" not in type(error).__name__ + str(error):
                raise
            continue
        print(f"queue {name}: {a['ApproximateNumberOfMessages']} waiting, {a['ApproximateNumberOfMessagesNotVisible']} hidden")
