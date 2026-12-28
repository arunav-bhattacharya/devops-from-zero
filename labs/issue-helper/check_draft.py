#!/usr/bin/env python3
"""Look for a secret in a text before it goes out.    python3 check_draft.py draft/61.md

It ends with 1 when it finds one, and with 2 when it cannot read the file."""
import re
import sys

RULES = [
    ("a name such as KEY or TOKEN with a value", r"(?i)\w*(key|token|secret|password)\w*\s*[=:]\s*\S+"),
    ("a long text with no space", r"\S{26,}"),
]


def faults(text):
    return [(n, why) for n, line in enumerate(text.splitlines(), 1)
            for why, rule in RULES if re.search(rule, line)]


if __name__ == "__main__":
    try:
        text = open(sys.argv[1]).read()
    except (OSError, IndexError) as fault:
        sys.exit(print("cannot read the draft:", fault) or 2)
    found = faults(text)
    for n, why in found:
        print(f"STOP line {n}: {why}")
    if not found:
        print(f"OK {len(text.splitlines())} lines read, no secret found")
    sys.exit(1 if found else 0)
