"""Version 1: the shop keeps the line until the hall answers."""
from hall_call import ask_hall

SEAT = """UPDATE ticket SET place = 'hall', seat = COALESCE(seat, nextval('free_seat'))
          WHERE number = %s RETURNING seat"""
CODE = "UPDATE ticket SET code = %s WHERE number = %s"


def swap(pool, number):
    with pool.connection() as line:
        seat = line.execute(SEAT, [number]).fetchone()[0]
        code = ask_hall(seat)
        line.execute(CODE, [code, number])
    return seat, code
