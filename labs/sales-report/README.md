# labs/sales-report: a report with the wrong owner

A small practice server of the Bookshop, with Ubuntu 24.04 and systemd. The sales report of December belongs to `root`, so the nightly job of the user `report` cannot write into it. You repair the owner, and then systemd runs the job with its own user.

```bash
docker build -t bookshop-server:1 .
docker run -d --privileged --name bookshop -h bookshop -p 8080:80 bookshop-server:1
docker exec -it -u victor -w /home/victor bookshop bash
```

Then ask the server:

```bash
ls -l /srv/reports
sudo -u report sales-report
```

| File | What it is |
|---|---|
| `sales-report` | The job: it counts the sold books of this month and writes one file |
| `sales-report.service`, `sales-report.timer` | What runs, with which user, and when |
| `year-report` | A slow program, to try signals |
| `server.sh` | Makes the users, the orders and the nine nights that went wrong |
| `Dockerfile` | The practice server |

Good to know:

- The server has a fixed day in the file `/srv/shop/today`: the tenth of December 2026. So the names and the numbers are the same for each reader. For a new month, write `2027-01-01` into this file.
- cron is not on this server. The line in `/etc/cron.d` only shows how the job started before. `server.sh` starts the nine nights one after the other.
- `sudo` asks for no password here. Do not copy this to a real server.
- `--privileged` gives the container almost all rights of the Docker machine, because systemd needs many of them. Use it only for this practice server. A normal container runs one program and needs no systemd.

To remove the server: `docker rm -f bookshop`, then `docker rmi bookshop-server:1`.
