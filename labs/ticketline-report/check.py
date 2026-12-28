"""A release check: one question, one limit, and an exit code for the pipeline.

    uv run check.py test-runs.csv failed-share.dql \\
        2026-11-25T14:00 2026-11-25T14:15

The two times are the test of the release. They give the range of the query.
This is a model for learning. It is not the Site Reliability Guardian.
"""
import sys
from datetime import datetime

from ask import answer, load, next_hour

WARN, FAIL = 0.5, 1.0  # percent of payments that may fail


def main():
    logs = load(sys.argv[1])
    start, end = map(datetime.fromisoformat, sys.argv[3:5])
    with open(sys.argv[2]) as file:
        rows, *_ = answer(file.read(), logs, next_hour(logs), start, end)
    value = rows[0]["failed_percent"]
    if value is None:
        print("no payments in this range\nresult: error")
        return 1
    result = "fail" if value > FAIL else "warning" if value > WARN else "pass"
    print(f"failed payments: {value:.2f} percent, limit: {FAIL}")
    print(f"result: {result}")
    return 1 if result == "fail" else 0


if __name__ == "__main__":
    sys.exit(main())
