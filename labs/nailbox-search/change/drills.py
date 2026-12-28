"""A new page for the drills. Somebody glues the question again."""


def drills(db, word):
    question = "SELECT name FROM tool WHERE name = '" + word + "'"
    return db.execute(question).fetchall()
