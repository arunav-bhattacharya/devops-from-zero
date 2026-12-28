# labs/shop-backup: a backup script that says "done"

Two small practice servers with Ubuntu 24.04. On `bookshop`, cron starts the script `backup.sh` each night. The log says "backup done" eleven times, but the folder `/srv/backup` is empty. You repair the script, and then it sends a copy to the server `archive` with an SSH key.

```bash
docker compose up -d --build
docker compose exec bookshop su - zoe
```

Now you are `zoe` on `bookshop`. Look at the fault:

```bash
cat backup.log
ls -l /srv/backup
env -i PATH=/usr/bin:/bin ./backup.sh
```

| File | What it is |
|---|---|
| `backup.sh` | The script with the fault. You change it on the server |
| `shop-export` | A small stand-in for the export tool of a database. It is in `/opt/bookshop/bin` |
| `server.sh` | Makes the users, the 4,120 orders, the crontab and the log of the eleven nights |
| `Dockerfile`, `compose.yaml` | The two servers |

Good to know:

- The database is SQLite: a database in one file, `/srv/shop/shop.db`.
- The eleven nights are eleven starts of the script with a short PATH, one after the other. cron on this server is real: a job with `* * * * *` starts each minute.
- The user `copies` on `archive` has the practice password `practice`. Do not copy this to a real server. The two servers open no port on your computer.
- You make the SSH key on the server. No key is in this folder.
- `privileged` gives the container almost all rights of the Docker machine, because systemd needs many of them. Use it only for this practice server.

To remove the servers: `docker compose down`, then `docker rmi shop-backup:1`.
