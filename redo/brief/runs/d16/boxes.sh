#!/bin/bash
# Each box of the page, taken from the lesson file, then the task and the drill. Use: bash redo/brief/runs/d16/boxes.sh <an empty folder>
# Port 8000 of the page is port 20164 here. The log shows 8000 again.
P=$PWD/redo/content/lessons/d16.json; mkdir -p "$1"; cp -R labs/repo-list/. "$1"; cd "$1" || exit 1
serve() { uv run stand_in.py --port 20164 --mode "$1" > server.log 2>&1 & S=$!; for _ in $(seq 50); do nc -z 127.0.0.1 20164 2>/dev/null && break; sleep 0.1; done; }
halt() { pkill -P $S 2>/dev/null; kill $S 2>/dev/null; wait $S 2>/dev/null; }
python3 - "$P" <<'Q'
import json, sys
L = json.load(open(sys.argv[1]))
for i, s in enumerate(L["sections"], 1):
    open(f"box{i}.sh", "w").write(s["try"]["code"]["src"].replace("localhost:8000", "localhost:20164") + "\n")
open("drill.py", "w").write(L["drill"]["answer"]["src"] + """
P = {1: ([1, 2], 2), 2: ([3], None)}
ask, next_page = P.get, lambda link: link
print("drill:", all_entries(1))
""")
Q
run() { while IFS= read -r l; do echo "\$ $l"; eval "$l" 2>&1; done; }
{
export GITHUB_API_URL=http://localhost:20164
serve normal
for i in 1 2 3 4; do echo "=== box $i"; run < box$i.sh; done; echo "=== the last requests that the stand-in wrote"; tail -2 server.log
halt; echo "=== box 5"; n=0
for m in none silent busy down normal; do n=$((n+1)); [ $m = none ] || { serve $m; echo "(stand-in: $m)"; }; sed -n ${n}p box5.sh | run; [ $m = none ] || halt; done
echo "=== box 6, no stand-in"; run < box6.sh; echo "=== box 7"; run < box7.sh
echo "=== the task"; serve normal
python3 - <<'Q'
t = open("steps/3-complete.py").read()
for a, b in [('    org = parser.parse_args().org\n', '    parser.add_argument("--at-least", type=int, default=1)\n    args = parser.parse_args()\n'), ("all_repos(org)\n    except", "all_repos(args.org)\n    except"),
             ('    for repo in repos:\n', '    if len(repos) < args.at_least:\n        say(f"only {len(repos)} repositories, expected {args.at_least}")\n        return 1\n    for repo in repos:\n')]:
    assert t.count(a) == 1, a; t = t.replace(a, b)
open("gh_repos.py", "w").write(t)
Q
for n in 112 113; do echo "\$ uv run gh_repos.py fjord-shop --at-least $n"; uv run gh_repos.py fjord-shop --at-least $n > out.txt; echo "exit code $?, $(wc -l < out.txt) names"; done; uvx pytest -q; halt
python3 drill.py
echo "=== the table of part 6"; for s in 1-one-page 2-all-pages 3-complete; do cp steps/$s.py gh_repos.py; echo "$s"; uvx pytest -v --tb=no | grep -E '::.*(PASSED|FAILED) '; done
echo "=== the quiz: a failure before a pipe"; bash -ec 'GITHUB_API_URL=http://localhost:1 uv run gh_repos.py fjord-shop | sort > repos.txt'; echo "exit code $?"
} 2>&1 | sed -e 's/20164/8000/g' -e "s#$(pwd -P)#<this folder>#g" -e 's#/Users/[^ ]*/bin/python#python#g'
