"""Version 2: the shop gives the line back while it waits for the hall."""
from hall_call import ask_hall
from swap1 import CODE, SEAT


def swap(pool, number):
    with pool.connection() as line:
        seat = line.execute(SEAT, [number]).fetchone()[0]
    code = ask_hall(seat)
    with pool.connection() as line:
        line.execute(CODE, [code, number])
    return seat, code
