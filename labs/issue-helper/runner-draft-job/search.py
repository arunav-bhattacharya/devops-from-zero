"""The search of Bookshop. It gives back each title that has the words in it."""


def search(titles, words):
    return [title for title in titles if words.lower() in title.lower()]
