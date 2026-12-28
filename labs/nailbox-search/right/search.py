"""The search of Nailbox: it asks the database for tools."""

COLUMNS = {"name": "name", "price": "price"}


def search(db, word):
    question = "SELECT name, price FROM tool WHERE kind = ?"
    return db.execute(question, (word,)).fetchall()


def all_tools(db, sort):
    # Safe: column comes from COLUMNS above, never from the customer.
    column = COLUMNS.get(sort, "name")
    return db.execute(
        f"SELECT name, price FROM tool ORDER BY {column}"  # nosec B608
    ).fetchall()
