#!/bin/bash
# Exceptions and traps of the page of d24. Run: bash extra.sh TEMPORARY_FOLDER > extra.log   (after film.sh with the same folder)
LAB=$(cd "$(dirname "$0")/../../../../labs/first-workflow" && pwd); T=$(cd "$1" && pwd -P); . "$T/venv/bin/activate"
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_AUTHOR_NAME=Victor GIT_AUTHOR_EMAIL=victor@example.com GIT_COMMITTER_NAME=Victor GIT_COMMITTER_EMAIL=victor@example.com PYTHONDONTWRITEBYTECODE=1
clean() { sed -e "s#$LAB/##g" -e "s#file://$T#file://~#g" -e "s#$T#~#g"; }
r() { echo "\$ $*" | clean; bash -c "$*" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
new() { echo; echo "## $1"; cd "$T"; rm -rf "$T/x"; git clone -q "$T/shop.git" "$T/x"; cd "$T/x"; }
run() { git commit -qam "$1"; r uv run -q "$LAB/practice_runner.py" .; }
new "the file against the schema of GitHub workflows (check-jsonschema)"; r uvx -q check-jsonschema --builtin-schema vendor.github-workflows .github/workflows/ci.yml
new "python-version with no quotes"; r "uv run -q --with pyyaml python -c 'import yaml; print(yaml.safe_load(\"a: 3.10\"), yaml.safe_load(\"a: \\\"3.10\\\"\"))'"; sed -i '' 's/"3.14"/3.10/' .github/workflows/ci.yml; run "no quotes"
new "no checkout"; sed -i '' '/Get the code/,+1d' .github/workflows/ci.yml; cat .github/workflows/ci.yml | sed -n 6,10p; run "no checkout"
new "a tool that is only on the laptop: pytest is not in the list"; echo "# no tool" > requirements-dev.txt; run "no pytest"
new "the folder with no s"; git mv .github/workflows .github/workflow; run "no s"
new "a test that fails"; sed -i '' 's/PERCENT = 10/PERCENT = 20/' discount.py; run "20 percent"
new "a green run with a fault that nobody tests"; sed -i '' 's/PERCENT = 10/PERCENT = 100/' discount.py; printf 'from app import page\n\n\ndef test_page_shows_the_price():\n    assert "Harbour Lights: 20.00" in page()\n' > test_app.py; run "100 percent"; r python -c "'from app import page; print(page())'"
new "exit codes of pytest"; r 'pytest -q > /dev/null; echo $?'; r 'pytest -q -k nothing > /dev/null; echo $?'
new "an ignored file"; echo "discount.py" >> .gitignore; git rm -q --cached discount.py; git commit -qam "ignore"; r git status --short; r git status --short --ignored; r git check-ignore -v discount.py; r git add discount.py
new "the default shell stops at the first fault: bash -e"; printf 'pytest missing.py\necho done\n' > "$T/two.sh"; r "bash -e $T/two.sh > /dev/null 2>&1; echo \$?"; r "bash $T/two.sh | tail -1; echo \$?"
new "the page of the shop, before the push of Victor and after"; r python -c "'from app import page; print(page())'"
