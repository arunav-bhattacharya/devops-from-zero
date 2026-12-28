# Wheelaway: change a table while the app runs

A small app for rental cars, in two copies, with one Postgres database. The table `booking` has a column `code`, and it gets the new name `key_code`. You can do this the wrong way, with an error for the customers, and then in small steps with no error.

**For practice only.** The password stands in the file `compose.yaml`. The ports are open for your own computer.

| File | What it does |
|---|---|
| `compose.yaml` | Starts the database and two copies of the app. `OLD` and `NEW` give each copy its version |
| `app.py` | The app. It answers on the ports 8001 (old copy) and 8002 (new copy) |
| `versions/v1.py` to `v4.py` | The SQL of each version: how it reads, saves and changes a code |
| `look.py` | Asks both copies for the code of booking 2, as the phone of a customer does |
| `start.sql` | Makes the table `booking` with three rows |
| `fill.sql` | Adds two million example bookings |
| `report.sql` | A report that reads the table and stays open for 20 seconds |
| `batches.py` | Copies the old column into the new one, 10,000 booking numbers at a time |
| `Dockerfile` | One image for all versions of the app |

| Version | Reads | Writes |
|---|---|---|
| 1 | `code` | `code` |
| 2 | `code` | `code` and `key_code` |
| 3 | `key_code` | `code` and `key_code` |
| 4 | `key_code` | `key_code` |

## Before you start

- Docker needs about 1 GB of free disk and about 1 GB of free memory.
- The ports 8001 and 8002 must be free.
- `look.py` runs with the Python of your computer. It needs no package.

## Start it

```bash
docker compose up -d --build --wait
python3 look.py
```

You see `5 of 5 good, 4417` for both copies.

## Ask the database

```bash
docker compose exec db psql -c "SELECT * FROM booking"
```

For more than one question, open the console with `docker compose exec db psql`. You close it with `\q`.

## Change the version of a copy

Give both numbers each time. A number that you leave out is 1.

```bash
OLD=1 NEW=2 docker compose up -d --wait
```

## Remove everything

```bash
docker compose down -v
docker image rm wheelaway:1.0
```
