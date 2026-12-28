"""Ask a file of log lines a question in a small part of DQL.

    uv run ask.py logs.csv report.dql
    uv run ask.py logs.csv report.dql --picker 7d      the range of a notebook
    uv run ask.py logs.csv report.dql --metadata       what the query has read

This is a model for learning. It is not Dynatrace. It knows seven commands:
fetch, filter, fields, fieldsAdd, summarize, sort and limit.
"""
import argparse
import csv
import re
from datetime import datetime, timedelta

DEFAULT = "2h"  # no range in the query and no picker: the last two hours
UNITS = {"m": "minutes", "h": "hours", "d": "days"}
TOKEN = re.compile(
    r'\s*("[^"]*"|\d+\.\d+|\d+|[\w.]+|==|!=|>=|<=|[-+*/()<>,{}=])')


def load(name):
    with open(name, newline="") as file:
        rows = list(csv.DictReader(file))
    for row in rows:
        row["timestamp"] = datetime.fromisoformat(row["timestamp"])
    return rows


def back(text):
    """'7d' becomes seven days."""
    return timedelta(**{UNITS[text[-1]]: int(text[:-1])})


def next_hour(rows):
    """The clock of the lab stands at the full hour after the last line."""
    last = max(row["timestamp"] for row in rows)
    return last.replace(minute=0, second=0) + timedelta(hours=1)


class Expression:
    """One expression of DQL. A field that a line does not have is None."""

    LEVELS = [["or"], ["and"], ["==", "!=", ">", ">=", "<", "<="],
              ["+", "-"], ["*", "/"]]

    def __init__(self, tokens, group):
        self.tokens, self.group = tokens, group  # group: the lines to count

    def next(self, *wanted):
        if self.tokens and (not wanted or self.tokens[0] in wanted):
            return self.tokens.pop(0)

    def value(self, row, level=0):
        if level == len(self.LEVELS):
            return self.single(row)
        left = self.value(row, level + 1)
        while sign := self.next(*self.LEVELS[level]):
            left = combine(left, sign, self.value(row, level + 1))
        return left

    def single(self, row):
        word = self.next()
        if word == "not":
            value = self.value(row, 2)
            return None if value is None else not value
        if word == "(":
            value = self.value(row)
            self.next(")")
            return value
        if word[0] == '"':
            return word[1:-1]
        if word[0].isdigit():
            return float(word) if "." in word else int(word)
        if self.next("("):
            return self.function(word)
        return row.get(word)

    def function(self, name):
        inside, depth = [], 1
        while depth:
            word = self.next()
            depth += (word == "(") - (word == ")")
            inside.append(word)
        inside.pop()
        if name == "count":
            return len(self.group)
        values = [Expression(inside[:], []).value(row) for row in self.group]
        if name == "countIf":
            return sum(value is True for value in values)
        known = [value for value in values if value is not None]
        if name not in ("sum", "min", "max"):
            raise SystemExit(f"this model does not know {name}()")
        work = {"sum": sum, "min": min, "max": max}[name]
        return work(known) if known else None


def combine(a, sign, b):
    if sign in ("and", "or"):
        stop = sign == "or"  # one True decides "or", one False decides "and"
        return stop if stop in (a, b) else None if None in (a, b) else not stop
    if a is None or b is None:
        return None  # a missing field gives no yes and no no
    if sign == "/" and isinstance(a, int) and isinstance(b, int):
        return a // b if b else None  # two whole numbers give a whole number
    if sign not in ("==", "!=") and isinstance(a, str) != isinstance(b, str):
        return None  # a word and a number: no order, no sum
    return {"==": lambda: a == b, "!=": lambda: a != b,
            ">": lambda: a > b, ">=": lambda: a >= b,
            "<": lambda: a < b, "<=": lambda: a <= b,
            "+": lambda: a + b, "-": lambda: a - b,
            "*": lambda: a * b, "/": lambda: a / b if b else None}[sign]()


def parts(text):
    """Split at the commas that stand in no bracket."""
    text = re.sub(r"\s+", " ", text.strip())
    return [p.strip() for p in re.split(r",(?![^{(]*[})])", text)]


def named(text):
    """'errors = count()' gives the name and the tokens of the value."""
    name, value = re.match(r"(?:([\w.]+)\s*=(?!=))?\s*(.*)", text).groups()
    return name or value, TOKEN.findall(value)


def summarize(rows, text):
    text, *by = re.split(r",\s*by:\s*", text)
    keys = parts(by[0].strip("{} ")) if by else []
    groups = {} if keys else {(): []}  # no "by": one line always comes back
    for row in rows:
        groups.setdefault(tuple(row.get(key) for key in keys), []).append(row)
    wanted = [named(part) for part in parts(text)]
    return [dict(zip(keys, group)) |
            {name: Expression(tokens[:], lines).value({})
             for name, tokens in wanted}
            for group, lines in groups.items()]


def answer(query, rows, now, start=None, end=None):
    """Run a query. The range in the query wins over start and end."""
    query = re.sub(r"(?m)^\s*//.*$", "", query)
    first, *steps = [step.strip() for step in query.split("|")]
    if not first.startswith("fetch"):
        raise SystemExit("a query for this model begins with fetch")
    start, end = start or now - back(DEFAULT), end or now
    in_query = r"(from|to):\s*(?:now\(\))?\s*-\s*(\w+)"
    for side, ago in re.findall(in_query, first):
        if side == "from":
            start = now - back(ago)
        else:
            end = now - back(ago)
    rows = [row for row in rows if start <= row["timestamp"] < end]
    read = len(rows)
    for step in steps:
        command, _, text = re.sub(r"\s+", " ", step).partition(" ")
        if command == "filter":
            tokens = TOKEN.findall(text)
            rows = [row for row in rows
                    if Expression(tokens[:], []).value(row) is True]
        elif command == "fields":
            wanted = [named(part) for part in parts(text)]
            rows = [{name: Expression(tokens[:], []).value(row)
                     for name, tokens in wanted} for row in rows]
        elif command == "fieldsAdd":
            wanted = [named(part) for part in parts(text)]
            rows = [row | {name: Expression(tokens[:], []).value(row)
                           for name, tokens in wanted} for row in rows]
        elif command == "summarize":
            rows = summarize(rows, text)
        elif command == "sort":
            field, *way = text.split()
            known = [row for row in rows if row.get(field) is not None]
            empty = [row for row in rows if row.get(field) is None]
            known.sort(key=lambda row: row[field], reverse=way == ["desc"])
            rows = known + empty
        elif command == "limit":
            rows = rows[:int(text)]
        else:
            raise SystemExit(f"this model does not know the command {command}")
    return rows, start, end, read


def table(rows):
    if not rows:
        return "no records"
    names = list(dict.fromkeys(name for row in rows for name in row))
    lines = [names] + [["null" if row.get(name) is None else str(row[name])
                        for name in names] for row in rows]
    widths = [max(map(len, column)) for column in zip(*lines)]
    return "\n".join("  ".join(cell.ljust(width) for cell, width
                               in zip(line, widths)).rstrip() for line in lines)


def main():
    options = argparse.ArgumentParser(description="Ask a file of log lines.")
    options.add_argument("logs")
    options.add_argument("query")
    options.add_argument("--picker", help="the range of the app, such as 7d")
    options.add_argument("--metadata", action="store_true")
    given = options.parse_args()
    logs = load(given.logs)
    now = next_hour(logs)
    start = now - back(given.picker) if given.picker else None
    with open(given.query) as file:
        rows, start, end, read = answer(file.read(), logs, now, start)
    print(table(rows))
    if given.metadata:
        print(f"\nrange: {start:%a %d %b %H:%M} to {end:%a %d %b %H:%M}")
        print(f"lines read: {read}")


if __name__ == "__main__":
    main()
