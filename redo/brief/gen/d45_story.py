"""The script of the film of d45, "Helm and Kustomize". Run: python3 redo/brief/gen/d45_story.py
It writes videos/story/d45/story.json and commands.txt. Each output comes from redo/brief/runs/d45."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d45"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("One minute for one order",
    "Carl on a bench in his garden, his phone in his hand (cu2-garden). The large phone is the app of Bookshop, clock 15:00: a book about roses and the button “Order”. At “turns” the button shows a turning ring, and a small counter runs to 60 s, red. Signs: Expected “Order in one second” (green), Wrong “Order takes a minute” (red). At “gives up” he closes the page. Behind the scene, at “An hour ago”: a mixing desk from the front, straight and large, with four sliders side by side: copies, memory, text, version. Beside each slider a small mark shows the factory position. First all four sliders stand up, with 6 at copies. At “one copy” the slider copies falls to its mark at 1 and gets red. At “only one setting” the slider version stands up, blue. At “fell back” the sliders memory and text fall to their marks too (sand). At the title the cure: the same desk with a card beside it, values-prod.yaml, with four lines. All four sliders stand at the lines of the card, and copies is at 6, green.",
    ["Carl sits in his garden and orders a book about roses. On the button, a ring turns for a minute.",
     "He gives up, and so do many other customers of this bookshop.",
     "An hour ago, the shop got a new version, with one short command. The answer was: deployed.",
     "But since this command, one copy of the shop does the work of six.",
     "The tool is Helm. It puts your settings into the files of an app, and sends them to the servers.",
     "The command had only one setting. All others fell back to the standard, with no warning.",
     "The cure: give Helm the full list of your settings each time.",
     "In this video, you build this list, make the mistake, go back, and try a second tool: Kustomize."],
    {4: 0.4, 6: 0.6},
    open={"problem": "One short command gave the shop a new version. It also set the number of copies from six back to one, and no tool warned.",
          "topic": "Helm: it fills the files of an app with your settings and sends them to the cluster",
          "promise": "You build a chart, make the mistake, go back, and write the same settings with Kustomize."})

step("Sam counts the copies",
    "Sam at the left with his laptop, a clock: 15:00. At “cluster” a frame with three servers and the name “cluster”. At “Deployment” a sheet comes over the servers, with the title “Deployment: bookshop” and two lines: “version 2.1”, “copies: 1”. At “keeps” one container of the shop stands below it, with a green lamp. Then the terminal: kubectl get deployment bookshop, and its two lines (notes). At “one of one” 1/1 gets a blue mark. At the last sentence a pale sheet “yesterday” with “copies: 6” stands beside the sheet of today, and a question mark is between them.",
    ["Sam is an engineer at this bookshop. The shop runs in a cluster, a group of servers.",
     "A Deployment is the plan of the shop in the cluster: which version, and how many copies.",
     "Kubernetes, the system of the cluster, reads this plan and keeps this many copies alive.",
     "With the command kubectl, Sam asks for the Deployment. The answer: one of one is ready.",
     "So for Kubernetes, all is well. The plan wants one copy, and one copy is there.",
     "But yesterday, the plan said six. Who changed this number?"],
    {4: 0.5})

step("Why one copy needs a minute",
    "One container of the shop in the middle, with a door and a queue before it. At “two orders” two small order slips go through it and come out with a tick, and a small clock shows one second. At “four” four new slips come in one second, two go through, and two stay in the queue. Below, a sum on paper: “4 come, 2 go, 2 wait”. At “sixty” a counter of the seconds runs to 60, and the queue grows to 120. At “one minute” the sum “120 / 2 = 60 s”, red. At “Six copies” five more containers come in, the queue gets empty, and the orders go through: “most orders: less than 1 second”, green. At the last sentence only the one container again, with its green lamp, and the queue before it.",
    ["First, the minute. In this shop, one copy completes two orders in a second.",
     "But four new orders come in each second. So each second, two of them stay and wait.",
     "After one minute, one hundred twenty orders stand in the queue.",
     "The copy needs a minute for them. Then Carl and others give up, so the queue stays this long.",
     "Six copies complete twelve orders in a second. Then the queue does not grow.",
     "The one copy is not broken. It only has too much work, so Kubernetes reports no fault."],
    {2: 0.5, 3: 0.5})

step("A kitchen from a catalogue",
    "Soft 3D: a page of a catalogue on a table, with a standard kitchen: white doors, one drawer, a small oven. At “form” a paper form with three lines: “doors”, “drawers”, “oven”. At “six drawers” the hand writes 6 and “large”; the line “doors” stays empty, and the small note “empty = standard” lights up. At “comes” the finished kitchen stands in a room: white doors, six drawers, a large oven, green. At “Some years later” a new, empty form: only “doors: blue” is written. At “Now” the kitchen of this order: blue doors, one drawer (red), a small oven (red).",
    ["How can a number change, when nobody changes it? Think of a kitchen from a catalogue.",
     "The standard kitchen has white doors, one drawer and a small oven.",
     "You get a form for your wishes. An empty line means: take the standard.",
     "You write: six drawers, a large oven. And you get exactly this kitchen.",
     "Some years later, you order it again, with blue doors. On the new form, you fill only this line.",
     "Now the doors are blue. But the kitchen has one drawer, and the oven is small."],
    {3: 0.5, 5: 0.6})

step("The kitchen and the shop",
    "The kitchen stays at the left, small, 3D. At the right flat, one after the other at its word, each pair lights up together: the standard kitchen and a stack of files of the shop; the standard drawer “1” and the setting “copies 1”; the filled form and a list with four lines; the second form with one line and a terminal with one short command. At “calls you” a telephone rings beside the kitchen: “Only one drawer?”, green. At “Helm does not call” a dark terminal line stands there: “deployed”, and no telephone.",
    ["The standard kitchen is the app with its files. Somebody chose a standard for each setting.",
     "Your form is the list of your own settings. Six drawers are the six copies of the shop.",
     "And the second form, with only one line, is the short command of Sam.",
     "One thing is different. A kitchen shop calls you when most lines are empty.",
     "Helm does not call. It takes the standard, and it says: deployed."],
    {3: 0.5})

step("Two files for one shop",
    "A small sign “before Helm”. At the left the frame “test” with one container and one person of the team; at the right the frame “production” with six containers and many customers. At “plan” a sheet of text comes to each frame: bookshop-test.yaml and bookshop-prod.yaml, and kubectl apply as an arrow into the frame. Then the terminal: diff two-files/bookshop-test.yaml two-files/bookshop-prod.yaml, with its lines (notes). At “three” the three pairs get a mark in blue, one after the other: replicas, value, memory. At the last sentence the two sheets lie side by side, all other lines pale and equal: “22 lines are equal”.",
    ["To find the cause, go back to the time before Helm. The bookshop has a second shop, for tests.",
     "The team tries each new version there. The real shop with the customers is called production.",
     "The plan of each shop is a text file. The command kubectl apply sends it to the cluster.",
     "The test shop has only a few visitors, so one copy is enough. Production needs six.",
     "So Sam has two files. The tool diff compares them, and prints only the lines that are different.",
     "Three lines are different: the copies, the text on the first page, and the memory.",
     "The other twenty-two lines are equal."],
    {5: 0.5})

step("A change in two places",
    "The two sheets side by side, 25 thin lines each. At “one line” the line “periodSeconds: 2” lights up in both. At “writes it” in the left sheet it becomes 5, blue. At “calls” a telephone rings on the desk of Sam, and the right sheet stays as it was. At “No tool” both sheets get a green tick from Kubernetes. At “A year later” more lines get a mark, until nine lines in both sheets are different (small note “example”); at “mistakes” question marks stand beside them. At the last sentence the 22 equal lines go together into one sheet, and an empty small card stays beside it with a question mark.",
    ["Now one line must change in both shops: how often Kubernetes asks a copy if it is ready.",
     "Sam writes it into the file of the test. Then somebody calls, and he forgets the second file.",
     "No tool tells him. Both files are correct, and both shops start.",
     "After a year, nine lines are different. Which ones did somebody want? Which ones are mistakes?",
     "Nobody knows, because the same line stands in two places, and nothing keeps the two equal.",
     "So the equal lines must stand in one place only. But where do the different ones go?"],
    {4: 0.5})

step("One line with a hole",
    "Very large, one line of text in the middle: replicas: 6. At “the word of Kubernetes” the word replicas gets a small label “copies”. At “with a one” a second line below: replicas: 1. At “cut” a pair of scissors cuts the number out, and one line stays: replicas: and an empty box. At “name” the box gets a small tag “copies”. At “small list” a card at the right: “production” with “copies: 6”; the 6 goes from the card into the box: replicas: 6, green. At the last sentence a second card “test” with “copies: 1”; the box is empty again, and the 1 goes in: replicas: 1, green.",
    ["Take one line of the file: replicas, colon, six. Kubernetes calls the copies replicas.",
     "The test shop needs the same line with a one. Only the number is different.",
     "So cut the number out. Now the line has a hole, and it fits both shops.",
     "The hole needs a name, so that you know what goes in. Its name is copies.",
     "The number goes on a small list. For production, the list says: copies, six.",
     "Put the six into the hole, and you get the first line again. With a one, you get the second."],
    {3: 0.6, 6: 0.5})

step("What is a template?",
    "The line with its hole and the card of step 8. At “template” the line gets its name in blue, at “values” the card. At “how does a program see” the empty box gets a question mark. At “braces” the box changes into code, large: two braces come at the left, two at the right. At “dot, Values” the inner part comes, piece by piece: .Values, then .copies. The full line: replicas: {{ .Values.copies }}. At the last sentence a line goes from .Values to the card, and from .copies to its line on the card.",
    ["A text with holes is called a template. The list that fills the holes is called the values.",
     "But how does a program find the hole? It needs a sign that the other lines do not have.",
     "The sign is a pair of braces. Two open the hole, and two close it.",
     "Between them stands the way to the value: dot, Values, dot, copies.",
     "Read it like this: go to the list with the name Values, and take the line copies."],
    {1: 0.6, 3: 0.4, 4: 0.5})

step("What is Helm?",
    "At the left a folder “hole” with two files: one.yaml (replicas: {{ .Values.copies }}) and values.yaml (copies: 6). At the right the terminal: typed: helm template hole, and its line replicas: 6 (notes; the two lines above it, --- and # Source, stand there in grey). At “writes a one” the 6 in values.yaml becomes 1, and the same command comes again with replicas: 1. At “Helm” in the first sentence its sign (the ship's wheel) stands between the two files and the terminal. At the last sentence a cluster in pale grey at the far right, and no arrow goes to it.",
    ["By hand, this is slow, and a person makes mistakes. So a program does it: Helm.",
     "For a first try, Sam makes a folder with two small files: the line with the hole, and the list.",
     "The command helm template fills the hole, and prints the result: replicas, six.",
     "Now he writes a one on the list, and starts the same command again: replicas, one.",
     "Nothing goes to a cluster here. Helm runs on the laptop: it reads files, and it writes text."],
    {3: 0.5})

step("What is a chart?",
    "The two files of step 10. At “one folder” a folder closes around them. At “templates” an inner folder templates opens with the file with holes. At “values.yaml” the list stands beside it. At “third file” Chart.yaml comes, with two lines: name: bookshop, version: 1.0.0. At “Other people” two persons take a copy of the folder, one with 1.0.0 and one with 1.1.0. At “chart” the folder gets its name in blue. At the last sentence some finished charts on a shelf, with a small list in the hand of Sam.",
    ["A template needs its list, and the list needs its template. So both belong into one folder.",
     "The files with holes stand in a folder with the name templates. The list is values.yaml.",
     "A third file, Chart.yaml, gives the folder a name and a version number.",
     "Why a number? Other people use a copy of the folder, and they must know which one they have.",
     "Such a folder is called a chart. It is a package: an app, ready for Kubernetes.",
     "For many programs, the makers give you a finished chart. Then you write only your own list."],
    {5: 0.6})

step("The chart of the bookshop",
    "The editor with bookshop-prod.yaml, only seven of its lines. At “each line” a mark goes down the lines. Equal lines get grey and stay. At “hole” the four values become holes, one after the other: replicas: {{ .Values.copies }}, image: bookshop:{{ .Values.version }}, value: \"{{ .Values.text }}\", memory: {{ .Values.memory }}. The name of the file changes to chart/templates/bookshop.yaml. At “four holes” a small counter 4. At the last sentence the line periodSeconds: 2 of step 7 becomes 5 one time, and two arrows go from the chart to the frames test and production.",
    ["Now Sam makes a chart from his two files. He takes one of them, and looks at each line.",
     "Is the line equal in both shops? Then it stays as it is.",
     "Is it different? Then its value becomes a hole: the copies, the text and the memory.",
     "The version gets a hole too, because the test shop gets a new version before production.",
     "So this chart has four holes. All other lines stand in one place.",
     "The line that Sam forgot before? Now he changes it one time, and both shops get it."],
    {5: 0.4})

step("What if nobody fills a hole?",
    "The line replicas: with an empty hole. At “nothing” the result: replicas: with nothing after it, and a small container “1”: Kubernetes takes one. At “memory” the line memory: with nothing after it, and the word “no limit”, red. At “first value” the file chart/values.yaml opens: copies: 1, memory: 128Mi, text: Welcome, version: \"2.0\", line by line. At “default” the name in blue over it. At “Which number” the line copies lights up, and a small laptop stands beside it with one container. At the last sentence this 1 gets a sand mark that stays.",
    ["A person who uses the chart can forget a line of the list. Then the hole stays empty.",
     "With no number of copies, Kubernetes takes one. With no memory, the copy has no limit at all.",
     "So the maker of the chart writes a first value for each hole, into the file values.yaml.",
     "Such a value is called a default. It counts when nobody gives a different one.",
     "Which number of copies does Sam take? One, because the chart must also run on a small laptop.",
     "This number will be important later."],
    {4: 0.6})

step("Your own list",
    "Two cards side by side: at the left the defaults (values.yaml in the chart) with four lines, sand; at the right a new card values-prod.yaml, blue, with copies: 6, memory: 256Mi, text: Free delivery for books, version: \"2.0\". At “Which one” the two lines copies get a question mark. At “begins with” the left card moves into the middle. At “over them” the lines of the right card go over its lines, one after the other; 1 becomes 6. At “small list” a short example below: your list has only copies: 6, and the result has copies: 6 in blue and memory: 128Mi in sand. At the last sentence the option -f with the name of the file, large.",
    ["Production needs other values. But they do not go into the chart, because the test uses it too.",
     "Sam makes a list of his own, values-prod.yaml: six copies, more memory, a text and a version.",
     "Now two lists have a line with the name copies. Which one counts?",
     "Helm begins with the defaults. Then it writes your list over them, line by line.",
     "So your six wins. And a line that your list does not have keeps its default.",
     "With the option f, you give Helm this file."],
    {4: 0.6, 5: 0.5})

step("Look before you send",
    "The terminal, empty: helm template bookshop ./chart -f values-prod.yaml (one line, or two with \\). Then parts of its output (notes), with ... between them: replicas: 6, image: bookshop:2.0, value: \"Free delivery for books\", limits: { memory: 256Mi }. Each of the four values gets a blue mark at “No hole”. At “old file” the sheet bookshop-prod.yaml of step 6 stands beside it, and an equals sign comes between them, green. At the last sentence a wrong number (60 in place of 6) in a pale small picture, with a red mark, on the laptop and not in the cluster.",
    ["Before a list goes to the cluster, Sam looks at the result.",
     "He types helm template, a name, the folder of the chart, and the option f with his file.",
     "Helm prints the finished plan. No hole is left: six copies, and the text of production.",
     "Its lines are the same as in his old file for production. So the chart is right.",
     "And if a number is wrong, he sees it here, on his laptop, before a customer does."],
    {3: 0.4})

step("Into the cluster",
    "The terminal: helm install bookshop ./chart -f values-prod.yaml, and its lines (notes): NAME: bookshop, STATUS: deployed, REVISION: 1. At “sends” the finished sheet goes from the laptop into the cluster, and six containers start, one after the other. Then the window is clear: kubectl get deployment bookshop with 6/6. At “more than one time” the same chart goes into a second frame “test”, with one container. At “release” each of the two installations gets a frame with its name in blue: “release bookshop”. At the last sentence the box of the opening of the course, “release = changes for the customers”, small and pale, with the note “other meaning”.",
    ["Now the real thing: helm install, the name bookshop, the chart, and the file.",
     "Helm fills the holes, and sends the finished plan to the cluster. Six copies start.",
     "The same chart can go into the test shop too. It is one package, installed two times.",
     "So each installation needs a name. A chart, installed with a name and a list, is a release.",
     "In other places, a release is a set of changes for the customers. In Helm, it is one installation."],
    {4: 0.7})

step("What does Helm remember?",
    "At the left the laptop: the window of Helm closes at “program ends”. At “note” a small paper is written and goes into the cluster, to the store beside the Deployment. At “Secret” it gets the sign of a Secret (a sheet with a key). At “three things” it opens: “the finished files”, “the chart”, “your list”. Then the terminal: helm get values bookshop, with five lines (notes). At “number one” the note gets a number: 1, blue, and a pale second note with 2 stands behind it. A second laptop of the team also finds the note at “each laptop”.",
    ["After the installation, the program ends. How does Helm know tomorrow what it installed today?",
     "It writes a note and puts it into the cluster, so each laptop of the team can find it.",
     "The note is a Secret, a list in the cluster that opens only with a special right. Sam has it.",
     "It has three things in it: the finished files, the chart, and the list that Sam gave.",
     "The command helm get values reads this list back. All four lines of production are there.",
     "This note has the number one. Each later change writes a new note: the next revision."],
    {2: 0.4, 6: 0.7})

step("The short command",
    "A sign “today, 14:00”. A crate with the version 2.1 comes to Sam. The terminal: typed: helm upgrade bookshop ./chart --set version=2.1. At “the option set” the part --set version=2.1 gets a blue mark. At “no file” the card values-prod.yaml lies at the side, grey, and an empty place stands in the command. Then the lines (notes): Release \"bookshop\" has been upgraded. Happy Helming!, STATUS: deployed, REVISION: 2. At the last sentence the word deployed and a phone page “Bookshop 2.1”, with a green tick, and Sam turns to other work.",
    ["This works for some weeks. Then a new version of the shop is ready, two point one.",
     "The command for a change is helm upgrade. And Sam knows a short way to give one value: set.",
     "The option set takes a value from the command itself, with no file.",
     "He types helm upgrade, the name, the chart, and set, version two point one. No file stands there.",
     "Helm answers: deployed. The page shows the new version, and Sam goes on with other work."],
    {3: 0.4})

step("Only one line is left",
    "The clock 15:00. The terminal, empty: helm get values bookshop, with its two lines: USER-SUPPLIED VALUES: and version: \"2.1\". Beside it the note of revision 1 with its four lines, pale. At “one line” the single line gets a red mark. At “gone” the three other lines get dashed places. At “default” the chart opens, the sand 1 of step 13 lights up and goes into the hole: replicas: 1, and five of the six containers go away. At the last sentence the word deployed with a small explanation: “sent and accepted”.",
    ["Now you know enough to look with Sam. An hour later, he finds one copy in place of six.",
     "He asks Helm for the list of this release. Before, it had four lines.",
     "Now it has one line: the version. The six, the memory and the text are gone.",
     "So the hole of the copies got the default of the chart. And this default is one.",
     "The word deployed was true. It says only: the files are complete, and the cluster took them."],
    {3: 0.6, 4: 0.5})

step("With a value, or with none",
    "Two rows, one above the other, each with the same parts from the left to the right: a command, the lists that go in, the result. At the top the notes 1 of the cluster. Row 1, at “no value”: helm upgrade bookshop ./chart; the old list (4 lines, blue) goes in, and the result has copies 6, green. Row 2, at “one new value”: helm upgrade bookshop ./chart --set version=2.1; the old list stays outside, grey, behind a closed door; the defaults go in (sand) and the one new line (blue), and the result has copies 1, red. At the last sentence the second form of the kitchen, small and flat: one line filled.",
    ["But the old list is still in the cluster, in note number one. Why did Helm not use it?",
     "Compare two commands. The first one is helm upgrade with no value at all.",
     "Then Helm takes your last list again, and nothing is lost.",
     "The second one gives a value. Then Helm reads this one value as your full list.",
     "It begins with the defaults, writes the one value over them, and does not open the old note.",
     "So a new value is not added to the old list. It takes the place of the full list.",
     "This is the second form for the kitchen, with only one line."],
    {3: 0.5, 5: 0.6})

step("The way back",
    "The terminal: helm history bookshop, with its two rows (notes; the columns REVISION, STATUS, DESCRIPTION). Then typed: helm rollback bookshop 1, and its answer. At “takes the finished files” the note 1 opens, and its sheet goes to the Deployment. The containers go from one to six, with 2.0 on them. Then the window is clear: helm history bookshop again, with three rows; the third one, “Rollback to 1”, gets a blue mark. At “old version” the number 2.0 on the containers gets a sand mark.",
    ["The customers wait, so Sam goes back first. The command helm history shows the notes.",
     "Number one is the installation with six copies. Number two is the short command.",
     "Helm rollback with the number one takes the finished files of note one, and sends them again.",
     "Six copies are ready, and the list has its four lines again.",
     "The old version of the shop is back too: a rollback brings back everything from that moment.",
     "And the history gets longer: number three, rollback to one. The mistake stays in the list."],
    {3: 0.5, 5: 0.4})

step("The right upgrade",
    "The editor with values-prod.yaml: at “one line” version: \"2.0\" becomes version: \"2.1\", green; the line copies: 6 stands three lines above it and gets a calm mark. Then the terminal: typed: helm upgrade bookshop ./chart -f values-prod.yaml, STATUS: deployed, REVISION: 4. Then kubectl get deployment bookshop with 6/6, green. The six containers change from 2.0 to 2.1. At “Git” the file goes into a repository, with a commit “Version 2.1”. At the last sentence helm template stands before helm upgrade, as two steps: 1 look, 2 send.",
    ["The customers can order again. But Sam still needs the new version.",
     "This time, he opens values-prod.yaml, and he changes one line: the version. The six stays there.",
     "Then he types helm upgrade with the option f and this file. So Helm gets the full list.",
     "The new version comes, with six copies, more memory and the right text.",
     "The file goes into Git, the store with the history of all files. So the team sees each change.",
     "And from now on, he looks at the result with helm template before each upgrade."],
    {3: 0.5})

step("When the file is lost",
    "At “nobody has the file” a card values-prod.yaml with a dashed line and a question mark. At “Save” the note in the cluster opens, its list goes out and becomes a file on the laptop, green: helm get values bookshop. At “switch” the long option as text, large: --reset-then-reuse-values, and below it three layers that go over each other in this order: “new defaults”, “your last list”, “your new value”. At “older switch” --reuse-values, with only two layers: “old defaults and your last list”, “your new value”. At “fifth hole” a chart 1.1.0 with a new line checkSeconds: 3; the hole stays empty, red. At the last sentence the file in Git again, green.",
    ["What if you get a release from another team, and nobody has the file with the values?",
     "The cluster still has the list. Save the answer of helm get values as your new file.",
     "Helm also has a switch for this. It takes the defaults, then your last list, then your new value.",
     "Its long name is reset then reuse values. An older switch is only called reuse values.",
     "The older one ignores the defaults of a new chart. So a fifth hole in this chart stays empty.",
     "A file is better than both switches, because a person can read it before the command."],
    {3: 0.5, 5: 0.5})

step("The other idea: no holes",
    "At the left the template of step 12 with its braces. The terminal: kubectl apply -f chart/templates/bookshop.yaml, and one line of its answer (notes), red: error parsing ... invalid map key. At “fifth” another line of the file gets a dashed box with a question mark. Then this side goes away. At “normal file” a sheet with full lines in the middle, replicas: 1 among them, no brace. At “small paper” a narrow strip of paper with replicas: 6 comes from above. At “covers” it lies exactly over the line replicas: 1. At the last sentence the finished sheet: replicas: 6 in blue, all other lines as before.",
    ["Holes have a price. A file with braces is no longer a file that Kubernetes can read.",
     "Kubectl apply refuses it. You must always fill it first.",
     "And you can change only what has a hole. For a different line, somebody must change the chart.",
     "So try it the other way. Take the normal file with one copy, and cut nothing out.",
     "On top of it, put a small paper with only one line: replicas, six.",
     "The paper covers this line. All other lines come from the file below."],
    {3: 0.4, 6: 0.6})

step("What are a base and an overlay?",
    "The sheet and the strip of step 24. At “Kustomize” its name comes at the top. At “base” the sheet gets its name in blue; it stands in a folder base. At “patch” the strip gets its name, and it becomes the file copies.yaml with six lines (notes). At “kind and the name” the lines kind: Deployment and name: bookshop light up in the patch and in the base, and a line joins them. At “folder” the folder overlays/prod closes around the patch and a second file, kustomization.yaml, with its lines ../../base and copies.yaml; an arrow goes from it to the base. At the last sentence a second folder overlays/test, with an arrow to the same base.",
    ["The tool for this idea is Kustomize. It has three names that you must know.",
     "The normal file below is the base. It has no holes, so Kubernetes can read it as it is.",
     "The small paper is a patch: a piece of the file with only the line that changes.",
     "How does the patch find its place? It names the object: a Deployment with the name bookshop.",
     "A folder for production says: take this base, and put this patch on it. This is an overlay.",
     "The test shop has an overlay of its own, and both use the same base."],
    {2: 0.5, 3: 0.5, 5: 0.6})

step("One base, two results",
    "The terminal: kubectl kustomize overlays/prod, and parts of its output with ... between them: kind: Deployment, name: bookshop, replicas: 6 (blue mark). Then the window is clear: the same command with overlays/test, and replicas: 1. Beside it the base with two arrows to two results. At “option k” kubectl apply -k overlays/prod with its two lines (notes). At “no note” the store of the cluster with an empty place where the notes of Helm were, sand. At the last sentence a line of commits in Git, and an arrow back to an older one.",
    ["Kustomize is a part of kubectl already, so Sam installs nothing new.",
     "Kubectl kustomize, with the folder of production, prints the finished plan. It says six copies.",
     "With the folder of the test, it prints one copy, from the same base.",
     "Kubectl apply with the option k sends the result to the cluster.",
     "But this time, nobody writes a note. So Kustomize has no numbers and no command for the way back.",
     "The way back is Git: take the older files, and send them again."],
    {3: 0.4, 5: 0.5})

step("Which one do you take?",
    "A table that grows row by row, three columns: the question, Helm, Kustomize. Row 1, “Other people install your app”: a tick at Helm. Row 2, “You install a finished program”: a tick at Helm, with a chart on a shelf. Row 3, “Your own app in two or three places”: a tick at Kustomize. Row 4, “A numbered way back”: Helm “in the cluster”, Kustomize “in Git”. At the last sentence a row below the table, alone: “One app in one place: a plain file, kubectl apply”.",
    ["Both tools end with the same thing: finished files for Kubernetes. So ask how you work.",
     "Do other people install your app? Take Helm, because a chart is a package with a version.",
     "Do you install a program of other people? Often a chart is there already. Take Helm too.",
     "Is it your own app, in two or three places? Kustomize is enough, and its files have no holes.",
     "Do you need a way back with numbers? Helm has it. With Kustomize, you use Git.",
     "And one app in one place needs neither of them. A plain file and kubectl apply are enough."],
    {1: 0.3})

step("Dos and don’ts",
    "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “One list for each place, in Git”, “The full list with each upgrade”, “Look at the finished files first”. Do not: “--set for production”, “A wrong name in the list: Copies”, “A password in the list”. Each line comes at its sentence.",
    ["Some rules help you with each upgrade.",
     "Keep one list for each place in Git, because then the settings do not depend on one command.",
     "Give the full list with each upgrade, because Helm reads your values as the full list.",
     "Look at the finished files first, because deployed does not mean that the numbers are right.",
     "Do not use set for production, because no file shows this value to the next person.",
     "Do not expect an error for a wrong name. Helm ignores it, because no hole asks for this name.",
     "Do not write a password into the list, because the file lies in Git."])

step("Six copies, and your turn",
    "Carl on the bench in his garden again, 16:00. On the large phone the book about roses; he presses “Order”, and the page says “Ordered”, green, after a moment. Then the mixing desk of the opening in green: all four sliders at the lines of the card values-prod.yaml, copies at 6, version at 2.1. At “your turn” two cards side by side: “helm get values” and “the file in Git”, and a line that stands only on one side gets a sand mark.",
    ["Later in the afternoon, Carl tries it one more time.",
     "He presses the button for his book about roses, and at once the shop says: ordered.",
     "Behind the page, six copies share the work, and the new version is there too.",
     "Each value stands on one list, and Helm gets the full list each time.",
     "Now it is your turn. Take one release of your team, and run helm get values.",
     "Compare the answer with the file in Git. The next upgrade loses each line that is not in the file."])

STORY = {
    "slug": "d45-concept", "lesson": "d45", "title": "Helm and Kustomize",
    "claim": "Give Helm your full list of values at each upgrade, because one new value alone brings the defaults of the chart back.",
    "idea": "One short Helm command gives the bookshop a new version, and since then one copy of the shop does the work of six. A kitchen from a catalogue shows one time, in steps 4 and 5, how a number changes when nobody changes it: an empty line on the form means the standard. After that, the story is only the work of Sam: two files that are nearly equal, one line with a hole, a list that fills it, a chart, an installation with its note in the cluster, the short command, the way back and the right upgrade. At the end, he solves the same need with the opposite idea, a normal file with a small change on top.",
    "map": [["The chart with its defaults", "The standard kitchen in the catalogue"], ["The values file", "The form with your wishes"], ["A line that the file does not have", "An empty line on the form"], ["The short command", "The second form, with only one line"]],
    "limits": ["A kitchen shop calls you when most lines are empty. Helm does not call. It takes the default, and it says deployed. Step 5 says this.",
               "Carl, the book and the times of the day are examples. The shop of the lab is made for this lesson: one copy completes two orders in a second, and four orders come in each second. With these numbers, an order after one minute waits one minute (redo/brief/runs/d45). A real shop has other numbers.",
               "Each terminal line comes from a real run in a kind cluster (redo/brief/runs/d45). In the run, minutes stood for the weeks and the hour of the story.",
               "In step 3, the order of a customer who gives up leaves the queue, so the wait stays at about a minute also after an hour. The small shop of the lab does not remove such orders: there the queue grows as long as orders come. The page says this.",
               "The nine different lines after a year in step 7 are an example.",
               "The shop of this lesson has a fixed number of copies and no autoscaler. With an autoscaler, the chart must leave the line replicas out. The page says this.",
               "Helm keeps the last ten revisions of a release, if nobody changes this number. The page says this."],
    "poster": "1.96",
    "fine": ["during", "nothing", "missing", "Pending", "evening", "morning", "Helming"],
    "say": {"YAML": "yammel", "kubectl": "cube control", "values-prod.yaml": "values prod dot yammel", "values.yaml": "values dot yammel", "Chart.yaml": "chart dot yammel", "Kustomize": "customize", "kustomize": "customize"},
    "view": {"open": [1], "analogy": [4, 5], "back": [20], "job": [16, 23], "where": [2, 6, 15, 17, 22, 26, 29], "when": [27], "dos": [28],
             "hard": {"a queue that grows": [3], "a template and its values": [8, 9, 10], "a chart": [11, 12], "defaults and your own list": [13, 14], "a release and its notes": [16, 17],
                      "one new value takes the place of the full list": [18, 19, 20], "a rollback is a new revision": [21], "a patch on a base": [24, 25, 26]}},
    "steps": S}
COMMANDS = r"""
kubectl get deployment bookshop

diff two-files/bookshop-test.yaml \
    two-files/bookshop-prod.yaml

helm template hole

helm template bookshop ./chart \
    -f values-prod.yaml

helm install bookshop ./chart \
    -f values-prod.yaml

helm get values bookshop

helm upgrade bookshop ./chart \
    --set version=2.1

helm upgrade bookshop ./chart

helm history bookshop

helm rollback bookshop 1

helm upgrade bookshop ./chart \
    -f values-prod.yaml

kubectl apply \
    -f chart/templates/bookshop.yaml

kubectl kustomize overlays/prod

kubectl kustomize overlays/test

kubectl apply -k overlays/prod
""".strip() + "\n"
if __name__ == "__main__":
    (F / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n"); (F / "commands.txt").write_text(COMMANDS)
    n = [sum(len(l.split()) for l in s["lines"]) for s in S]; print(len(S), "steps", sum(n), "words")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or max(len(x.split()) for x in __import__("re").split(r"(?<=[.?!]) ", l)) > 20: print(i, len(l), l)
