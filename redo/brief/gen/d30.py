"""Lesson d30, "Java in a container: fast builds and a memory limit", one part for each chapter of the film. Run: python3 redo/brief/gen/d30.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, eclipse-temurin 21, Gradle 9.8.2). The scripts and the logs:
redo/brief/runs/d30/ (github-*.log: the two runs on GitHub, 30 December 2026) (film, server, memory, builds, extra, boxes). The film: videos/story/d30. The files of the reader: labs/cloudbird-container.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d30_fig import MEMORY
LAB = ROOT.parent / "labs/cloudbird-container"
code = lambda name: (LAB / name).read_text().rstrip()
GRADLE = "https://docs.gradle.org/current/userguide/"
JAVA = "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html"
LIMITS = "https://docs.docker.com/engine/containers/resource_constraints/"
SETUP = "https://github.com/gradle/actions/blob/main/docs/setup-gradle.md"

S0 = """When an app stops with no error in its log, do not search the log for a longer time. Ask Docker how the container ended. This is the full test on the laptop:

```text
$ docker run -d --name cloudbird -m 512m --memory-swap 512m \\
    -p 8080:8080 cloudbird:2.0
$ ./load.sh 300
248 got no answer
52 passes arrived
$ docker ps -a --format '{{.Names}}  {{.Status}}'
cloudbird  Exited (137) 15 seconds ago
$ docker logs --tail 2 cloudbird
GET /pass 200
GET /pass 200
```

The number of passes is different each time. In our runs, the app stopped after 52 to 274 of them. In one run, all 300 arrived. If this happens to you, start `./load.sh 300` again.

| Option | What it does |
|---|---|
| `-m 512m` | The container can use 512 MB of memory at most |
| `--memory-swap 512m` | Memory and swap together are 512 MB, so there is no swap |

Swap is a place on the disk for memory that does not fit. If you write only `-m 512m`, Docker gives the container the same amount of swap again, when the computer has swap. We tried it. The old image then made all 300 passes, and used up to 238 MB of swap. So a test with no `--memory-swap` can hide the fault that your server has.

On a server, a container usually has a restart rule, for example `--restart always`. The log goes on after each new start, so you see the first line of the app again, and nothing before it that explains why:

```text
$ docker logs --tail 4 cloudbird
GET /pass 200
GET /pass 200
Cloudbird listens on port 8080
GET /pass 200
$ docker inspect -f '{{.RestartCount}}' cloudbird
14
```"""

S1 = """Compare two numbers for each Java container: the limit of the container, and the largest heap. The heap must be smaller, with free space beside it.

This is the start line of the old image. `-Xmx1g` is a fixed size of one gigabyte:

```docker Dockerfile:5
""" + code("Dockerfile") + """
```

Java can print the largest heap, and the container has its limit in a file:

```text
$ docker run --rm -m 512m cloudbird:2.0 cat /sys/fs/cgroup/memory.max
536870912
$ docker run --rm -m 512m cloudbird:2.0 \\
    java -Xmx1g -XX:+PrintFlagsFinal -version 2>/dev/null \\
    | grep ' MaxHeapSize'
   size_t MaxHeapSize    = 1073741824     {product} {command line}
```

The two numbers are bytes: 512 MB and 1,024 MB. We made the last line shorter: the real one has more spaces and some words more.

**Why did the memory grow?** Java removes old data when its space gets small. This is garbage collection. The option `-Xlog:gc` writes a line for each clean-up:

```text
[5.777s][info][gc] GC(17) Pause Full (...) 162M->53M(203M) 12.043ms
[6.277s][info][gc] GC(20) Pause Young (...) 222M->219M(285M) 21.274ms
[6.969s][info][gc] GC(22) Pause Young (...) 356M->335M(401M) 11.256ms
```

Read `162M->53M(203M)` so: before, after, and the size of the heap at this moment. After the full clean-up, 53 MB were in use. One second later, 335 MB were in use, most of them old pictures. Java made its heap larger in place of a new full clean-up, because its largest size was 1 GB. Then the container was at its limit.

With one passenger at a time, this did not happen: the memory stayed near 100 MB. So test with many people at the same time."""

S2 = """Read the exit code first. Then ask if Linux stopped the container because of its memory:

```text
$ docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird
137 true
```

A signal is a short message from Linux to a program, and it is only a number. Signal 15 asks the program to end, so the program can finish its work first. Signal 9 does not ask: Linux removes the program at once. You can see both on a container that has no fault:

```text
$ docker run -d --name try cloudbird:2.0
$ docker stop try
try
$ docker ps -a --filter name=try --format '{{.Names}}  {{.Status}}'
try  Exited (143) 2 seconds ago
$ docker start try
try
$ docker kill try
try
$ docker ps -a --filter name=try --format '{{.Names}}  {{.Status}}'
try  Exited (137) 1 second ago
$ docker rm try
try
```

An exit code is one number for two cases. A program uses small numbers for its own end, for example 0 or 1. So the code for a signal is larger: 128 and the number of the signal. Take 128 away from 143, and you have 15.

| What you see | What happened |
|---|---|
| `137`, OOMKilled `true` | Signal 9 from Linux: the container was over its limit |
| `137`, OOMKilled `false` | Signal 9 from a different place, for example `docker kill` |
| `143` | Signal 15: a normal stop, for example `docker stop` |
| `1`, and an error in the log | The app stopped with its own error |

`docker stop` waits for ten seconds. If the app does not end in this time, Docker also sends signal 9. So 137 alone is not a proof. Read the two values together.

A new start puts these two values back. This is the same container after its restart rule worked:

```text
$ docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird
0 false
```

Then you have the counter `RestartCount`, and the events of Docker. Docker shows only the last 256 events, so do not wait for days. These are the events of the last minute:

```text
$ docker events --since 1m --until 0s --filter container=cloudbird \\
    --format '{{.Action}} {{.Actor.Attributes.exitCode}}'
oom <no value>
die 137
start <no value>
```

`oom` is short for out of memory. In Kubernetes, the same end has the name `OOMKilled` in `kubectl describe pod`."""

S3 = """Take the fixed heap out, and write a percentage. Java reads the limit of its container and calculates the size:

| Start option | Largest heap at 512 MB | The same load |
|---|---|---|
| none | 128 MB (25 percent) | 300 of 300 |
| `-XX:MaxRAMPercentage=75` | 384 MB | 300 of 300 |
| `-XX:MaxRAMPercentage=100` | 512 MB | exit code 137 in 2 of 3 runs |
| `-Xmx1g` | 1,024 MB | exit code 137 |

If a line has `-Xmx` and also a percentage, `-Xmx` wins. So look for `-Xmx` in the Dockerfile, in the start script, and in the variables `JAVA_OPTS` and `JAVA_TOOL_OPTIONS`.

The command with `-version` does not use the start line of the image, so it cannot find an old `-Xmx` there. For your own image, start the app itself, and Java prints the size that it uses. Then stop it with Ctrl+C:

```text
$ docker run --rm -m 512m \\
    -e JAVA_TOOL_OPTIONS=-XX:+PrintFlagsFinal \\
    cloudbird:2.0 | grep ' MaxHeapSize'
   size_t MaxHeapSize    = 1073741824     {product} {command line}
```

The other 25 percent are not lost. We asked Java for the parts of its memory after 300 passes, with `-XX:NativeMemoryTracking=summary` and `jcmd`:

| Part | Memory in use |
|---|---|
| Heap | up to 384 MB |
| Classes and their data | about 20 MB |
| Compiled code | 8 MB |
| Threads and the other parts | about 8 MB |

Linux counts more memory than Java reports. In ten runs with 300 passes, the container with 75 percent used 438 to 465 MB of its 512 MB. In one more run, it was 481 MB. The heap is 384 MB of this at most. So up to about 100 MB were beside the heap, and some memory was still free.

**75 is a value to start with, and not a rule.** The part beside the heap does not get smaller with the container. In a container of 256 MB, 75 percent leave only 64 MB for it:

| Limit 256 MB, three runs for each line | Largest heap | Result |
|---|---|---|
| 75 percent | 192 MB | exit code 137, three times |
| 60 percent | 153 MB | 300 of 300, at most 229 MB in use |
| 50 percent | 128 MB | 300 of 300, at most 208 MB in use |

So a small container needs a smaller percentage, or a larger limit."""

S4 = """Turn the build cache on with one line in the project, and commit this file:

```properties gradle.properties:1
org.gradle.caching=true
```

This is the second of two builds with `clean`. The first one filled the cache:

```text
$ ./gradlew clean build --console=plain
> Task :app:clean
> Task :app:compileJava FROM-CACHE
> Task :app:jar
> Task :app:compileTestJava FROM-CACHE
> Task :app:test FROM-CACHE
BUILD SUCCESSFUL in 762ms
8 actionable tasks: 5 executed, 3 from cache
```

Gradle has two ways to skip a task, and they need different things:

| Word | Where the result was | When it helps |
|---|---|---|
| `UP-TO-DATE` | In the folder `build`, from the last run | You build again in the same folder |
| `FROM-CACHE` | In the store of Gradle, in your home folder | After `clean`, in a new folder, on another branch |

The lesson [What Gradle does](#d28) explains the first one. We left out some lines. `jar` and the start scripts run again, because Gradle does not put them into the cache: they are fast to make.

On GitHub, each runner is a new machine with an empty home folder. One action brings the store back:

```yaml .github/workflows/build.yml:12
name: build
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v5
        with:
          distribution: temurin
          java-version: 21
      - uses: gradle/actions/setup-gradle@v6
      - run: ./gradlew build
```

We ran this workflow two times on `main`, with the project in a folder of its own. The first run found no store, so Gradle came from the internet and each task ran:

```text
BUILD SUCCESSFUL in 21s
7 actionable tasks: 7 executed
```

Then we changed only a text file, and pushed again. The second run had a new machine, but the store came back before the build:

```text
> Task :app:compileJava FROM-CACHE
> Task :app:jar
> Task :app:compileTestJava FROM-CACHE
> Task :app:test FROM-CACHE
BUILD SUCCESSFUL in 6s
7 actionable tasks: 4 executed, 3 from cache
```

We left out some lines. The app is small, so your times will be different. The line in `gradle.properties` is necessary here too. Without it, the action brings back the libraries and Gradle, but no finished tasks.

The documentation of the action says:

- It keeps the libraries, the Gradle of the wrapper and the local build cache.
- Only runs on the default branch save the store. Other branches read it.
- Do not add `cache: gradle` to `setup-java`, because the two caches do not fit together."""

S5 = """Give the image only the things that the app needs when it runs. Two `FROM` lines make two stages, and only the last one becomes the image:

```docker steps/Dockerfile:14
""" + code("steps/Dockerfile") + """
```

| Lines | What they do for you |
|---|---|
| 3 to 5 | Get Gradle before the code comes in. This layer stays until you change the Gradle version |
| 7 and 8 | Build with a folder that stays on this computer between two builds |
| 10 to 12 | Begin again with a JRE, and take only the jar files |
| 13 | Start the app as a normal user |
| 14 | Start Java directly, with 75 percent |

Why does the order help? The lesson [A Dockerfile that builds in seconds](#d19) explains it for Python. With Java, the build tool itself is also a large download, so it gets a layer of its own.

The folder of `--mount=type=cache` is not a layer, and it is not in the image. It has the libraries, the build cache, and the compiled build script. So it helps also when the code changes.

We changed one word in the code and built again, three times for each file:

| | Old Dockerfile | New Dockerfile |
|---|---|---|
| Build after one new word | 17 to 27 seconds | 6 to 7 seconds |
| Downloads Gradle again | Yes | No |
| Size of the image | 674 MB | 341 MB |
| Has the compiler and the source code | Yes | No |

A new installation of Docker says 1.07 GB and 476 MB, because it also counts the packed layers. Your times will be different. The first build of the old file took 93 seconds here.

A CI machine is new each time, so its mount folder is empty too. The documentation of Docker says that the GitHub cache does not keep these folders by default. The layers can go into that cache, so the layer with Gradle still helps there."""

S6 = """Repeat the test that failed, with the same limit and the same load:

```text
$ docker run -d --name cloudbird -m 512m --memory-swap 512m \\
    -p 8080:8080 cloudbird:2.1
$ ./load.sh 300
300 passes arrived
$ docker ps --format '{{.Names}}  {{.Status}}'
cloudbird  Up 4 seconds
```

We ran this load ten times with a new container each time, and then one time with 1,000 passes. All passes arrived. The old image stopped in each of five runs with the same load, and in nine of ten on a second Mac.

A heap can also be too small for the work. Then the fault is loud, because Java itself finds it:

```text
$ docker logs cloudbird 2>&1 | grep 500 | head -1
GET /pass 500 java.lang.OutOfMemoryError: Java heap space
```

| | OutOfMemoryError | Exit code 137 |
|---|---|---|
| Who finds it | Java | Linux |
| What is full | The heap | The container |
| Where you see it | In the log | In `docker inspect` |
| What you change first | A larger heap, or less data | A smaller heap, or a larger limit |

After an `OutOfMemoryError`, our app lived on and sent an error page for most requests. With the option `-XX:+ExitOnOutOfMemoryError`, Java stops at the first one with exit code 3. Then the restart rule can start a fresh app. Use this option when a restart is better than an app that is half broken.

Choose the smallest thing that is enough:

| Your case | Use |
|---|---|
| A small service with little load | A limit and no option |
| The app needs a larger heap | A percentage, and a test under load |
| 75 percent are not enough | A larger limit |
| The build takes minutes | The build cache, and the mount |"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


RUN = "docker run -d --name cloudbird -m 512m --memory-swap 512m \\\n    -p 8080:8080 cloudbird:"
HEAP = "docker run --rm -m 512m cloudbird:2.0 \\\n    java {}-XX:+PrintFlagsFinal -version 2>/dev/null \\\n    | grep ' MaxHeapSize'"
STATE = "docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird"
T0 = step("Make the app stop", 8,
    ["Start Docker, and open the folder `labs/cloudbird-container` in the terminal.",
     "Run the first line of the box. It builds the old image. The first time, it also gets Java and Gradle from the internet.",
     "Run the next two commands. They start the container, and `sleep 10` waits ten seconds, because Java does not answer directly after its start.",
     "In these ten seconds, open http://localhost:8080/pass in the browser. You see the pass of Frank.",
     "Run the next line. It asks for 300 passes, eight at the same time.",
     "Run the last two lines. Search the log for an error."],
    "Some passes arrive, and the others get no answer. The container says `Exited (137)`, and the last lines of its log are `GET /pass 200`. If all 300 passes arrive, the app still runs: run the last three lines again.",
    "docker build -t cloudbird:2.0 .\n" + RUN + "2.0\nsleep 10\n./load.sh 300\ndocker ps -a --format '{{.Names}}  {{.Status}}'\ndocker logs --tail 2 cloudbird")
T1 = step("Compare the two numbers", 4,
    ["Run the first command. It shows the limit in bytes.",
     "Run the second command. It shows the largest heap with the old start line.",
     "Divide the two numbers by 1,048,576. Then you have megabytes."],
    "The limit is `536870912`, which is 512 MB. `MaxHeapSize` is `1073741824`, which is 1,024 MB. The heap can grow to two times the limit.",
    "docker run --rm -m 512m cloudbird:2.0 cat /sys/fs/cgroup/memory.max\n" + HEAP.format("-Xmx1g "))
T2 = step("Read the end of the container, and lose it", 5,
    ["Run the first line. It reads the container that stopped in the first box.",
     "Run the next two lines. They start the same container again, and `sleep 3` gives it three seconds.",
     "Before you run the next line, guess: does Docker still know the reason?",
     "Run the last two lines. The last one removes the container."],
    "First `137 true`. After the new start, the answer is `0 false`: the proof is gone.",
    STATE + "\ndocker start cloudbird\nsleep 3\n" + STATE + "\ndocker rm -f cloudbird")
T3 = step("Let Java read the limit", 4,
    ["Run the first command. It has no option for the heap.",
     "Before you run the second command, calculate 75 percent of 512 MB.",
     "Run the second command, and compare."],
    "With no option: `134217728`, which is 128 MB. With 75 percent: `402653184`, which is 384 MB.",
    HEAP.format("") + "\n" + HEAP.format("-XX:MaxRAMPercentage=75 "))
T4 = step("Get finished work from the cache", 5,
    ["You need Java 21 or newer for this box. The wrapper gets Gradle.",
     "Run the first line. It copies the file with the setting.",
     "Run the build two times. Compare the lines of `compileJava` and `test`."],
    "In the second build, three tasks say `FROM-CACHE`: `compileJava`, `compileTestJava` and `test`. If the first build says it too, your cache had these results already.",
    "cp steps/gradle.properties .\n./gradlew clean build --console=plain\n./gradlew clean build --console=plain")
T5 = step("Build the small image", 7,
    ["Run the first two lines. They copy the new Dockerfile, and build version 2.1.",
     "Run the third line, and compare the two sizes.",
     "Run the last two lines. The first one changes the word `listens` in `App.java` to `waits`, so the code of the app is new. The second one builds the image again.",
     "Look for `CACHED` in the output, and for the step that runs again."],
    "Version 2.1 has about half the size of 2.0. After the change, the steps before `COPY . .` say `CACHED`, and Gradle does not come from the internet again.",
    "cp steps/Dockerfile Dockerfile\ndocker build -t cloudbird:2.1 .\ndocker images cloudbird\nperl -pi -e 's/listens/waits/' app/src/main/java/cloudbird/App.java\ndocker build -t cloudbird:2.1 .")
T6 = step("Repeat the load, then make the heap too small", 6,
    ["Run the first four commands. They start version 2.1, give Java five seconds for its start, send the load, and show the state.",
     "Remove the container, and start it with a heap of only 30 MB. Here too, `sleep 5` waits until Java answers.",
     "Send 60 requests, and read the log.",
     "Remove the container with the last line."],
    "First `300 passes arrived` and `Up`. With 30 MB, most requests get the error 500, and the log says `java.lang.OutOfMemoryError: Java heap space`.",
    RUN + "2.1\nsleep 5\n./load.sh 300\ndocker ps --format '{{.Names}}  {{.Status}}'\ndocker rm -f cloudbird\n" + RUN + "2.1 \\\n    java -Xmx30m -cp 'lib/*' cloudbird.App\nsleep 5\n./load.sh 60\ndocker logs cloudbird 2>&1 | grep 500 | head -1\ndocker rm -f cloudbird")

FILM = "The film and the lesson diagram show this picture already. The part adds the real output and a table."
SECTIONS = [
    {"h": "No error in the log", "steps": [1, 5], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does an app stop, and its log shows no error?",
     "next": "How much memory did Java want, and how much did it get?",
     "refs": [{"title": "Docker: memory limits and swap", "url": LIMITS, "kind": "docs"}]},
    {"h": "Heap and limit", "steps": [6, 9], "still": "8.96", "body": S1, "figure": MEMORY, "try": T1,
     "q": "How much memory did Java want, and how much did it get?",
     "next": "How do you prove that the limit stopped the app?",
     "refs": [{"title": "Java 21: all options of the command java", "url": JAVA, "kind": "docs"}]},
    {"h": "Exit code 137", "steps": [10, 11], "still": "11.96", "body": S2, "try": T2, "no_figure": "Four codes with one meaning each are a table.",
     "q": "How do you prove that the limit stopped the app?",
     "next": "Which size of the heap is correct?",
     "refs": [{"title": "Docker: what happens when the memory is full", "url": LIMITS, "kind": "docs"}]},
    {"h": "The correct memory line", "steps": [12, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": "The film draws the parts of the limit. Four options with the same three properties are a table.",
     "q": "Which size of the heap is correct?",
     "next": "The new line goes into the image. Why does each build of it take so long?",
     "refs": [{"title": "Java 21: MaxRAMPercentage", "url": JAVA, "kind": "docs"}]},
    {"h": "A build that remembers", "steps": [14, 16], "still": "15.96", "body": S4, "try": T4, "no_figure": "Two words with the same properties are a table, and a workflow is a file.",
     "q": "How does a build skip work that is finished?",
     "next": "How do the compiler and Gradle stay out of the image?",
     "refs": [{"title": "Gradle: the build cache", "url": GRADLE + "build_cache.html", "kind": "docs"},
              {"title": "The action setup-gradle", "url": SETUP, "kind": "docs"}]},
    {"h": "A small image in two stages", "steps": [17, 19], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "How do the compiler and Gradle stay out of the image?",
     "next": "Does the new image live under the same load?",
     "refs": [{"title": "Docker: builds with several stages", "url": "https://docs.docker.com/build/building/multi-stage/", "kind": "docs"},
              {"title": "Docker: cache mounts", "url": "https://docs.docker.com/build/cache/optimize/", "kind": "docs"},
              {"title": "Docker: the cache on GitHub", "url": "https://docs.docker.com/build/ci/github-actions/cache/", "kind": "docs"}]},
    {"h": "When you need it", "steps": [20, 24], "still": "20.96", "body": S6, "try": T6, "no_figure": "Two faults with the same four properties are a table.",
     "q": "Does the new image live, and do you need all of this?",
     "next": "Cloudbird now has a correct image. Who makes the server that runs it? The lesson [Your first Terraform](#d31) writes servers as code.",
     "refs": [{"title": "Docker: restart rules", "url": "https://docs.docker.com/reference/cli/docker/container/run/", "kind": "docs"}]},
]

L = {
    "id": "d30", "format": 2, "title": "Java in a container: fast builds and a memory limit", "minutes": 80, "film": "d30-concept", "terminal": {"dir": "cloudbird-container", "branch": ""},
    "lead": "Daniel works on the airline app Cloudbird. The app stops again and again, and its log has no error. He must find who stops it, give Java the correct memory, and build a small image fast.",
    "goal": "By the end, you can prove that a memory limit stopped a container, and give Java a heap that fits. You can also build a small Java image, and use the caches of Gradle and Docker.",
    "before": [
        {"id": "d28", "idea": "`./gradlew build` compiles, tests and packs an app. Gradle skips a task when its inputs did not change."},
        {"id": "d19", "idea": "Docker keeps each layer of an image, and it repeats all steps after a change."},
        {"id": "d17", "idea": "A container is a process with its own files. It can have a limit for its memory."}],
    "warmup": {
        "q": "A container has a memory limit of 512 MB. Java starts in it with the option `-Xmx1g`, a heap of up to 1 GB. Many people use the app. What happens?",
        "options": ["Java sees the limit and makes its heap smaller", "Docker does not start the container", "The app writes an OutOfMemoryError and lives on", "Linux stops the app, and the log has no error"],
        "answer": 3,
        "why": "The fixed option wins over the limit, and nobody gives a warning. On the test Mac, the app stopped with exit code 137. The part \"Heap and limit\" shows the two numbers that you must compare."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares Java with a truck that must go under a low bridge. The driver measures only the boxes on the truck, and not the truck under them. The boxes are the heap, the truck is the other memory of Java, and the bridge is the memory limit. This picture stops at one place: a driver sees a sign before the bridge. Java can also read its limit, but a fixed `-Xmx` tells it not to look.",
    "in_your_world": "Each Spring Boot or Kotlin service in a container has this question. Look for `-Xmx` in old start scripts: people often copied it from a large server. In Kubernetes, the limit is in the YAML file and the heap is in the image, so two different people can change them. A percentage keeps the two together.",
    "mistake": "The usual mistake is to make the heap larger when the container stops with 137. This makes the fault worse, because the container is full and not the heap. Read the exit code first. For 137 with OOMKilled, make the heap smaller or the limit larger.",
    "compare": {
        "title": "A fixed heap or a percentage?",
        "head": ["Question", "-Xmx384m", "-XX:MaxRAMPercentage=75"],
        "rows": [["What do you write?", "A size", "A part of the limit"],
                 ["The limit grows to 1 GB", "The heap stays at 384 MB", "The heap can grow to 768 MB"],
                 ["The limit goes down to 256 MB", "The heap is above the limit", "The heap goes down to 192 MB"],
                 ["There is no limit", "384 MB", "75 percent of the full computer"],
                 ["Use it for", "A program that always has the same data", "An app in a container"]],
        "note": "With no limit, a percentage is dangerous: Java then takes its part of the memory of the full computer. So the two belong together, a limit and a percentage."},
    "worked": {
        "title": "Be Linux for one minute",
        "steps": [
            {"say": "Docker starts Cloudbird 2.0 and gives you one number: this container can use 512 MB. You begin to count."},
            {"say": "Java starts. It loads its code and makes its threads. You count 56 MB, and no passenger is there yet.",
             "code": "heap and all other memory:   56 of 512 MB", "lang": "text"},
            {"say": "Passengers come, eight at the same time. Each picture needs 8 MB of the heap. Java asks you for more memory, and you give it.",
             "code": "after  48 passes:           262 of 512 MB\nafter  88 passes:           399 of 512 MB", "lang": "text"},
            {"say": "Most of these pictures are old. You do not know this. You only count. Java knows it, but its heap can go up to 1 GB, so it waits."},
            {"say": "Java asks for more. You try to find memory in this container, and there is none left.",
             "code": "after 104 passes:           507 of 512 MB", "lang": "text"},
            {"say": "You send signal 9 to Java. Java cannot answer it, so it writes no line. Docker writes down the end.",
             "code": "137 true", "lang": "text"}]},
    "lab": {
        "title": "Find the correct percentage for a small container", "minutes": 15,
        "files": ["labs/cloudbird-container/README.md", "labs/cloudbird-container/steps/Dockerfile", "labs/cloudbird-container/load.sh"],
        "run": "docker run -d --name small -m 256m --memory-swap 256m \\\n    -p 8080:8080 cloudbird:2.1\nsleep 5\n./load.sh 300\ndocker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' small\ndocker rm -f small",
        "steps": ["Your team wants to give Cloudbird only 256 MB. Use the image 2.1 from the box \"Build the small image\", and run the commands above.",
                  "Write down the exit code and the number of passes that arrived.",
                  "Start the container again with a different percentage. Put the full Java command after the name of the image, as in the box with 30 MB.",
                  "Find a percentage that gives you 300 passes three times, one after the other.",
                  "Write one sentence for your team: is 256 MB enough for this app?"],
        "hints": ["The command after the image is `java -XX:MaxRAMPercentage=50 -cp 'lib/*' cloudbird.App`.",
                  "Remove the old container before each test: `docker rm -f small`."],
        "done_when": "With 75 percent, the answer is `137 true`. With your percentage, you get `300 passes arrived` three times. On the test Mac, 60 and 50 percent worked. With 50 percent, the container used at most 208 of its 256 MB."},
    "drill": {
        "title": "Write the two questions from memory", "minutes": 4,
        "prompt": "Close this page. A container with the name `shop` stopped. Write the command that shows its exit code, and if Linux stopped it because of memory. Then write the option that gives Java 75 percent of the limit for its heap. Compare your lines with the answer.",
        "answer": {"lang": "md", "src": "The command: `docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' shop`\n\nThe option, in the start line of the Dockerfile: `-XX:MaxRAMPercentage=75`"}},
    "recap": ["When a container goes over its memory limit, Linux stops it at once. The app cannot write a last line.",
              "Exit code 137 and OOMKilled `true` are the proof. A new start removes it.",
              "The heap is only a part of the memory of Java. The limit counts all of it.",
              "Java reads the limit by itself. A fixed `-Xmx` above the limit switches this off.",
              "Give the heap a percentage, and test it with many requests at the same time.",
              "The build cache keeps finished work. Two stages keep the compiler out of the image."],
    "quiz": [
        {"q": "A container ends with 137, and OOMKilled is `true`. The log has no error. What do you check first?",
         "options": ["The largest heap and the limit of the container", "The network of the server", "The last commit in the log format", "The version of Docker"],
         "answer": 0, "why": "Linux stopped the container because all of its memory was in use. The first question is if the heap can grow above the limit. `PrintFlagsFinal` shows `MaxHeapSize`."},
        {"q": "Java starts with no option in a container with a limit of 1 GB. How large can the heap grow?",
         "options": ["1 GB", "About 750 MB", "About 250 MB", "It has no limit"],
         "answer": 2, "why": "Java reads the limit and takes one quarter by default. In the container of 512 MB, our run showed 128 MB."},
        {"q": "The log says `java.lang.OutOfMemoryError: Java heap space`, and the container is still up. What is full?",
         "options": ["The memory of the server", "The container", "The disk", "The heap of Java"],
         "answer": 3, "why": "Java itself found this fault, so it had time to write a line. The container still had free memory. Give the heap more space, or find the data that nobody needs."},
        {"q": "Why does the second `FROM` in the Dockerfile make the image small?",
         "options": ["It compresses the layers of the first stage", "Only the last stage becomes the image, and it has only the JRE and the jar files", "It deletes the JDK with a command", "It moves the JDK into the cache"],
         "answer": 1, "why": "The first stage stays behind. `COPY --from=build` takes only the jar files out of it. A delete command in the same stage does not help, because the earlier layer stays."},
        {"q": "You change only a test file, and run `./gradlew build` again in the same folder. What does Gradle do with `compileJava`?", "from": "d28",
         "options": ["It says UP-TO-DATE, because its inputs did not change", "It compiles all files again", "It gets the classes from the internet", "It fails, because the cache is old"],
         "answer": 0, "why": "The test file is not an input of `compileJava`, and the result is still in the folder `build`. After a `clean`, the same task can say `FROM-CACHE`."}],
    "terms": [
        {"term": "Heap", "plain": "The memory where Java keeps the data of the app."},
        {"term": "Garbage collection", "plain": "The work of Java that removes data that nobody needs any more."},
        {"term": "Memory limit", "plain": "The most memory that a container can use."},
        {"term": "Signal", "plain": "A short message from Linux to a program, only a number: 15 asks it to end, 9 ends it at once."},
        {"term": "Exit code 137, OOMKilled", "plain": "128 and 9: signal 9 stopped the program. OOMKilled true says that the memory was the reason."},
        {"term": "MaxRAMPercentage", "plain": "The option that gives the heap a part of the memory limit."},
        {"term": "Build cache", "plain": "A store of Gradle with finished work. The key is a code from all inputs."},
        {"term": "JRE", "plain": "The part of Java that runs programs. The JDK also has the compiler."}],
    "commands": [
        {"cmd": "docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird", "what": "Show how a container ended, and if the memory was the reason."},
        {"cmd": "docker inspect -f '{{.RestartCount}}' cloudbird", "what": "Show how often Docker started the container again."},
        {"cmd": "docker run -m 512m --memory-swap 512m cloudbird:2.1", "what": "Start a container with a limit and no swap."},
        {"cmd": "docker stats --no-stream cloudbird", "what": "Show the memory that a container uses now, and its limit."},
        {"cmd": "java -XX:+PrintFlagsFinal -version | grep ' MaxHeapSize'", "what": "Show the largest heap, in bytes."},
        {"cmd": "./gradlew clean build --console=plain", "what": "Build from an empty folder, and show each task. Look for FROM-CACHE."}],
    "explain_back": {
        "prompt": "A colleague says: \"The app has no memory problem, because the log has no OutOfMemoryError.\" Explain why this can be wrong, and how you show the truth.",
        "answer": "An OutOfMemoryError comes only when the heap is full. The container has a limit of its own, and it counts all memory of Java. If the container is full first, Linux stops the app from outside, and the app cannot write a line. I read the exit code and OOMKilled with docker inspect. If it says 137 and true, I compare the largest heap with the limit."},
    "interview": [
        {"q": "A Java container restarts again and again, with no error in the log. How do you find the cause?",
         "a": "I look at the exit code and at OOMKilled. 137 with OOMKilled true says that the container went over its memory limit. Then I compare `MaxHeapSize` with the limit. A restart hides the values. So I also read the restart count and the events, or I repeat the load with no restart rule."},
        {"q": "Why is the memory of a Java process larger than its heap?",
         "a": "Java also needs memory for the loaded classes, the compiled code, the stacks of the threads, the garbage collector and buffers. The container limit counts all of it. So the heap must be smaller than the limit, and I measure the difference under load."},
        {"q": "What does Java do with the memory limit of a container?",
         "a": "It reads the limit on Linux and takes 25 percent of it for the heap by default. `MaxRAMPercentage` changes this part. A fixed `-Xmx` wins over both, so an old fixed value can be above the limit."},
        {"q": "How do you make the image build of a Java app fast and the image small?",
         "a": "I use two stages: the JDK and Gradle in the first one, the JRE and the jar files in the second one. The wrapper comes before the code, so its layer stays. A cache mount keeps the libraries and the build cache. In CI, the runner is new, so an action must bring the cache back."}],
    "deeper": {"minutes": 5, "body": """How do you see what Java uses beside its heap? Start it with one more option, and ask with `jcmd`. The JRE does not have this tool, so use the old image with the JDK:

```bash
docker run -d --name parts -m 512m --memory-swap 512m \\
    -p 8080:8080 cloudbird:2.0 \\
    java -XX:MaxRAMPercentage=75 -XX:NativeMemoryTracking=summary \\
    -cp 'app/build/install/app/lib/*' cloudbird.App
./load.sh 300
docker exec parts jcmd 1 VM.native_memory summary scale=MB
docker rm -f parts
```

These are the important lines of our first run (shorter):

```text
Total: reserved=1786MB, committed=294MB
-      Java Heap (reserved=384MB, committed=257MB)
-          Class (reserved=1024MB, committed=1MB)
-         Thread (reserved=48MB, committed=2MB)
-           Code (reserved=242MB, committed=8MB)
- Shared class space (reserved=16MB, committed=13MB, readonly=0MB)
-      Metaspace (reserved=64MB, committed=6MB)
```

Read `committed`, not `reserved`. Reserved is only a range of addresses that Java can use later, and Linux does not count it. So `reserved=1786MB` in a container of 512 MB is not a fault.

This app has no libraries, so its part beside the heap is small. A large Spring app has many more classes and threads. Measure your own app before you choose the percentage.

Three things make this part grow:

- More libraries: more classes and more compiled code.
- More threads: each one has its own stack.
- Direct buffers, for example from Netty: they are beside the heap, and `-Xmx` does not include them."""},
    "sources": [
        {"title": "Docker: memory limits and swap", "url": LIMITS},
        {"title": "Java 21: all options of the command java", "url": JAVA},
        {"title": "Gradle: the build cache", "url": GRADLE + "build_cache.html"},
        {"title": "The action setup-gradle", "url": SETUP},
        {"title": "Docker: cache mounts", "url": "https://docs.docker.com/build/cache/optimize/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d30.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d30.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "cloudbird-container"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
