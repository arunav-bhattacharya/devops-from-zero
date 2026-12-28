#!/bin/bash
# The other cases of the page of d29. Usage: extra.sh <copy>. Same environment as film.sh. Port 20290.
LAB=$(cd "$(dirname "$0")/../../../../labs/cloudbird-invoices" && pwd); W=$1
say() { echo; echo "## $*"; }
fresh() { cd /; rm -rf "$W"; cp -R "$LAB" "$W"; cd "$W"; P=$(pwd -P); ./gradlew -q -p bag-labels publish; }
r() { echo "\$ $*"; eval "$*" 2>&1 | sed -e "s#$P#<this folder>#g" -e "s#$HOME#~#g" | grep -v -e '^Consider' -e '^A web' -e '^$'; }
serve() { PORT=20290 ./gradlew :app:run --console=plain > app.log 2>&1 &
  for i in $(seq 40); do curl -s -o /dev/null localhost:20290/ && break; sleep 1; done
  for p in "$@"; do echo "GET $p: $(curl -s -o out -w '%{http_code}' localhost:20290$p)"; done
  kill $(lsof -tnP -iTCP:20290 -sTCP:LISTEN); wait 2>/dev/null; grep -E 'GET|Error|at (cloudbird|com.example)' app.log; }
G=app/build.gradle.kts
say "1. The fault, and a test that makes an invoice"; fresh
cp steps/one-version/app/src/test/java/cloudbird/InvoiceTest.java app/src/test/java/cloudbird/
r "./gradlew build | head -30"
say "2. strictly 2.0.35"; fresh
sed -i '' 's/implementation("org.apache.pdfbox:pdfbox:2.0.35")/implementation("org.apache.pdfbox:pdfbox") { version { strictly("2.0.35") } }/' $G; grep strictly $G
r "./gradlew build | tail -3"; serve /label /invoice
r "./gradlew -q :app:dependencies --configuration runtimeClasspath"
say "3. A range: 3.+"; fresh
sed -i '' 's/pdfbox:2.0.35/pdfbox:3.+/' $G; r "./gradlew -q :app:dependencies --configuration runtimeClasspath | grep pdfbox:pdfbox:"
say "4. The label library with api"; fresh
sed -i '' 's/implementation(/api(/' bag-labels/build.gradle.kts; r ./gradlew -q -p bag-labels publish; grep scope repo/com/example/bag-labels/1.4.0/*.pom
r "./gradlew -q :app:dependencies --configuration compileClasspath | grep pdfbox:pdfbox:"; r "./gradlew build | head -8"
say "5. failOnVersionConflict"; fresh
printf '\nconfigurations.all {\n    resolutionStrategy.failOnVersionConflict()\n}\n' >> $G; r "./gradlew build | head -30"
say "6. Consistent resolution, compile list from the run list"; fresh
printf '\njava { consistentResolution { useRuntimeClasspathVersions() } }\n' >> $G; r "./gradlew build | head -9"; r "./gradlew -q :app:dependencies --configuration compileClasspath"
say "7. The app has no line for pdfbox"; fresh
sed -i '' '/pdfbox:pdfbox/d' $G; r "./gradlew build | head -9"
say "8. Two projects with the old call and 2.0.35: which test sees it?"; fresh
rm app/src/main/java/cloudbird/Invoice.java app/src/main/resources/invoice-form.pdf; cp -R steps/two-projects/. .
rm app/src/main/java/cloudbird/Papers.java app/src/test/java/cloudbird/PapersTest.java; cp "$LAB/app/src/main/java/cloudbird/App.java" app/src/main/java/cloudbird/; cp "$LAB/app/src/main/java/cloudbird/Invoice.java" documents/src/main/java/cloudbird/
sed -i '' 's/pdfbox = "3.0.5"/pdfbox = "2.0.35"/' gradle/libs.versions.toml
r "./gradlew :documents:test | tail -3"; serve /invoice
say "9. JUnit with no version and no platform"; fresh
sed -i '' 's/junit-jupiter:6.1.3/junit-jupiter/' $G; r "./gradlew build | grep -A6 'went wrong'"
say "10. A wrong name of the catalog"; fresh
rm app/src/main/java/cloudbird/Invoice.java app/src/main/resources/invoice-form.pdf; cp -R steps/two-projects/. .; sed -i '' 's/libs.pdfbox/libs.pdfbx/' $G; r "./gradlew build | head -30"
say "11. The function load in the two versions"
for v in 2.0.35 3.0.5; do J=$(find "$GRADLE_USER_HOME/caches/modules-2" -name "pdfbox-$v.jar"); echo "$v: PDDocument has $("$JAVA_HOME/bin/javap" -cp "$J" org.apache.pdfbox.pdmodel.PDDocument | grep -c ' load(') functions load"; done
say "12. The two projects, complete"; fresh
rm app/src/main/java/cloudbird/Invoice.java app/src/main/resources/invoice-form.pdf; cp -R steps/two-projects/. .; r "./gradlew build | tail -3"; serve /papers; cp out "$W/../papers.pdf"
