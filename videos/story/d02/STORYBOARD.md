# Set up your laptop: storyboard

**Claim:** A tool is ready only when your shell finds it and it answers with its version.

**The idea:** Mia starts a new job. A setup script puts five tools on her laptop and says done, but the terminal does not find gh and kind. The tools are on the disk, and the open window has an old list of folders: the PATH. A new flat shows this one time, in steps 3 and 4: keys on the ring, and keys in a drawer. After that, the story is only the work of Mia: she repairs the list, checks each tool, starts a container, and puts her first project on GitHub with the tool that was lost.

| Real thing | In the story |
|---|---|
| A tool | A key |
| The disk of the laptop | The flat, with keys in a drawer |
| The PATH, the list of folders | The key ring: you look only there |
| The version command | You turn the key in its door one time |

## Where the comparison stops

1. A key opens one door. The shell goes through a list of folders in order and takes the first tool with the correct name. Step 4 says this, and step 10 shows it.
2. The first morning, the twenty minutes, the noon, the company Bookshop, the account mia-bookshop and the computer mia-laptop are examples.
3. The terminal lines come from real runs in clean shells on a Mac (redo/brief/runs/d02/film.log). Two are not from a run. The output of gh repo create in step 22 comes from the source code of gh, because it needs an account. The installation of step 11 shows no output, because the tools were on the test Mac already. Before the first commit, Git must know a name and an email. The page has these two lines.
4. The three folders, the three orders and the versions 7 and 8 of step 13 are examples. How many files an installation leaves is different for each program. When Mia removes a container, its files go, but Docker keeps the packed file from which it started. The page says this.
5. The PATH of a new Mac has some more folders of Apple. Step 6 shows the five that each Mac has. The page says this.
6. The app of step 20 ran on another port in the test. Its answer is real, only the name of the computer is changed. The two other programs with their ports in this picture are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Done, but not found |  | 42 s |
| 2 | Mia looks for the lost tool |  | 41 s |
| 3 | A new flat and its keys | Flat | 28 s |
| 4 | Try each key one time | Flat | 29 s |
| 5 | What is a shell? |  | 33 s |
| 6 | What is the PATH? |  | 29 s |
| 7 | The shell looks for a tool |  | 31 s |
| 8 | Each window has its own list |  | 32 s |
| 9 | Put the folder on the list |  | 37 s |
| 10 | The first tool wins |  | 30 s |
| 11 | What is a package manager? |  | 45 s |
| 12 | One tool, one check |  | 39 s |
| 13 | A database for one test |  | 41 s |
| 14 | What is a container? |  | 37 s |
| 15 | Why does Docker need an engine? |  | 35 s |
| 16 | A version says too little |  | 36 s |
| 17 | The first project |  | 32 s |
| 18 | What is a virtual environment? |  | 36 s |
| 19 | The tests answer |  | 29 s |
| 20 | The app answers |  | 34 s |
| 21 | What is a repository? |  | 34 s |
| 22 | What is a remote? |  | 44 s |
| 23 | Do you need all of this? |  | 31 s |
| 24 | Dos and don’ts |  | 38 s |
| 25 | The first morning again, and your turn |  | 37 s |

Total: about 14:39.

### 1. Done, but not found

**Picture:** Mia on the sofa of the office with her laptop (mia-office). It is her first morning, so she has no desk yet. Her screen is a terminal. Sentence 1: `bash setup.sh`. Sentence 2: “done” as the last line, green. Sentence 3: `gh --version` and “zsh: command not found: gh”. Sentence 4: `bash setup.sh` again, “done”, `gh --version`, the same error; no other line. Sentence 5: a clock moves to noon. Signs: Expected “Version 2” (green, at “first command”), Wrong “command not found” (red, at “found” of sentence 3). Behind the scene, at “truth”: a tool board on the wall, straight and large, with the outline of five tools: git, python, docker, gh, kind. git, python and docker hang in their outlines. The tools gh and kind lie in a box beside the board at “disk”. Red, at “old list”: the two empty outlines of gh and kind. At the title the two tools hang in their outlines, both outlines are green, and each of the five tools has a small label with its version: git 2.56.0, python 3.14.7, docker 29.5.3, gh 2.105.0, kind 0.33.0.

1. Your first morning in a new job begins with a setup script for your laptop.
2. It runs for twenty minutes, and at the end it says: done.
3. You type the first command, and the terminal says: command not found.
4. You install all of it again, in the same window, and you get the same words.
5. Noon comes, and you did not write one line of code.
6. The script told the truth, because the tools are on your disk.
7. But the open window looks for them in an old list of folders, and nothing says so.
8. In this video, you see how a terminal finds a tool, check each one, and put a project on GitHub.

### 2. Mia looks for the lost tool

**Picture:** Mia at the left. At “five tools” five cards with their signs: git, Python, Docker, kind, gh. The other four go pale at “needs”, and gh stays. At “github” a second card comes: GitHub keeps the code of a team in one place. Then the black terminal in the home folder (~). `gh --version`, output “zsh: command not found: gh”, red. `ls /opt/homebrew/bin/gh`, output “/opt/homebrew/bin/gh”: the file as a small card in a folder with this name, green at “there”. `/opt/homebrew/bin/gh --version`, output “gh version 2.105.0 (2026-11-17)”, green tick. At the last sentence: the tool gh with a tick, and between it and the terminal a gap with a red mark. The second line of the output of gh (a web address) stays out.

1. This was the first morning of Mia, a new developer at the company Bookshop.
2. The setup script put five tools on her laptop: git, Python, gh, kind and Docker.
3. Now she needs gh. It talks to GitHub, a website that keeps the code of a team in one place.
4. She asks for its version in the terminal, a window for commands. It says: command not found.
5. So she looks into the folder where the script puts its tools, and the file is there.
6. She types the folder and the name, the full path of the file, and gh answers.
7. The tool is good. The terminal only does not know where it is.

### 3. A new flat and its keys

**Picture:** Soft 3D: the hall of a new flat. Mia gets a handful of keys at “keys”. At “ring” three keys hang on her key ring. At “drawer” two keys go into the drawer of a kitchen cabinet, and the drawer closes. Evening light. Mia stands in front of the cellar door with the ring in her hand; the ring turns, key by key, at “look only”. At “not there” a red cross at the door, and the drawer with the cellar key is seen, pale.

1. Think of your first day in a new flat.
2. You get five keys: for the front door, the flat, the letter box, the cellar and the bike room.
3. Three keys go on your key ring. The other two lie in a drawer in the kitchen.
4. In the evening, you stand at the cellar door, and you look only at your ring.
5. The cellar key is not there. You have it, but the door stays closed.

### 4. Try each key one time

**Picture:** The same flat. The drawer opens, and the two keys go on the ring (sentence 2). Mia goes to the five doors, one after the other, and each door gets a green tick (sentence 3). At “different” the flat goes pale. At “same name” two tools with the same label “git” stand beside each other; at “first” the left one gets the mark.

1. A careful person does two things on this first day.
2. First, the keys from the drawer go on the ring.
3. Then you go to each door, and you turn its key one time.
4. Now you know that you have each key with you, and that it opens its door.
5. One thing is different on a laptop: two tools can have the same name.
6. Then the first one in the list is the one that starts.

### 5. What is a shell?

**Picture:** Flat again. A terminal window, large. At “terminal” its frame gets a mark and the word terminal. At “second program” the text area gets a mark and the word shell, with the small word zsh. Then the line `gh --version` stands large as an anatomy: “gh” with the word “the tool” at “first word”, “--version” with the words “for the tool” at “other”. The shell carries the word gh to a file with this name, and the file starts. At the last sentence the line “zsh: command not found: gh”, with a mark on the word zsh.

1. Which program looks for a tool on a laptop?
2. The window is the terminal. It takes what you type, and it shows text.
3. In this window, a second program runs: the shell. On a Mac, it is the Z shell.
4. The shell reads your line. The first word is the name of a tool.
5. The shell finds the file with this name, and starts it. The other words go to the tool.
6. So the words command not found come from the shell. The tool did not start at all.

### 6. What is the PATH?

**Picture:** A large disk with very many small files; a search mark starts to go over it and stops at “too many”. At “short list” a list with five rows comes. Then the terminal. typed: echo $PATH, output “/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin”. At “five” the output breaks at its colons into the five rows of the list, with the numbers 1 to 5. At “key ring” the ring of the flat stands small beside the list, one time. At “missing” a sixth folder, /opt/homebrew/bin, with gh and kind in it, stands apart from the list, in red.

1. The disk has far too many files, so the shell does not look at all of them.
2. It looks only into the folders of a short list. This list is the PATH.
3. Mia shows it with the command echo.
4. The list has five folders, with a colon between them.
5. For the shell, this list is like your key ring: it looks nowhere else.
6. One folder is missing: opt homebrew bin. In this folder are her new tools.

### 7. The shell looks for a tool

**Picture:** The big list of the last step: five folders beside each other, each with its path, and the sixth one, apart. At “looks” the word gh comes. It goes from folder to folder; each one opens, and gets a small “no”. After the fifth one, the line “zsh: command not found: gh”, red. The sixth folder stays pale, with gh in it. At “word git”, the word git goes the same way: in the first folder “no”, in the second folder, /usr/bin, a file git from Apple: green tick, and it stops there.

1. Now watch how the shell looks for gh in this list.
2. It looks into the first folder of the list, and gh is not there.
3. It looks into the second folder, then into the third, the fourth and the fifth.
4. After the last folder, it stops, and it says: command not found.
5. It says nothing about the sixth folder, because it does not know it.
6. For the word git, it stops at the second folder, because Apple puts its own git there.

### 8. Each window has its own list

**Picture:** At the left the window of Mia, with its list of five folders and the time 9:00. At “own” a second, smaller shell comes out of it: the script, with its own copy of the list. At “adds” a sixth row, /opt/homebrew/bin, goes into the list of the script only; the script finds gh, green, and says “done”. At “ends” the script and its list go away. The list of Mia still has five rows, red mark at the empty sixth place. At the last sentence the script comes and goes one more time, and the list of Mia does not change.

1. But the script found the tools and said done. Why does Mia not find them?
2. Each shell gets its list when it starts, and from then on it has its own copy.
3. The script ran in a shell of its own, and it put the new folder into its own list.
4. When the script ended, this list was gone.
5. The window of Mia was open before, so it still has the old list.
6. This is why a second installation in the same window changes nothing.

### 9. Put the folder on the list

**Picture:** Two cards: 1 a new window, 2 one line in the open window. At “first” card 1: a new terminal window opens, and a list with six rows drops into it from a file. At “second” the terminal with eval "$(/opt/homebrew/bin/brew shellenv zsh)", no output. echo $PATH, output “/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:...” (the rest cut with three dots). At “brackets” a yellow frame is around the part in the brackets, and at “eval” around the word eval. In the list, the new folder comes at the top at “start”, green. typed: gh --version, output “gh version 2.105.0 (2026-11-17)”, green tick. The tool board of the opening, small: gh and kind hang in their outlines.

1. There are two repairs. The first one is to open a new terminal window.
2. The installer wrote the new folder into a file, and each new window reads this file.
3. The second one repairs the open window, with one line.
4. Homebrew installed the other tools, and it knows this line. The part in the brackets asks for it.
5. Then the word eval runs the answer in the open window, as if Mia typed it.
6. Mia looks at the list again. The new folder stands at the start.
7. Then she asks gh for its version one more time, and it answers.

### 10. The first tool wins

**Picture:** The list from the top to the bottom: /opt/homebrew/bin first, /usr/bin fourth. A git stands in each of the two. The terminal: which -a git, output two lines “/opt/homebrew/bin/git” and “/usr/bin/git”. The search goes from the top and stops at the first one: “git version 2.56.0”, green. The git of Apple, “git version 2.54.0”, stays pale. At “strange” the order of the two turns for a moment, and the older number answers, with a sand-colored mark. Then the order goes back.

1. The order of the list is important too.
2. Mia has two tools with the name git now: one from Apple, and one from Homebrew.
3. The command which shows her both of them, in the order of the list.
4. The shell takes the first one, and it does not look at the second one.
5. So when a tool answers with a strange version, look at the list.
6. Often an older tool with the same name stands in front of it.

### 11. What is a package manager?

**Picture:** First five websites, each with a download button, and Mia between them. At “package manager” the five pages fold into one card: Homebrew, with its sign and the word brew. The terminal: brew install git gh kind python@3.14, with no output (the output is not measured). Then the way of gh as a drawing: a box from the internet, a folder of its own “Cellar/gh/2.105.0”, and a link from “/opt/homebrew/bin/gh” to it. At “link” (sentence 7) two cards stand in place of the terminal: a link only points to another file; the real tool starts. The same for kind, git and python. All four links stand in one folder, and this folder is row 1 of the PATH list.

1. You can get each tool from its own website. But then you must update each one by hand.
2. A package manager does this work: it gets a tool, puts it in its place, and updates it.
3. On a Mac, many developers use Homebrew. Its command is brew.
4. One line installs four tools: brew, install, and their names.
5. Homebrew puts each tool into a folder of its own, with the version in its name.
6. Then it puts a link to each tool into one shared folder: the folder from the list.
7. A link is a small file that only points to another file. Start the link, and the real tool starts.
8. So one folder on the PATH is enough for all of these tools.

### 12. One tool, one check

**Picture:** At the left a check list with five rows: gh, git, Python, kind, Docker. gh has its tick and “2.105.0” already. The terminal: git --version, “git version 2.56.0”. python3.14 --version, “Python 3.14.7”. kind --version, “kind version 0.33.0”. Before kind, at “shop”, a card shows servers: always on, they answer the customers. Only the last command and its answer stay on the screen. After each answer, the row gets its number and a green tick. The row Docker stays open, with a dashed line. At “old” a small label “Python 3.9.6” comes beside the row Python, with a sand-colored mark: the Python of Apple.

1. Now Mia does the step that the script did not do. She asks each tool for its version.
2. She asks git, which keeps the history of her code, and it answers.
3. She asks Python, the language of her first app, and it answers.
4. The shop runs on computers that are always on, and that answer its customers: servers.
5. With kind, her laptop can act like a group of servers. She asks it too, and it answers.
6. Each answer proves two things: the shell finds the tool, and the tool can start.
7. Read the number too, because an old version can be too old for your project.

### 13. A database for one test

**Picture:** Left, large: the laptop of Mia with its folders. Right: what the voice explains. At “docker” the sign of Docker with “The fifth tool”, at “problem” the card “Which problem does it solve?”. At “database” the database comes, at “orders” three small orders 5519, 5520, 5521 lie in it, at “finds” order 5520 lights up with a tick. At “installation” files of the database come between the files of Mia, in three folders. At “test” the database goes, at “stay” the files are still there, red. At “version” two versions stand on each other, with a cross. At the last sentence three words, one after the other: Start, Use, Throw away.

1. The fifth tool is Docker. It needs a better check, so first look at the problem that it solves.
2. Mia wants to test the shop, and the shop needs a database.
3. A database is a program that keeps data, such as orders, and finds each one again in a moment.
4. Mia can install it. But an installation puts new files into many folders of her laptop.
5. After the test, she does not need the database any more. But some of its files stay.
6. Her next project needs a different version of the same database. The two can disturb each other.
7. So she wants to start it, use it, and throw all of it away.

### 14. What is a container?

**Picture:** The laptop of Mia, with her browser, editor and git at the left. At “box” an empty container comes, at “files” its three things: the program, what it needs, its own files. At “runs” its light is green and it has the name Redis, a database. At “sees” a dashed frame stands around it. At “mixed” the programs of Mia light up with a tick. At “second” a second container with a different version comes. At “removes” the first container goes, and an empty pale place stays, with “nothing stays”. At “container” the word comes, and the first container is back. At “docker” the sign of Docker with its three jobs.

1. Now put the database into a closed box, with all the files that it needs.
2. Mia starts the box, and the database runs. It sees only the files in its box.
3. Its files do not lie between the files of Mia, so nothing gets mixed.
4. A second box can have a different version, and the two do not disturb each other.
5. After the test, she removes the box, and its files go with it.
6. This box is a container: a program with all that it needs, and it runs apart from the others.
7. Docker makes, starts and removes containers.

### 15. Why does Docker need an engine?

**Picture:** First two computers side by side: the laptop of Mia with macOS, and a server with Linux; a program stands in each one and asks the system below it. At “asks” an arrow goes from the program down to the system, at “macos” and “linux” the names come. At “containers” the container stands on the server, with a tick. At “understand” the same container stands on macOS, with a red cross. Then the laptop alone, large: at “small” the small Linux computer comes in it, at “run” the container stands in it. At “engine” its name comes. At “command” the command docker comes at the left, outside of the Linux computer, and at “orders” an order goes to the engine.

1. A program does not open a file or show a window alone. It asks the system of the computer.
2. On the laptop of Mia, this system is macOS. On most servers, it is Linux.
3. Containers are mostly made for servers, so the program in the box asks Linux.
4. macOS does not understand these questions.
5. So on a Mac, Docker starts a small Linux computer in the background, and the containers run in it.
6. This part is the engine. It starts and stops the containers.
7. The command docker only sends orders to the engine.

### 16. A version says too little

**Picture:** The two parts from the last step: the command docker at the left, the engine at the right, dark. The terminal: docker --version, output “Docker version 29.5.3, build d1c06ef”; only the command lights up. Then docker run --rm redis:8.10.3 \ redis-server --version, output “failed to connect to the docker API”, red; the line to the engine breaks. At “opens” the window of Docker Desktop, and the engine gets light. The same command again, output “Starting Redis Server” and “Redis server v=8.10.3”; a container comes in the engine, answers, and goes away. The last row of the check list, Docker, gets its green tick.

1. So Docker has two parts, and the version check asks only the first one.
2. Mia asks for the version, and she gets a number. It looks good.
3. But the engine is off. When she starts a container, the command cannot connect to it.
4. She opens the app Docker Desktop, and the engine starts.
5. She runs the same line again. It starts Redis, a small database, in a container.
6. This time, an answer comes out of the container: the version of Redis.
7. So when a version says too little, give the tool one small, real job.

### 17. The first project

**Picture:** The five green ticks of the check list go small to the corner. The terminal: mkdir hello-devops, cd hello-devops (the prompt changes to hello-devops). A folder opens at the right. At “gives” five files go into it, and each one comes forward at its sentence: app.py; test_app.py with three small checks; requirements.txt and requirements-dev.txt with the line “flask==3.1.*”; .gitignore with the line “.venv/”. At the end ls -A shows the five names.

1. All five tools work, so Mia starts her first project: hello devops, a small web app.
2. A project is a folder. She makes it, and goes into it.
3. A colleague gives her five files. The first one is the app itself, in Python.
4. The second one has three tests. A test is code that checks other code.
5. Two files name the Python packages for the app and its tests: finished code from other people.
6. The last file names the things that Git must not keep.

### 18. What is a virtual environment?

**Picture:** One shelf with the word Flask on it. Two projects take from it: hello-devops needs Flask 3.1, an old project needs Flask 2; the shelf has only one place, red at “one version”. Then the shelf splits in two, one in each project folder, green. The terminal: python3.14 -m venv .venv, no output; the folder .venv stands in the project. source .venv/bin/activate, and the prompt gets (.venv) in front. The PATH list comes: a new row, hello-devops/.venv/bin, goes to the top. which python, output “~/hello-devops/.venv/bin/python”.

1. The app needs Flask, a package for web apps. But where does Mia put it?
2. Think of one shelf for all projects. It has a place for only one version of Flask.
3. When two projects need different versions, one of them breaks.
4. So each project gets a shelf of its own. It is called a virtual environment.
5. One command makes it: a folder in the project, with the name dot venv.
6. Then source switches it on. It puts this folder at the start of the PATH.
7. So the word python now means the Python of this project.

### 19. The tests answer

**Picture:** The terminal with (.venv) in the prompt. pip install -r requirements-dev.txt: packages go onto the shelf of the project: flask, redis, pytest and others; only the start of the last output line stands there, “Successfully installed blinker-1.9.0 click-8.5.1 flask-3.1.3 ...”. typed: pytest -q, output “...” and “3 passed in 0.09s”, green. The three checks of the file test_app.py get a tick. At “new window” a second window without (.venv): pytest -q, “zsh: command not found: pytest”, red; its PATH list has no row .venv. At “on again” the row comes, green.

1. The tool pip puts the packages on the shelf. It reads their names from the file.
2. Then Mia starts the tests with pytest.
3. Three tests run, and three tests pass. This is the version check of a project.
4. Later, she opens a new window, and the shell does not find pytest.
5. Now she knows the reason. In the new window, the virtual environment is not on the PATH.
6. So she switches it on again, and pytest answers.

### 20. The app answers

**Picture:** Left: the terminal, and below it the laptop of Mia. Right: the address, large, and below it the browser. At “starts” she types python app.py. At “many” three programs stand in the laptop, at “door” each one has a door. At “port” the numbers come on the doors, and the door 8000 of app.py is blue. At “localhost” the address comes, large: localhost and :8000, and at “number” the 127.0.0.1 in the terminal lights up. At “opens” the browser shows the page, with Hello, DevOps!, and at “again” the visits go from 1 to 2.

1. The tests are green. Now Mia wants to see the app itself, so she starts it.
2. Many programs can wait on one computer. So each one waits at its own door.
3. The number of the door is the port. This app waits at the port eight thousand.
4. Localhost is the name for this same computer. The terminal writes it as a number: 127.0.0.1.
5. She opens localhost with this port in her browser, and the app says: Hello, DevOps!
6. The app also counts its visits. She loads the page again, and one becomes two.

### 21. What is a repository?

**Picture:** The project folder. The terminal: git init -b main, output “Initialized empty Git repository”; a line of time starts under the folder: the history. git add ., no output: five files get a mark, and the folder .venv stays pale, with a mark on the line “.venv/” in the file .gitignore. git commit -m "First version", output “[main (root-commit) 116f442] First version” and “5 files changed, 104 insertions(+)”; the first point stands on the line of time, with the words First version. At “later” two pale points come after it, and an arrow goes back to the first one.

1. The project works, but nobody keeps its history. This is the job of Git.
2. A folder with a history is called a repository, and git init makes one.
3. With git add, Mia chooses the files. The dot means: all files in this folder.
4. But the virtual environment stays out, because the last of the five files names it.
5. With git commit, she saves the five files as one point in the history, with a message.
6. Each later commit is a new point, and she can always go back to an older one.

### 22. What is a remote?

**Picture:** At the left the laptop with the repository and its one point. At “breaks” the laptop goes dark for a moment, and the point with it, red. Then GitHub at the right, with its sign. At “remote” the word stands at the place on GitHub, and the name origin. gh auth login: a browser page with the question for a sign-in, and a tick. typed: gh repo create hello-devops --public --source=. --push. At “public” and “dot” a small table explains the options --public and --source=. in the terminal. Three jobs, each with its tick at its word: an empty repository on GitHub, the line origin between the two, the point goes over the line. Output, from the source code of gh and not from a run: “✓ Created repository mia-bookshop/hello-devops on github.com”, “✓ Added remote https://github.com/mia-bookshop/hello-devops.git”, “✓ Pushed commits to https://github.com/mia-bookshop/hello-devops.git”. At the end the page on GitHub with the five files, and the tool gh from the tool board beside it.

1. This history is only on the laptop. If the laptop breaks, all of it is lost.
2. So Mia wants a second copy on GitHub. Git calls the address of such a copy a remote.
3. First, she runs gh auth login, one time. It opens the browser, and she signs in.
4. Then one line does the full job, and she types it in the project folder.
5. Public means that each person can read it. The dot means this folder.
6. It makes a new repository on GitHub, and saves its address as the remote.
7. Then it pushes: it sends her commit to the remote.
8. Now her five files are on GitHub, and gh did it: the tool that was lost this morning.

### 23. Do you need all of this?

**Picture:** Three questions from top to bottom, and the answer for each one at the right. 1: “One exercise, one hour” with a browser window, GitHub Codespaces. 2: “The same tools each day” with the laptop and the five green ticks. 3: “A full team” with one file that goes to three laptops.

1. You do not always need such a setup. Three questions help you.
2. Do you want to try one short exercise?
3. Then a prepared machine in the browser is enough, such as GitHub Codespaces.
4. But it needs the internet, and the free time in each month has a limit.
5. Do you use the same tools each day? Then set up your own laptop.
6. Does a full team need the same tools? Then write the setup and its checks into one shared file.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason.

1. Some rules help you with each new tool.
2. Check a tool directly after its installation, because then you know which step failed.
3. Open a new window after a setup, because an open window has its old list.
4. Read the version, because an old tool with the same name can answer.
5. Do not install a lost tool again. Look for its file first, because it is often there.
6. Do not put Python packages of all projects on one shelf, because their versions do not agree.
7. And do not run a command that you do not understand, because it can delete all your files.

### 25. The first morning again, and your turn

**Picture:** Mia on the sofa again. The terminal: “done”, then a new window opens at “new window”. The check list gets its five ticks, one after the other, and the container of Redis stands at Docker. At “missing” one row is red for a moment; an arrow goes to the PATH list, and the row turns green. The clock shows before noon, and the page on GitHub has the five files. Then the tool board of the opening, complete and green. Below two steps for the viewer: “1. Type --version for each tool” and “2. Write down each one that does not answer”.

1. Look at the first morning one more time.
2. The script says done, and Mia opens a new window.
3. She asks each tool for its version, and she lets Docker start one container.
4. If an answer is missing, she looks at the PATH first.
5. Before noon, her first project is on GitHub.
6. A tool is ready only when your shell finds it and it answers with its version.
7. Now take your own laptop, and type the version command of each tool that you use.
8. Write down each one that does not answer, and look for its folder.
