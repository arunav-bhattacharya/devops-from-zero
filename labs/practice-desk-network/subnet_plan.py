#!/usr/bin/env python3
"""Check the plan of a cloud network before you build it.

python3 subnet_plan.py [FILE] [--lost ZONE]
FILE is plan.json if you do not name one.
Exit code: 0 = good, 1 = the plan has a problem, 2 = no plan to read
"""
import argparse
import ipaddress
import itertools
import json
import sys

RESERVED = 5  # AWS keeps five addresses of each subnet


def kind(subnet):
    """The route makes a subnet public, not its name."""
    way = subnet.get("way_out", "")
    if way == "internet gateway":
        return "public"
    return "private" if way else "no way out"


def check(plan):
    problems = []
    vpc = ipaddress.ip_network(plan["network"])
    subnets = plan["subnets"]
    print(f"network    {vpc}  {vpc.num_addresses} addresses")
    blocks = {}
    for name, s in subnets.items():
        block = blocks[name] = ipaddress.ip_network(s["block"])
        free = block.num_addresses - RESERVED
        where = f"{str(block):13} zone {s['zone']}"
        print(f"{name:10} {where}  {free} free  {kind(s)}")
        if not block.subnet_of(vpc):
            problems.append(f"OUTSIDE: {name} is not in {vpc}")
        nat = s.get("way_out", "").replace("nat in ", "")
        if nat in subnets and subnets[nat]["zone"] != s["zone"]:
            problems.append(f"WAY OUT: {name} needs the zone of {nat}")
    for a, b in itertools.combinations(blocks, 2):
        if blocks[a].overlaps(blocks[b]):
            problems.append(f"OVERLAP: {a} and {b}")
    for part, places in plan.get("runs", {}).items():
        print(f"{part}: {', '.join(places)}")
        if len({subnets[p]["zone"] for p in places}) < 2:
            problems.append(f"ONE ZONE: {part}")
    print("\n".join(problems) or "plan OK")
    return 1 if problems else 0


def lose(plan, zone):
    """What is left of each part when one zone has no power?"""
    subnets, down = plan["subnets"], 0
    if not plan.get("runs"):
        raise ValueError("the plan has no key runs")
    for part, places in plan["runs"].items():
        left = [p for p in places if subnets[p]["zone"] != zone]
        down += not left
        print(f"{part}: {', '.join(left) or 'NOTHING LEFT'}")
    return 1 if down else 0


def main():
    p = argparse.ArgumentParser()
    p.add_argument("file", nargs="?", default="plan.json")
    p.add_argument("--lost", metavar="ZONE", help="turn this zone off")
    a = p.parse_args()
    try:
        with open(a.file) as f:
            plan = json.load(f)
        return lose(plan, a.lost) if a.lost else check(plan)
    except (OSError, ValueError, KeyError) as e:
        print(f"subnet_plan: {type(e).__name__}: {e}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
