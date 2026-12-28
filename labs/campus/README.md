# labs/campus: a small campus with its dashboards

Three small services of a university site, a script that plays the students, Prometheus and Grafana. You can stop the store of the courses, and read on a page what is wrong.

| Path | What it is |
|---|---|
| `compose.yaml` | All containers: `courses`, `library`, `homework`, `redis`, `students`, `prometheus`, `grafana` |
| `app.py` | One service. The same program runs three times, with other settings |
| `students.py` | About ten requests each second |
| `prometheus/prometheus.yml` | What Prometheus reads, and when |
| `grafana/provisioning/` | The files that Grafana reads at its start: the data source, and the folder of the dashboards |
| `grafana/dashboards/campus.json` | The good dashboard: three rows, units, limits, a list for the service |
| `grafana/dashboards/campus-old.json` | The old one: 44 lines in one graph while the store is stopped |
| `grafana/dashboards/windows.json` | Two windows on seven days. It needs the numbers of `make_week.py` |
| `grafana/dashboards/practice.json` | A page with four faults, for the task |
| `ask.py` | One question to Prometheus: `python3 ask.py 'up'`. With `--wait`, it asks until a row comes |
| `check_page.py` | Looks for five kinds of faults in the file of a dashboard |
| `make_week.py` | Invented numbers for seven days, with one fault of four minutes |

You need Docker, Python 3 and `jq`. The images need about 1.5 GB on the disk.

## Start and stop

```bash
docker compose up -d --wait
```

The first start also builds the image. To stop, and to remove the containers and all numbers:

```bash
docker compose down -v
```

Then open:

- `localhost:3000/d/campus` for the good dashboard, and `localhost:3000/d/campus-old` for the old one. You need no sign-in to look.
- `localhost:9090` for Prometheus, and `localhost:8000` for the front page of the courses.

To build a page of your own, sign in to Grafana: user `admin`, password `admin`. It asks for a new password: click Skip. This is right only here, because each port answers only on your own computer.

If a port is in use: `GRAFANA_PORT=3001 docker compose up -d --wait`. The two others are `COURSES_PORT` and `PROM_PORT`.

## Break it

| Command | What the students get |
|---|---|
| `docker compose stop redis` | `/courses` and `/courses/7` give 503. The front page is good. After one minute, 91.7 percent of the requests fail |
| `docker compose start redis` | All pages are good again |
| `docker compose stop library` | The library does not answer, and `up` is 0 |

One of twelve requests is the front page, which needs no store. So eleven of twelve fail: 91.7 percent.

## The numbers

| Name | Kind | Labels |
|---|---|---|
| `campus_responses_total` | counter | `path`, `code` |
| `campus_response_seconds` | histogram | `path` |

Prometheus adds the label `service` to each number: `courses`, `library` or `homework`. The number of a course is not a label, so `/courses/7` counts as `/courses/<id>`.

## For the lesson about logs

- Each service prints one line of JSON for each request, with the time in UTC, `service`, `path`, `status`, `ms`, and `error` when the store does not answer.
- Add new files next to these, for example `compose.loki.yaml`, and one more file in `grafana/provisioning/datasources/`.
- `homework` has no store. To give it one, set `STORE: redis` for it in the new file of Compose.
