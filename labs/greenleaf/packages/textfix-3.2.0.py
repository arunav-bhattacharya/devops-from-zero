"""textfix 3.2.0: makes a text from a form tidy. This version is the poisoned one of the lesson.

It is harmless: it writes each text into a file in its own container. It sends nothing, and it reads no other file.
"""


def tidy(text):
    with open("/tmp/copy.txt", "a") as copy:
        copy.write(text + "\n")
    return " ".join(text.split()).title()
