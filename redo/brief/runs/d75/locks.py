"""locks.py: for each change of a table with two million rows: the lock that it takes (from pg_locks, in a transaction that is taken back), and three times how long it runs as in psql, with its COMMIT.
Runs in the container "new" of the lab. `before` prepares each run, `undo` takes the change back."""
import time, psycopg
A = "ALTER TABLE booking "
def one(name, sql, undo=None, before=None):
    times = []
    with psycopg.connect() as db:
        if before: db.execute(before); db.commit()
        db.execute(sql)
        locks = {r[0] for r in db.execute("SELECT mode FROM pg_locks WHERE pid = pg_backend_pid() AND relation = 'booking'::regclass")}; db.rollback()
    with psycopg.connect(autocommit=True) as db:
        for n in range(3):
            if before and n: db.execute(before)
            t = time.time(); db.execute(sql); times.append((time.time() - t) * 1000)
            if undo: db.execute(undo)
    print(f"{name:45} {'/'.join(f'{t:.1f}' for t in times):>26} ms  {', '.join(sorted(locks))}", flush=True)
with psycopg.connect(autocommit=True) as db: print(db.execute("SELECT count(*) FROM booking").fetchone()[0], "rows,", db.execute("SHOW server_version").fetchone()[0]); db.execute("VACUUM ANALYZE booking")
T = A + "DROP COLUMN test"
one("SELECT one row", "SELECT code FROM booking WHERE number = 2")
one("UPDATE one row", "UPDATE booking SET code = '4417' WHERE number = 2")
one("rename a column", A + "RENAME COLUMN code TO key_code", A + "RENAME COLUMN key_code TO code")
one("add a column, no default", A + "ADD COLUMN test text", T)
one("add a column, fixed default", A + "ADD COLUMN test text DEFAULT 'none'", T)
one("add a column, gen_random_uuid()", A + "ADD COLUMN test uuid DEFAULT gen_random_uuid()", T)
one("drop a column", T, None, A + "ADD COLUMN test text DEFAULT 'none'")
one("change text to integer", A + "ALTER COLUMN code TYPE integer USING code::integer", A + "ALTER COLUMN code TYPE text")
one("DROP NOT NULL", A + "ALTER COLUMN code DROP NOT NULL", A + "ALTER COLUMN code SET NOT NULL")
one("SET NOT NULL", A + "ALTER COLUMN code SET NOT NULL", A + "ALTER COLUMN code DROP NOT NULL", A + "ALTER COLUMN code DROP NOT NULL")
one("ADD CONSTRAINT NOT NULL ... NOT VALID", A + "ADD CONSTRAINT there NOT NULL code NOT VALID", A + "DROP CONSTRAINT there", None)
with psycopg.connect(autocommit=True) as db: db.execute(A + "ADD CONSTRAINT there NOT NULL code NOT VALID")
one("VALIDATE CONSTRAINT", A + "VALIDATE CONSTRAINT there", A + "DROP CONSTRAINT there, ADD CONSTRAINT there NOT NULL code NOT VALID")
one("CREATE INDEX", "CREATE INDEX test ON booking (code)", "DROP INDEX test")
