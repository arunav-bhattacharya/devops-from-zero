# Practice Desk: a backup, and the way back

A small Postgres with 1,000 invented medicines, an archive for its journal, and a test that brings the backup back. Use it only to learn.

You need Docker with Compose, about 1 GB of memory and 1 GB of disk.

```bash
docker compose up -d --build --wait                              # start the live database
docker exec desk-live pg_basebackup -D /base/monday -c fast      # make a base copy
./restore-test.sh                                                # bring it back into a new container, and look at it
docker compose --profile second down -v                          # remove all containers and all data
```

| File | What it is |
|---|---|
| `compose.yaml` | The live database, and a second one for the way back |
| `Dockerfile` | Postgres 18 with the folders `/archive`, `/base` and `/restore` |
| `tables.sql` | The tables, and the 1,000 rows |
| `look.sh` | Counts a word in the file of the table and in the journal |
| `restore-test.sh` | The weekly test: GREEN or RED, with the reason |

| Setting of `restore-test.sh` | Meaning |
|---|---|
| `MAX_LOST` | Seconds: how much work may be lost. The default is 300 |
| `MAX_TIME` | Seconds: how long the way back may take. The default is 3600 |

The archive and the base copies are volumes on your own computer. This is a stand-in. For real data, they belong on a different computer.
