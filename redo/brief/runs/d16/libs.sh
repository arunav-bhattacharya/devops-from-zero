#!/bin/bash
# What three Python clients do with no time limit in the code. A silent server on port 20161. Use: bash libs.sh <path of stand_in.py>
uv run "$1" --port 20161 --mode silent >/dev/null 2>&1 & S=$!; sleep 2
U=http://localhost:20161/orgs/fjord-shop/repos
one() { python3 - "$1" "$2" <<'P'
import subprocess, sys, time
name, code = sys.argv[1:]
t = time.time()
try:
    r = subprocess.run(["uv", "run", "-q", "--no-project", *([] if name == "urllib" else ["--with", name]), "python", "-c", code], capture_output=True, text=True, timeout=60)
    print(f"{name}: ended after {time.time()-t:.0f} s: {r.stderr.strip().splitlines()[-1]}")
except subprocess.TimeoutExpired:
    print(f"{name}: still waits after 60 s")
P
}
one urllib "import urllib.request as u; u.urlopen('$U')"
one requests "import requests; requests.get('$U')"
one httpx "import httpx; httpx.get('$U')"
pkill -P $S; kill $S 2>/dev/null
echo "== a 404: which client raises an error by itself"
for c in "urllib|import urllib.request as u; u.urlopen(U)" "requests|import requests; print('no error, code', requests.get(U).status_code)" "httpx|import httpx; print('no error, code', httpx.get(U).status_code)"; do
  n=${c%%|*}; w=(); [ $n = urllib ] || w=(--with $n)
  uv run "$1" --port 20162 >/dev/null 2>&1 & S=$!; sleep 1.5
  echo "$n: $(uv run -q --no-project "${w[@]}" python -c "U='http://localhost:20162/orgs/nobody/repos'; ${c#*|}" 2>&1 | tail -1)"; pkill -P $S; kill $S 2>/dev/null; done
