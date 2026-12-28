#!/bin/bash
# The commands of the film of d29, in their order, in a copy of labs/cloudbird-invoices. Usage: film.sh <copy>
# GRADLE_USER_HOME and JAVA_HOME (Java 21) come from the environment. The app listens on port 20290.
LAB=$(cd "$(dirname "$0")/../../../../labs/cloudbird-invoices" && pwd)
W=$1; rm -rf "$W"; cp -R "$LAB" "$W"; cd "$W"; W=$(pwd -P)
say() { echo; echo "## $*"; }
r() { echo "\$ $*"; eval "$*" 2>&1 | sed -e "s#$W#<this folder>#g" -e "s#$HOME#~#g"; }
serve() {      # starts the app, asks for each page, and stops only this app
  PORT=20290 ./gradlew :app:run --console=plain > app.log 2>&1 &
  for i in $(seq 40); do curl -s -o /dev/null localhost:20290/ && break; sleep 1; done
  for p in "$@"; do echo "GET $p: $(curl -s -o "page$(echo $p | tr / _)" -w '%{http_code} %{content_type}' localhost:20290$p)"; done
  kill $(lsof -tnP -iTCP:20290 -sTCP:LISTEN); wait 2>/dev/null
  echo "-- the log of the app"; sed -n '/listens/,/Invoice.make\|FAILED/p' app.log | grep -v FAILED
}
say "The app before the bag labels: only pdfbox 2.0.35"
r ./gradlew -q -p bag-labels publish
cp app/build.gradle.kts keep.gradle; sed -i '' '/bag-labels/d' app/build.gradle.kts; cp app/src/main/java/cloudbird/App.java keep.java; sed -i '' -e '/BagLabel/d' app/src/main/java/cloudbird/App.java
r ./gradlew build; serve /invoice; cp page_invoice before.pdf
r "./gradlew -q :app:dependencies --configuration runtimeClasspath"
cp keep.gradle app/build.gradle.kts; cp keep.java app/src/main/java/cloudbird/App.java; rm keep.*
say "The fault: one new library"
r ./gradlew build; serve / /label /invoice; cat page_invoice
r "./gradlew :app:dependencies --configuration runtimeClasspath"
r "./gradlew :app:dependencyInsight --dependency pdfbox --configuration runtimeClasspath"
r "./gradlew :app:dependencies --configuration compileClasspath"
say "3.0.5 in the build file, the old call"
sed -i '' 's/pdfbox:2.0.35/pdfbox:3.0.5/' app/build.gradle.kts
r ./gradlew build
say "The new call and the test"
cp -R steps/one-version/. .; r ./gradlew build; serve / /label /invoice; cp page_invoice after.pdf; file after.pdf
r "./gradlew -q :app:dependencies --configuration compileClasspath"
say "Two projects and one catalog"
rm app/src/main/java/cloudbird/Invoice.java app/src/test/java/cloudbird/InvoiceTest.java app/src/main/resources/invoice-form.pdf
cp -R steps/two-projects/. .; r ./gradlew build; r ./gradlew -q projects; serve / /label /invoice /papers
r "./gradlew -q :app:dependencies --configuration runtimeClasspath"
r "./gradlew -q :documents:dependencies --configuration runtimeClasspath"
r "./gradlew -q :app:dependencies --configuration testRuntimeClasspath"
say "The catalog says 2.0.35, and the report?"
sed -i '' 's/pdfbox = "3.0.5"/pdfbox = "2.0.35"/' gradle/libs.versions.toml
r "./gradlew -q :app:dependencies --configuration runtimeClasspath"
r "./gradlew -q :documents:dependencies --configuration runtimeClasspath"
