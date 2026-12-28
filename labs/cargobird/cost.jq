# The reserved processor of each team. Example price: 40 dollars for one processor, one month.
def cores: if endswith("m") then (rtrimstr("m") | tonumber) / 1000 else tonumber end;
def fit($n): . + (" " * ($n - length));
def two: (. * 100 | round) as $n
  | "\($n / 100 | floor).\("0\($n % 100)"[-2:])";

# A Pod that is on its way out has a deletionTimestamp. Its successor is there already, so the list leaves it out.
[ .items[]
  | select(.metadata.deletionTimestamp == null)
  | select(.status.phase == "Running" or .status.phase == "Pending")
  | { team: (.metadata.labels.team // "NO NAME"),
      cpu: ([.spec.containers[].resources.requests.cpu // "0" | cores] | add) } ]
| group_by(.team)
| map({ team: .[0].team, cpu: (map(.cpu) | add) })
| sort_by(-.cpu)
| ("TEAM" | fit(12)) + ("PROCESSORS" | fit(12)) + "DOLLARS",
  (.[] | (.team | fit(12)) + (.cpu | two | fit(12)) + (.cpu * 40 | two)),
  ("all" | fit(12)) + (map(.cpu) | add | two | fit(12)) + (map(.cpu) | add * 40 | two)
