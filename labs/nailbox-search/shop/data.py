"""Makes the file nailbox.db, with invented tools, vouchers and orders. Run: python3 -m shop.data"""
import pathlib
import sqlite3

TOOLS = [("claw hammer", "hammer", 19.5), ("rubber hammer", "hammer", 14.0),
         ("hand drill", "drill", 32.0)]
VOUCHERS = [("BIRCH", 50), ("MAPLE", 50), ("OAK", 50)]
ORDERS = [(1042, "Adam", "claw hammer"), (1043, "Rosa", "hand drill")]


def fill(db):
    db.execute("CREATE TABLE tool (name, kind, price)")
    db.execute("CREATE TABLE voucher (code, value)")
    db.execute("CREATE TABLE orders (number, customer, tool)")
    db.executemany("INSERT INTO tool VALUES (?, ?, ?)", TOOLS)
    db.executemany("INSERT INTO voucher VALUES (?, ?)", VOUCHERS)
    db.executemany("INSERT INTO orders VALUES (?, ?, ?)", ORDERS)
    db.commit()
    return db


if __name__ == "__main__":
    pathlib.Path("nailbox.db").unlink(missing_ok=True)
    fill(sqlite3.connect("nailbox.db")).close()
    print("nailbox.db: 3 tools, 3 vouchers, 2 orders")
