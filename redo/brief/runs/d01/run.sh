#!/bin/bash
# Each command of the page and the film, with the files of labs/delivery. Run from the top folder of the repository.
set -u
L=labs/delivery; T=$(mktemp -d); cp $L/*.py $L/*.csv "$T"; W=$PWD/redo/brief/runs/d01/rules.py
cd "$T"; export PYTHONDONTWRITEBYTECODE=1
run() { echo "\$ $*"; "$@" 2>&1 | sed "s#$PWD/##g; s#/private##g"; echo; }
python3 --version
run python3 way.py fix.csv
run python3 way.py photo.csv
run python3 dora.py deployments.csv
run python3 dora.py small.csv
run python3 test_price.py
sed -i '' 's/    return book$/    return book + (GIFT_WRAP if wrap else 0)/' price.py
run cat price.py
run python3 test_price.py
sed -i '' 's/    return book.*/    return book + GIFT_WRAP/' price.py
echo "the old line, book + GIFT_WRAP:"; run python3 test_price.py
echo "\$ python3 rules.py"; python3 "$W"
rm -rf "$T"
