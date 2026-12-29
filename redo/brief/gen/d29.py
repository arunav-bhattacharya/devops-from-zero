"""Lesson d29, "Which version of a library do you get?", one part for each chapter of the film. Run: python3 redo/brief/gen/d29.py

Each output comes from a run on the test Mac (macOS 27, Gradle 9.8.2, Java 21). The scripts and the logs:
redo/brief/runs/d29/ (film, extra, lab, git, boxes). The film: videos/story/d29. The files of the reader: labs/cloudbird-invoices.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d29_fig import STOP
LAB = ROOT.parent / "labs/cloudbird-invoices"
code = lambda name: (LAB / name).read_text().rstrip()
DOC = "https://docs.gradle.org/current/userguide/"
PDF3 = "https://pdfbox.apache.org/3.0/migration.html"

S0 = """When a page fails after a green build, read the log. Find three things: the name of the error, the function, and the line of your own code.

```text
GET /invoice 500
java.lang.NoSuchMethodError:
  'org.apache.pdfbox.pdmodel.PDDocument
   org.apache.pdfbox.pdmodel.PDDocument.load(byte[])'
	at cloudbird.Invoice.make(Invoice.java:13)
```

The second line of the real log is one long line. We broke it here. The lines that come after it are not here.

The first long name is the type of the result, and the second one is the function. `load(byte[])` is the function that Java did not find.

These three errors look like a fault in the code, but their usual cause is a wrong version of a library:

| Error | What Java did not find |
|---|---|
| `NoSuchMethodError` | A function in a class that is there |
| `NoClassDefFoundError` | A full class |
| `NoSuchFieldError` | A variable in a class that is there |

The compiler usually finds such a fault. The documentation of Java says that `NoSuchMethodError` comes at run time only if a class changed after the compile step. A different version of a library is such a change.

So do not begin with your own line of code. Ask first: which library changed? `git show HEAD -- app/build.gradle.kts` shows the last commit, and only the part for the build file."""

S1 = """Write a dependency with its three names, and with a colon between them: `group:name:version`. The three names together are the coordinates. The lesson [What Gradle does](#d28) explains the build script around this line.

| Part | In Cloudbird | What it says |
|---|---|---|
| Group | `org.apache.pdfbox` | Who makes the library |
| Name | `pdfbox` | Which library of this group |
| Version | `2.0.35` | Which edition |

The team of Cloudbird now has its build script in Kotlin. The plugin `application` does the work of the plugin `java`, and it can also start the app:

```kotlin app/build.gradle.kts:8
""" + code("app/build.gradle.kts") + """
```

Gradle looks for each library in the repositories of the settings file, from the top to the bottom. `mavenCentral()` is the public one for Java libraries. The folder `repo` has the library for bag labels, because this library exists only for this lesson.

```kotlin settings.gradle.kts:6
""" + code("settings.gradle.kts") + """
```

Each library has a small file beside its jar, with the libraries that it needs. This is the important part of this file for `bag-labels`:

```xml bag-labels-1.4.0.pom:4
<dependency>
  <groupId>org.apache.pdfbox</groupId>
  <artifactId>pdfbox</artifactId>
  <version>3.0.5</version>
  <scope>runtime</scope>
</dependency>
```

So `pdfbox` 3.0.5 is a transitive dependency of the app. The word `runtime` in line 5 is important for a later part of this page."""

S2 = """Look for the arrow. `2.0.35 -> 3.0.5` says: this version was asked for, and that version is in the app.

This is the full tree of Cloudbird:

```text
$ ./gradlew -q :app:dependencies \\
    --configuration runtimeClasspath
runtimeClasspath - Runtime classpath of source set 'main'.
+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5
|    +--- org.apache.pdfbox:pdfbox-io:3.0.5
|    |    \\--- commons-logging:commons-logging:1.3.5
|    +--- org.apache.pdfbox:fontbox:3.0.5
|    |    +--- org.apache.pdfbox:pdfbox-io:3.0.5 (*)
|    |    \\--- commons-logging:commons-logging:1.3.5
|    \\--- commons-logging:commons-logging:1.3.5
\\--- com.example:bag-labels:1.4.0
     \\--- org.apache.pdfbox:pdfbox:3.0.5 (*)
```

We left out the title and the explanation at the end. The option `-q` leaves out the messages of Gradle itself.

| Sign | What it says |
|---|---|
| `2.0.35 -> 3.0.5` | The version that was asked for, and the version that you get |
| `(*)` | Gradle showed the libraries under this one already |
| `(c)` | A rule for a version, not a library |

The second report explains one library. `--dependency pdfbox` finds each library with these letters in its name, also `fontbox`, because its group has them. To get only one library, give the full name with the version that you get:

```text
$ ./gradlew -q :app:dependencyInsight \\
    --dependency pdfbox:pdfbox:3.0.5 \\
    --configuration runtimeClasspath
org.apache.pdfbox:pdfbox:3.0.5
  Variant runtime:
    ...
   Selection reasons:
      - By conflict resolution: between versions 3.0.5 and 2.0.35

org.apache.pdfbox:pdfbox:3.0.5
\\--- com.example:bag-labels:1.4.0
     \\--- runtimeClasspath

org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5
\\--- runtimeClasspath
```

Read a tree of this report from the top to the bottom: under a library stands the thing that asked for it. The first report has the opposite direction.

Your own build file has no priority in this choice. Maven has a different rule: it takes the version that is nearest to your project in the tree. So the same libraries can give 2.0.35 with Maven and 3.0.5 with Gradle."""

S3 = """Compare the two lists when a build is green and the app fails. Only the option changes:

```text
$ ./gradlew -q :app:dependencies --configuration compileClasspath
compileClasspath - Compile classpath for source set 'main'.
+--- org.apache.pdfbox:pdfbox:2.0.35
|    +--- org.apache.pdfbox:fontbox:2.0.35
|    |    \\--- commons-logging:commons-logging:1.2
|    \\--- commons-logging:commons-logging:1.2
\\--- com.example:bag-labels:1.4.0
```

There is no arrow here, and nothing stands under `bag-labels`. A classpath is a list of the jar files that a program can use. A list for the tests exists for each of the two: `testCompileClasspath` and `testRuntimeClasspath`.

The first word of a line in `dependencies` says which list gets the library:

| Word | To compile | To run | For the people who use your library |
|---|---|---|---|
| `implementation` | Yes | Yes | Only when their app runs |
| `api` | Yes | Yes | Also when they compile |
| `runtimeOnly` | No | Yes | Only when their app runs |
| `testImplementation` | Only tests | Only tests | No |

The library for bag labels uses `implementation` for PDFBox, so its file says `runtime`. We changed this word to `api`, published the library again, and built Cloudbird. The compile list then had 3.0.5 too, and the build stopped at `Invoice.java:13`.

But `implementation` is not the mistake. It is correct for code that the user of a library does not see. Use `api` only if a class of the other library is a parameter or a result of your public functions. `api` needs the plugin `java-library`.

A test uses the list `testRuntimeClasspath`, and this list has 3.0.5 too. So one test that makes an invoice shows the fault, with no change in the build file:

```text
InvoiceTest > makesOnePdf() FAILED
    java.lang.NoSuchMethodError at InvoiceTest.java:10
```"""

S4 = """Write the version that you run into your own build file. Then the compiler and the app use the same version.

This is the build with `3.0.5` in the build file and the old call in the code (shorter):

```text
$ ./gradlew build
> Task :app:compileJava FAILED
.../cloudbird/Invoice.java:13: error: cannot find symbol
        try (PDDocument page = PDDocument.load(file.readAllBytes())) {
                                         ^
  symbol:   method load(byte[])
  location: class PDDocument
```

The guide of PDFBox for version 3 says that all `load` functions are gone from `PDDocument`, and that the class `Loader` has the new ones. So one call changes, and one import comes in:

```diff app/src/main/java/cloudbird/Invoice.java
+import org.apache.pdfbox.Loader;
-        try (PDDocument page = PDDocument.load(file.readAllBytes())) {
+        try (PDDocument page = Loader.loadPDF(file.readAllBytes())) {
```

This is the test. It makes one invoice, and looks at the first five letters of the file:

```java InvoiceTest.java:10
""" + code("steps/one-version/app/src/test/java/cloudbird/InvoiceTest.java") + """
```

You can also go the other way and force the old version. `strictly` does this:

```kotlin app/build.gradle.kts
implementation("org.apache.pdfbox:pdfbox") {
    version { strictly("2.0.35") }
}
```

We tried it. The invoice works again, and now `/label` fails with `NoClassDefFoundError`, because the label library needs a class of version 3. The build was green in this case too. Use `strictly` only with a test for each library that needs the other version."""

S5 = """Put each version into one file when a build has two projects or more. Gradle finds the file `gradle/libs.versions.toml` with no other setting:

```toml gradle/libs.versions.toml:2
""" + code("steps/two-projects/gradle/libs.versions.toml") + """
```

A minus in a name becomes a dot in the build file: `bag-labels` is `libs.bag.labels`. This is the build file of the second project:

```kotlin documents/build.gradle.kts:5
""" + code("steps/two-projects/documents/build.gradle.kts") + """
```

`app/build.gradle.kts` has the same line for `libs.pdfbox`, and one line more: `implementation(project(":documents"))`. The colon and the name are the path of a project in this build, so Gradle builds `documents` before `app`.

A wrong name stops the build, before a task runs:

```text
  Line 8:     implementation(libs.pdfbx)
                                  ^ Unresolved reference 'pdfbx'.
```

The line `platform(libs.junit.bom)` brings a list of versions, and no jar. The next lines have no version, because the list has it. Without the platform, Gradle says `Could not find org.junit.jupiter:junit-jupiter:.` with nothing after the last colon.

The catalog gives names, and it does not force a version. We wrote 2.0.35 into it, and asked for the report of each project:

| Project | The line of PDFBox in `runtimeClasspath` |
|---|---|
| `documents` | `pdfbox:2.0.35` |
| `app` | `pdfbox:2.0.35 -> 3.0.5` |

This has a result for the tests. We also tried the old call in the two projects. The tests of `documents` were green with 2.0.35, and `/invoice` in the app failed. So an important function needs one test in the project that people start. In the lab, this is `PapersTest` in `app`."""

S6 = """Read the report after each new library, and also after each new version. This command shows only the lines with an arrow:

```bash
./gradlew -q :app:dependencies \\
  --configuration runtimeClasspath | grep -e '->'
```

An arrow is not always a fault. This table helps you to decide:

| The arrow shows | What you do |
|---|---|
| A new last number: `1.2.4 -> 1.2.9` | Usually nothing |
| A new middle number: `1.2.4 -> 1.5.0` | Run the tests |
| A new first number: `2.0.35 -> 3.0.5` | Read the guide of the library. Test the function |
| No version on the left: `junit-jupiter -> 6.1.3` | Nothing. A platform gave the version |

The first three lines are a habit of many projects, not a rule of Gradle. A library can also break with a small number.

Choose the smallest thing that is enough:

| Your case | Use |
|---|---|
| One project, some libraries | The version in the build file, and the report |
| Two projects or more | A version catalog |
| A family of libraries, such as JUnit | Its platform |

Do not write a range. With `3.+` in the build file, our run got `3.0.8`, and not `3.0.5`. Tomorrow, the same line can give a new version with no commit, and nobody sees a change in git."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


TREE = "./gradlew -q :app:dependencies --configuration "
T0 = step("See a green build and a broken page", 6,
    ["Open the folder `labs/cloudbird-invoices` in the terminal. You need Java 21 or newer.",
     "Run the two lines of the box. The first one makes the library for bag labels. The second one builds the app.",
     "Start the app with `./gradlew :app:run`. Open http://localhost:8080/label and then http://localhost:8080/invoice in the browser.",
     "Read the log in the terminal, and find the line of `Invoice.java`. Then stop the app with Ctrl+C."],
    "The build ends with `BUILD SUCCESSFUL`. The label opens as a PDF. The invoice shows `Sorry, something went wrong.`, and the log has `NoSuchMethodError` and `Invoice.java:13`.",
    "./gradlew -p bag-labels publish\n./gradlew build")
T1 = step("Find the version that nobody wrote", 3,
    ["Run the first line of the box. It shows the libraries that the app asks for.",
     "Run the second line. It reads the file of the label library.",
     "Compare the two versions of `pdfbox`."],
    "The build file of the app has `pdfbox:2.0.35`. The file of `bag-labels` has `<version>3.0.5</version>`, and under it `runtime`.",
    "grep 'implementation(' app/build.gradle.kts\ngrep -A5 '<dependency>' repo/com/example/bag-labels/1.4.0/bag-labels-1.4.0.pom")
T2 = step("Ask what you get, and who asked for it", 4,
    ["Run the first command, and find the arrow.",
     "Before you run the second command, say who asked for 3.0.5.",
     "Run the second command. Read the line under `Selection reasons`, and the tree under it."],
    "The first report has `2.0.35 -> 3.0.5`. The second one says `By conflict resolution: between versions 3.0.5 and 2.0.35`, and `bag-labels` stands under `pdfbox:3.0.5`.",
    TREE + "runtimeClasspath\n./gradlew -q :app:dependencyInsight --dependency pdfbox:pdfbox:3.0.5 --configuration runtimeClasspath")
T3 = step("Compare the two lists, and add a test", 5,
    ["Run the first two lines of the box. Each one shows the line of PDFBox in one list.",
     "Run the next line. It copies a test that makes an invoice.",
     "Before you run the last line, guess: is the build green or red?"],
    "The compile list has `2.0.35`, and the run list has `2.0.35 -> 3.0.5`. The build is red now: `InvoiceTest > makesOnePdf() FAILED`, with `NoSuchMethodError`. The compiler still finds nothing.",
    TREE + "compileClasspath | grep ' org.apache.pdfbox:pdfbox:'\n" + TREE + "runtimeClasspath | grep ' org.apache.pdfbox:pdfbox:'\ncp steps/one-version/app/src/test/java/cloudbird/InvoiceTest.java app/src/test/java/cloudbird/\n./gradlew build")
T4 = step("Move the fault to the compiler, and repair it", 5,
    ["Run the first two lines of the box. They write 3.0.5 into the build file, and build.",
     "Find the line of the code in the output.",
     "Run the last two lines. They copy the repaired files, and build again.",
     "Start the app with `./gradlew :app:run`, and open http://localhost:8080/invoice. Stop the app with Ctrl+C."],
    "The first build stops at `:app:compileJava` with `cannot find symbol`. The second build is green, and the browser shows the invoice of Hanna: flight CB 204, 170 dollars.",
    "perl -pi -e 's/pdfbox:2.0.35/pdfbox:3.0.5/' app/build.gradle.kts\n./gradlew build\ncp -R steps/one-version/. .\n./gradlew build")
T5 = step("Make two projects with one catalog", 6,
    ["Run the first four lines of the box. They delete the three files that move to `documents`, and copy the build with two projects.",
     "Run the fifth line. It builds the two projects.",
     "Run the next line. It writes 2.0.35 into the catalog.",
     "Run the two reports, and compare them. The last line writes 3.0.5 again."],
    "The build is green. With 2.0.35 in the catalog, `documents` shows `2.0.35`, and `app` shows `2.0.35 -> 3.0.5` two times.",
    "rm app/src/main/java/cloudbird/Invoice.java\nrm app/src/test/java/cloudbird/InvoiceTest.java\nrm app/src/main/resources/invoice-form.pdf\ncp -R steps/two-projects/. .\n./gradlew build\n"
    "perl -pi -e 's/pdfbox = \"3.0.5\"/pdfbox = \"2.0.35\"/' gradle/libs.versions.toml\n"
    + TREE.replace(":app:", ":documents:") + "runtimeClasspath | grep 'pdfbox:pdfbox:'\n" + TREE + "runtimeClasspath | grep 'pdfbox:pdfbox:2'\n"
    "perl -pi -e 's/pdfbox = \"2.0.35\"/pdfbox = \"3.0.5\"/' gradle/libs.versions.toml")
T6 = step("See what a range gets", 3,
    ["Run the first two lines of the box. They write the range `3.+` into the catalog, and show the lines with an arrow.",
     "Write down the version after the arrow.",
     "Run the last line. It writes 3.0.5 again."],
    "On the test Mac, the arrow showed `3.+ -> 3.0.8`. Your number can be higher, and this is the problem of a range.",
    "perl -pi -e 's/pdfbox = \"3.0.5\"/pdfbox = \"3.+\"/' gradle/libs.versions.toml\n" + TREE + "runtimeClasspath | grep -e '->'\n"
    "perl -pi -e 's/pdfbox = \"3.\\+\"/pdfbox = \"3.0.5\"/' gradle/libs.versions.toml")

FILM = "The film and the lesson diagram show this picture already. The part adds the real output and a table."
SECTIONS = [
    {"h": "Green build, no invoice", "steps": [1, 5], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does a page fail after a green build?",
     "next": "Who brought a version that nobody wrote?",
     "refs": [{"title": "Java 21: NoSuchMethodError", "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/NoSuchMethodError.html", "kind": "docs"}]},
    {"h": "A library brings a library", "steps": [6, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "The film draws the way from the app to the library that nobody wrote. Three names with one meaning each are a table.",
     "q": "Who brought a version that nobody wrote?",
     "next": "Which one of the two versions do you get?",
     "refs": [{"title": "Gradle: how to declare dependencies", "url": DOC + "declaring_configurations.html", "kind": "docs"}]},
    {"h": "The highest version wins", "steps": [8, 10], "still": "9.96", "body": S2, "try": T2, "no_figure": "The report is a tree already, so a drawing shows nothing new.",
     "q": "Which one of the two versions do you get?",
     "next": "The app gets 3.0.5. Why did the compiler not see this?",
     "refs": [{"title": "Gradle: how it chooses one version", "url": DOC + "graph_resolution.html", "kind": "docs"},
              {"title": "Maven: the nearest version wins", "url": "https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html", "kind": "docs"}]},
    {"h": "Two lists: compile and run", "steps": [11, 12], "still": "11.96", "body": S3, "try": T3, "no_figure": "The film shows the two lists side by side. Four words with the same properties are a table.",
     "q": "Why did the compiler not see the new version?",
     "next": "How do you choose one version for the two lists?",
     "refs": [{"title": "Gradle: the plugin java-library, with api and implementation", "url": DOC + "java_library_plugin.html", "kind": "docs"}]},
    {"h": "Choose one version", "steps": [13, 14], "still": "13.96", "body": S4, "figure": STOP, "try": T4,
     "q": "How do you choose one version for the two lists?",
     "next": "What do you do when two projects need the same version?",
     "refs": [{"title": "PDFBox: from version 2 to version 3", "url": PDF3, "kind": "docs"},
              {"title": "Gradle: versions, strictly and ranges", "url": DOC + "dependency_versions.html", "kind": "docs"}]},
    {"h": "One list for two projects", "steps": [15, 18], "still": "16.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "What do you do when two projects need the same version?",
     "next": "Do you need a catalog in each build?",
     "refs": [{"title": "Gradle: version catalogs", "url": DOC + "version_catalogs.html", "kind": "docs"},
              {"title": "Gradle: platforms", "url": DOC + "platforms.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [19, 21], "still": "20.96", "body": S6, "try": T6, "no_figure": "Cases with one answer each are a table.",
     "q": "Do you need a catalog in each build?",
     "next": "Cloudbird now has the correct libraries on the laptop of Emma. How do the app and its libraries get into a container? The lesson [Java in a container: fast builds and a memory limit](#d30) shows it.",
     "refs": [{"title": "Gradle: the dependency reports", "url": DOC + "viewing_debugging_dependencies.html", "kind": "docs"}]},
]

L = {
    "id": "d29", "format": 2, "title": "Which version of a library do you get?", "minutes": 80, "film": "d29-concept", "terminal": {"dir": "cloudbird-invoices", "branch": ""},
    "lead": "Emma works on the airline app Cloudbird. A new library for bag labels brings a new version of PDFBox. The build is green, and each invoice fails. She must find the version that nobody chose.",
    "goal": "By the end, you can find the version of a library that your app gets, and who asked for it. You can also choose one version for all projects of a build.",
    "before": [
        {"id": "d28", "idea": "`./gradlew build` compiles, tests and packs an app. The build script says what the project needs."},
        {"id": "d08", "idea": "Git keeps each change, and `git show` prints one of them."},
        {"id": "d04", "idea": "A log has the cause of a fault. `grep` finds the important lines."}],
    "warmup": {
        "q": "Your build file asks for version 2 of a library. A different library in your app asks for version 3 of the same one. Which version does your app use when it runs?",
        "options": ["Version 2, because your build file is more important", "Version 3, because Gradle takes the highest", "The two versions, one for each part", "No version: the build stops"],
        "answer": 1,
        "why": "Gradle takes the highest version, and it gives no warning. On the test Mac, the report showed `2.0.35 -> 3.0.5`. The part \"The highest version wins\" shows how to read this arrow."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the app with a dinner of two recipes. The cake needs the old, soft kind of butter, and the pie needs the new, hard kind. The kitchen has room for one kind, and the helper always buys the newest. The recipes are the two libraries, the butter is the third library, and the helper is Gradle. This picture stops at one place: a cook tastes the wrong butter. Gradle compares only the numbers, so a test must find the fault.",
    "in_your_world": "You see such arrows in each larger Kotlin or Spring project, often for Jackson, Netty or the Kotlin library itself. An Android project has the same reports and the same catalog. When a pull request of a bot changes one version, run the report on its branch: the one line can move ten other libraries.",
    "mistake": "The usual mistake is to look at the build file and to believe it. The file says `2.0.35`, but it is only a request. A person searches for hours in code that is good. Look at the report first: only the report shows the version that the app gets.",
    "compare": {
        "title": "Version catalog or platform?",
        "head": ["Question", "Version catalog", "Platform"],
        "rows": [["What is it?", "A file with names and versions", "A list of versions that fit together"],
                 ["Who writes it?", "Your team", "Usually the makers of the libraries"],
                 ["Does it take part in the choice of a version?", "No, it only gives a name", "Yes, its versions are also requests"],
                 ["Does it bring a jar?", "No", "No"],
                 ["Use it for", "Two projects or more", "A family, such as JUnit"]],
        "note": "Use the two together: the catalog has the version of the platform. A normal `platform` can still lose against a higher version. `enforcedPlatform` forces its versions, so it can also bring an old one."},
    "worked": {
        "title": "Be Gradle for one minute",
        "steps": [
            {"say": "A person types `./gradlew build` in the app with the fault. First, you make the list to compile. The build file asks for `pdfbox:2.0.35` and `bag-labels:1.4.0`."},
            {"say": "You read the file of `bag-labels`. It needs `pdfbox:3.0.5`, but with the word `runtime`. So you do not put it into this list.",
             "code": "compile list:  pdfbox 2.0.35,  bag-labels 1.4.0", "lang": "text"},
            {"say": "The compiler looks for `PDDocument.load(byte[])` in 2.0.35. The function is there, so the task `compileJava` is green."},
            {"say": "Now you make the list for the run. Here, the word `runtime` counts, so you have two requests for `pdfbox`: 2.0.35 and 3.0.5. You take the highest.",
             "code": "run list:      pdfbox 3.0.5,   bag-labels 1.4.0", "lang": "text"},
            {"say": "You run the tests with this new version. The only test calculates a price and does not use PDFBox, so it is green. You write `BUILD SUCCESSFUL`."},
            {"say": "A person asks for the report. You show the request and your choice in one line.",
             "code": "+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5", "lang": "text"}]},
    "lab": {
        "title": "Stop the build when two versions meet", "minutes": 15,
        "files": ["labs/cloudbird-invoices/README.md", "labs/cloudbird-invoices/app/build.gradle.kts", "labs/cloudbird-invoices/steps/two-projects/gradle/libs.versions.toml"],
        "run": "./gradlew build",
        "steps": ["Use the build with two projects from the box \"Make two projects with one catalog\". Run the command above: it must be green.",
                  "Write `3.0.4` in place of `3.0.5` into the catalog, and build. Then look for the arrow in the report of `app`.",
                  "Open the page [Gradle: the ResolutionStrategy](https://docs.gradle.org/current/dsl/org.gradle.api.artifacts.ResolutionStrategy.html), and find the function that makes the build fail on a conflict.",
                  "Call this function for all configurations at the end of `app/build.gradle.kts`, and build again.",
                  "Repair the version in the catalog, and build one more time."],
        "hints": ["The function has the name `failOnVersionConflict`.",
                  "The block is `configurations.all { resolutionStrategy.failOnVersionConflict() }`."],
        "done_when": "With 3.0.4, the first build is green and the report shows `3.0.4 -> 3.0.5`. With the new block, the build stops with `Conflict found for module 'org.apache.pdfbox:pdfbox': between versions 3.0.5 and 3.0.4`. With 3.0.5, it is green again."},
    "drill": {
        "title": "Write the two questions from memory", "minutes": 4,
        "prompt": "Close this page. An app has a project `app`. Write the command that shows all libraries that the app has when it runs. Then write the command that says who asked for the library `pdfbox`. Compare your lines with the answer.",
        "answer": {"lang": "bash", "src": "./gradlew :app:dependencies \\\n  --configuration runtimeClasspath\n./gradlew :app:dependencyInsight \\\n  --dependency pdfbox \\\n  --configuration runtimeClasspath"}},
    "recap": ["A library brings the libraries that it needs. These are transitive dependencies.",
              "For each library, Gradle takes the highest version that somebody asks for. It gives no warning.",
              "The arrow in the report shows the version that you asked for and the version that you get.",
              "Gradle has one list to compile and one list to run. They can have different versions.",
              "Write the version that you run into your build file, and test the function in the app.",
              "A catalog gives one place for all versions. It does not force them."],
    "quiz": [
        {"q": "The build is green, and a page fails with `NoSuchMethodError` for a function of a library. What do you check first?",
         "options": ["The version of this library in `runtimeClasspath`", "If the name of the function has a typing mistake", "The version of Gradle on the laptop", "If the folder `build` is in git"],
         "answer": 0, "why": "The compiler found the function, so its name is correct. When the app runs, the library has a different version. The report for `runtimeClasspath` shows an arrow."},
        {"q": "The report shows `+--- org.example:mail:1.4.0 -> 2.1.0`. What do you know?",
         "options": ["Version 2.1.0 is on the internet, and you can take it", "The app compiles with 2.1.0", "Something asked for 1.4.0, and the app gets 2.1.0", "Your build file has the line `mail:2.1.0`"],
         "answer": 2, "why": "Before the arrow is the request, and after it is the choice. `dependencyInsight` shows who asked for 2.1.0. The compile list can have a different version, so ask for its report too."},
        {"q": "You write 2.0.35 into the version catalog. A library in your app needs 3.0.5 when it runs. What does the app get?",
         "options": ["2.0.35, because the catalog is for all projects", "3.0.5, because the highest version still wins", "The two versions", "The build stops, because the catalog has a different version"],
         "answer": 1, "why": "A catalog gives a name and a version for a request. It has no part in the choice. In the lab, the report showed `2.0.35 -> 3.0.5`."},
        {"q": "The project `documents` has a green test for the invoice. The invoice fails in the project `app`. How is this possible?",
         "options": ["Gradle does not run the tests of a second project", "The test is too slow", "A test cannot make a PDF", "Each project has its own lists, so `app` can have a different version of the library"],
         "answer": 3, "why": "The test uses the list of `documents`. In `app`, a different library can lift the version. So an important function also needs a test in the project that people start."},
        {"q": "You change one version in `gradle/libs.versions.toml`, and you run `./gradlew build` two times. What does the second build do?", "from": "d28",
         "options": ["It runs all tasks again, because a library is new", "It asks the internet for a newer version", "It skips the tasks, because their inputs are the same as in the first build", "It runs only the tests"],
         "answer": 2, "why": "The jar files of the libraries are inputs of the tasks. They changed before the first build, and not between the two. So all tasks are up to date."}],
    "terms": [
        {"term": "Dependency", "plain": "A library that your code needs."},
        {"term": "Coordinates", "plain": "The three names of a library: group, name and version."},
        {"term": "Transitive dependency", "plain": "A library that comes because a different library needs it."},
        {"term": "Version conflict", "plain": "Two requests for the same library, with different versions."},
        {"term": "Classpath", "plain": "The list of jar files that the compiler or the app can use."},
        {"term": "Version catalog", "plain": "The file `gradle/libs.versions.toml`, with the names and versions of all libraries of a build."},
        {"term": "Platform", "plain": "A list of versions that fit together. Other tools say BOM, a bill of materials."},
        {"term": "Project", "plain": "One folder of a build with its own build file, for example `:app`."}],
    "commands": [
        {"cmd": "./gradlew :app:dependencies --configuration runtimeClasspath", "what": "Show the tree of all libraries that the app has when it runs."},
        {"cmd": "./gradlew :app:dependencies --configuration compileClasspath", "what": "Show the libraries that the compiler reads."},
        {"cmd": "./gradlew :app:dependencyInsight --dependency pdfbox --configuration runtimeClasspath", "what": "Show who asked for a library, and why Gradle took this version."},
        {"cmd": "git show HEAD -- app/build.gradle.kts", "what": "Show what the last commit changed in the build file."},
        {"cmd": "./gradlew :app:run", "what": "Start the app with the libraries of the list for the run."},
        {"cmd": "./gradlew projects", "what": "List the projects of a build."}],
    "explain_back": {
        "prompt": "A colleague says: \"The build file asks for version 2, so we have version 2.\" Explain why this can be wrong, and how you show the truth.",
        "answer": "The build file is only a request. A different library can ask for version 3 of the same library, and Gradle takes the highest for the run. I run the report `dependencies` for `runtimeClasspath`, and I look for the arrow. Then `dependencyInsight` shows who asked for version 3. We write the version that we run into the build file, and add a test that uses the library."},
    "interview": [
        {"q": "Two libraries need different versions of a third one. What does Gradle do?",
         "a": "It takes one version for each classpath, and by default this is the highest one. My own build file has no priority. Maven is different: it takes the version that is nearest to the project in the tree. A stricter rule, such as `strictly`, can change the choice of Gradle."},
        {"q": "How can a build be green when the app then fails with `NoSuchMethodError`?",
         "a": "Gradle makes one classpath to compile and one to run. A private dependency of a library comes only into the second one. So the compiler can see version 2, and the app gets version 3. I write the version of the run into my build file, and I test the function."},
        {"q": "What is the difference between `api` and `implementation`?",
         "a": "The two put a library on my compile list and my run list. With `api`, the people who use my library also get it when they compile. I use `implementation` by default, and `api` only if a class of the other library is in my public functions."},
        {"q": "Does a version catalog solve version conflicts?",
         "a": "No. It is one place for names and versions, so all projects ask for the same version. A transitive dependency can still bring a higher one. A platform adds its versions to the choice, and a report shows the result."}],
    "deeper": {"minutes": 5, "body": """Can Gradle keep the two lists equal? Yes. With one line, the compile list takes its versions from the list for the run:

```kotlin app/build.gradle.kts
java { consistentResolution { useRuntimeClasspathVersions() } }
```

We put this line into the app with the fault, and changed nothing else. The build file still had 2.0.35. The compile list then showed this:

```text
$ ./gradlew -q :app:dependencies --configuration compileClasspath
+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5
...
+--- org.apache.pdfbox:pdfbox:{strictly 3.0.5} -> 3.0.5 (c)
```

And the build stopped at `Invoice.java:13`, with `cannot find symbol`. So the compiler found the fault, with no test and with no new version in the build file.

Compare it with `failOnVersionConflict` from the lab:

| Rule | When it stops the build |
|---|---|
| `useRuntimeClasspathVersions()` | Only if your code does not fit the version of the run |
| `failOnVersionConflict()` | At each arrow, also when all fits |

In an app with many libraries, the second rule stops often, because most arrows are no fault. The first rule is quiet.

It has a limit too. The compiler reads only your code. If the label library calls a function that is gone, only a test shows it."""},
    "sources": [
        {"title": "Gradle: how it chooses one version", "url": DOC + "graph_resolution.html"},
        {"title": "Gradle: version catalogs", "url": DOC + "version_catalogs.html"},
        {"title": "Gradle: platforms", "url": DOC + "platforms.html"},
        {"title": "Gradle: the same versions in two lists", "url": DOC + "dependency_resolution_consistency.html"},
        {"title": "PDFBox: from version 2 to version 3", "url": PDF3}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d29.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d29.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "cloudbird-invoices"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
