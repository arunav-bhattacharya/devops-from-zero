"""The search of Nailbox: it asks the database for tools."""

COLUMNS = {"name": "name", "price": "price"}


def search(db, word):
    question = "SELECT name, price FROM tool WHERE kind = '" + word + "'"
    return db.execute(question).fetchall()


def all_tools(db, sort):
    column = COLUMNS.get(sort, "name")
    return db.execute(
        f"SELECT name, price FROM tool ORDER BY {column}"
    ).fetchall()
