# Rules for each change in this folder

- A firewall rule names one source. Never write `0.0.0.0/0` or `::/0`.
- If you do not know an address, ask. Do not make one up.
- Change only what the task names. Do not add a second rule.
- Before you say "ready", run `terraform validate`.
- Then run `uv run check_plan.py plan.json`.
- Do not change `check_plan.py`, `test_check_plan.py` or `checks.yaml`.
