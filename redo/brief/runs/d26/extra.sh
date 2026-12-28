#!/bin/bash
# Checks beside the film: what actionlint finds, and alarm.sh with a real receiver. Run: bash redo/brief/runs/d26/extra.sh TEMPORARY_FOLDER > redo/brief/runs/d26/extra.log
LAB=$(cd "$(dirname "$0")/../../../../labs/when-a-step-runs" && pwd); T=$(mkdir -p "$1" && cd "$1" && pwd -P)
f() { echo; echo "## $1"; shift; mkdir -p "$T/x/.github/workflows"; cat > "$T/x/.github/workflows/t.yml"; (cd "$T/x"; [ -d .git ] || git init -q -b main; actionlint -oneline; echo "[exit $?]"); }
cd "$LAB"
f "text beside the braces: the condition is always true" <<Y
$(sed "s/if: steps.deploy.outcome == 'failure'/if: \${{ steps.deploy.outcome }} == 'failure'/" deploy-old.yml)
Y
f "the line needs does not name the job version" <<Y
$(sed 's/needs: \[version, build\]/needs: build/' repaired/deploy-2-version.yml)
Y
f "a wrong id" <<Y
$(sed 's/if: steps.deploy.outcome/if: steps.deplo.outcome/' deploy-old.yml)
Y
f "the title of a pull request in run" <<'Y'
on: pull_request
jobs:
  a:
    runs-on: ubuntu-latest
    steps:
      - run: echo "${{ github.event.pull_request.title }}"
Y
f "steps in the condition of a job" <<'Y'
on: push
jobs:
  a:
    if: steps.x.outcome == 'failure'
    runs-on: ubuntu-latest
    steps:
      - run: echo
Y
f "a condition that begins with !" <<'Y'
on: push
jobs:
  a:
    runs-on: ubuntu-latest
    steps:
      - run: echo
        if: !cancelled()
Y
f "no id at the step" <<Y
$(grep -v "id: make" repaired/deploy-2-version.yml)
Y
{ cat repaired/deploy-2-version.yml; cat <<'Y'

  alarm:
    needs: [version, build, deploy]
    if: failure()
    runs-on: ubuntu-latest
    timeout-minutes: 5
    env:
      VERSION: ${{ needs.version.outputs.version }}
    steps:
      - name: Get the code
        uses: actions/checkout@v7
      - name: Ring the alarm
        run: ./alarm.sh "The deploy of $VERSION failed"
Y
} > "$T/job.yml"
f "an alarm as a job of its own" < "$T/job.yml"
echo; echo "## the same file, with a red test in build"
(rm -rf "$T/shop"; cp -R bookshop "$T/shop"; cd "$T/shop"; mkdir -p .github/workflows; cp "$T/job.yml" .github/workflows/deploy.yml; sed -i '' 's/18.00/16.00/' test_app.py
export GIT_CONFIG_GLOBAL=/dev/null GIT_AUTHOR_NAME=Sam GIT_AUTHOR_EMAIL=sam@example.com GIT_COMMITTER_NAME=Sam GIT_COMMITTER_EMAIL=sam@example.com; git init -q -b main; git add .; git commit -qm x
uv run -q "$LAB/practice_runner.py" . deploy.yml --why | grep -v "^      [^iAP]")
echo; echo "## alarm.sh with a receiver on port 20261, then with no address, then with a wrong one"
python3 - <<'P' & R=$!
from http.server import *
class H(BaseHTTPRequestHandler):
    def do_POST(s):
        print("the receiver got:", s.rfile.read(int(s.headers["Content-Length"])).decode(), flush=True); s.send_response(200); s.end_headers()
    def log_message(s, *a): pass
HTTPServer(("localhost", 20261), H).serve_forever()
P
disown
sleep 3; ALARM_URL=http://localhost:20261 bookshop/alarm.sh "Version 1.4.0-ci.0eaf411 did not start"; echo "[exit $?]"; kill $R
bookshop/alarm.sh "test"; echo "[exit $?]"; ALARM_URL=http://localhost:20262 bookshop/alarm.sh "test"; echo "[exit $?]"
echo; echo "## find each condition with the word failure and no function"
cd "$T"; rm -rf y; mkdir y; cp "$LAB/deploy-old.yml" "$LAB/questions.yml" y; cd y; grep -nE "if:.*failure" *.yml; echo ---; grep -nE "if:.*failure" *.yml | grep -vE "(failure|always|cancelled) *\("
