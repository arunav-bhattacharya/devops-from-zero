#!/bin/bash
# template.sh: the template part of the lesson, with no cluster and no account. "cp -R" stands in for "gh repo create --template".
cd "$(dirname "$0")/../../../.." || exit 1
W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"
cp -R labs/cargobird "$W/cargobird"; cd "$W/cargobird" || exit 1
run() { echo "\$ $1"; bash -c "$1" 2>&1; c=$?; [ $c = 0 ] || echo "[exit $c]"; }
echo "# tools: $(helm version --short), kubeconform $(kubeconform -v), actionlint $(actionlint -version 2>/dev/null | head -1), $(shellcheck --version 2>/dev/null | sed -n 2p)"
echo "## the template itself"
(cd service-template && run "./check.sh")
echo; echo "## a new service by hand"
run "cp -R service-template parcel-print"
(cd parcel-print && git init -q && git add . && git -c user.name=x -c user.email=x@example.com commit -qm start)   # a real copy from GitHub has a .git folder too
cd parcel-print || exit 1
run "ls -A"
run "grep -rl parcel-track ."
run "./check.sh"
run "perl -pi -e 's/parcel-track/parcel-print/g;' -e 's/my-team/print/g' \$(grep -rl --exclude-dir=.git parcel-track .)"
run "grep -r parcel-track ."
run "ls chart"
run "./check.sh"
run "mv chart/parcel-track chart/parcel-print"
run "./check.sh"
run "cat catalog-info.yaml"
run "cat chart/parcel-print/values.yaml"
cd ..
echo; echo "## the repaired template"
run "cp repaired/* service-template/"
run "cp -R service-template parcel-photo"
cd parcel-photo || exit 1
run "shellcheck start.sh"
run "./start.sh Parcel_Photo delivery"
run "./start.sh parcel-photo delivery"
run "ls"
run "./check.sh"
run "grep -rnE 'parcel-track|my-team' ."
run "cat catalog-info.yaml"
echo; echo "## the team is forgotten"
cd ..; rm -rf parcel-photo; cp -R service-template parcel-photo; cd parcel-photo || exit 1
run "./start.sh parcel-photo my-team"; run "./check.sh"
rm -rf "$W"
