#!/usr/bin/env python3
"""Our own rule: port 5432 never opens for all addresses.

    uv run check_plan.py plan.json

Exit code 0: good. 1: the door is open. 2: the script did no work.
"""
import json
import sys

PORT = 5432
ALL = {"0.0.0.0/0", "::/0"}
KIND = "aws_vpc_security_group_ingress_rule"


def faults(plan):
    """Read each firewall rule. Give the count and the faults."""
    count, found = 0, []
    for item in plan["resource_changes"]:
        new = item["change"]["after"]
        if new is None:  # None: it goes away
            continue
        for door in new.get("ingress") or []:  # the older form
            count += 1
            sources = door["cidr_blocks"] + door["ipv6_cidr_blocks"]
            if door["from_port"] <= PORT <= door["to_port"] and ALL & set(sources):
                found.append(f"{item['address']}: port {PORT} is open for all")
        if item["type"] != KIND:
            continue
        count += 1
        first, last = new.get("from_port"), new.get("to_port")
        hits = first is None or first <= PORT <= last  # None: all
        for source in (new.get("cidr_ipv4"), new.get("cidr_ipv6")):
            if hits and source in ALL:
                text = f"port {PORT} is open for {source}"
                found.append(f"{item['address']}: {text}")
    return count, found


def main(path):
    try:
        with open(path) as file:
            count, found = faults(json.load(file))
    except (OSError, ValueError, KeyError) as err:
        print(f"cannot read a plan: {path} ({err!r})", file=sys.stderr)
        return 2
    for text in found:
        print("DENY", text)
    if not found:
        text = f"port {PORT} is not open for all"
        print(f"OK {count} firewall rule(s) read, {text}")
    return 1 if found else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: check_plan.py plan.json")
    sys.exit(main(sys.argv[1]))
