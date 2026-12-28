"""Join alarms into problems, and name the probable cause of each one.

    uv run find_cause.py alarms.csv map.csv

This is a small model of the idea "follow the map". It is not Dynatrace.
"""
import csv
import sys

NEAR = 15  # minutes between the first alarms of two linked parts


def read(name):
    with open(name, newline="") as file:
        return list(csv.DictReader(file))


def minutes(clock):
    hours, mins = clock.split(":")
    return int(hours) * 60 + int(mins)


def first_alarms(alarms):
    """The first alarm of each sick part."""
    first = {}
    for alarm in sorted(alarms, key=lambda a: minutes(a["time"])):
        first.setdefault(alarm["part"], alarm)
    return first


def sick_below(part, links, first):
    """The sick parts that this part calls, near in time."""
    start = minutes(first[part]["time"])
    return [
        link["to"] for link in links
        if link["from"] == part and link["to"] in first
        and abs(minutes(first[link["to"]]["time"]) - start) <= NEAR
    ]


def problems(alarms, links):
    """Parts with a sick link between them are one problem."""
    first = first_alarms(alarms)
    below = {part: sick_below(part, links, first) for part in first}
    groups = []
    for part in first:
        group = {part, *below[part]}
        for other in [g for g in groups if g & group]:
            groups.remove(other)
            group |= other
        groups.append(group)
    for group in groups:
        causes = sorted(part for part in group if not below[part])
        yield group, causes, first


def main():
    alarms, links = read(sys.argv[1]), read(sys.argv[2])
    on_map = {link[end] for link in links for end in ("from", "to")}
    parts = {alarm["part"] for alarm in alarms}
    print(f"{len(alarms)} alarms, {len(parts)} sick parts")
    found = problems(alarms, links)
    for number, (group, causes, first) in enumerate(found, 1):
        count = sum(alarm["part"] in group for alarm in alarms)
        print(f"\nPROBLEM {number}, alarms: {count}")
        for cause in causes or ["not found"]:
            print(f"  probable cause: {cause}")
        others = sorted(group - set(causes))
        if others:
            print(f"  also affected:  {', '.join(others)}")
        if not group & on_map:
            print("  no link on the map")


if __name__ == "__main__":
    main()
