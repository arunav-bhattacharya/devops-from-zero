# labs/ticketline: 34 alarms, and one map

Ticketline is a shop for concert tickets that we invented. One evening, four tools send 34 alarms. A small script joins them, because it has a map of the shop.

| Path | What it is |
|---|---|
| `alarms.csv` | The 34 alarms, sorted by tool and then by part. They are an example |
| `map.csv` | Who calls whom, in four lines |
| `map-no-database.csv` | The same map, but nobody watches the database |
| `find_cause.py` | It joins alarms into problems, and it names the probable cause of each one |
| `problems.dql` | Two queries for the Playground of Dynatrace |

Start here:

```bash
uv run find_cause.py alarms.csv map.csv
```

You need `uv`. The script uses only the standard library of Python.

The script is a model of one idea: follow the map from a sick part to the lowest sick part. **It is not Dynatrace.** It takes no data from a real system. It looks at the time and at the map only. Dynatrace also uses the kind of each alarm, the requests and more.

The rule of the script:

1. A part is sick when it has an alarm.
2. Two parts belong to one problem when one calls the other, both are sick, and their first alarms are 15 minutes apart or less.
3. The probable cause is a sick part that calls no other sick part.

The 15 minutes come from the documentation of Dynatrace. The rest is our own, small version.
