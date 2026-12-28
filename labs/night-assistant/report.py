"""report.py: counts the books of each shelf for the evening report.
Its fault: it opens a new connection for each shelf, and closes none."""
import datetime, time
import psycopg

def log(level, text):
    print(f"{datetime.datetime.now():%H:%M:%S} {level} {text}", flush=True)

connections = []
shelf = 1
while True:
    try:
        c = psycopg.connect("host=database dbname=bookshop user=report password=practice-only application_name=report")
        connections.append(c)
        books = c.execute("SELECT count(*) FROM books WHERE shelf = %s", [shelf]).fetchone()[0]
        c.commit()
        log("INFO", f"shelf {shelf}: opened a connection, {books} books")
        shelf = shelf % 60 + 1
    except psycopg.Error:
        log("WARN", f"shelf {shelf}: no free connection, next try in 10 seconds")
    time.sleep(10)
