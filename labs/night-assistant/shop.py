"""shop.py: one order each five seconds. It opens a connection, saves, and closes."""
import datetime, time
import psycopg

def log(level, text):
    print(f"{datetime.datetime.now():%H:%M:%S} {level} {text}", flush=True)

number = 1041
while True:
    try:
        with psycopg.connect("host=database dbname=bookshop user=shop password=practice-only application_name=shop") as c:
            c.execute("INSERT INTO orders VALUES (%s, 1, 'example')", [number])
        log("INFO", f"order {number} saved")
    except psycopg.Error as e:
        log("ERROR", f"order {number} not saved: {str(e).split('FATAL:')[-1].strip().splitlines()[0]}")
    number += 1
    time.sleep(5)
