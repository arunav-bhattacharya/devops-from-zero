#!/bin/bash
# The lab of the page of d29: 3.0.4 in the catalog, then the rule that stops a conflict. Usage: lab.sh <copy>
LAB=$(cd "$(dirname "$0")/../../../../labs/cloudbird-invoices" && pwd); W=$1
r() { echo "\$ $*"; eval "$*" 2>&1 | sed -e "s#$P#<this folder>#g" -e "s#$HOME#~#g" | grep -v -e '^Consider' -e '^A web' -e '^$'; }
rm -rf "$W"; cp -R "$LAB" "$W"; cd "$W"; P=$(pwd -P); ./gradlew -q -p bag-labels publish
rm app/src/main/java/cloudbird/Invoice.java app/src/main/resources/invoice-form.pdf; cp -R steps/two-projects/. .
echo "## 3.0.4 in the catalog"; sed -i '' 's/pdfbox = "3.0.5"/pdfbox = "3.0.4"/' gradle/libs.versions.toml
r "./gradlew build | tail -3"
r "./gradlew -q :app:dependencies --configuration runtimeClasspath | grep -e '->'"
echo "## The rule in app/build.gradle.kts"; printf '\nconfigurations.all {\n    resolutionStrategy.failOnVersionConflict()\n}\n' >> app/build.gradle.kts
r "./gradlew build"
echo "## 3.0.5 again"; sed -i '' 's/pdfbox = "3.0.4"/pdfbox = "3.0.5"/' gradle/libs.versions.toml
r "./gradlew build | tail -3"
