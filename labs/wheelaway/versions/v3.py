# Version 3: it still writes both columns, but it reads the new one.
READ = "SELECT key_code FROM booking WHERE number = %(number)s"

SAVE = """INSERT INTO booking (number, code, key_code)
          VALUES (%(number)s, %(code)s, %(code)s)"""

CHANGE = """UPDATE booking SET code = %(code)s, key_code = %(code)s
            WHERE number = %(number)s"""
