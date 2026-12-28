#!/bin/bash
# old-gradle.sh WORK: the project of Nina with the real Gradle 8.14.3 (film steps 3, 9, 10, 12 to 18, 20), then the same project with the newest Gradle.
# WORK is a new, empty folder. It gets a copy of labs/cloudbird and a home of its own for Gradle, so "Downloading" is real. Java 21. The output has no path of this computer.
set -eu -o pipefail; W=$(cd "$1" && pwd -P); R=$(cd "$(dirname "$0")/../../../.." && pwd -P); [ -z "$(ls -A "$W")" ] || { echo "WORK must be empty"; exit 1; }
JAVA_HOME=$(/usr/libexec/java_home -v 21); export JAVA_HOME GRADLE_USER_HOME="$W/home"; mkdir "$W/home" "$W/nina"; cp -R "$R/labs/cloudbird" "$W/cloudbird"
say() { echo; echo "\$ $*"; { "$@" 2>&1 || echo "[exit $?]"; } | sed -E "s#(/private)?$W/##g; s#/Users/[a-z]+#~#g"; }
head2() { echo; echo "## $*"; }

# the program gradle 8.14.3 of Nina, from the maker, with its checksum
D=https://services.gradle.org/distributions/gradle-8.14.3-bin.zip; curl -fsSL -o "$W/nina/gradle.zip" "$D"; echo "$(curl -fsSL "$D.sha256")  $W/nina/gradle.zip" | shasum -a 256 -c - > /dev/null; unzip -q "$W/nina/gradle.zip" -d "$W/nina"
export PATH="$W/nina/gradle-8.14.3/bin:$PATH"; [ "$(command -v gradle)" = "$W/nina/gradle-8.14.3/bin/gradle" ]

cd "$W/cloudbird" && rm -r gradlew gradlew.bat gradle && cp steps/1-old.gradle app/build.gradle && git init -q -b main && git config user.name Nina && git config user.email nina@cloudbird.example && printf '.gradle/\nbuild/\n' > .gitignore && git add . && git commit -qm "The app"
head2 "film step 3"; say gradle --version
head2 "film step 9"; say gradle wrapper --gradle-version 8.14.3; say git add gradlew gradlew.bat gradle; say git commit -m "Add the Gradle wrapper"
head2 "film step 10"; say ./gradlew build; say ./gradlew build --warning-mode all --rerun-tasks
head2 "film step 14"; say ./gradlew build --dry-run
head2 "film step 15"; say ./gradlew clean; say ./gradlew build; say ./gradlew build; say ./gradlew build --console=plain
head2 "film step 17: only a test changes"; sed -i '' 's/assertEquals(170, Fare.total(120, 2));/assertEquals(170, Fare.total(120, 2)); assertEquals(120, Fare.total(120, 0));/' app/src/test/java/cloudbird/FareTest.java; say ./gradlew build --console=plain; git checkout -q app/src
head2 "film step 18: the print"; ./gradlew -q build > /dev/null 2>&1; echo "println 'I read the build script'" >> app/build.gradle; ./gradlew -q build > /dev/null 2>&1; say ./gradlew build; git checkout -q app/build.gradle
head2 "film step 20: the new version"; say git switch -c gradle-9; cp steps/2-new.gradle app/build.gradle; say ./gradlew build; say ./gradlew wrapper --gradle-version 9.8.2; say ./gradlew build; say git commit -am "Move to Gradle 9"
N=$(curl -fsS https://services.gradle.org/versions/current | python3 -c 'import json,sys; print(json.load(sys.stdin)["version"])')
head2 "a reader with the newest Gradle, $N"; say ./gradlew wrapper --gradle-version "$N"; say ./gradlew build; say ./gradlew build --console=plain; say ./gradlew --version
./gradlew --stop > /dev/null 2>&1; gradle --stop > /dev/null 2>&1; echo; echo "## end"
