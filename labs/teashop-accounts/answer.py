#!/usr/bin/env python3
"""Calculates what AWS answers to a request: a yes from above AND a yes from inside.

    python3 answer.py [--in logs] ROLE ACTION [THING]      the account is production, if you do not say --in logs
    python3 answer.py admin dynamodb:UpdateTable
    python3 answer.py admin iam:UpdateAssumeRolePolicy role/pipeline
    python3 answer.py --in logs admin s3:GetObject arn:aws:s3:::teashop-logs-777788889999/day-1.log

It reads the real policies from the practice AWS. The answer is our sum with the rules of the documentation, and not an answer of AWS:
moto stores a rule above an account, but it does not obey it. It knows only what this lab uses: Allow, Deny, the star, ArnNotLike."""
import json
import subprocess
import sys
from fnmatch import fnmatchcase

ACCOUNT, LOOK = "123456789012", "production-admin"      # LOOK: the profile that reads the policies of the role
words = sys.argv[1:]
if words[:2] == ["--in", "logs"]:
    ACCOUNT, LOOK, words = "777788889999", "logs", words[2:]
if len(words) < 2 or ":" not in words[1]:
    sys.exit("Usage: python3 answer.py [--in logs] ROLE ACTION [THING]")
role, action = words[:2]
thing = words[2] if len(words) > 2 else "table/customers"
if not thing.startswith("arn:"):
    place = "" if thing.startswith("role/") else "eu-central-1"
    thing = f"arn:aws:{action.split(':')[0]}:{place}:{ACCOUNT}:{thing}"
request = {"thing": thing, "who": f"arn:aws:iam::{ACCOUNT}:role/{role}"}


def aws(*words):
    done = subprocess.run(["aws", *words, "--output", "json"], capture_output=True, text=True)
    if done.returncode:
        sys.exit(done.stderr.strip() or "no answer")
    return json.loads(done.stdout)


def as_list(value):
    return value if isinstance(value, list) else [value]


def fits(statement):
    """Is this statement about our request?"""
    for test, pairs in statement.get("Condition", {}).items():
        if test != "ArnNotLike" or list(pairs) != ["aws:PrincipalArn"]:
            sys.exit(f"This script does not know the condition {test}")
        if any(fnmatchcase(request["who"], name) for name in as_list(pairs["aws:PrincipalArn"])):
            return False
    return (any(fnmatchcase(action.lower(), word.lower()) for word in as_list(statement["Action"]))
            and any(fnmatchcase(request["thing"], name) for name in as_list(statement["Resource"])))


def decide(policies):
    """The two questions: does a sentence say no? does a sentence say yes?"""
    found = [(s["Effect"], name) for name, text in policies for s in as_list(text["Statement"]) if fits(s)]
    for effect in ("Deny", "Allow"):
        for e, name in found:
            if e == effect:
                return effect == "Allow", f"{name} says {'yes' if effect == 'Allow' else 'no'}"
    return False, "no sentence says yes"


def above():
    """The rules on the account, on its group, and on the top of the organization. Each level must say yes."""
    here, answer, seen = ACCOUNT, (True, ""), []
    while True:
        names = aws("organizations", "list-policies-for-target", "--target-id", here, "--filter", "SERVICE_CONTROL_POLICY", "--profile", "top")
        rules = [(p["Name"], json.loads(aws("organizations", "describe-policy", "--policy-id", p["Id"], "--profile", "top")["Policy"]["Content"]))
                 for p in names["Policies"]]
        good, why = decide(rules)
        if not good:
            return False, why
        seen.append(why)
        if here.startswith("r-"):
            return True, seen[0]
        here = aws("organizations", "list-parents", "--child-id", here, "--profile", "top")["Parents"][0]["Id"]


def inside():
    """The policies of the role."""
    names = aws("iam", "list-role-policies", "--role-name", role, "--profile", LOOK)["PolicyNames"]
    return decide([(n, aws("iam", "get-role-policy", "--role-name", role, "--policy-name", n, "--profile", LOOK)["PolicyDocument"])
                   for n in names])


up, down = above(), inside()
print(f"above:  {'yes' if up[0] else 'no '}  ({up[1]})")
print(f"inside: {'yes' if down[0] else 'no '}  ({down[1]})")
print(f"answer: {'yes' if up[0] and down[0] else 'no'}")
