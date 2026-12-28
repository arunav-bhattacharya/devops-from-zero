"""Writes boxes.cmds: all boxes of the page, the task, and a test of "One step deeper", from the lesson file. Run it after a change of the page."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent
L = json.loads((R.parents[2] / "content/lessons/d83.json").read_text())
out = []
for s in L["sections"]: out += ["## " + s["try"]["title"], s["try"]["code"]["src"]]
LOG = "arn:aws:s3:::teashop-logs-777788889999"
out += ["## Task", L["lab"]["run"],
    """sed 's/"dynamodb:UpdateTable", "dynamodb:DeleteTable"/"s3:DeleteObject", "s3:DeleteBucket"/; s#"Resource": "\\*"#"Resource": ["%s", "%s/*"]#' guard.json > keep-logs.json""" % (LOG, LOG),
    "cat keep-logs.json", L["lab"]["steps"][2].split("`")[5], L["lab"]["steps"][3].split("`")[1], L["lab"]["run"],
    f"python3 answer.py --in logs admin s3:DeleteBucket {LOG}", f"python3 answer.py --in logs admin s3:GetObject {LOG}/day-1.log",
    "## One step deeper",
    """sed 's#"arn:aws:iam::\\*:role/pipeline"#["arn:aws:iam::*:role/pipeline", "arn:aws:iam::*:role/emergency"]#' live-rule.json > two-ways.json""",
    "cat two-ways.json",
    "aws organizations update-policy --policy-id $RULE --content file://two-ways.json --profile top --query Policy.PolicySummary.Name",
    "python3 answer.py admin dynamodb:UpdateTable", "python3 answer.py pipeline dynamodb:UpdateTable",
    "python3 answer.py admin iam:UpdateAssumeRolePolicy role/emergency",
    "rm keep-logs.json day-1.log two-ways.json", "./practice.sh stop"]
(R / "boxes.cmds").write_text("\n".join(out) + "\n")
