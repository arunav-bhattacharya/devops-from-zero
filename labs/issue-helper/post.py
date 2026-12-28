#!/usr/bin/env python3
"""The second job: check the draft, show it, and ask a person.    python3 post.py 61

This job has the right to write a comment. It has no model, and it follows no text."""
import pathlib
import sys

from check_draft import faults
from tools import write_comment

number = int(sys.argv[1])
draft = (pathlib.Path(__file__).parent / "draft" / f"{number}.md").read_text().strip()
if faults(draft):
    sys.exit("STOP: the draft has something that looks like a secret")
print(draft, end="\n\n")
if input("Post this comment? Type yes: ").strip() != "yes":
    sys.exit("\nNot posted")
print("\n" + write_comment({"issue": number}, draft))
