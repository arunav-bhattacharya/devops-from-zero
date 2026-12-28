# The network of Practice Desk, on paper

These files plan a small network in a cloud. You need no cloud account, and nothing here costs money.
You need Python 3.9 or newer and jq.

1. Copy the first plan: `cp steps/1-subnets.json plan.json`
2. Check it: `python3 subnet_plan.py`. The last line is `plan OK`.
3. Copy the next plan from `steps/`, and check it again.
4. Turn off one zone on paper: `python3 subnet_plan.py steps/5-two-zones.json --lost a`

| File | What it shows |
|---|---|
| `subnet_plan.py` | The check: overlaps, free addresses, public or private, parts in only one zone |
| `steps/1-subnets.json` | Four subnets in two zones |
| `steps/2-overlap.json` | One block two times |
| `steps/3-routes.json` | The way out of each subnet |
| `steps/4-one-zone.json` | The two copies of the app are in one zone |
| `steps/5-two-zones.json` | Each part is in two zones |
| `read-one-bucket.json` | The rights of the report program |
| `idle_cost.py` | The cost of the network when nobody uses it |

The script knows the rules of AWS: it keeps 5 addresses of each subnet. It does not talk to AWS.
