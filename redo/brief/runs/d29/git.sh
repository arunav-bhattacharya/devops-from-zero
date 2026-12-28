#!/bin/bash
# The git commands of the film of d29, in a repository made only for this run. Usage: git.sh <folder>
LAB=$(cd "$(dirname "$0")/../../../../labs/cloudbird-invoices" && pwd); W=$1; rm -rf "$W" "$W.git"; git init -q --bare "$W.git"; cp -R "$LAB" "$W"; cd "$W"; rm -rf steps
git init -q -b main; git config user.name Emma; git config user.email emma@example.com; git remote add origin "$W.git"
cp app/build.gradle.kts k; sed -i '' '/bag-labels/d' app/build.gradle.kts; mv k ../k.$$; git add .; git commit -q -m "Cloudbird"; mv ../k.$$ app/build.gradle.kts
git add .; git commit -q -m "Print a label for each bag"; git push -q -u origin main
echo '$ git show HEAD -- app/build.gradle.kts'; git --no-pager show HEAD -- app/build.gradle.kts
cp -R "$LAB/steps/one-version/." .; echo '$ git add .'; git add .
echo '$ git commit -m "Use PDFBox 3 for invoices"'; git commit -m "Use PDFBox 3 for invoices"
echo '$ git push'; git push 2>&1 | sed "s#$W#<this folder>#"; rm -rf "$W" "$W.git"
