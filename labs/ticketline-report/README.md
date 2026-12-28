# labs/ticketline-report: three errors, or four hundred and twelve

Ticketline is a shop for concert tickets that we invented. A weekly report says "3 errors", but 412 payments failed. In this folder, you find the fault with a small script.

| Path | What it is |
|---|---|
| `logs.csv` | Seven days of example log lines, from Thursday noon to Thursday noon: 2,589 lines |
| `report.dql` | The query behind the wrong report |
| `1-look.dql` to `5-week.dql` | The query grows, one command after the other |
| `new-report.dql` | The query of the new report. It shows its range |
| `ask.py` | It runs a query on a file of log lines |
| `test-runs.csv` | Two tests of a release, with 400 payments each |
| `failed-share.dql`, `failed-share-whole.dql` | The question of the release check, and the same one with a fault |
| `check.py` | The release check: one question, one limit, one exit code |
| `dynakube.yaml` | What the Dynatrace Operator collects from a cluster. Not used by the scripts |

Start here:

```bash
uv run ask.py logs.csv report.dql
uv run ask.py logs.csv report.dql --picker 7d
```

You need `uv`. The scripts use only the standard library of Python.

`ask.py` is a model for learning. **It is not Dynatrace.** It knows seven commands of DQL (`fetch`, `filter`, `fields`, `fieldsAdd`, `summarize`, `sort`, `limit`) and the functions `count`, `countIf`, `sum`, `min` and `max`. These rules come from the documentation of Dynatrace:

1. With no range in the query and no range from an app, the last two hours count.
2. A range in the query wins over the range of the app.
3. A field that a record does not have is `null`, and a comparison with `null` is not true.
4. `summarize` with no `by` always gives one record, also when no record comes in.
5. A whole number divided by a whole number is a whole number.

One rule is our own: the clock stands at the next full hour after the last line of the file. For `logs.csv`, this is Thursday, 19 November 2026, 12:00.

The files with `.dql` are real DQL. The names of the shop in them are examples.
