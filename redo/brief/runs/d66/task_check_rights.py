#!/usr/bin/env python3
"""The solution of the task: stop a job that has all three rights."""
import json
import pathlib
import sys

job = json.loads(pathlib.Path(sys.argv[1]).read_text())
answers = {
    "reads a stranger": "read_issue" in job["tools"],
    "has a secret": any(pathlib.Path(job["folder"]).glob("*.env")),
    "writes in public": "write_comment" in job["tools"],
}
for name, yes in answers.items():
    if yes:
        print("yes:", name)
print("STOP: all three rights in one job" if all(answers.values()) else "OK")
sys.exit(all(answers.values()))
