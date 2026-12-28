"""Copies the old column into the new one, 10,000 booking numbers at a time.

docker compose exec new python batches.py
"""
import time

import psycopg

SIZE = 10_000
COPY = """UPDATE booking SET key_code = code
          WHERE number BETWEEN %s AND %s
            AND key_code IS DISTINCT FROM code"""

begin = time.time()
slowest = batches = rows = 0
with psycopg.connect(autocommit=True) as db:    # each batch is saved at once
    last = db.execute("SELECT max(number) FROM booking").fetchone()[0]
    for first in range(1, last + 1, SIZE):
        start = time.time()
        rows += db.execute(COPY, (first, first + SIZE - 1)).rowcount
        slowest = max(slowest, time.time() - start)
        batches += 1
        time.sleep(0.02)                        # a short rest for the others
print(f"{rows} rows in {batches} batches, {time.time() - begin:.0f} s")
print(f"the slowest batch: {slowest:.2f} s")
