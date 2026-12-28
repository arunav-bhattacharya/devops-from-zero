# labs/normal-or-not: what is normal for each hour?

Example orders of an online shop, and a short script that marks the hours with far fewer orders than usual. You need only Python 3. The scripts install no package and send nothing over the network.

| Path | What it is |
|---|---|
| `orders.csv` | Twelve weeks, one line for each hour: date, day, hour, and after the comma the number of orders. 2,016 lines |
| `orders-faults.csv` | The eight hours in which the shop was really broken. Only the count of the mistakes reads this file |
| `holidays.txt` | Two public holidays |
| `slow.csv` | A shop that loses about 4 percent of its orders each week, with no other fault |
| `normal.py` | Compares each hour of the last four weeks with the same hour of the eight weeks before, and counts its mistakes |
| `make_orders.py` | Makes the four data files again |
| `one-week.yml`, `one-week-test.yml` | A simple rule of this kind for Prometheus, and its test |

## Mark the unusual hours

```bash
python3 normal.py --show "2026-09-28 Mon 10:00"        # the calculation for one hour
python3 normal.py --limit 1                            # one fixed limit for all hours
python3 normal.py --limit 5
python3 normal.py                                      # a limit for each hour of the week
python3 normal.py --twice --holidays holidays.txt
python3 normal.py slow.csv --twice
```

| Option | What it does | Normal value |
|---|---|---|
| `--show` | Prints the old numbers, the usual number, the spread and the limit of one hour | |
| `--limit` | One fixed limit. The script rings below it | no fixed limit |
| `--spreads` | How many spreads the limit is below the usual number | 3 |
| `--smallest` | The smallest spread | 2 |
| `--twice` | Rings only at the second low hour in a row | off |
| `--holidays` | A file with one date in each line. The script does not check these days, and it does not learn from them | none |

The usual number is the middle value (median) of the old numbers. The spread is the middle value of their distances from the usual number.

The script prints the last six alarms. Then it prints how many hours it checked, and in how many of them it can never ring, because the limit is zero or below. With a file of bad hours, it counts the false alarms and the bad hours that it found.

An hour needs at least five old numbers, or the script does not check it.

## Use your own numbers

Make a file with the same form, with one line for each hour and no hole. Write a zero for an hour with no order. The name of the hour begins with the date. If no file with the bad hours is there, the script prints only the number of alarms.

## These are not real orders

`make_orders.py` invents them. We wrote the bad hours and the holidays by hand. We chose the normal seed (3464) because its Mondays at ten are easy to calculate in the head. `python3 make_orders.py --seed 2 --to other` writes files with other chance numbers into the folder `other`, which must be there. `python3 make_orders.py` gives the files of the lesson again.

## Test the rule for Prometheus

```bash
docker run --rm -v "$PWD":/w -w /w --entrypoint promtool prom/prometheus:v3.16.0 test rules one-week-test.yml
```
