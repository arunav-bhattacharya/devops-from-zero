# Which version of a library do you get?: storyboard

**Claim:** When two libraries want different versions of a third one, Gradle takes the highest. Only a test shows if it fits.

**The idea:** Hanna needs the invoice for her flight, and the app Cloudbird shows an error page. Emma, a developer of Cloudbird, finds the cause: a new library for bag labels brought PDFBox 3.0.5, and the code for the invoices needs 2.0.35. A cake and a pie that need different butter show the conflict one time, in steps 4 and 5. After that, Emma reads the two reports, sees the two lists of Gradle, chooses one version on purpose, adds a test, and writes the version one time in a catalog for two projects.

| Real thing | In the story |
|---|---|
| Your app | The dinner with a cake and a pie |
| Two libraries that you use | The two recipes |
| The third library, with its version | The butter, in an old and a new kind |
| Gradle, which takes the highest version | The helper who buys only the newest kind |

## Where the comparison stops

1. A cook tastes that the butter is wrong. Gradle compares only the numbers. Step 5 says this.
2. The recipes are a small example: real butter has no version. The film says that the old kind is soft and the new kind is hard.
3. Hanna, Emma, the team, the 170 dollars and the rule of the employer are examples.
4. The library for bag labels is our own example (labs/cloudbird-invoices/bag-labels). PDFBox 2.0.35 and 3.0.5 are real, from Maven Central. All outputs come from runs with Gradle 9.8.2 and Java 21 (redo/brief/runs/d29).
5. Highest wins is the rule of Gradle when nobody gives a stricter rule. Maven has a different rule: the page says this.
6. 2.0.35 and 3.0.5 are not the newest versions: 2.0.37 and 3.0.8 were there in December 2026. The film never says “the newest PDFBox”.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Green build, no invoice |  | 43 s |
| 2 | The log names a function |  | 36 s |
| 3 | One new line this morning |  | 28 s |
| 4 | Two recipes, each one good |  | 20 s |
| 5 | The kitchen has room for one |  | 23 s |
| 6 | What is a dependency? |  | 32 s |
| 7 | What is a transitive dependency? |  | 31 s |
| 8 | The highest version wins |  | 34 s |
| 9 | The report shows the arrow |  | 30 s |
| 10 | Who brought it? |  | 28 s |
| 11 | Gradle keeps two lists |  | 32 s |
| 12 | Why was the build green? |  | 30 s |
| 13 | One version on purpose |  | 32 s |
| 14 | A new call and a new test |  | 33 s |
| 15 | The app gets a second project |  | 35 s |
| 16 | What is a version catalog? |  | 31 s |
| 17 | What is a platform? |  | 31 s |
| 18 | The catalog does not force |  | 36 s |
| 19 | When do you need this? |  | 29 s |
| 20 | Dos and don’ts |  | 37 s |
| 21 | The invoice, and your turn |  | 30 s |

Total: about 11:00.

### 1. Green build, no invoice

**Picture:** Hanna between the shelves of a library with her phone (cu7-library). A large phone beside her: the app Cloudbird, “Flight CB 204”, “170 dollars”, a button “Invoice”. At “taps” the button goes down, and at “error” the page shows “Sorry, something went wrong.” Signs: Expected “An invoice as PDF” (green) at “invoice”, Wrong “An error page” (red) at “error”. Behind the scene, at “library” in sentence 3: a row of four gears with the signs booking, bag labels, PDF, invoice, straight and large. All four turn. At “brought” the gear PDF goes out, and a larger one with “3” comes in. It turns well with the bag labels, but its teeth do not meet the gear invoice. This one stands still, and the gap between the teeth is red. At “nobody” a small sign “Build: green” stands over the row. At the title: the same row, the gear invoice has new teeth that fit version 3, and all four turn in green.

1. A customer needs the invoice for her flight today, because her employer pays only until midnight.
2. She taps on the button, and your app shows only an error page.
3. This morning, your team added a small library, code from other people that prints bag labels.
4. It brought a new version of a different library, and your invoices need the old one.
5. The build was green, and all other pages work, so nobody saw it.
6. Only the customer sees it, and she can lose one hundred and seventy dollars.
7. So the question is: which version of a library do you get?
8. In this video, you find who brought a library, choose one version, and keep one list for all.

### 2. The log names a function

**Picture:** Emma at the left with her laptop, a small phone of Hanna with the error page above her. The black terminal in the folder cloudbird: “$ ./gradlew :app:run”, then “Cloudbird listens on port 8080”. At “asks” a small browser beside it opens localhost:8080/invoice with “Sorry, something went wrong.” Then in the terminal three real lines (notes): “GET /invoice 500”, “java.lang.NoSuchMethodError: '… PDDocument.load(byte[])'”, “at cloudbird.Invoice.make(Invoice.java:13)”. Marks: “500” at “five hundred”, “NoSuchMethodError” at “no such method”, “PDDocument.load” at “load”, “Invoice.java:13” at “line thirteen”. At the end line 13 of Invoice.java stands under it in a small editor: “PDDocument.load(file.readAllBytes())”.

1. This customer is Hanna, and the app is Cloudbird, the app of a small airline.
2. Emma, a developer of the team, starts the same app on her laptop with gradlew app run.
3. In the browser she asks for the invoice, and she gets the same error page.
4. The log says five hundred: the app itself failed.
5. The next line says: no such method. A method is a function in Java.
6. The missing function has the name load, and line thirteen of the invoice code calls it.
7. Nobody changed this line. So where is the function?

### 3. One new line this morning

**Picture:** The terminal: “$ git show HEAD -- app/build.gradle.kts”. The real output, only the title “Print a label for each bag” and the lines of the change; the green line “+    implementation("com.example:bag-labels:1.4.0")” is large. The line above it, “implementation("org.apache.pdfbox:pdfbox:2.0.35")”, stands there in white. Mark on the green line at “one line”. At “bag labels” a small page comes: a bag label “CB 204  Hanna”, with a green tick “/label works”. At “invoices” an empty place beside it with a question mark.

1. Emma looks at the last change in git, with git show and the name of the build file.
2. The build file tells Gradle which libraries the app needs.
3. This morning, one line came in: the library for bag labels.
4. The labels work. Each bag gets its flight and its name.
5. The line does not speak of PDF, and it does not speak of invoices.
6. But before this line, each invoice was good.

### 4. Two recipes, each one good

**Picture:** Soft 3D: a small kitchen with a table. At “cake” a recipe card stands at the left with a cake under it, at “pie” a second card at the right with a pie. At “old kind” a yellow piece of soft butter with the sign “old kind” beside the cake; at “new kind” a piece of hard, pale butter with the sign “new kind” beside the pie. At “alone” each of the two gets a small green tick.

1. Think of a dinner with two recipes: a cake and a pie.
2. Both need butter, but not the same butter.
3. The cake needs the old kind, which is soft.
4. The pie needs the new kind, which is hard.
5. Each recipe is good, when you make it alone.

### 5. The kitchen has room for one

**Picture:** The same kitchen. A small refrigerator opens at “room”: one empty place for butter. A helper with a shopping bag comes at “helper” and puts the new, hard butter into it; the old kind goes away at “newest”. The pie comes out of the oven good, green tick, at “pie”. The cake stays flat, red cross, at “cake”. At “tastes” the cook tries the cake and shakes the head. At “Gradle” two flat numbers come in front of the kitchen: 2.0.35 and 3.0.5, with a sign “higher” over the second one.

1. Now you make both for one dinner, and the kitchen has room for only one kind of butter.
2. A helper goes to the shop, and always buys the newest kind.
3. The pie is good. The cake stays flat.
4. A cook tastes this fault at once.
5. Gradle tastes nothing. It only compares version numbers, so something else must find the fault.

### 6. What is a dependency?

**Picture:** Flat again. The line “org.apache.pdfbox:pdfbox:2.0.35” large in the middle. At “three names” it opens into three parts under each other: at “group” org.apache.pdfbox with “who makes it”, at “name” pdfbox with “which library”, at “version” 2.0.35 with “which edition”. At “internet” a jar file pdfbox-2.0.35.jar comes from a shelf with the sign “Maven Central” into the app of Emma. At “fills” the empty form with the fields Name, Flight, Total becomes “Hanna”, “CB 204”, “170 dollars”.

1. Now the app of Emma. It must make a PDF, and nobody writes this code again.
2. So the app uses a library with the name PDFBox. It opens an empty form, and fills in the invoice.
3. A library that your app needs is a dependency.
4. It has three names: the group that makes it, its own name, and its version.
5. Emma's build file asks for version two of PDFBox.
6. Gradle reads these three names, and gets the library from the internet as one jar file.

### 7. What is a transitive dependency?

**Picture:** Three boxes. At the left “app” with its two lines. At “label library” the box bag-labels 1.4.0 comes with an arrow from app. At “own list” a small file opens on it: “needs: pdfbox 3.0.5”. At “brings” an arrow goes from bag-labels to a new box pdfbox 3.0.5, and the name “transitive” stands on this arrow. At “nobody” the build file of Emma comes under the app, with two lines, and the search for 3.0.5 in it shows “0 results”. At the end the two boxes pdfbox 2.0.35 and pdfbox 3.0.5 stand beside each other, with a sand mark between them.

1. The label library also makes PDF pages, so it uses PDFBox too.
2. Each library has its own list of the libraries that it needs.
3. The list of the label library says: PDFBox, version three.
4. Gradle reads this list too, and brings version three into the build.
5. This is a transitive dependency: a library that comes because a different library needs it.
6. Nobody wrote version three into the build file of Emma.
7. Now two versions of one library want to come in.

### 8. The highest version wins

**Picture:** One place in the middle, a frame with the sign “the app runs with”, with room for one jar. From the left comes pdfbox 2.0.35 (asked by: app), from the right pdfbox 3.0.5 (asked by: bag-labels). At “highest” the two numbers stand over the frame, 3.0.5 grows, and its jar goes into the frame. At “lifts” 2.0.35 goes pale and an arrow “2.0.35 → 3.0.5” stays. At “list of functions” two short lists: in 2.0.35 “load” with a tick, in 3.0.5 the place of load is empty and dashed, red, and “Loader.loadPDF” is new. At “usually” three small pairs of versions with green ticks.

1. Java can use only one version of PDFBox in this app, so Gradle must choose.
2. Its rule is short: the highest version wins.
3. The app asks for two, the label library asks for three, so all get three.
4. This rule is usually good, because a new version can do most things of the old one.
5. But a new first number is a sign: the makers took something out.
6. Version three of PDFBox does not have the function load any more.
7. Gradle does not know this, and gives no warning.

### 9. The report shows the arrow

**Picture:** The terminal, wide. typed: ./gradlew :app:dependencies --configuration runtimeClasspath. The parts of the command get a small sign at their words: “dependencies” = “the report”, “runtimeClasspath” = “the list for the run”. Then six real lines of the tree (notes): “runtimeClasspath - Runtime classpath of source set 'main'.”, “+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5”, two lines under it (pdfbox-io, fontbox), “\--- com.example:bag-labels:1.4.0”, “     \--- org.apache.pdfbox:pdfbox:3.0.5 (*)”. The camera goes to the first pdfbox line at “arrow”: 2.0.35 gets the sign “asked for”, 3.0.5 the sign “you get”.

1. Emma does not guess. She asks Gradle for its report.
2. The task has the name dependencies. The option names one list: the libraries for the run.
3. The report is a tree. Under each library stand the libraries that it needs.
4. In the line of PDFBox is an arrow.
5. Before the arrow is the version that the app asked for. After it is the version that it gets.
6. Two became three. So this is the cause of the missing function.

### 10. Who brought it?

**Picture:** The terminal. typed: ./gradlew :app:dependencyInsight --dependency pdfbox --configuration runtimeClasspath. Of the real output only these seven lines: “org.apache.pdfbox:pdfbox:3.0.5”, “Selection reasons:”, “- By conflict resolution: between versions 3.0.5 and 2.0.35”, then the tree “org.apache.pdfbox:pdfbox:3.0.5”, “\--- com.example:bag-labels:1.4.0”, “     \--- runtimeClasspath” (the rest is left out). Mark at “conflict” on the reason. At “bottom” an eye goes from pdfbox 3.0.5 down to bag-labels, which gets the mark. At “this morning” the green line of the build file from step 3 comes beside bag-labels, joined with a line.

1. In a large project, this tree has hundreds of lines.
2. So Emma asks about one library, with the task dependency insight and the name PDFBox.
3. The report gives the reason: a conflict between version three and version two.
4. Under it stands the path: version three comes from the library for bag labels.
5. This is the line from this morning.
6. The first report shows what you get. The second one shows who asked for it.

### 11. Gradle keeps two lists

**Picture:** Two lists beside each other, with the same width. Left, at “compiler”, the title “to compile” and the small word compileClasspath; right, at “run”, the title “to run” and runtimeClasspath. The left list fills: “pdfbox 2.0.35”, “bag-labels 1.4.0”. The right list fills: “pdfbox 3.0.5”, “bag-labels 1.4.0”. At “private” the arrow of bag-labels to pdfbox 3.0.5 goes only into the right list, and stops at the left one with a small lock. At “first list” 2.0.35 gets a mark, at “second list” 3.0.5 gets a mark.

1. One question is open. The function is not there, so why was the build green?
2. Gradle does not have one list of libraries. It has two.
3. The compiler reads the first list. The app uses the second list when it runs.
4. The label library uses PDFBox only inside its own code, so this is private.
5. A private library of a library comes only into the list for the run.
6. So the first list still has version two, and the second list has version three.

### 12. Why was the build green?

**Picture:** A line of time from the left to the right with three places: “compile”, “start”, “invoice”. The word “load” goes along it. At “compiler” it stands under a page of version 2.0.35, load is there, green tick. At “tests” a small card FareTest: “price: green”, and an empty dashed card “invoice: no test”. At “starts” the app starts, green, and the pages / and /label get ticks. At “Hanna” the word load comes to a page of version 3.0.5: no such line, red cross, and the error page.

1. Follow the path of the function load.
2. The compiler looks into version two. The function is there, so it finds no fault.
3. The team has a test for the price, but no test makes an invoice.
4. Then the app starts, because Java looks for a function only when the code calls it.
5. The price page works, and the label page works.
6. Then Hanna taps on the button. Java looks for the function in version three, and it is not there.

### 13. One version on purpose

**Picture:** The editor with app/build.gradle.kts: the line “implementation("org.apache.pdfbox:pdfbox:2.0.35")”; at “three” 2.0.35 goes out in red and 3.0.5 comes in green. Beside it the two lists of step 11, small: now the left one also shows 3.0.5. Then the terminal: “$ ./gradlew build”, and the real lines: “> Task :app:compileJava FAILED”, “Invoice.java:13: error: cannot find symbol”, “symbol:   method load(byte[])”, “BUILD FAILED in 2s”. Mark on line 13 at “line thirteen”. At “good news” the red error moves on the line of time from “invoice” to “compile”.

1. Emma has a choice. The label library needs version three, so she takes three for all.
2. She writes version three into her own build file.
3. Now the two lists are the same.
4. She builds the app with gradlew build, and the build fails.
5. The compiler names line thirteen: it cannot find the function load.
6. This is good news. The fault was silent, and now it is loud.
7. Emma sees it in seconds, so Hanna does not see it on the last day.

### 14. A new call and a new test

**Picture:** The editor, Invoice.java line 13: “PDDocument.load(” goes out red, “Loader.loadPDF(” comes green at “loader”. Then the second file InvoiceTest.java with its two important lines: “byte[] invoice = Invoice.make("Hanna", "CB 204", 170);” at “makes” and “assertEquals("%PDF-", new String(invoice, 0, 5));” at “begins”. Then the terminal: “$ ./gradlew build”, “BUILD SUCCESSFUL in 2s”. Under it “$ git add .”, “$ git commit -m "Use PDFBox 3 for invoices"”, “$ git push”. At “server” the package goes to the server, and the button of the invoice turns green.

1. The guide of PDFBox names the new function: load PDF, in a class with the name Loader.
2. Emma changes this one call.
3. Then she writes the test that was missing. It makes one invoice, with the name of Hanna.
4. And it checks that the result begins like each PDF file.
5. She builds again: green, and this time the green color includes the invoice.
6. She adds the files to git, makes a commit, and pushes it.
7. A few minutes later, the repaired app is on the server.

### 15. The app gets a second project

**Picture:** The project folder cloudbird as a tree: app/ and settings.gradle.kts. At “documents” a second folder documents/ comes beside app/, and Invoice.java, InvoiceTest.java and invoice-form.pdf move into it, one after the other. In settings.gradle.kts the line “include("app")” becomes “include("app", "documents")” at “settings”. At “uses” an arrow from app to documents, with the line “implementation(project(":documents"))”. At “together” a page “Travel papers”: the invoice and the label in one PDF, under the folder app. At “two build files” the two files build.gradle.kts open, each with “pdfbox:3.0.5”. At “one file” one of them turns to 2.0.35, red.

1. Cloudbird grows. The team puts all code for invoices into a folder of its own: documents.
2. The settings file names the two folders. Now this build has two projects.
3. The project app serves the pages, and it uses the project documents like a library.
4. The app itself also makes one PDF from the invoice and the label.
5. So the two projects need PDFBox, and each one has its own build file.
6. The same version now stands in two files.
7. Some day, somebody changes only one file, and then the two versions are different.

### 16. What is a version catalog?

**Picture:** At the top one file, large: gradle/libs.versions.toml. At “version” the lines “[versions]” and “pdfbox = "3.0.5"”, at “name” the lines “[libraries]” and “pdfbox = { module = "org.apache.pdfbox:pdfbox", version.ref = "pdfbox" }”. Under it the two build files side by side: “implementation("org.apache.pdfbox:pdfbox:3.0.5")” becomes “implementation(libs.pdfbox)” in each one, at “short name”. At “one line” the number in the catalog blinks, and a light goes down to the two files. Then the terminal: “$ ./gradlew build”, “BUILD SUCCESSFUL in 4s”.

1. The version must stand in one place, and the two projects must read it there.
2. This place is the version catalog: one file in the folder gradle.
3. Its first part has the version, one time.
4. Its second part gives the library a short name.
5. In the two build files, Emma writes only the short name: libs.pdfbox.
6. She builds the two projects with one gradlew build, and all is green.
7. The next version of PDFBox is a change in one line.

### 17. What is a platform?

**Picture:** Left: the family of JUnit, three tiles that come one after the other: junit-jupiter, junit-platform-launcher, junit-platform-engine. At “different” one tile has 5, the others 6, red, and they do not lock together. At “list” one sheet comes from the right: “junit-bom 6.1.3”, with the names of the family and 6.1.3 behind each. All tiles turn to 6.1.3 and lock, green. Under it, at “one line”, the line of the build file “testImplementation(platform(libs.junit.bom))”, and at “no version” the two lines “testImplementation(libs.junit.jupiter)” and “testRuntimeOnly(libs.junit.launcher)” with no number.

1. Some libraries come as a family, such as JUnit, the library for the tests.
2. It has many parts, and all parts must have versions that fit together.
3. The makers of JUnit publish a list with one version for each part, and these versions fit.
4. Gradle has the name platform for such a list. Other tools say: bill of materials.
5. Emma writes the platform with its version, in one line.
6. After that, she names the parts with no version, because the list has it.

### 18. The catalog does not force

**Picture:** The editor with the catalog: at “version two” pdfbox = "3.0.5" becomes “2.0.35”, with a sand mark “only a try”. The terminal: “$ ./gradlew :documents:dependencies --configuration runtimeClasspath” with “\--- org.apache.pdfbox:pdfbox:2.0.35”; then “$ ./gradlew :app:dependencies --configuration runtimeClasspath” with “+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5 (*)”. The other lines are left out. At “arrow” the mark on the arrow. At “each project” the two projects stand side by side: documents “2.0.35”, app “3.0.5”. At “test in the app” the card PapersTest comes under app, green tick. At the end the number in the catalog goes back to 3.0.5.

1. Does the catalog stop such a fault? Emma tries it, and writes version two into it.
2. She asks for the report of each project.
3. The project documents gets version two. But in the app, the arrow is back.
4. So the catalog only gives names and versions. The highest version still wins.
5. And each project has its own lists. A test in documents uses the lists of documents.
6. But the customer uses the app, with the lists of the app. So Emma also adds a test there.
7. Then she writes version three into the catalog again.

### 19. When do you need this?

**Picture:** Three questions from top to bottom, each with its answer at the right, each at its word. “One project, few libraries?” with a terminal line “./gradlew :app:dependencies”, green: “read the report”. “More than one project?” with the file “libs.versions.toml”, green. “A family of libraries?” with “platform(…)”, green. At the end a small pull request page: “Add a library”, one changed line, and under it the arrow “2.0.35 -> 3.0.5” in a comment.

1. Do you always need a catalog? Three questions help you.
2. Do you have one project with few libraries? Then read the report after each new library.
3. Do you have more than one project? Then use a catalog.
4. Do you use a family, such as JUnit? Then use its platform.
5. The best moment is the review of a pull request with a new library.
6. One new line can bring ten libraries, and only the report shows them.

### 20. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each comes at its sentence with its reason. Do: “read the report” / “test each important function” / “write the version that you run”. Do not: “3.+” / “force an old version” / “trust a green build”.

1. Some rules help you with each new library.
2. Read the report, because an arrow shows a version that nobody chose.
3. Test each important function one time in the app, because only the call shows the fault.
4. In the build file, write the version that you run, because then the compiler checks it.
5. Do not write a range, such as three point plus. The next build can get a different version.
6. Do not force the old version. Then the invoices work, and the bag labels fail.
7. And do not trust a green build alone. The compiler knows only the first list.

### 21. The invoice, and your turn

**Picture:** Hanna in the library again, calm, with her phone. At “taps” the button Invoice, and at “PDF” the page: “Cloudbird: invoice”, Name Hanna, Flight CB 204, Total 170 dollars. A clock shows the evening, before midnight; the mail to her employer goes out with a green tick. The row of four gears of the opening, small, all turn, green. Below two steps for the viewer: “1. ./gradlew :app:dependencies --configuration runtimeClasspath” and “2. Look for the arrow ->”.

1. Look at Hanna one more time, with the repaired app.
2. She taps on the button, and the PDF of the invoice opens.
3. She sends it before midnight, and her employer pays for the flight.
4. When libraries want different versions, Gradle takes the highest. Only a test shows if it fits.
5. Now it is your turn. Open one of your projects, and run the dependency report.
6. Look for an arrow. Can you say who asked for the higher version?
