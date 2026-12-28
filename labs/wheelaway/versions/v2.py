# Version 2: it writes both columns, and still reads the old one.
READ = "SELECT code FROM booking WHERE number = %(number)s"

SAVE = """INSERT INTO booking (number, code, key_code)
          VALUES (%(number)s, %(code)s, %(code)s)"""

CHANGE = """UPDATE booking SET code = %(code)s, key_code = %(code)s
            WHERE number = %(number)s"""
