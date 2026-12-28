"""Calculate the five DORA numbers from a list of deployments."""
import csv
import sys
from datetime import datetime
from statistics import mean, median

WORKING_DAYS = 5


def hours(start, end):
    time = datetime.fromisoformat(end) - datetime.fromisoformat(start)
    return time.total_seconds() / 3600


with open(sys.argv[1]) as file:
    rows = list(csv.DictReader(file))

lead = [hours(row["sent"], row["live"]) for row in rows]
failed = [row for row in rows if row["result"] == "failed"]
repair = [60 * hours(row["live"], row["back"]) for row in failed]
rework = [row for row in rows if row["planned"] == "no"]

print(f"deployments           {len(rows)} in {WORKING_DAYS} working days")
print(f"deployment frequency  {len(rows) / WORKING_DAYS:g} each day")
print(f"change lead time      {median(lead):g} hours (median)")
if repair:
    print(f"recovery time         {mean(repair):g} minutes (average)")
print(f"change fail rate      {100 * len(failed) / len(rows):g} percent")
print(f"rework rate           {100 * len(rework) / len(rows):g} percent")
