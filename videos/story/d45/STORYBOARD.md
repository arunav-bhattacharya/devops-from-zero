# Helm and Kustomize: storyboard

**Claim:** Give Helm your full list of values at each upgrade, because one new value alone brings the defaults of the chart back.

**The idea:** One short Helm command gives the bookshop a new version, and since then one copy of the shop does the work of six. A kitchen from a catalogue shows one time, in steps 4 and 5, how a number changes when nobody changes it: an empty line on the form means the standard. After that, the story is only the work of Sam: two files that are nearly equal, one line with a hole, a list that fills it, a chart, an installation with its note in the cluster, the short command, the way back and the right upgrade. At the end, he solves the same need with the opposite idea, a normal file with a small change on top.

| Real thing | In the story |
|---|---|
| The chart with its defaults | The standard kitchen in the catalogue |
| The values file | The form with your wishes |
| A line that the file does not have | An empty line on the form |
| The short command | The second form, with only one line |

## Where the comparison stops

1. A kitchen shop calls you when most lines are empty. Helm does not call. It takes the default, and it says deployed. Step 5 says this.
2. Carl, the book and the times of the day are examples. The shop of the lab is made for this lesson: one copy completes two orders in a second, and four orders come in each second. With these numbers, an order after one minute waits one minute (redo/brief/runs/d45). A real shop has other numbers.
3. Each terminal line comes from a real run in a kind cluster (redo/brief/runs/d45). In the run, minutes stood for the weeks and the hour of the story.
4. In step 3, the order of a customer who gives up leaves the queue, so the wait stays at about a minute also after an hour. The small shop of the lab does not remove such orders: there the queue grows as long as orders come. The page says this.
5. The nine different lines after a year in step 7 are an example.
6. The shop of this lesson has a fixed number of copies and no autoscaler. With an autoscaler, the chart must leave the line replicas out. The page says this.
7. Helm keeps the last ten revisions of a release, if nobody changes this number. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One minute for one order |  | 47 s |
| 2 | Sam counts the copies |  | 34 s |
| 3 | Why one copy needs a minute |  | 34 s |
| 4 | A kitchen from a catalogue |  | 33 s |
| 5 | The kitchen and the shop |  | 28 s |
| 6 | Two files for one shop |  | 40 s |
| 7 | A change in two places |  | 35 s |
| 8 | One line with a hole |  | 35 s |
| 9 | What is a template? |  | 30 s |
| 10 | What is Helm? |  | 30 s |
| 11 | What is a chart? |  | 36 s |
| 12 | The chart of the bookshop |  | 35 s |
| 13 | What if nobody fills a hole? |  | 34 s |
| 14 | Your own list |  | 33 s |
| 15 | Look before you send |  | 29 s |
| 16 | Into the cluster |  | 30 s |
| 17 | What does Helm remember? |  | 37 s |
| 18 | The short command |  | 30 s |
| 19 | Only one line is left |  | 30 s |
| 20 | With a value, or with none |  | 40 s |
| 21 | The way back |  | 34 s |
| 22 | The right upgrade |  | 34 s |
| 23 | When the file is lost |  | 38 s |
| 24 | The other idea: no holes |  | 33 s |
| 25 | What are a base and an overlay? |  | 37 s |
| 26 | One base, two results |  | 32 s |
| 27 | Which one do you take? |  | 37 s |
| 28 | Dos and don’ts |  | 39 s |
| 29 | Six copies, and your turn |  | 34 s |

Total: about 16:36.

### 1. One minute for one order

**Picture:** Carl on a bench in his garden, his phone in his hand (cu2-garden). The large phone is the app of Bookshop, clock 15:00: a book about roses and the button “Order”. At “turns” the button shows a turning ring, and a small counter runs to 60 s, red. Signs: Expected “Order in one second” (green), Wrong “Order takes a minute” (red). At “gives up” he closes the page. Behind the scene, at “An hour ago”: a mixing desk from the front, straight and large, with four sliders side by side: copies, memory, text, version. Beside each slider a small mark shows the factory position. First all four sliders stand up, with 6 at copies. At “one copy” the slider copies falls to its mark at 1 and gets red. At “only one setting” the slider version stands up, blue. At “fell back” the sliders memory and text fall to their marks too (sand). At the title the cure: the same desk with a card beside it, values-prod.yaml, with four lines. All four sliders stand at the lines of the card, and copies is at 6, green.

1. Carl sits in his garden and orders a book about roses. On the button, a ring turns for a minute.
2. He gives up, and so do many other customers of this bookshop.
3. An hour ago, the shop got a new version, with one short command. The answer was: deployed.
4. But since this command, one copy of the shop does the work of six.
5. The tool is Helm. It puts your settings into the files of an app, and sends them to the servers.
6. The command had only one setting. All others fell back to the standard, with no warning.
7. The cure: give Helm the full list of your settings each time.
8. In this video, you build this list, make the mistake, go back, and try a second tool: Kustomize.

### 2. Sam counts the copies

**Picture:** Sam at the left with his laptop, a clock: 15:00. At “cluster” a frame with three servers and the name “cluster”. At “Deployment” a sheet comes over the servers, with the title “Deployment: bookshop” and two lines: “version 2.1”, “copies: 1”. At “keeps” one container of the shop stands below it, with a green lamp. Then the terminal: kubectl get deployment bookshop, and its two lines (notes). At “one of one” 1/1 gets a blue mark. At the last sentence a pale sheet “yesterday” with “copies: 6” stands beside the sheet of today, and a question mark is between them.

1. Sam is an engineer at this bookshop. The shop runs in a cluster, a group of servers.
2. A Deployment is the plan of the shop in the cluster: which version, and how many copies.
3. Kubernetes, the system of the cluster, reads this plan and keeps this many copies alive.
4. With the command kubectl, Sam asks for the Deployment. The answer: one of one is ready.
5. So for Kubernetes, all is well. The plan wants one copy, and one copy is there.
6. But yesterday, the plan said six. Who changed this number?

### 3. Why one copy needs a minute

**Picture:** One container of the shop in the middle, with a door and a queue before it. At “two orders” two small order slips go through it and come out with a tick, and a small clock shows one second. At “four” four new slips come in one second, two go through, and two stay in the queue. Below, a sum on paper: “4 come, 2 go, 2 wait”. At “sixty” a counter of the seconds runs to 60, and the queue grows to 120. At “one minute” the sum “120 / 2 = 60 s”, red. At “Six copies” five more containers come in, the queue gets empty, and the orders go through: “most orders: less than 1 second”, green. At the last sentence only the one container again, with its green lamp, and the queue before it.

1. First, the minute. In this shop, one copy completes two orders in a second.
2. But four new orders come in each second. So each second, two of them stay and wait.
3. After one minute, one hundred twenty orders stand in the queue.
4. The copy needs a minute for them. Then Carl and others give up, so the queue stays this long.
5. Six copies complete twelve orders in a second. Then the queue does not grow.
6. The one copy is not broken. It only has too much work, so Kubernetes reports no fault.

### 4. A kitchen from a catalogue

**Picture:** Soft 3D: a page of a catalogue on a table, with a standard kitchen: white doors, one drawer, a small oven. At “form” a paper form with three lines: “doors”, “drawers”, “oven”. At “six drawers” the hand writes 6 and “large”; the line “doors” stays empty, and the small note “empty = standard” lights up. At “comes” the finished kitchen stands in a room: white doors, six drawers, a large oven, green. At “Some years later” a new, empty form: only “doors: blue” is written. At “Now” the kitchen of this order: blue doors, one drawer (red), a small oven (red).

1. How can a number change, when nobody changes it? Think of a kitchen from a catalogue.
2. The standard kitchen has white doors, one drawer and a small oven.
3. You get a form for your wishes. An empty line means: take the standard.
4. You write: six drawers, a large oven. And you get exactly this kitchen.
5. Some years later, you order it again, with blue doors. On the new form, you fill only this line.
6. Now the doors are blue. But the kitchen has one drawer, and the oven is small.

### 5. The kitchen and the shop

**Picture:** The kitchen stays at the left, small, 3D. At the right flat, one after the other at its word, each pair lights up together: the standard kitchen and a stack of files of the shop; the standard drawer “1” and the setting “copies 1”; the filled form and a list with four lines; the second form with one line and a terminal with one short command. At “calls you” a telephone rings beside the kitchen: “Only one drawer?”, green. At “Helm does not call” a dark terminal line stands there: “deployed”, and no telephone.

1. The standard kitchen is the app with its files. Somebody chose a standard for each setting.
2. Your form is the list of your own settings. Six drawers are the six copies of the shop.
3. And the second form, with only one line, is the short command of Sam.
4. One thing is different. A kitchen shop calls you when most lines are empty.
5. Helm does not call. It takes the standard, and it says: deployed.

### 6. Two files for one shop

**Picture:** A small sign “before Helm”. At the left the frame “test” with one container and one person of the team; at the right the frame “production” with six containers and many customers. At “plan” a sheet of text comes to each frame: bookshop-test.yaml and bookshop-prod.yaml, and kubectl apply as an arrow into the frame. Then the terminal: diff two-files/bookshop-test.yaml two-files/bookshop-prod.yaml, with its lines (notes). At “three” the three pairs get a mark in blue, one after the other: replicas, value, memory. At the last sentence the two sheets lie side by side, all other lines pale and equal: “22 lines are equal”.

1. To find the cause, go back to the time before Helm. The bookshop has a second shop, for tests.
2. The team tries each new version there. The real shop with the customers is called production.
3. The plan of each shop is a text file. The command kubectl apply sends it to the cluster.
4. The test shop has only a few visitors, so one copy is enough. Production needs six.
5. So Sam has two files. The tool diff compares them, and prints only the lines that are different.
6. Three lines are different: the copies, the text on the first page, and the memory.
7. The other twenty-two lines are equal.

### 7. A change in two places

**Picture:** The two sheets side by side, 25 thin lines each. At “one line” the line “periodSeconds: 2” lights up in both. At “writes it” in the left sheet it becomes 5, blue. At “calls” a telephone rings on the desk of Sam, and the right sheet stays as it was. At “No tool” both sheets get a green tick from Kubernetes. At “A year later” more lines get a mark, until nine lines in both sheets are different (small note “example”); at “mistakes” question marks stand beside them. At the last sentence the 22 equal lines go together into one sheet, and an empty small card stays beside it with a question mark.

1. Now one line must change in both shops: how often Kubernetes asks a copy if it is ready.
2. Sam writes it into the file of the test. Then somebody calls, and he forgets the second file.
3. No tool tells him. Both files are correct, and both shops start.
4. After a year, nine lines are different. Which ones did somebody want? Which ones are mistakes?
5. Nobody knows, because the same line stands in two places, and nothing keeps the two equal.
6. So the equal lines must stand in one place only. But where do the different ones go?

### 8. One line with a hole

**Picture:** Very large, one line of text in the middle: replicas: 6. At “the word of Kubernetes” the word replicas gets a small label “copies”. At “with a one” a second line below: replicas: 1. At “cut” a pair of scissors cuts the number out, and one line stays: replicas: and an empty box. At “name” the box gets a small tag “copies”. At “small list” a card at the right: “production” with “copies: 6”; the 6 goes from the card into the box: replicas: 6, green. At the last sentence a second card “test” with “copies: 1”; the box is empty again, and the 1 goes in: replicas: 1, green.

1. Take one line of the file: replicas, colon, six. Kubernetes calls the copies replicas.
2. The test shop needs the same line with a one. Only the number is different.
3. So cut the number out. Now the line has a hole, and it fits both shops.
4. The hole needs a name, so that you know what goes in. Its name is copies.
5. The number goes on a small list. For production, the list says: copies, six.
6. Put the six into the hole, and you get the first line again. With a one, you get the second.

### 9. What is a template?

**Picture:** The line with its hole and the card of step 8. At “template” the line gets its name in blue, at “values” the card. At “how does a program see” the empty box gets a question mark. At “braces” the box changes into code, large: two braces come at the left, two at the right. At “dot, Values” the inner part comes, piece by piece: .Values, then .copies. The full line: replicas: {{ .Values.copies }}. At the last sentence a line goes from .Values to the card, and from .copies to its line on the card.

1. A text with holes is called a template. The list that fills the holes is called the values.
2. But how does a program find the hole? It needs a sign that the other lines do not have.
3. The sign is a pair of braces. Two open the hole, and two close it.
4. Between them stands the way to the value: dot, Values, dot, copies.
5. Read it like this: go to the list with the name Values, and take the line copies.

### 10. What is Helm?

**Picture:** At the left a folder “hole” with two files: one.yaml (replicas: {{ .Values.copies }}) and values.yaml (copies: 6). At the right the terminal: typed: helm template hole, and its line replicas: 6 (notes; the two lines above it, --- and # Source, stand there in grey). At “writes a one” the 6 in values.yaml becomes 1, and the same command comes again with replicas: 1. At “Helm” in the first sentence its sign (the ship's wheel) stands between the two files and the terminal. At the last sentence a cluster in pale grey at the far right, and no arrow goes to it.

1. By hand, this is slow, and a person makes mistakes. So a program does it: Helm.
2. For a first try, Sam makes a folder with two small files: the line with the hole, and the list.
3. The command helm template fills the hole, and prints the result: replicas, six.
4. Now he writes a one on the list, and starts the same command again: replicas, one.
5. Nothing goes to a cluster here. Helm runs on the laptop: it reads files, and it writes text.

### 11. What is a chart?

**Picture:** The two files of step 10. At “one folder” a folder closes around them. At “templates” an inner folder templates opens with the file with holes. At “values.yaml” the list stands beside it. At “third file” Chart.yaml comes, with two lines: name: bookshop, version: 1.0.0. At “Other people” two persons take a copy of the folder, one with 1.0.0 and one with 1.1.0. At “chart” the folder gets its name in blue. At the last sentence some finished charts on a shelf, with a small list in the hand of Sam.

1. A template needs its list, and the list needs its template. So both belong into one folder.
2. The files with holes stand in a folder with the name templates. The list is values.yaml.
3. A third file, Chart.yaml, gives the folder a name and a version number.
4. Why a number? Other people use a copy of the folder, and they must know which one they have.
5. Such a folder is called a chart. It is a package: an app, ready for Kubernetes.
6. For many programs, the makers give you a finished chart. Then you write only your own list.

### 12. The chart of the bookshop

**Picture:** The editor with bookshop-prod.yaml, only seven of its lines. At “each line” a mark goes down the lines. Equal lines get grey and stay. At “hole” the four values become holes, one after the other: replicas: {{ .Values.copies }}, image: bookshop:{{ .Values.version }}, value: "{{ .Values.text }}", memory: {{ .Values.memory }}. The name of the file changes to chart/templates/bookshop.yaml. At “four holes” a small counter 4. At the last sentence the line periodSeconds: 2 of step 7 becomes 5 one time, and two arrows go from the chart to the frames test and production.

1. Now Sam makes a chart from his two files. He takes one of them, and looks at each line.
2. Is the line equal in both shops? Then it stays as it is.
3. Is it different? Then its value becomes a hole: the copies, the text and the memory.
4. The version gets a hole too, because the test shop gets a new version before production.
5. So this chart has four holes. All other lines stand in one place.
6. The line that Sam forgot before? Now he changes it one time, and both shops get it.

### 13. What if nobody fills a hole?

**Picture:** The line replicas: with an empty hole. At “nothing” the result: replicas: with nothing after it, and a small container “1”: Kubernetes takes one. At “memory” the line memory: with nothing after it, and the word “no limit”, red. At “first value” the file chart/values.yaml opens: copies: 1, memory: 128Mi, text: Welcome, version: "2.0", line by line. At “default” the name in blue over it. At “Which number” the line copies lights up, and a small laptop stands beside it with one container. At the last sentence this 1 gets a sand mark that stays.

1. A person who uses the chart can forget a line of the list. Then the hole stays empty.
2. With no number of copies, Kubernetes takes one. With no memory, the copy has no limit at all.
3. So the maker of the chart writes a first value for each hole, into the file values.yaml.
4. Such a value is called a default. It counts when nobody gives a different one.
5. Which number of copies does Sam take? One, because the chart must also run on a small laptop.
6. This number will be important later.

### 14. Your own list

**Picture:** Two cards side by side: at the left the defaults (values.yaml in the chart) with four lines, sand; at the right a new card values-prod.yaml, blue, with copies: 6, memory: 256Mi, text: Free delivery for books, version: "2.0". At “Which one” the two lines copies get a question mark. At “begins with” the left card moves into the middle. At “over them” the lines of the right card go over its lines, one after the other; 1 becomes 6. At “small list” a short example below: your list has only copies: 6, and the result has copies: 6 in blue and memory: 128Mi in sand. At the last sentence the option -f with the name of the file, large.

1. Production needs other values. But they do not go into the chart, because the test uses it too.
2. Sam makes a list of his own, values-prod.yaml: six copies, more memory, a text and a version.
3. Now two lists have a line with the name copies. Which one counts?
4. Helm begins with the defaults. Then it writes your list over them, line by line.
5. So your six wins. And a line that your list does not have keeps its default.
6. With the option f, you give Helm this file.

### 15. Look before you send

**Picture:** The terminal, empty: helm template bookshop ./chart -f values-prod.yaml (one line, or two with \). Then parts of its output (notes), with ... between them: replicas: 6, image: bookshop:2.0, value: "Free delivery for books", limits: { memory: 256Mi }. Each of the four values gets a blue mark at “No hole”. At “old file” the sheet bookshop-prod.yaml of step 6 stands beside it, and an equals sign comes between them, green. At the last sentence a wrong number (60 in place of 6) in a pale small picture, with a red mark, on the laptop and not in the cluster.

1. Before a list goes to the cluster, Sam looks at the result.
2. He types helm template, a name, the folder of the chart, and the option f with his file.
3. Helm prints the finished plan. No hole is left: six copies, and the text of production.
4. Its lines are the same as in his old file for production. So the chart is right.
5. And if a number is wrong, he sees it here, on his laptop, before a customer does.

### 16. Into the cluster

**Picture:** The terminal: helm install bookshop ./chart -f values-prod.yaml, and its lines (notes): NAME: bookshop, STATUS: deployed, REVISION: 1. At “sends” the finished sheet goes from the laptop into the cluster, and six containers start, one after the other. Then the window is clear: kubectl get deployment bookshop with 6/6. At “more than one time” the same chart goes into a second frame “test”, with one container. At “release” each of the two installations gets a frame with its name in blue: “release bookshop”. At the last sentence the box of the opening of the course, “release = changes for the customers”, small and pale, with the note “other meaning”.

1. Now the real thing: helm install, the name bookshop, the chart, and the file.
2. Helm fills the holes, and sends the finished plan to the cluster. Six copies start.
3. The same chart can go into the test shop too. It is one package, installed two times.
4. So each installation needs a name. A chart, installed with a name and a list, is a release.
5. In other places, a release is a set of changes for the customers. In Helm, it is one installation.

### 17. What does Helm remember?

**Picture:** At the left the laptop: the window of Helm closes at “program ends”. At “note” a small paper is written and goes into the cluster, to the store beside the Deployment. At “Secret” it gets the sign of a Secret (a sheet with a key). At “three things” it opens: “the finished files”, “the chart”, “your list”. Then the terminal: helm get values bookshop, with five lines (notes). At “number one” the note gets a number: 1, blue, and a pale second note with 2 stands behind it. A second laptop of the team also finds the note at “each laptop”.

1. After the installation, the program ends. How does Helm know tomorrow what it installed today?
2. It writes a note and puts it into the cluster, so each laptop of the team can find it.
3. The note is a Secret, a list in the cluster that opens only with a special right. Sam has it.
4. It has three things in it: the finished files, the chart, and the list that Sam gave.
5. The command helm get values reads this list back. All four lines of production are there.
6. This note has the number one. Each later change writes a new note: the next revision.

### 18. The short command

**Picture:** A sign “today, 14:00”. A crate with the version 2.1 comes to Sam. The terminal: typed: helm upgrade bookshop ./chart --set version=2.1. At “the option set” the part --set version=2.1 gets a blue mark. At “no file” the card values-prod.yaml lies at the side, grey, and an empty place stands in the command. Then the lines (notes): Release "bookshop" has been upgraded. Happy Helming!, STATUS: deployed, REVISION: 2. At the last sentence the word deployed and a phone page “Bookshop 2.1”, with a green tick, and Sam turns to other work.

1. This works for some weeks. Then a new version of the shop is ready, two point one.
2. The command for a change is helm upgrade. And Sam knows a short way to give one value: set.
3. The option set takes a value from the command itself, with no file.
4. He types helm upgrade, the name, the chart, and set, version two point one. No file stands there.
5. Helm answers: deployed. The page shows the new version, and Sam goes on with other work.

### 19. Only one line is left

**Picture:** The clock 15:00. The terminal, empty: helm get values bookshop, with its two lines: USER-SUPPLIED VALUES: and version: "2.1". Beside it the note of revision 1 with its four lines, pale. At “one line” the single line gets a red mark. At “gone” the three other lines get dashed places. At “default” the chart opens, the sand 1 of step 13 lights up and goes into the hole: replicas: 1, and five of the six containers go away. At the last sentence the word deployed with a small explanation: “sent and accepted”.

1. Now you know enough to look with Sam. An hour later, he finds one copy in place of six.
2. He asks Helm for the list of this release. Before, it had four lines.
3. Now it has one line: the version. The six, the memory and the text are gone.
4. So the hole of the copies got the default of the chart. And this default is one.
5. The word deployed was true. It says only: the files are complete, and the cluster took them.

### 20. With a value, or with none

**Picture:** Two rows, one above the other, each with the same parts from the left to the right: a command, the lists that go in, the result. At the top the notes 1 of the cluster. Row 1, at “no value”: helm upgrade bookshop ./chart; the old list (4 lines, blue) goes in, and the result has copies 6, green. Row 2, at “one new value”: helm upgrade bookshop ./chart --set version=2.1; the old list stays outside, grey, behind a closed door; the defaults go in (sand) and the one new line (blue), and the result has copies 1, red. At the last sentence the second form of the kitchen, small and flat: one line filled.

1. But the old list is still in the cluster, in note number one. Why did Helm not use it?
2. Compare two commands. The first one is helm upgrade with no value at all.
3. Then Helm takes your last list again, and nothing is lost.
4. The second one gives a value. Then Helm reads this one value as your full list.
5. It begins with the defaults, writes the one value over them, and does not open the old note.
6. So a new value is not added to the old list. It takes the place of the full list.
7. This is the second form for the kitchen, with only one line.

### 21. The way back

**Picture:** The terminal: helm history bookshop, with its two rows (notes; the columns REVISION, STATUS, DESCRIPTION). Then typed: helm rollback bookshop 1, and its answer. At “takes the finished files” the note 1 opens, and its sheet goes to the Deployment. The containers go from one to six, with 2.0 on them. Then the window is clear: helm history bookshop again, with three rows; the third one, “Rollback to 1”, gets a blue mark. At “old version” the number 2.0 on the containers gets a sand mark.

1. The customers wait, so Sam goes back first. The command helm history shows the notes.
2. Number one is the installation with six copies. Number two is the short command.
3. Helm rollback with the number one takes the finished files of note one, and sends them again.
4. Six copies are ready, and the list has its four lines again.
5. The old version of the shop is back too: a rollback brings back everything from that moment.
6. And the history gets longer: number three, rollback to one. The mistake stays in the list.

### 22. The right upgrade

**Picture:** The editor with values-prod.yaml: at “one line” version: "2.0" becomes version: "2.1", green; the line copies: 6 stands three lines above it and gets a calm mark. Then the terminal: typed: helm upgrade bookshop ./chart -f values-prod.yaml, STATUS: deployed, REVISION: 4. Then kubectl get deployment bookshop with 6/6, green. The six containers change from 2.0 to 2.1. At “Git” the file goes into a repository, with a commit “Version 2.1”. At the last sentence helm template stands before helm upgrade, as two steps: 1 look, 2 send.

1. The customers can order again. But Sam still needs the new version.
2. This time, he opens values-prod.yaml, and he changes one line: the version. The six stays there.
3. Then he types helm upgrade with the option f and this file. So Helm gets the full list.
4. The new version comes, with six copies, more memory and the right text.
5. The file goes into Git, the store with the history of all files. So the team sees each change.
6. And from now on, he looks at the result with helm template before each upgrade.

### 23. When the file is lost

**Picture:** At “nobody has the file” a card values-prod.yaml with a dashed line and a question mark. At “Save” the note in the cluster opens, its list goes out and becomes a file on the laptop, green: helm get values bookshop. At “switch” the long option as text, large: --reset-then-reuse-values, and below it three layers that go over each other in this order: “new defaults”, “your last list”, “your new value”. At “older switch” --reuse-values, with only two layers: “old defaults and your last list”, “your new value”. At “fifth hole” a chart 1.1.0 with a new line checkSeconds: 3; the hole stays empty, red. At the last sentence the file in Git again, green.

1. What if you get a release from another team, and nobody has the file with the values?
2. The cluster still has the list. Save the answer of helm get values as your new file.
3. Helm also has a switch for this. It takes the defaults, then your last list, then your new value.
4. Its long name is reset then reuse values. An older switch is only called reuse values.
5. The older one ignores the defaults of a new chart. So a fifth hole in this chart stays empty.
6. A file is better than both switches, because a person can read it before the command.

### 24. The other idea: no holes

**Picture:** At the left the template of step 12 with its braces. The terminal: kubectl apply -f chart/templates/bookshop.yaml, and one line of its answer (notes), red: error parsing ... invalid map key. At “fifth” another line of the file gets a dashed box with a question mark. Then this side goes away. At “normal file” a sheet with full lines in the middle, replicas: 1 among them, no brace. At “small paper” a narrow strip of paper with replicas: 6 comes from above. At “covers” it lies exactly over the line replicas: 1. At the last sentence the finished sheet: replicas: 6 in blue, all other lines as before.

1. Holes have a price. A file with braces is no longer a file that Kubernetes can read.
2. Kubectl apply refuses it. You must always fill it first.
3. And you can change only what has a hole. For a different line, somebody must change the chart.
4. So try it the other way. Take the normal file with one copy, and cut nothing out.
5. On top of it, put a small paper with only one line: replicas, six.
6. The paper covers this line. All other lines come from the file below.

### 25. What are a base and an overlay?

**Picture:** The sheet and the strip of step 24. At “Kustomize” its name comes at the top. At “base” the sheet gets its name in blue; it stands in a folder base. At “patch” the strip gets its name, and it becomes the file copies.yaml with six lines (notes). At “kind and the name” the lines kind: Deployment and name: bookshop light up in the patch and in the base, and a line joins them. At “folder” the folder overlays/prod closes around the patch and a second file, kustomization.yaml, with its lines ../../base and copies.yaml; an arrow goes from it to the base. At the last sentence a second folder overlays/test, with an arrow to the same base.

1. The tool for this idea is Kustomize. It has three names that you must know.
2. The normal file below is the base. It has no holes, so Kubernetes can read it as it is.
3. The small paper is a patch: a piece of the file with only the line that changes.
4. How does the patch find its place? It names the object: a Deployment with the name bookshop.
5. A folder for production says: take this base, and put this patch on it. This is an overlay.
6. The test shop has an overlay of its own, and both use the same base.

### 26. One base, two results

**Picture:** The terminal: kubectl kustomize overlays/prod, and parts of its output with ... between them: kind: Deployment, name: bookshop, replicas: 6 (blue mark). Then the window is clear: the same command with overlays/test, and replicas: 1. Beside it the base with two arrows to two results. At “option k” kubectl apply -k overlays/prod with its two lines (notes). At “no note” the store of the cluster with an empty place where the notes of Helm were, sand. At the last sentence a line of commits in Git, and an arrow back to an older one.

1. Kustomize is a part of kubectl already, so Sam installs nothing new.
2. Kubectl kustomize, with the folder of production, prints the finished plan. It says six copies.
3. With the folder of the test, it prints one copy, from the same base.
4. Kubectl apply with the option k sends the result to the cluster.
5. But this time, nobody writes a note. So Kustomize has no numbers and no command for the way back.
6. The way back is Git: take the older files, and send them again.

### 27. Which one do you take?

**Picture:** A table that grows row by row, three columns: the question, Helm, Kustomize. Row 1, “Other people install your app”: a tick at Helm. Row 2, “You install a finished program”: a tick at Helm, with a chart on a shelf. Row 3, “Your own app in two or three places”: a tick at Kustomize. Row 4, “A numbered way back”: Helm “in the cluster”, Kustomize “in Git”. At the last sentence a row below the table, alone: “One app in one place: a plain file, kubectl apply”.

1. Both tools end with the same thing: finished files for Kubernetes. So ask how you work.
2. Do other people install your app? Take Helm, because a chart is a package with a version.
3. Do you install a program of other people? Often a chart is there already. Take Helm too.
4. Is it your own app, in two or three places? Kustomize is enough, and its files have no holes.
5. Do you need a way back with numbers? Helm has it. With Kustomize, you use Git.
6. And one app in one place needs neither of them. A plain file and kubectl apply are enough.

### 28. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “One list for each place, in Git”, “The full list with each upgrade”, “Look at the finished files first”. Do not: “--set for production”, “A wrong name in the list: Copies”, “A password in the list”. Each line comes at its sentence.

1. Some rules help you with each upgrade.
2. Keep one list for each place in Git, because then the settings do not depend on one command.
3. Give the full list with each upgrade, because Helm reads your values as the full list.
4. Look at the finished files first, because deployed does not mean that the numbers are right.
5. Do not use set for production, because no file shows this value to the next person.
6. Do not expect an error for a wrong name. Helm ignores it, because no hole asks for this name.
7. Do not write a password into the list, because the file lies in Git.

### 29. Six copies, and your turn

**Picture:** Carl on the bench in his garden again, 16:00. On the large phone the book about roses; he presses “Order”, and the page says “Ordered”, green, after a moment. Then the mixing desk of the opening in green: all four sliders at the lines of the card values-prod.yaml, copies at 6, version at 2.1. At “your turn” two cards side by side: “helm get values” and “the file in Git”, and a line that stands only on one side gets a sand mark.

1. Later in the afternoon, Carl tries it one more time.
2. He presses the button for his book about roses, and at once the shop says: ordered.
3. Behind the page, six copies share the work, and the new version is there too.
4. Each value stands on one list, and Helm gets the full list each time.
5. Now it is your turn. Take one release of your team, and run helm get values.
6. Compare the answer with the file in Git. The next upgrade loses each line that is not in the file.
