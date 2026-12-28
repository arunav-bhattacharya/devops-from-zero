#!/bin/bash
# All pictures of the running lab (up.sh started it): first the pages with a fresh fault, then the steps of the box "Build the panel Errors", the variable and the save
bash redo/brief/runs/d53/final.sh; . redo/brief/runs/d53/env.sh; cd "$COPY" || exit 1; docker compose stop redis 2>&1 | tail -1
until python3 ask.py 'sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m])) / sum(rate(campus_responses_total{service="courses"}[1m]))' | grep -qE '^0.91(6[5-9]|7[0-4])'; do sleep .5; done
# the share, twenty times: it moves a little, because the window and the row of the requests do not begin together. share.log ends with one run that is nearest to 11 / 12
cat > /tmp/dfz-d53-share.py <<'X'
import subprocess, sys, time
q = """
  sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m]))
  / sum(rate(campus_responses_total{service="courses"}[1m]))"""
A = [subprocess.run([sys.executable, "ask.py", q], capture_output=True, text=True).stdout.strip() for _ in range(20) if not time.sleep(1.5)]
print("## twenty times\n# " + " ".join(f"{float(a):.4f}" for a in A) + "\n## the nearest one to 11 / 12\n$ python3 ask.py '" + q + "'\n" + min(A, key=lambda a: abs(float(a) - 11 / 12)))
X
python3 /tmp/dfz-d53-share.py | tee $RUNS/share.log; rm /tmp/dfz-d53-share.py
cd "$TOP"; for s in panel variable save; do echo "=== $s"; node $RUNS/ui.cjs $RUNS/ui-$s.js; done; cd "$COPY"; docker compose start redis 2>&1 | tail -1; docker compose logs --since 30s grafana | grep -c level=error; date
