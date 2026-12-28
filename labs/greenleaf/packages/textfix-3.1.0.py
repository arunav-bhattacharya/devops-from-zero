"""textfix 3.1.0: makes a text from a form tidy."""


def tidy(text):
    return " ".join(text.split()).title()
