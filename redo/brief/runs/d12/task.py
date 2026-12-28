#!/usr/bin/env python3
"""task.py FOLDER: one good answer of the task "Add the third zone", written into FOLDER/plan.json and checked. FOLDER is a copy of labs/practice-desk-network."""
import json, pathlib, subprocess, sys
D = pathlib.Path(sys.argv[1]); P = json.loads((D / "steps/5-two-zones.json").read_text())
P["subnets"]["public-c"] = {"block": "10.0.3.0/24", "zone": "c", "way_out": "internet gateway"}
P["subnets"]["private-c"] = {"block": "10.0.13.0/24", "zone": "c", "way_out": "nat in public-c"}
P["runs"]["load balancer"].append("public-c"); P["runs"]["app"].append("private-c")
(D / "plan.json").write_text(json.dumps(P, indent=2))
def run(*a):
    r = subprocess.run([sys.executable, "subnet_plan.py", *a], cwd=D, capture_output=True, text=True); print("$ python3 subnet_plan.py", *a); print(r.stdout + r.stderr + f"[exit {r.returncode}]", flush=True)
run(); [run("--lost", z) for z in "abc"]
(D / "plan.json").write_text((D / "plan.json").read_text().replace('"private-c"\n    ]', '"private-c",\n    ]')); run()      # a comma too many
(D / "small.json").write_text((D / "steps/1-subnets.json").read_text().replace("10.0.1.0/24", "10.0.1.0/26")); run("small.json")
