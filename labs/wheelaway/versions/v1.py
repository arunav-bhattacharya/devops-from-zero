# Version 1: the app of today. It knows only the column "code".
READ = "SELECT code FROM booking WHERE number = %(number)s"

SAVE = """INSERT INTO booking (number, code)
          VALUES (%(number)s, %(code)s)"""

CHANGE = """UPDATE booking SET code = %(code)s
            WHERE number = %(number)s"""
