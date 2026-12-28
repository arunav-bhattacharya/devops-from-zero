# What Gradle does: storyboard

**Claim:** The wrapper gives each person the same Gradle, and Gradle does only the tasks whose inputs changed.

**The idea:** Leo helps the team of Cloudbird for one day. His new Gradle stops at line 2 of an old build script, and the Gradle of Nina accepts it. Nina puts the wrapper into the project, so the two laptops use the same Gradle. A carpenter with a plan shows the tasks one time, in steps 4 and 5. After that, Leo reads the script, the plugin, the tasks and their order, sees what Gradle skips, and moves the project to version 9 with a pull request.

| Real thing | In the story |
|---|---|
| A task | One line of the plan: cut |
| The task graph | The order: glue comes after cut |
| Inputs and outputs | The raw board, and the cut parts |
| UP-TO-DATE | The parts are cut already, so the carpenter goes on |

## Where the comparison stops

1. A carpenter looks at the table and remembers. Gradle calculates a fingerprint of each file and compares it with the last build. Step 5 says this.
2. Cloudbird, its team, the lost day and the prices are examples.
3. The terminal lines of Gradle 9.8.2 come from real runs with Java 21 (redo/brief/runs/d28). The lines of Gradle 8.14.3 are not from a run: this version is not on the test Mac. That Gradle 8 accepts line 2 with a warning, and that Gradle 9 removed the old form, is in the documentation of Gradle.
4. Leo sees the task lines of steps 14 to 18 with Gradle 8.14.3. We measured them with 9.8.2.
5. The fingerprint codes in the pictures are example codes.
6. 9.8.2 is not the newest Gradle: 9.9.4 came in December 2026. So the film says “a new Gradle”, never “the newest”.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One build file, two results |  | 46 s |
| 2 | The build stops at line two |  | 37 s |
| 3 | Two laptops, one file |  | 34 s |
| 4 | A plan with three lines |  | 25 s |
| 5 | Only the paint changes |  | 22 s |
| 6 | What is a compiler? |  | 24 s |
| 7 | What is a build tool? |  | 31 s |
| 8 | What is the wrapper? |  | 35 s |
| 9 | Nina makes the wrapper |  | 33 s |
| 10 | The same laptop, now green |  | 30 s |
| 11 | What is a build script? |  | 30 s |
| 12 | What is a plugin? |  | 27 s |
| 13 | What is a task? |  | 33 s |
| 14 | What is the task graph? |  | 35 s |
| 15 | The second build does no work |  | 29 s |
| 16 | How does Gradle know this? |  | 28 s |
| 17 | He changes only a test |  | 30 s |
| 18 | Three phases in each build |  | 31 s |
| 19 | One build in one picture |  | 21 s |
| 20 | The way to version nine |  | 37 s |
| 21 | When do you need Gradle? |  | 25 s |
| 22 | Dos and don’ts |  | 38 s |
| 23 | The same day, and your turn |  | 35 s |

Total: about 11:54.

### 1. One build file, two results

**Picture:** Leo at his desk with a laptop (leo-office). The window of his laptop is a black terminal, large: “$ gradle build”, then at “stops” the red line “build.gradle line: 2” and “BUILD FAILED”. At “other laptops” three small laptops with a green “BUILD SUCCESSFUL” each. Signs: Expected “Build successful” (green) at “easy”, Wrong “Build failed, line 2” (red) at “stops”. Behind the scene, at “old”: a screw with a cross in its head, seen from the side, straight and large, with the sign “the build file”. Above it a screwdriver with a flat end, with the sign “the new Gradle”, at “new”. The two ends do not fit: the gap between them is red, and the screw does not turn. At the title: beside the same screw hangs its own screwdriver on a cord, with the sign “gradlew”. The ends fit, the screw turns, in green.

1. You help a different team for one day, and the job is easy: build the app.
2. The guide says: install Gradle, the tool that builds it, and type one command.
3. You do this, and the build stops at line two of a file that nobody touched.
4. On all other laptops, the same build is green, so the team looks for the fault on yours.
5. In the evening, the team still waits for your help.
6. But your laptop is good. The build file is old, and it does not fit your new Gradle.
7. The others installed Gradle a long time ago, and the guide does not name a version.
8. In this video, you build with the correct Gradle, read its tasks, and see which ones it skips.

### 2. The build stops at line two

**Picture:** Leo at the left. At “Cloudbird” the sign of the app and a small plane ticket: “Cloudbird, the booking app”, and the known sign of Java at “Java”. Then the black terminal in the folder cloudbird. typed: gradle build. Real output, five lines (notes): “Build file 'app/build.gradle' line: 2”, “> Could not set unknown property 'sourceCompatibility'”, “BUILD FAILED”. Marks: “line: 2” at “line two”, the word sourceCompatibility at “property”. At “Java version” the editor beside it: the file app/build.gradle with its first two lines, and line 2, sourceCompatibility = '21', is red. This line stays in a corner in the next step.

1. This was the day of Leo, a developer who helps the team of Cloudbird.
2. Cloudbird is the booking app of a small airline, and its code is in Java.
3. The code is on his laptop, so he types the command from the guide: gradle build.
4. The build fails, and Gradle says where: in the file build.gradle, at line two.
5. It also says what: it does not know the property source compatibility.
6. Leo opens the file. Line two says which Java version the app needs: twenty-one.
7. The line looks correct, and nobody touched it. Why does it fail now?

### 3. Two laptops, one file

**Picture:** Two laptops beside each other, with the same size: left “Leo”, right “Nina”. At “version” each terminal shows gradle --version and its answer: “Gradle 9.8.2” and “Gradle 8.14.3”. At “same” the same file build.gradle under the two laptops, with an equal sign between them. At “accepts” line 2 goes into the Gradle of Nina: a green tick. At “removed” the same line goes to the Gradle of Leo: a red cross. At “guide” a page README with the line “Install Gradle” and an empty dashed place for the version, red.

1. Leo goes to Nina, a developer of the team. Her build is green.
2. On the two laptops, they ask Gradle for its version.
3. Leo has version nine point eight. Nina has version eight point fourteen.
4. The build file is the same on the two laptops, letter by letter.
5. Gradle eight accepts line two. Version nine removed this old form.
6. So the file and the laptop are both good. Only the pair is wrong.
7. The guide says: install Gradle. It names no version, so each new person gets a different one.

### 4. A plan with three lines

**Picture:** Soft 3D: a small wood workshop with a workbench. A carpenter stands at it. On the wall a plan with three lines, each comes at its word: cut, glue, paint. At “goes in” a raw board lies on the bench, at “comes out” the saw goes through it and two finished parts lie there. At “order” arrows on the plan from cut to glue to paint. Then the carpenter glues, and paints the small table blue.

1. What does Gradle do in a build? Think of a carpenter who makes a table.
2. On the wall is a plan with three lines: cut, glue, paint.
3. For each line, something goes in, and something comes out.
4. For the first line, a raw board goes in, and the cut parts come out.
5. The order is important: nobody can glue the parts before the cut.

### 5. Only the paint changes

**Picture:** The same workshop. A customer card with the word “green” in place of “blue” comes at “color”. On the plan, cut and glue get a calm grey tick “done” at “leaves”, and only paint lights up. The carpenter paints the table green; the saw stays on the wall. At “Gradle” the workshop goes to the side, and a file comes with a short code under it: “Fare.java  →  a41f…” (a small note “Example code”). Under it the code of the last build, and an equal sign between the two.

1. Then the customer wants a different color.
2. The parts are cut already, and the glue is dry.
3. So the carpenter leaves these two lines out, and only paints.
4. The carpenter looks at the table and remembers the work.
5. Gradle does not remember. It calculates a short code for each file, and compares the codes.

### 6. What is a compiler?

**Picture:** Flat again. At the left the file Fare.java with the real line “return ticket + bags * BAG;”. In the middle a machine with the sign “compiler”. At the right the file Fare.class with rows of small bytes. The file goes in at “translates”, and Fare.class comes out. At “Java” the known sign of Java stands under Fare.class with a green tick, and under Fare.java with a red cross. A small line: “120 dollars and 2 bags are 170 dollars”.

1. Now the app of Leo. One of its files calculates a price: the ticket, and an amount for each bag.
2. People write this file, and people can read it.
3. But Java runs a different form, made for machines.
4. The compiler translates the file into this form. This step has the name compile.
5. After each change in the code, somebody must compile it again.

### 7. What is a build tool?

**Picture:** Four jobs come one after the other, each at its word, as a list by hand in a terminal look: “get the library”, “compile the app”, “compile and run the tests”, “pack it into app.jar”. At “order” small numbers 1 to 4, and a hand that types each one. At “forgets” job 3 goes missing, red. At “build tool” one frame closes around all four, with the known sign of Gradle on it, and one command in front: gradle build. The four jobs turn green one after the other.

1. Compile is only one job. The tests use a library, code from other people, so somebody must get it.
2. Then the tests must compile and run.
3. And at the end, all files go into one package for the server: a jar file.
4. By hand, these are many commands in the correct order, and each person forgets one some day.
5. A build tool does all of them with one command.
6. Gradle is a build tool for Java, for Kotlin, and for Android apps.

### 8. What is the wrapper?

**Picture:** The project folder cloudbird as a tree. First only app/ and settings.gradle. At “four” four files come in, one after the other: gradlew, gradlew.bat, gradle/wrapper/gradle-wrapper.properties, gradle/wrapper/gradle-wrapper.jar. At “address” the properties file opens, with one real line large: “distributionUrl=…/gradle-8.14.3-bin.zip”, and 8.14.3 gets a mark. Then a small example that moves: the word “build” goes to gradlew, gradlew reads the line, a box “Gradle 8.14.3” comes from the internet to the laptop, and the word “build” goes on into this box. At “without” the four files go pale, and two different boxes, 8 and 9, stand on two laptops, red.

1. Leo and Nina need the same Gradle, so the project itself must name the version.
2. The wrapper does this. It is four small files inside the project.
3. One of them has the important line: the address of one exact Gradle version.
4. Another one is a script with the name gradlew. You start it in place of Gradle.
5. The script reads the address, and gets this Gradle if the laptop does not have it.
6. Then it gives your command to this Gradle.
7. Without the wrapper, each laptop uses the Gradle that it has by chance.

### 9. Nina makes the wrapper

**Picture:** First the laptop of Leo: “$ gradle wrapper --gradle-version 8.14.3” and under it “build.gradle line: 2”, “BUILD FAILED”, a red cross. Then the terminal of Nina in the folder cloudbird: the same command and “BUILD SUCCESSFUL”. Then “git add gradlew gradlew.bat gradle”, “git commit -m "Add the Gradle wrapper"” with the answer “4 files changed”, and “git push”. The four files of the step before go up to the repository, one after the other. At “guide” the page README: “Install Gradle” gets a line through it, and “./gradlew build” comes under it, green.

1. Leo wants to make the wrapper, but his Gradle stops at line two again.
2. Gradle reads the build file before each command, also before this one.
3. The Gradle of Nina accepts the file. So she types gradle wrapper, with the version of her Gradle.
4. Now the four files are there. She adds them to git, makes a commit, and pushes it.
5. All four files belong in the repository, so each person gets them with the code.
6. And she changes the guide. The new line is: type gradlew build.

### 10. The same laptop, now green

**Picture:** The terminal of Leo in the folder cloudbird: “$ git pull”, “4 files changed”. typed: ./gradlew build. “Downloading …/gradle-8.14.3-bin.zip”, then “BUILD SUCCESSFUL” in green at “green”. Beside it line 2 of the build file, still the old one, now with a green tick. Then at “note” the line above it in the output: “Deprecated Gradle features were used in this build, making it incompatible with Gradle 9.0.” with a sand mark. At “nobody” the same line three times, pale, on the laptops of the team.

1. Leo gets the new files with git pull.
2. Then he types gradlew build. The dot and the slash in front mean: the file in this folder.
3. The wrapper gets Gradle eight point fourteen, one time, and starts it.
4. The build is green, on the same laptop, with the same line two.
5. At the end, Gradle writes a note: this build does not fit version nine.
6. The laptops of the team show this note at each build, and nobody read it.

### 11. What is a build script?

**Picture:** The editor with the real file app/build.gradle (steps/1-old.gradle, 15 lines). The mark goes with the voice: the full file at “build script”, line 2 at “Java version”, lines 8 to 11 at “library”. Beside it, at “settings”, the small file settings.gradle with two lines: rootProject.name = 'cloudbird' and include 'app'; from the word app an arrow goes to the folder app. At the end an empty dashed line in the script with the text “how to compile?”, and a question mark.

1. Now Leo wants to know what this Gradle does. He opens the file build.gradle.
2. This is the build script: it describes one project for Gradle.
3. Line two says which Java version the app needs.
4. Another line names the library for the tests, and Gradle gets it from the internet.
5. Beside it is a settings file. It names the build, and says which folders belong to it.
6. But no line says how to compile. Where does Gradle know this from?

### 12. What is a plugin?

**Picture:** Line 1 of the script large: “plugins { id 'java' }”, with a mark at “line one”. At the right a list of the tasks of the project. First 11 grey ones, with the title “help”. At “plugin” a package with the word java goes into the script, and 15 more rows come, three of them large: compileJava, test, jar. Counter: 11, then 26. At “without” the package goes out again, the 15 rows go away, and the counter shows 11.

1. The answer is line one. It brings a plugin with the name java.
2. A plugin is a package that teaches Gradle a new kind of work.
3. Without this line, Gradle knows eleven tasks here, and all of them only show information.
4. With the plugin, fifteen more are there. Three of them are compile Java, test, and jar.
5. So a short script is enough: the script describes, and the plugin brings the work.

### 13. What is a task?

**Picture:** One task as a large card: compileJava. At “goes in” the two files Fare.java and App.java come from the left, at “comes out” Fare.class and App.class go out to the right. Then the same card form for two more: test (in: the classes; out: a test report, “1 test, green”), jar (in: the classes; out: app.jar). At “inputs” and “outputs” these two words stand over the left and the right side. At “build” a card with no files, only a frame around the others: build.

1. A task is one piece of work with a name, like one line on the plan of the carpenter.
2. The task compile Java takes the source files, and it makes the class files.
3. The files that go in are its inputs. The files that come out are its outputs.
4. The task test takes the class files, and it makes a report.
5. The task jar takes the class files too, and it makes the package.
6. Some tasks do no work. They only bring others together, such as the task build.

### 14. What is the task graph?

**Picture:** The terminal. typed: ./gradlew build --dry-run. The real output has 11 lines; show the seven of the notes, for example “:app:compileJava SKIPPED”, “:app:jar SKIPPED”, “:app:build SKIPPED”. At “graph” the names leave the terminal and become a drawing: compileJava at the left; from it one arrow to jar and one to compileTestJava; from compileTestJava to test; from jar and test to build. The arrows come at “first”. At “word app” the prefix :app: gets a mark, and the folder app stands beside it.

1. Leo asks only for the task build. How does Gradle know the others, and the order?
2. He types the same command with the option dry run. It shows the plan, and does no work.
3. Behind each name stands the word skipped, because nothing runs.
4. The word app in front is the folder from the settings file.
5. Each task says what it needs. Build needs the jar and the tests.
6. The jar and the tests need the class files, so compile Java comes first.
7. This plan with its arrows is the task graph.

### 15. The second build does no work

**Picture:** The terminal: ./gradlew build, and the last line “4 actionable tasks: 4 executed” with a mark. Then the same command again: “4 actionable tasks: 4 up-to-date”. Then ./gradlew build --console=plain, and four lines of the real output: “> Task :app:compileJava UP-TO-DATE”, “… :app:jar UP-TO-DATE”, “… :app:compileTestJava UP-TO-DATE”, “… :app:test UP-TO-DATE”. At the right the task graph of the step before: in the first build the four work cards turn blue one after the other, in the second build all stay grey with a tick.

1. Leo starts the build. The last line says: four tasks, four executed. These four do the work.
2. He changes nothing, and starts the build again.
3. Now the line says: four tasks, four up to date.
4. Up to date means: the result is there already and still correct, so Gradle skips the task.
5. With the option console plain, he sees the word behind each task.
6. In a project with a thousand files, this saves minutes at each build.

### 16. How does Gradle know this?

**Picture:** One task, compileJava, in the middle: inputs at the left (Fare.java, App.java), outputs at the right (Fare.class, App.class). At “fingerprint” each file gets a short code under it, one after the other (note “Example codes”). At “keeps” the codes go into a small drawer with the name “.gradle”. At “next build” new codes come beside the old ones: equal signs, grey, the task gets the tick “up to date”. Then at “one letter” a letter in Fare.java changes, its code turns into another one, the equal sign breaks, and the task card lights up blue: it runs.

1. For each file that goes in or comes out, Gradle calculates a fingerprint.
2. A fingerprint is a short code from the content of the file.
3. Gradle keeps these codes after each build.
4. Before the next build, it calculates them again, and compares.
5. All codes are the same: the task is up to date, and Gradle skips it.
6. One letter in a file changes: the code is different, and the task runs.

### 17. He changes only a test

**Picture:** The editor with FareTest.java: the test twoBags stands there, and at “second test” the new test noBag comes in, with “assertEquals(120, Fare.total(120, 0))”. Then the terminal: ./gradlew build --console=plain, four lines of the real output: “:app:compileJava UP-TO-DATE”, “:app:jar UP-TO-DATE”, “:app:compileTestJava”, “:app:test”, and “4 actionable tasks: 2 executed, 2 up-to-date”. In the task graph beside it, compileJava and jar stay grey, compileTestJava and test turn blue at their words. No picture of the workshop.

1. Leo writes a second test: a ticket with no bag costs only the ticket.
2. Which tasks must run now? The app did not change. Only the file with the tests changed.
3. He builds again. Compile Java is up to date, and the jar too.
4. Only two tasks run: Gradle compiles the tests, and then runs them.
5. The carpenter only paints, and Gradle only tests.
6. Two of four tasks are left out, and the result is as safe as before.

### 18. Three phases in each build

**Picture:** Three fields from the left to the right, each at its word: 1 “read the settings” with settings.gradle, 2 “read the scripts” with app/build.gradle, 3 “do the work” with the four task cards. A light goes from 1 to 3. Then the script gets one more line at its end: println 'I read the build script'. The terminal: ./gradlew build, with the real lines “> Configure project :app”, “I read the build script”, “BUILD SUCCESSFUL”, “4 actionable tasks: 4 up-to-date”. A mark on the print line at “before”. At “each command” field 2 lights up three times, field 3 stays grey. The line with the print goes away at the end.

1. Each build has three phases, always in the same order.
2. First, Gradle reads the settings, and knows the folders.
3. Second, it reads the build scripts, and makes the task graph.
4. Third, it does the work.
5. Leo writes a print line into the script. Its text comes, but all tasks are up to date.
6. So Gradle reads the script at each command, before the first task.
7. This is why line two stopped each command, also the one for the wrapper.

### 19. One build in one picture

**Picture:** The big picture with three fields, and the camera goes over it, field by field. Describe: settings.gradle, app/build.gradle, plugin java. Plan: the wrapper with 8.14.3, then the task graph with its arrows. Work: compileJava, compileTestJava, test, jar, each with its fingerprints under it, and app.jar at the end. At the last sentence the camera shows all, and a light goes one time from the word “./gradlew build” to app.jar.

1. This is one build in one picture.
2. The settings file, the build script and the plugin describe the project.
3. The wrapper chooses the Gradle version, and Gradle makes the plan: the task graph.
4. Then comes the work: compile, test, and pack.
5. And the fingerprints decide which part of the work is necessary.

### 20. The way to version nine

**Picture:** The editor, app/build.gradle: line 2 “sourceCompatibility = '21'” goes out in red, and “java { sourceCompatibility = '21' }” comes in green at “block”. The terminal in the folder cloudbird on the branch gradle-9: ./gradlew wrapper --gradle-version 9.8.2, “BUILD SUCCESSFUL”; the address line of the wrapper changes from 8.14.3 to 9.8.2 at “address”. Then ./gradlew build, “BUILD SUCCESSFUL”. Then git commit -am "Move to Gradle 9", “2 files changed”, git push. At “pull request” a page of GitHub: “Move to Gradle 9”, two files, the two changed lines, a green check, and the review of Nina with a tick.

1. The team wants version nine, because version eight gets only critical repairs now.
2. Leo makes a branch, and repairs line two: he puts it into a block with the name java.
3. Version eight accepts this form too, so the wrapper runs.
4. With the command wrapper, he writes the new version into the address: nine point eight.
5. He builds with it, and the build is green.
6. Then he makes a commit, pushes the branch, and opens a pull request with two changed lines.
7. Nina reads it, and merges it. From now on, each laptop gets version nine, on the same day.

### 21. When do you need Gradle?

**Picture:** Three questions from top to bottom, each with its answer at the right. “One file, no library?” with a terminal line “javac Fare.java”, green: the compiler alone. “Libraries, tests, a jar, more than one person?” with the sign of Gradle and gradlew, green. “A project with the file pom.xml?” with the sign of Maven and the text “stay with Maven”.

1. Do you always need Gradle? Three questions help you.
2. Do you have one file and no library? Then the compiler alone is enough.
3. Do you have libraries, tests, and more than one person? Then use a build tool.
4. Does the project use Maven already? Maven does a similar job, so you do not need Gradle there.
5. For Android apps, Gradle is the usual tool.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each comes at its sentence with its reason. Do: “./gradlew” / “commit all four files” / “set the checksum”. Do not: “gradle build in a project” / “clean before each build” / “skip the note at the end”.

1. Some rules help you in each project with Gradle.
2. Type gradlew, because then the project chooses the version.
3. Commit all four files of the wrapper, because without one of them, some laptop cannot start it.
4. Write the checksum of Gradle into the wrapper, because then it refuses a changed download.
5. Do not build a project with the Gradle of your laptop. It can have the wrong version.
6. Do not type clean before each build, because it deletes the results that Gradle can use again.
7. And do not skip the note at the end. It tells you what the next version will refuse.

### 23. The same day, and your turn

**Picture:** The desk of Leo again, with the laptop and the terminal: git clone, cd cloudbird, ./gradlew build, “BUILD SUCCESSFUL” in green. The page README beside it: “./gradlew build”. Leo, calm; a clock that shows the morning. The screw of the opening, small, with its own screwdriver on the cord, green. Below two steps for the viewer: “1. Look for the file gradlew” and “2. Read the guide: does it say ./gradlew?”.

1. Look at the day of Leo one more time, now with the wrapper.
2. He clones the project, and types gradlew build.
3. The project gets its own Gradle, and the build is green after some minutes.
4. So Leo helps the team in the morning, and not in the evening.
5. The wrapper gives each person the same Gradle, and Gradle does only the necessary tasks.
6. Now it is your turn. Open one of your projects, and look for the file gradlew.
7. If it is not there, make the wrapper today, and change the guide.
