# Java in a container: fast builds and a memory limit: storyboard

**Claim:** Java must know the memory limit of its container, or the system stops it with no word in the log.

**The idea:** At the airport, the boarding pass of Frank does not load, because Cloudbird stops again and again with no error in its log. Daniel finds the cause: the heap of Java may grow to one gigabyte, and the container may use only 512 megabytes. A truck and a low bridge show it one time, in steps 4 and 5. Then Daniel gives Java a percentage of the limit, makes the build fast and the image small, and repeats the same load.

| Real thing | In the story |
|---|---|
| The memory limit of the container | The height of the bridge |
| The heap | The load on the truck |
| The other memory of Java | The truck itself, which also has a height |
| The system that stops the program | The bridge, which stops the truck at once |

## Where the comparison stops

1. A driver sees a sign before the bridge. Java can read its limit too, but the fixed option -Xmx1g wins over it. Step 5 says this.
2. Frank, Cloudbird, the ten minutes at the gate and the twenty minutes between two stops are examples. In our test, the app stopped after some seconds, because the load was much larger. The 14 restarts are from a real run under this load (redo/brief/runs/d30/server.log).
3. All terminal lines come from real runs with Java 21 (eclipse-temurin), Docker on macOS and the lab labs/cloudbird-container. The number of passes before the stop is different in each run: between 52 and 274 of 300 in our runs, and in one run the app stayed up. With 100 percent, the app stopped in two of three runs.
4. The run on GitHub in step 16 agrees with two real runs of 30 December 2026: the second run got its store back. The page of GitHub is a drawing.
5. 75 percent is a common start value, not a law. In a container of 512 megabytes it was enough for this app. A smaller container needs a smaller percentage: the page shows a run with 256 megabytes.
6. One picture uses about eight megabytes of the heap: 1200 by 1800 points with four bytes each. The code on the pass is a pattern of the lab, not a real boarding code.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The app stops with no word |  | 39 s |
| 2 | Fourteen restarts and no error |  | 34 s |
| 3 | The same stop on the laptop |  | 37 s |
| 4 | The driver measures the load |  | 20 s |
| 5 | The bridge stops the truck |  | 28 s |
| 6 | What is the heap? |  | 29 s |
| 7 | What is a memory limit? |  | 30 s |
| 8 | Java cleans up too late |  | 31 s |
| 9 | What else needs memory? |  | 30 s |
| 10 | What is a signal? |  | 38 s |
| 11 | What is exit code 137? |  | 34 s |
| 12 | Java can read the limit |  | 30 s |
| 13 | A part of the limit |  | 36 s |
| 14 | Each build begins from zero |  | 32 s |
| 15 | What is the build cache? |  | 31 s |
| 16 | The CI machine is always new |  | 27 s |
| 17 | What is a build with two stages? |  | 33 s |
| 18 | The new Dockerfile |  | 37 s |
| 19 | The full path in one picture |  | 30 s |
| 20 | The same load again |  | 34 s |
| 21 | When the heap is really too small |  | 31 s |
| 22 | When do you need this? |  | 29 s |
| 23 | Dos and don’ts |  | 34 s |
| 24 | The boarding pass, and your turn |  | 29 s |

Total: about 12:44.

### 1. The app stops with no word

**Picture:** Frank in the hall of the airport with his phone (cu10-airport). A large phone beside him: the app Cloudbird, “Flight CB 204”, “Seat 12A”, “Gate closes in 10 min”. At “load” a turning circle and then an empty page: “It does not load”. Signs: Expected “The boarding pass” (green) at “opens”, Wrong “It does not load” (red) at “load”. Behind the scene, at “memory”: a balloon in a small cage, straight and large. The cage has the sign “limit: 512 MB”. The balloon has the sign “heap: up to 1 GB”. It grows, touches the bars at “more”, the contact is red, and it bursts at “stopped”. At the title: the same cage, and a balloon with a firm size, “384 MB”, green, with free space around it for the other parts of Java.

1. At the airport, a passenger opens your app, and his boarding pass does not load.
2. The gate closes in ten minutes.
3. Every twenty minutes, your app stops, and the server starts it again.
4. You read its log, and the last line is a normal one: no error, no warning.
5. Your app is in Java, in a container with a memory limit.
6. Java took more memory than this limit, so the system stopped it at once.
7. It stops the app from outside, so the app cannot write a last line.
8. In this video, you make the memory limit correct, the build fast, and the image small.

### 2. Fourteen restarts and no error

**Picture:** Daniel at the left with his laptop, a small phone of Frank with the empty page above him. The black terminal of the server (bash, a server rack beside it). “$ docker logs --tail 4 cloudbird” and four real lines: “GET /pass 200”, “GET /pass 200”, “Cloudbird listens on port 8080”, “GET /pass 200”. At “first lines” the first two get a calm mark; at “start” the third line gets a sand mark “a new start”. Between line 2 and 3 a red gap opens at “between” with the sign “no error”. Then “$ docker inspect -f '{{.RestartCount}}' cloudbird” and the answer “14”, large, red at “fourteen”.

1. This passenger is Frank, and the app is Cloudbird, the app of a small airline.
2. Daniel, a developer of the team, opens the server and reads the log with docker logs.
3. The first lines say: a boarding pass, two hundred. Two hundred is the number for success.
4. The next line says that Cloudbird listens. This is the first line after a new start.
5. So the app stopped between these two lines, and the log does not say why.
6. Daniel asks docker inspect how often the container started again. The answer is fourteen.

### 3. The same stop on the laptop

**Picture:** The terminal of Daniel in the folder cloudbird, with a clear window. typed: docker run -d --name cloudbird -m 512m --memory-swap 512m -p 8080:8080 cloudbird:2.0 (two lines). At “512” the part “-m 512m” gets a blue frame; “--memory-swap 512m” gets a small note “the same limit, no extra room on the disk” at “swap”. Then “$ ./load.sh 300” with a row of 300 small phones; at “fifty” 52 of them turn green, the other ones red: “52 passes arrived”, “248 got no answer”. Then “$ docker ps -a”: “cloudbird  Exited (137)”. “$ docker logs --tail 2 cloudbird”: two times “GET /pass 200”, with the sign “no error”. The number 137 stays in a corner with a question mark.

1. Daniel starts the same image on his laptop: Cloudbird, version two point zero.
2. The option m gives the container the same limit as on the server: five hundred twelve megabytes.
3. The option memory swap has the same number, so the container gets no extra room on the disk.
4. A small script, load.sh, asks for three hundred boarding passes, eight at the same time.
5. Fifty-two passes arrive, and then nobody answers.
6. Docker lists the container as exited, with the number one hundred thirty-seven.
7. And the log ends with a normal line again. So the cause is not in the log.

### 4. The driver measures the load

**Picture:** Soft 3D: a road, a small yard at the left, a low bridge at the right with a dark opening. At “truck” a truck with a flat bed stands in the yard; at “boxes” boxes come on it, one on the other. A driver with a measuring tape at “measures”: a line beside the boxes only, from the bed up to the top. The same line, at “lower”, stands beside the opening of the bridge: it is shorter, green tick. The truck itself has no line yet.

1. Think of a truck that must go under a low bridge.
2. In the yard, the driver puts boxes on it, one on top of the other.
3. He measures the boxes, and they are lower than the bridge.
4. So he adds some more, up to the height of the bridge, and drives away.

### 5. The bridge stops the truck

**Picture:** The same road. The truck drives to the bridge. At “height too” a second line grows from the road up to the bed, under the line of the boxes: the two lines together are higher than the opening, red. At “stops” the top box touches the bridge, the truck stands, the contact is red. At “Java” the scene goes to the side and four pairs come, one after the other: boxes = the heap, truck = the other memory of Java, bridge = the memory limit. At “sign” a road sign “max. 3 m” stands before the bridge, and beside it the Java sign with a line “-Xmx1g” that covers it.

1. But the truck under the boxes has a height too.
2. Together they are too high, and the bridge stops the truck at once.
3. The boxes are the data of Java, and the truck is the memory that Java itself needs.
4. The bridge is the memory limit of the container.
5. A driver sees a sign before the bridge.
6. Java can read its sign too, but one line told it not to look.

### 6. What is the heap?

**Picture:** Flat again. A large empty frame with the sign “heap”. At “picture” one boarding pass comes in as a tile with the sign “8 MB”; at “eight” eight tiles come, one after the other. Then at “line” the editor with the last line of the Dockerfile: CMD ["java", "-Xmx1g", "-cp", …]; the part -Xmx1g is blue at “X M X”. The frame gets the sign “up to 1 GB” at “gigabyte”, and grows to this size.

1. When Java makes a boarding pass, it draws a picture in its memory.
2. The place for all such data is the heap.
3. One picture needs about eight megabytes. Eight passengers at the same time need eight pictures.
4. How large can the heap grow? Daniel finds the answer in the Dockerfile, in the start line.
5. Xmx one g says: the heap can grow up to one gigabyte.
6. Somebody wrote this for a large server, a long time ago.

### 7. What is a memory limit?

**Picture:** A server rack with 8 GB of memory as a long bar. Three containers stand on it. At “all” one of them grows over the full bar, and the other two go pale, red. At “limit” each container gets a cage-like frame with its number, cloudbird “512 MB”. Then the frame 512 MB stands large in the middle, and the heap frame of the step before, 1 GB, comes beside it at “two times”: it is two times as high, red. At “counts” a small counter with the sign “Linux” stands at the frame and counts each megabyte.

1. A server has many containers, and they share its memory.
2. Without a limit, one container can take all of it, and the other apps suffer.
3. So each container gets a memory limit: the most that it can use.
4. Linux, the system of the server, counts all memory of the container, not only the heap.
5. For Cloudbird, the limit is five hundred twelve megabytes.
6. And the heap can grow to a gigabyte, two times as much. Nobody compared these two numbers.

### 8. Java cleans up too late

**Picture:** The frame of the limit, 512 MB, with a meter at its side. Tiles of 8 MB come in; at “arrives” each finished tile turns grey with the sign “not needed”. At “garbage collection” a broom goes through the frame and all grey tiles go away, the meter falls to about 50 MB. Then the frame of the heap, 1 GB, stands behind it as a dashed line, high above the limit. At “no hurry” the grey tiles stay and the meter climbs: 200, 300, 400 MB. At “over” it touches the line of 512, red. A small note: “Example of one run: 53 MB in use after a clean-up”.

1. When a pass arrives on the phone, nobody needs its picture any more.
2. But the picture stays in the heap until Java cleans up. This is garbage collection.
3. Java does this work when its space gets small.
4. A heap of one gigabyte still has a lot of space, so Java does not hurry.
5. In our run, only about fifty megabytes were really in use after a big clean-up.
6. But the old pictures stayed, the memory grew, and it went over the limit first.

### 9. What else needs memory?

**Picture:** The frame of the limit, 512 MB, as a tall glass box. At “heap” a blue block fills a part. At “code” a small block “loaded code” comes beside it, at “threads” a block “threads”, at “Java itself” a block “Java itself”, in sand. A bracket over the three small blocks at “beside”: “not in the heap”. At “hundred” the sign “up to about 100 MB” (note “our runs”). At “truck” a very small truck from step 5 at the bracket. At “option” -Xmx points only to the blue block.

1. The heap is not all. Java has more memory, and this is the truck under the boxes.
2. It loads the code of your app and of its libraries.
3. Each thread, a worker inside the program, needs its own piece of memory.
4. And Java itself needs some for its own work.
5. In our runs, all of this beside the heap was up to about one hundred megabytes.
6. The option Xmx says nothing about this part. It sets only the heap.

### 10. What is a signal?

**Picture:** At the left Linux, tall, with two ways to two containers. Upper way, at “fifteen”: a round message with 15 goes to the container try, and beside it stands “Please end”; at “finish” the second line “It can finish its work”; at “ends” the container gets grey. Lower way, at “nine”: a round message with 9, “Stop now”, and the container gets red at “removes”, with “The program never sees it”. At “signal” the word Signal stands on both messages. The terminal of Daniel: docker run -d --name try cloudbird:2.0, docker stop try, then docker ps -a with try Exited (143) and the dead container cloudbird Exited (137) under it. At “forty-three” three boxes: 143 = 128 + 15. At “small” a line under them: 0 to 127 the program itself, from 128 a signal.

1. How does Linux stop a program from outside? It sends a very short message: only a number.
2. Daniel tries it with a second container. Docker stop sends the number fifteen: please end.
3. The program reads this message. It can finish its work, and then it ends.
4. Number nine says: stop now. The program never sees it, because Linux removes it at once.
5. Such a message is called a signal, and each signal has its own number.
6. Docker now shows one hundred forty-three: one hundred twenty-eight and fifteen.
7. Why this way? The small numbers belong to the program itself, so signals begin above them.

### 11. What is exit code 137?

**Picture:** The number 137 from the corner of step 3 comes to the middle, large. At “hundred twenty-eight” it opens into “128 + 9”: 128 = “stopped by a signal”, 9 = “stop now” . At “nine” a red stop sign goes from the Linux sign to the container, and the container goes dark at once; its log line has no next line. Then the terminal: “$ docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird” and “137 true”. At “true” the word OOMKilled opens: “out of memory, killed”. Last sentence: the server terminal beside it, small: “0 false” after a new start, with a sand mark.

1. Now the number that Docker showed: one hundred thirty-seven.
2. It is one hundred twenty-eight and nine. So a signal stopped the program, and its number was nine.
3. Nine is the hard one: stop now. The program cannot answer it, and it cannot write a last line.
4. Linux sends it when the container goes over its limit.
5. Daniel asks docker inspect for the proof, and it says: OOMKilled, true.
6. OOM is short for out of memory.
7. On the server, this proof was gone, because a new start sets it back to false.

### 12. Java can read the limit

**Picture:** The terminal of Daniel. “$ docker rm cloudbird”. Then “$ docker run --rm -m 512m cloudbird:2.0 \ java -XX:+PrintFlagsFinal -version | grep ' MaxHeapSize'” and the real line “MaxHeapSize = 134217728”. At “hundred twenty-eight” a small sign beside it: “128 MB”. Under it the frame of 512 MB, cut into four equal parts at “quarter”: one is blue, “heap 128 MB”; above it, at “but”, the other memory of step 9 (100 MB, sand), and at “half” a grey field “does nothing, about 280 MB”.

1. Daniel removes the dead container, and tries Java without the old option.
2. He asks Java for its largest heap, in a container with the same limit.
3. The answer is a number in bytes. It is one hundred twenty-eight megabytes.
4. So Java reads the limit of its container, and takes one quarter of it.
5. This is safe, but more than half of the memory does nothing.
6. The fixed number was the fault. With no number, Java looks at the limit itself.

### 13. A part of the limit

**Picture:** The same frame of 512 MB. typed: docker run --rm -m 512m cloudbird:2.0 java -XX:MaxRAMPercentage=75 … (as in commands.txt, two lines). The real line “MaxHeapSize = 402653184”, with the sign “384 MB” at “three hundred”. The blue part of the frame grows from one quarter to three quarters, green line; at “stay free” the last quarter gets the sign “128 MB for the rest of Java”, and the small blocks of step 9 go into it. At “one gigabyte” the frame grows to 1 GB and the blue part grows with it: 768 MB. At “hundred percent” the blue part fills the frame, the small blocks have no place, red cross, “137”.

1. For busy days, Daniel wants a larger heap. He gives Java a part of the limit, not a fixed size.
2. The option is max ram percentage, and he sets it to seventy-five.
3. He asks again: now the largest heap is three hundred eighty-four megabytes.
4. One hundred twenty-eight megabytes stay free for the rest of Java.
5. If the limit grows to one gigabyte, the heap grows with it, and nobody changes the line.
6. Why not one hundred percent? Daniel tries it, and the app dies again.
7. The boxes fit under the bridge, but the truck has no place.

### 14. Each build begins from zero

**Picture:** The editor with the old Dockerfile, five lines: FROM eclipse-temurin:21-jdk / WORKDIR /src / COPY . . / RUN ./gradlew --no-daemon installDist / CMD ["java", "-Xmx1g", …]. At “one word” a word changes in a small file App.java; at “COPY” line 3 gets a sand mark; at “again” line 4 gets a red mark, and a box “Gradle 9.8.2” comes from the internet, two times. At “size” the image as a large parcel with “674 MB”, and at “tools” its content: “JDK”, “Gradle”, “source code”, “app” – the first three red. A small clock: “17 to 27 s, each time” with the note “our run”.

1. The new line belongs in the Dockerfile. Daniel opens it, and sees two more problems.
2. It copies all files first, and then it runs Gradle, the build tool.
3. So after each new word in the code, Docker runs the full Gradle step again.
4. And this step begins from zero. Even Gradle itself comes from the internet again.
5. The second problem is the size: six hundred seventy-four megabytes.
6. The image has the compiler, Gradle and the source code. The app needs none of them when it runs.

### 15. What is the build cache?

**Picture:** A small file gradle.properties with one line: org.gradle.caching=true, at “line”. Then two lanes: “first build” and “second build”. At “stores” the finished work of compileJava (a small package) goes into a drawer cabinet “build cache”, with a short code on it, “a41f…” (note “Example code”). Then the terminal, typed: ./gradlew clean build --console=plain. Of the second time these real lines: “> Task :app:compileJava FROM-CACHE”, “> Task :app:compileTestJava FROM-CACHE”, “> Task :app:test FROM-CACHE”, “BUILD SUCCESSFUL”. At “clean” the folder build goes empty; at “from cache” the package comes back out of the drawer, green.

1. First, the speed. Gradle can keep finished work in a store: the build cache.
2. One line in the file gradle.properties turns it on.
3. Gradle calculates a code from all inputs of a task, and stores the result under this code.
4. Daniel builds two times with gradlew clean build. The word clean deletes all results.
5. But in the second build, the lines say: from cache.
6. The inputs are the same, so Gradle takes the finished classes and the test result from the store.

### 16. The CI machine is always new

**Picture:** The page of a workflow file in the editor, three lines: “- uses: gradle/actions/setup-gradle@v6”, “- run: ./gradlew build”. Before it, at “new machine”, an empty computer “runner” with an empty drawer; at “deletes” the computer goes away after the run with its full drawer, and a new empty one comes. At “action” the line setup-gradle lights up: before the build, a drawer comes from the store of GitHub into the runner; after the build on “main” it goes back. At “same” the command ./gradlew build stands on the laptop and on the runner, with an equal sign.

1. Before the code goes to the server, the CI pipeline builds and tests it on GitHub.
2. Its machine, the runner, is new for each run, so its Gradle store is empty.
3. The action setup gradle brings the store back before the build, and saves it after a run on main.
4. The store has the libraries, Gradle itself, and the build cache.
5. The command stays the same as on the laptop: gradlew build.

### 17. What is a build with two stages?

**Picture:** Two rooms beside each other with a small window between them. Left, at “first stage”: “stage 1: build”, in it JDK, Gradle, source code; a machine makes a small file app.jar at “jar”. Right, at “second stage”: “stage 2: run”, empty, then the JRE comes in at “J R E”. At “takes” only app.jar goes through the window. Two cards under it at their words: “JDK: compiles and runs Java”, “JRE: only runs Java”. At “away” the left room goes pale; the right room closes and becomes the image. A small line: “674 MB → 341 MB” at “half”.

1. Now the size. A build with two stages uses two images, one after the other.
2. The first stage has the JDK: the compiler and all tools of Java.
3. It makes the jar file of the app.
4. The second stage begins again, with the JRE: the part that only runs Java.
5. It takes one thing out of the first stage: the jar file.
6. Only the second stage becomes the image, and the first one stays behind.
7. The new image has about half the size of the old one.

### 18. The new Dockerfile

**Picture:** The editor with the new Dockerfile (labs/cloudbird-container/steps/Dockerfile), the lines come in groups at their words: 1 “FROM eclipse-temurin:21-jdk AS build”, 2 “COPY gradle/ gradle/” + “RUN ./gradlew --version” with a sign “stays” at “before the code”, 3 “RUN --mount=type=cache,target=/root/.gradle/caches …” with a small drawer beside it at “store”, 4 “FROM eclipse-temurin:21-jre” + “COPY --from=build …”, 5 the line CMD with -XX:MaxRAMPercentage=75 in green at “last line”. Leave out WORKDIR, USER and COPY . . or show them pale. Then the terminal: typed: docker build -t cloudbird:2.1 . and the real last line “naming to docker.io/library/cloudbird:2.1”. At “seven seconds” two bars: old 17 to 27 s, new 6 to 7 s, with the note “our runs, one word changed”.

1. Daniel writes the new Dockerfile. It begins with the JDK stage.
2. He copies Gradle before the code, so this layer stays when only the code changes.
3. The word mount gives the build step a store that stays on this computer between two builds.
4. Then comes the second stage, with the JRE and the jar file.
5. And the last line has the new option: seventy-five percent.
6. He builds the image with docker build, and gives it the version two point one.
7. After a new word in the code, the old file needed about twenty seconds. The new one needs seven.

### 19. The full path in one picture

**Picture:** One wide picture with three fields, and the camera goes from left to right. “Build”: Gradle, the build cache as a drawer, the CI runner. “Pack”: Dockerfile, stage build, stage run, the image cloudbird:2.1. “Run”: the container with the frame “limit 512 MB”, in it the heap 384 MB in blue and the other memory in sand. A small package goes the full way: code, jar, image, container. At “Linux” the counter of step 7 stands at the frame of the container, calm and green.

1. Look at the full path one time, from left to right.
2. Gradle builds the jar file, and its cache keeps the finished work.
3. The Dockerfile packs the jar file, with a stage to build and a stage to run.
4. The image goes to the server and becomes a container with a memory limit.
5. In this container, Java takes three quarters for the heap, and the rest for itself.
6. Linux counts, and this time it has nothing to stop.

### 20. The same load again

**Picture:** The terminal of Daniel. “$ docker run -d --name cloudbird -m 512m --memory-swap 512m -p 8080:8080 cloudbird:2.1” (two lines), “$ ./load.sh 300”; the row of 300 small phones of step 3 fills with green, all of them at “three hundred”: “300 passes arrived”. Beside it the meter of step 8: it climbs to the line of the heap, at “cleans” the broom comes and it falls, again and again, always under the red line of 512. “$ docker ps”: “cloudbird  Up …” with a green tick. At “server” the image 2.1 goes to the server rack of step 2, and its restart count stays at 0, green.

1. Now the same test. The new image, the same limit, and the same load.
2. Daniel starts version two point one, and the script asks for three hundred passes again.
3. The memory grows, as before.
4. But now Java knows its real space. When the heap is nearly full, it cleans up.
5. All three hundred passes arrive, and docker ps says: up.
6. The code of the app did not change. The image is new, and one option is different.
7. Daniel pushes the change, and the new image goes to the server.

### 21. When the heap is really too small

**Picture:** The frame of 512 MB again. At “thirty” a very small blue heap, 30 MB, with eight tiles that want to come in; they do not fit. The terminal: “$ ./load.sh 60” with its two lines, then “$ docker logs cloudbird | grep 500” and the real line “GET /pass 500 java.lang.OutOfMemoryError: Java heap space”. Then two cards beside each other. Left at “inside”: “Java is full: OutOfMemoryError in the log, exit code is your choice”. Right at “outside”: “Container is full: 137, OOMKilled, no line in the log”.

1. One case is still open. What happens when the heap is really too small?
2. Daniel tries it with only thirty megabytes, and asks for passes again.
3. Now the log speaks: out of memory error, Java heap space.
4. This fault comes from inside. Java sees that it is full, and it can write a line.
5. The first fault came from outside, and only Docker knew it.
6. An error in the log says: the heap is too small. One hundred thirty-seven says: check the limit.

### 22. When do you need this?

**Picture:** Three questions one under the other, each with its answer at its word. “A Java app in a container?” → “a limit, and a look at MaxHeapSize”. “A small service, little load?” → “no option: a quarter is enough”. “A build of some minutes?” → “the cache is worth it”. A small line at “Node or Python”: “other languages: a limit and exit code 137, too”.

1. When do you need all this?
2. Each Java app in a container needs a limit, and one look at its largest heap.
3. A small service with little load needs no option. The quarter of Java is enough.
4. If the app needs more, give it a percentage, and test it under load.
5. The build cache is worth it when a build takes minutes.
6. And exit code one hundred thirty-seven is the same for apps in Python or Node.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each comes at its sentence with its reason. Do: “set a limit” / “use a percentage” / “read exit code and OOMKilled”. Do not: “a fixed heap above the limit” / “100 percent” / “the JDK in the image”.

1. Some rules help you with each Java container.
2. Set a memory limit, because without it one app can take the memory of all.
3. Use a percentage, because then the heap follows the limit.
4. Read the exit code and OOMKilled, because the log cannot tell you.
5. Do not write a fixed heap above the limit. Java believes it, and cleans up too late.
6. Do not give one hundred percent to the heap. Java itself needs memory too.
7. And do not ship the JDK. The server only runs the app.

### 24. The boarding pass, and your turn

**Picture:** Frank at the airport again, calm, with his phone. At “opens” the large phone shows the real boarding pass of the lab: “Frank”, “Flight CB 204”, “Seat 12A” and the square code. Signal lamp of the gate green. The cage of the opening with the firm green balloon, small. Below two steps for the viewer: “1. docker run --rm -m 512m -e JAVA_TOOL_OPTIONS=-XX:+PrintFlagsFinal your-image | grep ' MaxHeapSize'” (it starts the app with its own start line, so it also finds an old -Xmx) and “2. Is it smaller than the limit?”.

1. Look at Frank one more time, with the repaired app.
2. He opens Cloudbird, and his boarding pass is there.
3. He goes through the gate, a few minutes before it closes.
4. Java must know the limit of its container, or the system stops it with no word in the log.
5. Now it is your turn. Start your own Java container with a limit, and ask it for its largest heap.
6. Is this number smaller than the limit?
