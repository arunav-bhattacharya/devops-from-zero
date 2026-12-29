"""Lesson d28, "What Gradle does", one part for each chapter of the film. Run: python3 redo/brief/gen/d28.py

Each output comes from a run on the test Mac (macOS 27, Gradle 8.14.3, 9.8.2, 9.9.0 and 9.9.4, Java 21). The scripts and the logs:
redo/brief/runs/d28/ (film, old-gradle, version, extra, tty, git, traps, boxes). The film: videos/story/d28. The files of the reader: labs/cloudbird.
The project with the old script and Gradle 8.14.3 ran too: old-gradle.sh and old-gradle.log.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d28_fig import CHAIN
LAB = ROOT.parent / "labs/cloudbird"
code = lambda name: (LAB / name).read_text().rstrip()
DOC = "https://docs.gradle.org/current/userguide/"
UP8 = "https://docs.gradle.org/8.14.3/userguide/upgrading_version_8.html"

S0 = """When a build fails, read two lines of the output: `Where` and `What went wrong`. They name the file, the line and the word that Gradle does not know.

This is the old build script of Cloudbird:

```groovy app/build.gradle:2
""" + code("steps/1-old.gradle") + """
```

On the test Mac, Gradle 9.8.2 wrote this (we made the path shorter, and the last lines with general help are not here):

```text
$ gradle build

FAILURE: Build failed with an exception.

* Where:
Build file 'app/build.gradle' line: 2

* What went wrong:
A problem occurred evaluating project ':app'.
> Could not set unknown property 'sourceCompatibility'
  for project ':app' of type org.gradle.api.Project.
```

The documentation of Gradle 8 explains the cause. The line at the top level uses an old form with the name "convention". Gradle 8 accepts it with a warning, and Gradle 9 removed it.

On the same Mac, Gradle 8.14.3 built this old script, and the build was green. Before `BUILD SUCCESSFUL`, it wrote a note at each build:

```text
Deprecated Gradle features were used in this build,
making it incompatible with Gradle 9.0.
```

It is one line in the terminal. With `--warning-mode all`, Gradle 8 also named line 2 of the file. The correct form is a block:

```groovy app/build.gradle:2
plugins { id 'java' }
java { sourceCompatibility = '21' }
```

The word "evaluating" is important. Gradle did not compile the app. It stopped when it read the script, so the fault is not in the code of the app.

Two versions decide if a build can start: the version of Gradle, and the version of Java that runs it.

| Gradle | Runs on Java | Line 2 in the old form |
|---|---|---|
| 8.14 | 8 to 24 | Accepted, with a warning |
| 9.8 | 17 to 27 | Refused |

So Gradle 8.14 does not start on Java 25. Cloudbird needs Java 21, and the two versions run on it."""

S1 = """Commit the four files of the wrapper, and type `./gradlew` for each command. On Windows, type `gradlew.bat`.

| File | Its work |
|---|---|
| `gradlew` | The script for macOS and Linux |
| `gradlew.bat` | The script for Windows |
| `gradle/wrapper/gradle-wrapper.jar` | A small Java program that gets Gradle and starts it |
| `gradle/wrapper/gradle-wrapper.properties` | The address of one Gradle version |

This is the properties file of the lab. The line `distributionUrl` decides the version. We made two lines shorter here: the address, and the checksum with its 64 characters:

```properties gradle/wrapper/gradle-wrapper.properties:4
""" + code("gradle/wrapper/gradle-wrapper.properties").replace("49b642904077f38c0efdc7778e92b3ed0889392dca61b97e", "...").replace("org/distributions/", "org/.../") + """
```

The wrapper puts Gradle into the folder `~/.gradle/wrapper/dists`. It gets each version one time, and all your projects share it. Gradle 9.8.2 is a download of about 150 MB.

`distributionSha256Sum` is the checksum of the download: its fingerprint, calculated from each byte of the file. If the file from the internet is different, the wrapper stops. You find the checksum of each version on the page of the Gradle releases.

Three things go wrong with the four files:

- Git ignores the jar. Many projects have the line `*.jar` in `.gitignore`. Then `git add gradle` leaves the jar out, and says nothing. Use `git add -f gradle/wrapper/gradle-wrapper.jar`.
- The jar is missing. Then `./gradlew` says `Unable to access jarfile`.
- The build script stops Gradle. Then `gradle wrapper` stops too. Make the wrapper in an empty folder that has only an empty `settings.gradle`, and copy the four files."""

S2 = """Read a build script from the top: the plugins, the Java version, the source of the libraries, the libraries. It describes the project, and it has almost no commands.

Cloudbird has two files for Gradle. The first one is short:

```groovy settings.gradle:3
""" + code("settings.gradle") + """
```

`include 'app'` says: the folder `app` is one project of this build. For this reason, each task has the prefix `:app:`.

The script of Cloudbird is in the language Groovy. New projects usually have it in Kotlin, with the name `build.gradle.kts`:

```kotlin app/build.gradle.kts:1
""" + code("steps/3-kotlin.gradle.kts") + """
```

The two files give the same tasks. We exchanged them in the lab, and Gradle said `4 up-to-date`: nothing had to run again. In Kotlin script, an editor finds more mistakes before you start the build.

The plugin decides which tasks you have:

| Line 1 | Tasks in the project |
|---|---|
| No plugin | 11, and they only show information |
| `id 'java'` | 26 |
| `id 'application'` | 32: the tasks of `java`, and tasks to start and pack a program |

These lines are the ones that you change most:

- `sourceCompatibility`: the Java version of the app.
- `testImplementation`: a library that only the tests use.
- `implementation`: a library that the app uses. The lesson [Which version of a library do you get?](#d29) adds one."""

S3 = """Add `--dry-run` to a command when you want to know what it does. Gradle prints the tasks in their order, and it runs none of them.

This is the full plan of `build`:

```text
$ ./gradlew build --dry-run
:app:compileJava SKIPPED
:app:processResources SKIPPED
:app:classes SKIPPED
:app:jar SKIPPED
:app:assemble SKIPPED
:app:compileTestJava SKIPPED
:app:processTestResources SKIPPED
:app:testClasses SKIPPED
:app:test SKIPPED
:app:check SKIPPED
:app:build SKIPPED

BUILD SUCCESSFUL in 1s
```

Only four of the eleven do work in Cloudbird. The others are groups, or they have no files:

| Task | Its inputs | Its outputs |
|---|---|---|
| `compileJava` | The Java files | Class files |
| `jar` | Class files | `app.jar` |
| `compileTestJava` | The test, class files | Test classes |
| `test` | All classes | A report |

The library JUnit is an input of the last two tasks.

`classes`, `assemble`, `testClasses`, `check` and `build` do no work. They have a name so that you can ask for a group. `processResources` copies files such as pictures and settings, and Cloudbird has none.

Ask for the smallest task that answers your question. `./gradlew :app:test` needs seven tasks and makes no jar. `./gradlew :app:jar` needs four tasks and runs no test.

With `./gradlew test` and no prefix, Gradle runs the task `test` in each project of the build."""

S4 = """Read the last line of a build first. It counts the tasks that worked and the tasks that Gradle skipped.

In a terminal, Gradle shows only this line. Add `--console=plain` to see each task with its word:

| Word behind a task | What it says |
|---|---|
| No word | The task did its work |
| `UP-TO-DATE` | The inputs and the outputs did not change, so Gradle skipped it |
| `NO-SOURCE` | The task has no input files |
| `SKIPPED` | Gradle left it out on purpose, for example in a dry run |
| `FAILED` | The task stopped with an error |

These are the results of the lab:

| What you did | The last line says |
|---|---|
| The first build | 4 executed |
| Nothing | 4 up-to-date |
| A second test in `FareTest.java` | 2 executed, 2 up-to-date |
| Removed `app.jar` | 1 executed, 3 up-to-date |
| A comment at the end of a line in `Fare.java` | 1 executed, 3 up-to-date |
| A new price in `Fare.java` | 4 executed, and the test fails |

The line with `app.jar` shows that Gradle looks at the outputs too. The line with the comment shows something more: Gradle compares files, and not dates or intentions. The compiler made the same class file as before. So the inputs of the next tasks did not change.

Cloudbird is too small to show a gain in time. A build with work and a build with no work both ended in seconds. In your project, compare `./gradlew build` with `./gradlew clean build`."""

S5 = """Gradle reads the full build script before it runs a task. So keep slow work out of the top level of a script. Only an option such as `--version` does not read the script: `gradle --version` works also when line 2 is wrong.

| Phase | What Gradle does | Which code runs |
|---|---|---|
| 1. Initialization | Finds the projects | `settings.gradle` |
| 2. Configuration | Makes the task graph | All lines of each `build.gradle` |
| 3. Execution | Does the work | The tasks of your command |

A line at the top level that asks a server for a number runs at each command, also at `./gradlew help`. Put this work into a task.

To go to a new version of Gradle, use this order:

1. Run the build with the old version and with `--warning-mode all`. Repair each line that Gradle names.
2. Write the new version into the wrapper with `./gradlew wrapper --gradle-version <version>`.
3. Run the same command a second time. The first run changes only the address. The second one also renews `gradle-wrapper.jar` and the scripts.
4. Run `./gradlew build`, and commit the build script and the wrapper together.

If the properties file has a checksum, step 2 needs the new one:

```text
$ ./gradlew wrapper --gradle-version 9.9.0
> gradle-wrapper.properties contains distributionSha256Sum
  property, but the wrapper configuration does not have one.
```

We cut this message here. Add `--gradle-distribution-sha256-sum` and the checksum to the command.

For Cloudbird, the pull request has two changed lines: line 2 of the script, and the address in the wrapper. If the new version is bad, one revert brings the old one back for all people."""

S6 = """Use a build tool as soon as a project has a library, a test, or a second person.

| Your case | Use |
|---|---|
| One file, no library | `javac` alone |
| A project with `pom.xml` | Maven, with its own wrapper `mvnw` |
| Java or Kotlin with libraries and tests | Gradle or Maven |
| An Android app | Gradle |
| A Python project | `uv`, not Gradle |

Check these four points in a review of a project with Gradle:

- The guide and the pipeline say `./gradlew`. A line with only `gradle` uses the version of the computer.
- The four files of the wrapper are in git.
- The properties file has a checksum.
- No command has `clean` without a reason. `clean` deletes the folder `build`, so each task must run again.

`clean` has one good use: you think that an old file in `build` changes your result. If it helps, look for a task that does not name all its inputs."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("See the failure, and repair line 2", 5,
    ["Open the folder `labs/cloudbird` in the terminal. Run the first two lines of the box: they use the old build script with Gradle 9.8.2. The first command with `./gradlew` gets Gradle, so it takes longer than the next ones.",
     "Find `Where` and `What went wrong` in the output.",
     "Run the next two lines. They show the difference between the two scripts, and copy the repaired one.",
     "Run the last line."],
    "The first build stops at `app/build.gradle` line 2. `diff` shows one changed line. The second build ends with `BUILD SUCCESSFUL` and `4 actionable tasks: 4 executed`.",
    "cp steps/1-old.gradle app/build.gradle\n./gradlew build\ndiff steps/1-old.gradle steps/2-new.gradle\ncp steps/2-new.gradle app/build.gradle\n./gradlew build")
T1 = step("Find the version of the project", 3,
    ["Run the first line of the box. It shows the four files of the wrapper.",
     "Run the second line, and read the address.",
     "Run the last line. Compare the version with the address."],
    "The address ends with `gradle-9.8.2-bin.zip`, and the last line prints `Gradle 9.8.2`. A different Gradle on your computer does not change this.",
    "ls gradlew gradlew.bat gradle/wrapper\ngrep Url= gradle/wrapper/gradle-wrapper.properties\n./gradlew --version | grep Gradle")
T2 = step("Take the plugin away", 4,
    ["Run the first line of the box. It counts the tasks of the project `app`.",
     "Run the next two lines. They make an empty build script, and count again.",
     "Run the last two lines. They bring the script back, and build."],
    "First `26`, then `11`. The last build is green again.",
    "./gradlew -q :app:tasks --all | grep -c ' - '\necho '// no plugin' > app/build.gradle\n./gradlew -q :app:tasks --all | grep -c ' - '\ncp steps/2-new.gradle app/build.gradle\n./gradlew build")
T3 = step("Ask for three plans", 3,
    ["Run the first line of the box, and count the tasks.",
     "Before the next two lines, guess: does `jar` need the tests? Does `test` need the jar?",
     "Run the two lines, and compare."],
    "11, 4 and 7 tasks. `jar` needs no test, and `test` needs no jar. Each plan begins with `:app:compileJava`.",
    "./gradlew build --dry-run\n./gradlew :app:jar --dry-run\n./gradlew :app:test --dry-run")
T4 = step("Predict which tasks run", 6,
    ["Run the first two lines of the box. The second build has nothing to do.",
     "Run the next two lines. They remove the jar, and build. Before you press Enter, guess the number of tasks.",
     "Run the next two lines. They write a comment at the end of one line of `Fare.java`. Guess again.",
     "Run the last line. It removes the comment."],
    "`4 up-to-date`, then `1 executed, 3 up-to-date` two times. After the removed file, only `jar` runs. After the comment, only `compileJava` runs.",
    "./gradlew build\n./gradlew build --console=plain\nrm app/build/libs/app.jar\n./gradlew build --console=plain\nperl -pi -e 's|BAG = 25;|BAG = 25; // dollars|' app/src/main/java/cloudbird/Fare.java\n./gradlew build --console=plain\nperl -pi -e 's| // dollars||' app/src/main/java/cloudbird/Fare.java")
T5 = step("See the script run before the tasks", 3,
    ["Run the first line of the box. It adds a print line to the build script.",
     "Run the next two lines. The first command builds, and the second one only shows help.",
     "Run the last line. It brings the script back."],
    "The two commands print `I read the build script` under `Configure project :app`, before the first task.",
    "echo \"println 'I read the build script'\" >> app/build.gradle\n./gradlew build --console=plain\n./gradlew help --console=plain\ncp steps/2-new.gradle app/build.gradle")
T6 = step("Compile one file with no Gradle", 2,
    ["Run the first line of the box. The compiler of Java translates one file.",
     "Run the second line, and look at the result.",
     "Run the last line. It removes the folder."],
    "The folder has `Fare.class`. For one file with no library, this is enough.",
    "javac -d out app/src/main/java/cloudbird/Fare.java\nls out/cloudbird\nrm -r out")

FILM = "The film and the lesson diagram show this picture already. The part adds the file, a table and exceptions."
SECTIONS = [
    {"h": "One build, two results", "steps": [1, 5], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does the same build file fail on one laptop only?",
     "next": "How does each person get the same Gradle?",
     "refs": [{"title": "Gradle 8.14.3: the old form of sourceCompatibility", "url": UP8, "kind": "docs"},
              {"title": "Gradle: which Java for which Gradle", "url": DOC + "compatibility.html", "kind": "docs"}]},
    {"h": "The wrapper", "steps": [6, 10], "still": "8.96", "body": S1, "try": T1, "no_figure": "Four files with one work each are a table. The film shows the way of a command.",
     "q": "How does each person get the same Gradle?",
     "next": "Where does Gradle know its work from?",
     "refs": [{"title": "Gradle: the wrapper", "url": DOC + "gradle_wrapper.html", "kind": "docs"}]},
    {"h": "Script, plugin and task", "steps": [11, 13], "still": "12.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Where does Gradle know its work from?",
     "next": "How does Gradle find the order of the tasks?",
     "refs": [{"title": "Gradle: the Java plugin and its tasks", "url": DOC + "java_plugin.html", "kind": "docs"}]},
    {"h": "The order of the tasks", "steps": [14, 14], "still": "14.96", "body": S3, "try": T3, "no_figure": "The film draws the task graph. Four tasks with the same properties are a table.",
     "q": "How does Gradle find the order of the tasks?",
     "next": "Must all these tasks run each time?",
     "refs": [{"title": "Gradle: the command line, with --dry-run", "url": DOC + "command_line_interface.html", "kind": "docs"}]},
    {"h": "What Gradle skips", "steps": [15, 17], "still": "16.96", "body": S4, "figure": CHAIN, "try": T4,
     "q": "Must all these tasks run each time?",
     "next": "How do you change the version for the full team?",
     "refs": [{"title": "Gradle: incremental build, and how the fingerprints work", "url": DOC + "incremental_build.html", "kind": "docs"}]},
    {"h": "The way to a new version", "steps": [18, 20], "still": "20.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "How do you change the version for the full team?",
     "next": "Do you need Gradle in each project?",
     "refs": [{"title": "Gradle: the three phases of a build", "url": DOC + "build_lifecycle.html", "kind": "docs"},
              {"title": "Gradle: from version 8 to version 9", "url": DOC + "upgrading_major_version_9.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [21, 23], "still": "22.96", "body": S6, "try": T6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need Gradle in each project?",
     "next": "Cloudbird has one library now, only for the tests. What does Gradle do when two libraries want different versions of a third one? The lesson [Which version of a library do you get?](#d29) shows it.",
     "refs": [{"title": "Gradle: releases, and which versions get repairs", "url": "https://gradle.org/releases/", "kind": "docs"}]},
]

L = {
    "id": "d28", "format": 2, "title": "What Gradle does", "minutes": 75, "film": "d28-concept", "terminal": {"dir": "cloudbird", "branch": ""},
    "lead": "Leo helps the team of the airline app Cloudbird for one day. His new Gradle stops at line 2 of the build script, and all other laptops are green. The guide does not name a version.",
    "goal": "By the end, you can build a project with its own Gradle and read its plan. You can also say which tasks run after a change.",
    "before": [
        {"id": "d02", "idea": "A command in the terminal starts a program, and `./` means a file in this folder."},
        {"id": "d08", "idea": "A commit puts files into the repository, so all people get them."},
        {"id": "d15", "idea": "A program ends with an exit code, and a pipeline reads it. A failed build gives 1."}],
    "warmup": {
        "q": "You run `./gradlew build`, and it is green. You change nothing, and you run it again. What does Gradle do with the tests?",
        "options": ["It runs only the tests that were slow", "It runs all tests again, because a test is never safe", "It skips them, because their inputs did not change", "It asks you if the tests must run"],
        "answer": 2,
        "why": "On the test Mac, the second build said `4 actionable tasks: 4 up-to-date`. The result of the same tests with the same code is there already. The part \"What Gradle skips\" explains how Gradle knows this."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a build with the plan of a carpenter: cut, glue, paint. A line of the plan is a task, and the order of the lines is the task graph. If only the color changes, the carpenter only paints. This picture stops at one place: the carpenter remembers the work. Gradle does not remember. It calculates a fingerprint of each file and compares it with the last build.",
    "in_your_world": "You find `gradlew` in the top folder of most Kotlin and Android projects on GitHub. In a pipeline, look for the line `./gradlew build`, and in a Dockerfile for `RUN ./gradlew`. IntelliJ IDEA and Android Studio start Gradle too, usually with the version of the wrapper.",
    "mistake": "The usual mistake is to repair the laptop and not the project. A person with a failed build installs an older Gradle, and it works. The next new person has the same failure again. Put the version into the project with the wrapper, and change the guide. Then the repair is there for all people.",
    "compare": {
        "title": "gradle or ./gradlew?",
        "head": ["Question", "`gradle build`", "`./gradlew build`"],
        "rows": [["Who chooses the version?", "Your laptop", "The project"],
                 ["Is an installation necessary?", "Yes", "No, only Java"],
                 ["Who changes the version?", "Each person alone", "One pull request for all"],
                 ["When is it correct?", "To make a wrapper in a new project", "For all other commands"]],
        "note": "If a project has no wrapper, ask a person with a green build for the version. Then make the wrapper with this version."},
    "worked": {
        "title": "Be Gradle for one minute",
        "steps": [
            {"say": "A person adds a second test to `FareTest.java` and types `./gradlew build`. You read `settings.gradle`: this build has one project, `app`."},
            {"say": "You read `app/build.gradle`. The plugin `java` brings the tasks. You make the graph for `build`: 11 tasks, and 4 of them can have work."},
            {"say": "`compileJava`: you calculate the fingerprints of `Fare.java` and `App.java`. They are the same as in the last build. The class files are the same too, so you skip it.",
             "code": "> Task :app:compileJava UP-TO-DATE", "lang": "text"},
            {"say": "`jar`: its inputs are the class files. They did not change, and `app.jar` is there. You skip it."},
            {"say": "`compileTestJava`: the fingerprint of `FareTest.java` is new. You compile the test.",
             "code": "> Task :app:compileTestJava", "lang": "text"},
            {"say": "`test`: one of its inputs, the class file of the test, is new. You run the two tests, and they are green. You keep all new fingerprints.",
             "code": "BUILD SUCCESSFUL in 4s\n4 actionable tasks: 2 executed, 2 up-to-date", "lang": "text"}]},
    "lab": {
        "title": "Move Cloudbird to a different Gradle", "minutes": 15,
        "files": ["labs/cloudbird/README.md", "labs/cloudbird/app/build.gradle", "labs/cloudbird/gradle/wrapper/gradle-wrapper.properties"],
        "run": "./gradlew wrapper --gradle-version 9.9.0",
        "steps": ["Open `labs/cloudbird`, and run the command above. Read why it stops.",
                  "Open https://gradle.org/release-checksums/ and find the line \"Binary-only (-bin) ZIP\" for version 9.9.0.",
                  "Run the command again, with `--gradle-distribution-sha256-sum` and this checksum. Look at the two changed lines in `gradle-wrapper.properties`.",
                  "Run `./gradlew wrapper` one more time. It gets Gradle 9.9.0, and renews the other files of the wrapper.",
                  "Run `./gradlew --version` and `./gradlew build`. Write the version and the last line of the build."],
        "hints": ["The first run stops with the words `contains distributionSha256Sum property`. The old checksum does not fit a new version, so Gradle asks you for the new one.",
                  "The checksum has 64 characters, and it begins with `0b00b0ff`. Write the full command on one line, with a space before the checksum."],
        "done_when": "`./gradlew --version` prints `Gradle 9.9.0`, and the build ends with `4 actionable tasks: 4 executed`."},
    "drill": {
        "title": "Write the way of a new project from memory", "minutes": 4,
        "prompt": "Close this page. A project has no wrapper, and a person with Gradle 9.8.2 has a green build. Write the commands of this person: make the wrapper, put the four files into git, and share them. Then write the one command of a new person after `git clone`. Compare your lines with the answer.",
        "answer": {"lang": "bash", "src": "gradle wrapper --gradle-version 9.8.2\ngit add gradlew gradlew.bat gradle\ngit commit -m \"Add the Gradle wrapper\"\ngit push\n# the new person\n./gradlew build"}},
    "recap": ["The same build script can fail with one Gradle version and work with another one.",
              "The wrapper is four files in git. They give each person the version of the project.",
              "The build script describes the project, the plugin brings the tasks, and a task does the work.",
              "You ask for one task, and Gradle finds the tasks before it. `--dry-run` shows the plan.",
              "Gradle skips a task when the fingerprints of its inputs and outputs are the same as before.",
              "Gradle reads the script at each command. Repair the script first, and then change the version."],
    "quiz": [
        {"q": "A pipeline runs `gradle build`, and it fails on Monday. Nobody changed the code. What do you check first?",
         "options": ["If the computer of the pipeline has a new Gradle version", "If the tests run in a different order", "If the folder `build` is in git", "If the task graph has a circle"],
         "answer": 0, "why": "Without the wrapper, the computer chooses the version. When it gets a new Gradle, the build can fail with the same code. `./gradlew build` repairs this."},
        {"q": "You write a comment at the end of a line in `Fare.java`. Which tasks run?",
         "options": ["All four, because the file is an input of the app", "No task, because a comment is not code", "`compileJava` and `test`", "Only `compileJava`, because the class file stays the same"],
         "answer": 3, "why": "The fingerprint of `Fare.java` is new, so the compiler runs. It makes the same class file as before. The inputs of `jar` and of the tests did not change, so Gradle skips them."},
        {"q": "A colleague added the wrapper, but on your laptop `./gradlew` says `Unable to access jarfile`. What is the usual cause?",
         "options": ["Your Java is too new for Gradle", "Git ignored `gradle-wrapper.jar`, so it is not in the repository", "The checksum of Gradle is wrong", "You must install Gradle first"],
         "answer": 1, "why": "A line `*.jar` in `.gitignore` keeps this file out of the commit. `git add -f gradle/wrapper/gradle-wrapper.jar` puts it in."},
        {"q": "A build script has a line at the top level that asks a server for the exchange rate. When does this line run?",
         "options": ["Only when you run the task `build`", "Only at the first build of the day", "At each Gradle command, because Gradle reads the script before the tasks", "Never, because only plugins have work"],
         "answer": 2, "why": "The top level of a script runs in the configuration phase. In the lab, a print line came at `./gradlew help` too. Put this work into a task."},
        {"q": "`./gradlew build` fails in a script, and the next line of the script is `./deploy.sh`. The script has no `set -e`. What occurs?", "from": "d15",
         "options": ["The script stops, because the exit code is 1", "`deploy.sh` runs, because nobody reads the exit code", "Gradle starts the build again", "The terminal asks you what to do"],
         "answer": 1, "why": "A failed build ends with exit code 1, but a shell script goes on to its next line. With `set -e`, or with `./gradlew build && ./deploy.sh`, the failure stops the deploy."}],
    "terms": [
        {"term": "Compile", "plain": "To translate the code that people write into a form that Java can run."},
        {"term": "Build tool", "plain": "A program that gets the libraries, compiles, tests and packs an app with one command."},
        {"term": "Wrapper", "plain": "Four files in a project that name one Gradle version, get it and start it."},
        {"term": "Build script", "plain": "The file `build.gradle` or `build.gradle.kts`. It describes one project for Gradle."},
        {"term": "Plugin", "plain": "A package that brings new tasks and settings into a build."},
        {"term": "Task", "plain": "One piece of work with a name, with input files and output files."},
        {"term": "Task graph", "plain": "The plan of all tasks for your command, in the order in which they need each other."},
        {"term": "Up to date", "plain": "The inputs and the outputs of a task are the same as in the last build, so Gradle skips it."}],
    "commands": [
        {"cmd": "./gradlew build", "what": "Compile, test and pack, with the Gradle of the project."},
        {"cmd": "./gradlew build --dry-run", "what": "Show the plan, and do no work."},
        {"cmd": "./gradlew build --console=plain", "what": "Show each task with its word, for example `UP-TO-DATE`."},
        {"cmd": "./gradlew :app:tasks --all", "what": "List all tasks of the project `app`."},
        {"cmd": "./gradlew :app:test", "what": "Run only the tests of `app`, and the tasks that they need."},
        {"cmd": "./gradlew build --warning-mode all", "what": "Show each line that a later Gradle version will refuse."},
        {"cmd": "gradle wrapper --gradle-version 9.8.2", "what": "Make the wrapper in a project that has none."},
        {"cmd": "./gradlew wrapper --gradle-version 9.9.0", "what": "Change the version of the wrapper."}],
    "explain_back": {
        "prompt": "A new colleague says: \"The build works on your laptop and not on my laptop, so my laptop is broken.\" Explain what you check, and what you change in the project.",
        "answer": "I compare the Gradle versions on the two laptops, and I read `Where` and `What went wrong` in the output. If the versions are different, the laptop is good. The project does not name its version. I make the wrapper with the version that works, commit the four files, and write `./gradlew build` into the guide."},
    "interview": [
        {"q": "Why do you commit the Gradle wrapper?",
         "a": "It names the exact Gradle version in the project. Each person and each pipeline gets the same version and needs only Java. A new version is a normal pull request, and a revert brings the old one back. I also set the checksum, so the wrapper refuses a changed download."},
        {"q": "How does Gradle decide to skip a task?",
         "a": "It keeps a fingerprint of the inputs and the outputs of each task: the paths and a hash of the content. Before the next run, it compares them. If all are the same, the task is `UP-TO-DATE`. If one input changed, or an output is missing, the task runs."},
        {"q": "What are the three phases of a Gradle build?",
         "a": "Initialization reads the settings and finds the projects. Configuration runs all build scripts and makes the task graph. Execution runs the tasks. So code at the top level of a script runs at each command, and slow work belongs in a task."},
        {"q": "Is it a good idea to run `clean` before each build?",
         "a": "No. It deletes the outputs, so each task must run again. Gradle compares the inputs and outputs itself. If a build is correct only after `clean`, a task does not name all its inputs, and I repair this task."}],
    "deeper": {"minutes": 5, "body": """Can Gradle also skip the first two phases? Yes, with the configuration cache. It keeps the result of the scripts, the task graph, for the next build.

We added a print line to the build script and ran the same command two times:

```text
$ ./gradlew build --configuration-cache
Calculating task graph as no cached configuration is available
> Configure project :app
I read the build script
...
Configuration cache entry stored.
$ ./gradlew build --configuration-cache
Reusing configuration cache.
...
Configuration cache entry reused.
```

We cut the first line and the lines of the tasks. The second build does not print the line of the script, because Gradle did not read the script again.

This has a price. A task cannot ask the script for values while it runs, because the script did not run. Old plugins can stop with an error for this reason. Gradle 9 suggests the configuration cache at the end of a build, but it does not switch it on for you.

Three words sound similar, and they keep different things:

| Name | What it keeps | Where |
|---|---|---|
| Up to date | Nothing new: the outputs are still in the folder `build` | In your project |
| Configuration cache | The task graph | In your project |
| Build cache | The outputs of tasks, also after `clean` | On your computer, or on a server for the team |

The lesson [Java in a container: fast builds and a memory limit](#d30) uses the build cache."""},
    "sources": [
        {"title": "Gradle: the wrapper", "url": DOC + "gradle_wrapper.html"},
        {"title": "Gradle: incremental build", "url": DOC + "incremental_build.html"},
        {"title": "Gradle: the build lifecycle", "url": DOC + "build_lifecycle.html"},
        {"title": "Gradle: which Java for which Gradle", "url": DOC + "compatibility.html"},
        {"title": "Gradle 8.14.3: changes for version 9", "url": UP8}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d28.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d28.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "cloudbird"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
