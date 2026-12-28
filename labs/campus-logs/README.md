# labs/campus-logs: the campus with its graphs and its logs

Three small services of a university site, a script that plays the students, Prometheus and Grafana. A second file adds Loki, which keeps the log lines, and Alloy, which brings them. You can stop the store of the homework, and find the reason in one minute.

| Path | What it is |
|---|---|
| `compose.yaml` | The campus: `courses`, `library`, `homework`, `store`, `students`, `prometheus`, `grafana` |
| `compose.loki.yaml` | The logs: `loki`, `alloy`, `messages`, and four more files for `grafana` |
| `app.py`, `Dockerfile`, `requirements.txt` | One service. The same program runs three times. It prints one line of JSON for each request |
| `students.py` | Ten requests each second: 6 to `courses`, 3 to `library`, 1 to `homework` |
| `prometheus/prometheus.yml` | What Prometheus reads. Here stands the label `service` |
| `loki/loki.yaml` | The settings of Loki. It deletes lines after 7 days |
| `loki/config.alloy` | The way of the lines: ask Docker, make the label, read, send |
| `grafana/` | The two data sources, the page Homework, and the two alarms with their contact point |
| `messages.py` | Plays the phone of the person on call: it prints each message of Grafana |
| `look.py` | One question to Loki: `python3 look.py '{service="homework"}'`. `--help` shows the options |
| `make_day.py` | Brings an invented day with 864,000 lines to Loki |
| `wrong_label.py` | Shows what the number of a student costs as a label |

You need Docker and Python 3. All images need about 2.5 GB on the disk, and the containers need about 1 GB of memory.

## Start and stop

```bash
docker compose up -d --wait                                              # only the campus
docker compose -f compose.yaml -f compose.loki.yaml up -d --wait         # the campus and its logs
docker compose -f compose.yaml -f compose.loki.yaml down -v              # remove all, also the lines
```

- `localhost:3000/d/homework` is the page with the graph and the failed lines.
- `localhost:3000/explore` is for a question that you ask one time.
- `localhost:8000` is the service `homework`, and `localhost:3100` is Loki.

If a port is in use: `GRAFANA_PORT=3001 docker compose ... up -d --wait`. The others are `HOMEWORK_PORT`, `PROM_PORT` and `LOKI_PORT`. If you change the port of Loki, set `LOKI=http://localhost:<port>` for the Python scripts.

## Break it

| Command | What happens |
|---|---|
| `docker compose stop store` | Nine of ten requests to `homework` get 503. After about a minute and a half: `FIRING StoreAway` |
| `docker compose start --wait store` | All is good again. `RESOLVED` comes about two minutes later |
| `docker stop campus-logs-alloy-1` | No line comes to Loki. After three to four minutes: `FIRING NoLines` |

Read the messages with `docker logs campus-logs-messages-1`.

## Only on your own computer

- Grafana gives all rights to everybody, with no sign-in. Loki has no sign-in. This is right only because each port answers only on this computer (`127.0.0.1`).
- Alloy gets `/var/run/docker.sock`, the door of Docker. A program that can use this door has all rights on the computer, also with `:ro`. Give it only to programs that you trust.
