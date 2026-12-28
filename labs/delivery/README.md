# Delivery: the way of a change, in numbers

The files for the lesson "What DevOps is". They need only Python 3. All names, times and prices are examples.

| File | What it is |
|---|---|
| `deployments.csv` | Ten deployments of the Bookshop in five working days. Line 10 is the price fix |
| `small.csv` | Five deployments of another team, for the box of the lesson |
| `dora.py` | It calculates the five DORA numbers from such a list |
| `fix.csv`, `photo.csv` | The way of two changes: each step with its start and its end |
| `way.py` | It adds the work and the waits of one change |
| `price.py` | The first price fix. It has an error |
| `test_price.py` | Two tests. One of them finds the error |

Run these commands in this folder:

```bash
python3 way.py fix.csv
python3 way.py photo.csv
python3 dora.py deployments.csv
python3 dora.py small.csv
python3 test_price.py
```

The last command fails. This is correct: change the last line of `price.py`, and run it again.

In the lists, `sent` is the time when the developer saved the change in Git and sent it, `live` is the time when the customers got it,
and `back` is the time when a failed shop was good again.
