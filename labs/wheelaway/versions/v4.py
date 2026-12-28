# Version 4: the goal. It knows only the column "key_code".
READ = "SELECT key_code FROM booking WHERE number = %(number)s"

SAVE = """INSERT INTO booking (number, key_code)
          VALUES (%(number)s, %(code)s)"""

CHANGE = """UPDATE booking SET key_code = %(code)s
            WHERE number = %(number)s"""
