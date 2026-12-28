# Cloudbird: a small Java app with a Gradle build

Cloudbird is the booking app of a small airline. It calculates the price of a flight: the ticket, and 25 dollars for each bag. This folder is the practice for the lesson "What Gradle does".

You need Java 21 or newer. You do not need Gradle: the wrapper gets the correct version (about 150 MB, one time).

```bash
./gradlew build
java -cp app/build/libs/app.jar cloudbird.App
```

The second command starts the app on port 8080. Open http://localhost:8080, or set a different port with `PORT=8081` in front of the command. Stop the app with Ctrl+C.

| File | What it is |
|---|---|
| `gradlew`, `gradlew.bat`, `gradle/wrapper/` | The Gradle wrapper, with Gradle 9.8.2 and its checksum |
| `settings.gradle` | The name of the build, and its folders |
| `app/build.gradle` | The build script of the app, in Groovy |
| `app/src/main/java/cloudbird/` | `Fare.java` (the price) and `App.java` (the web server) |
| `app/src/test/java/cloudbird/FareTest.java` | One test |
| `steps/1-old.gradle` | The old build script. Line 2 stops Gradle 9 |
| `steps/2-new.gradle` | The repaired script, the same as `app/build.gradle` |
| `steps/3-kotlin.gradle.kts` | The repaired script in Kotlin. Its name in a project is `app/build.gradle.kts` |

To start again, copy the repaired script back:

```bash
cp steps/2-new.gradle app/build.gradle
```
