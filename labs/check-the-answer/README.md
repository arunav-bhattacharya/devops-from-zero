# labs/check-the-answer: which check finds which fault?

One firewall rule for a database, in three drafts, and one rule of our own that reads a Terraform plan.

| Path | What it is |
|---|---|
| `draft-1/` | The rule is open for all addresses. This draft is an example, not a real answer |
| `draft-2/` | The rule has one address, and a second rule that nobody asked for |
| `draft-3/` | Only the rule with one address |
| `wrong-name/` | One field has a name that does not exist |
| `port-22/` | A test for the scanner: port 22 is open for all addresses |
| `old-form/` | The open rule again, in the older form with a block `ingress`. It is for the task |
| `answers/` | Fifteen real answers of two small local models, with no change |
| `check_plan.py` | Our own rule: port 5432 never opens for all addresses |
| `test_check_plan.py` | Six tests of this rule |
| `AGENTS.md` | The rules for a coding assistant |
| `checks.yaml` | All checks in one GitHub Actions workflow |

Start with the first draft:

```bash
cp draft-1/report.tf draft-1/plan.json .
uvx checkov -f report.tf --compact --quiet
uv run check_plan.py plan.json
```

You need `uv`. The first run of `uvx` gets checkov from PyPI.

Each `plan.json` is written by hand, in the form of `terraform show -json`. It is not from a real AWS account. With Terraform and an account, `terraform plan -out=plan.out` and `terraform show -json plan.out > plan.json` make this file.

All addresses and names are examples. `203.0.113.25` is from a block for documentation.
