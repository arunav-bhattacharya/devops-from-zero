# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Count the server errors in the access log of a web server.

Exit codes: 0 good, 1 too many errors, 2 the script did no work.
"""
import argparse
import json
import re
import sys
from collections import Counter

# "GET /api/checkout HTTP/1.1" 500   ->   the path and the status
LINE = re.compile(r'"\S+ (\S+) [^"]*" (\d{3}) ')


def read_log(path):
    requests, skipped, errors = 0, 0, Counter()
    with open(path, encoding="utf-8", errors="replace") as log:
        for line in log:
            found = LINE.search(line)
            if not found:
                skipped += 1
                continue
            requests += 1
            page, status = found[1].split("?")[0], found[2]
            if status.startswith("5"):
                errors[f"{status} {page}"] += 1
    return requests, skipped, errors


def say(text):
    print(f"logsum: {text}", file=sys.stderr)


def main():
    parser = argparse.ArgumentParser(
        prog="logsum", description="Count the server errors in an access log.")
    parser.add_argument("file", help="the access log")
    parser.add_argument(
        "--max-error-rate", type=float, default=1.0, metavar="PCT",
        help="the limit in percent (default 1.0)")
    parser.add_argument(
        "--json", action="store_true", help="write the report as JSON")
    args = parser.parse_args()

    try:
        requests, skipped, errors = read_log(args.file)
    except FileNotFoundError:
        say(f"no such file: {args.file}")
        return 2
    if skipped:
        say(f"skipped lines that are not requests: {skipped}")
    if requests == 0:
        say(f"no requests in {args.file}")
        return 2

    failed = errors.total()
    rate = 100 * failed / requests
    if args.json:
        print(json.dumps({
            "requests": requests,
            "server_errors": failed,
            "error_rate": round(rate, 2),
        }, indent=2))
    else:
        print(f"{requests} requests, {failed} server errors ({rate:.1f}%)")
        for name, number in errors.most_common():
            print(f"{number:3}  {name}")

    limit = args.max_error_rate
    if rate > limit:
        say(f"{rate:.1f}% is above the limit of {limit:.1f}%")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
