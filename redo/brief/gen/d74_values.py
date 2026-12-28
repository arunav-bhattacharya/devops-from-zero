# The measured values of d74, for the script, the page and the diagram. Source: redo/brief/runs/d74 (film.log, follow.log, red.log, full-disk.log, measure.log).
V = dict(
    BARS1="100 thousand rows: 1 s, 1 million: 2 s, 10 million: 70 s (exact: 1.1, 2.3 and 70.5 s).",
    OLD1="Emma measures it on her laptop. For one hundred thousand rows, the way back needs one second.",
    OLD2="One million rows need about two seconds.",
    OLD3="Ten million rows need seventy seconds.",
    BIG="ten million rows", OLDBIG="70 s", NEWBIG="5 s", JOURNAL="1 million changed rows (5 s becomes 37 s), then with 2 million (95 s)",
    NEW1="For ten million rows, the old way needed seventy seconds, and the new way five.",
    NEW2="Nobody writes the rows again, and nobody sorts the names. Postgres only copies the files.",
    NEW3="The second one does the journal. After one million changes, five seconds became thirty-seven.",
    ST_OLD=("With ten million rows, this way back needed seventy seconds.", None), ST_OLDN="70 seconds", 
    TABLE_OLD="""| Rows | Database | Write the dump | Way back |
|---|---|---|---|
| 100,000 | 21 MB | 0.5 s | 1.1 s |
| 1,000,000 | 141 MB | 0.7 s | 2.3 s |
| 10,000,000 | 1,339 MB | 15.5 s | 70.5 s |

The numbers come from a Mac with 12 cores that also had other work. Your seconds are different. In the last line, the way back needed about 70 seconds, more than four times as long as the dump. A person who knows only the time of the backup does not know the time of the way back.""",
    TABLE_NEW="""| Rows | From the dump | From the base copy |
|---|---|---|
| 100,000 | 1.1 s | 0.8 s |
| 1,000,000 | 2.3 s | 0.9 s |
| 10,000,000 | 70.5 s | 4.8 s |""",
    TABLE_J="""| Changed rows after the copy | Pieces of the journal | Way back |
|---|---|---|
| 0 | 1 | 4.9 s |
| 1,000,000 | 96 | 37.0 s |
| 2,000,000 | 202 | 94.7 s |

So with two million changes, the new way was slower than the dump. The cure is a newer base copy: then less journal comes after it. For the same reason, measure your real database, and do not trust a number from this page.""",
    GZ="with `gzip`, the last piece of our archive went from 16.8 MB to 93 kB",
    XID="762", XIDW="seven hundred and sixty-two", CLOCK="15:54:29.026", MS="26", TARGET="2026-12-28 15:54:29+00",
    GREEN="“GREEN 1003 medicines, the mark is there, 3 s”", RED="“RED the mark is not there: a piece is missing”", FOLLOW="In a test: in less than 1 second",
    LOOKJ="1", REDO="LOG:  redo starts at 0/1C11D10\nLOG:  redo done at 0/1C2C508 ...",
    STAT="""$ docker exec desk-live psql -c \\
    "SELECT archived_count, failed_count FROM pg_stat_archiver;"
 archived_count | failed_count
----------------+--------------
              3 |            6""",
    STOP="LOG:  recovery stopping before\n      commit of transaction 762,\n      time 2026-12-28\n      15:54:29.032558+00",
    REDS="$ ./restore-test.sh\n2026-12-28 09:42 RED the mark is not there: a piece is missing",
)
FINE = ["running"]
COMMANDS = r'''
docker compose up -d --build --wait

docker exec desk-live psql -c "INSERT INTO medicine \
    (patient, name) VALUES ('Test Person', 'Magnesium');"

./look.sh Magnesium

docker kill desk-live

docker start desk-live

docker logs desk-live 2>&1 | grep "LOG:  redo"

docker exec desk-live psql -c \
    "SELECT id, name FROM medicine WHERE name = 'Magnesium';"

docker exec desk-live psql -c \
    "DELETE FROM medicine WHERE name = 'Magnesium';"

docker exec desk-live \
    pg_basebackup -D /base/monday -c fast

docker exec desk-live psql -c "INSERT INTO medicine \
    (patient, name) VALUES ('Ines Holm', 'Iron'), \
    ('Otto Lind', 'Ibuprofen'), ('Mila Berg', 'Insulin');"

docker exec desk-live psql -c \
    "SELECT count(*), count(DISTINCT name) FROM medicine;"

docker exec desk-live psql -c \
    "UPDATE medicine SET name = 'Vitamin D';"

docker logs desk-live 2>&1 | grep UPDATE

docker compose run --rm second \
    cp -r /base/monday /restore/data

docker compose run --rm second \
    touch /restore/data/recovery.signal

TARGET="2026-12-28 15:54:29+00" \
    docker compose up -d --wait second

docker logs desk-second 2>&1 | grep recovery

docker exec desk-second psql -c \
    "SELECT count(*), count(DISTINCT name) FROM medicine;"

docker exec desk-second psql -c \
    "SELECT patient, name FROM medicine ORDER BY id DESC LIMIT 3;"

docker exec desk-second psql -c "CREATE TABLE medicine_good \
    AS SELECT * FROM medicine;"

docker exec desk-second \
    pg_dump -t medicine_good > good.sql

docker exec -i desk-live psql -q < good.sql

docker exec desk-live psql -c "UPDATE medicine \
    SET name = medicine_good.name FROM medicine_good \
    WHERE medicine.id = medicine_good.id;"

docker exec desk-live psql -c \
    "SELECT patient, day FROM appointment;"

./restore-test.sh

echo $?
'''
