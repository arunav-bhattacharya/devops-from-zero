# Your first GitHub Actions workflow: storyboard

**Claim:** After each push, a clean machine tests what is in the repository, not what is on your laptop.

**The idea:** Victor writes a page for the Bookshop. His commit leaves out one new file, discount.py, and his tests stay green, because the file is still on his laptop. A cupboard in a box shows the cure one time, in steps 4 and 5: the maker builds it at home with a screw from his pocket, and a stranger in an empty room has only the box. After that, the story is only the work of Victor: a workflow file that grows line by line, a red run, its log, the repair, a green run.

| Real thing | In the story |
|---|---|
| The repository | The box |
| The runner, a clean machine | The empty room with the stranger |
| The steps of the workflow | The lines on the paper |
| The missing file discount.py | The screw from the pocket of the maker |

## Where the comparison stops

1. A person looks for another screw. A runner does not look: it stops at once. Step 5 says this.
2. The café, the train, the demo and the two books are examples. All commands of Git, Python and pytest are real runs on a laptop (redo/brief/runs/d24).
3. The red run and the green run did not run on GitHub yet. The same four steps ran on a laptop, in a fresh clone with a fresh Python. The form of the lines of gh and the line “Process completed with exit code 2.” come from the source code of gh and of the GitHub runner.
4. A new machine for each job is true for the standard runners of GitHub. A runner that you own can keep old files.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The demo that did not start |  | 42 s |
| 2 | One file is left out |  | 44 s |
| 3 | The same code in an empty folder |  | 40 s |
| 4 | The cupboard at home | Workshop | 23 s |
| 5 | A stranger in an empty room | Workshop | 25 s |
| 6 | What is GitHub Actions? |  | 32 s |
| 7 | What is a workflow? |  | 40 s |
| 8 | What is an event? |  | 33 s |
| 9 | What is a runner? |  | 33 s |
| 10 | What is a job, and what is a step? |  | 33 s |
| 11 | What is an action? |  | 37 s |
| 12 | The full file in one picture |  | 30 s |
| 13 | The first run |  | 34 s |
| 14 | How does the machine know it? |  | 32 s |
| 15 | Read the log from the bottom |  | 35 s |
| 16 | The repair |  | 32 s |
| 17 | What a green run does not say |  | 31 s |
| 18 | Do you need a workflow? |  | 29 s |
| 19 | Dos and don’ts |  | 37 s |
| 20 | The café again, and your turn |  | 40 s |

Total: about 11:22.

### 1. The demo that did not start

**Picture:** Victor in the café with his laptop (victor-cafe). His screen is the terminal in the folder bookshop: `pytest`, and the green line “2 passed”. At “push” the line `git push`. At “train” the laptop closes: the screen gets dark. At “colleague” the screen of the colleague comes: `python app.py`, and the red line “ModuleNotFoundError: No module named 'discount'”. Signs: Expected “It starts” (green), Wrong “No module 'discount'” (red). Behind the scene, at “only on your laptop”: a table, seen from the side, straight and large, with the app on it. It stands straight only because a book lies under one short leg. The book has the name discount.py. At “Your commit” the book goes away and leaves a red, dashed place, and the table leans. At the title the table stands straight on a fourth leg of the full length, in green, with the name discount.py, and no book is necessary.

1. In a café, you finish a new page for your bookshop, and the tests are green on your laptop.
2. You push your work, close the laptop, and take a train with no network.
3. One hour before a demo, your colleague gets the code, and the app stops at its first line.
4. One new file, with the discount, is only on your laptop. Nobody can start the app: no demo.
5. Your commit took only the files that Git knew, and your own tests still found the new one.
6. GitHub Actions tests each push on a clean machine, which has only what you pushed.
7. In this video, you write your first workflow, watch it run, and read its log.

### 2. One file is left out

**Picture:** Victor at the left. At the right the folder bookshop with three files: app.py, test_app.py, and discount.py, which is new. The black terminal, folder bookshop. `pytest`, output (last line) “2 passed in 0.04s”. `git status --short`, output “ M app.py”, “ M test_app.py”, “?? discount.py”: a mark goes to the M at “M”, and to the two question marks at “question marks”. typed: git commit -am "Show the discount". Output “[main 275afff] Show the discount” and “2 files changed, 8 insertions(+), 2 deletions(-)”. The two known files move into a commit box, and discount.py stays outside, with a red cross at “third”. Then `git push` and `git status --short` with the one line “?? discount.py”. Old lines go away when the next command comes.

1. This was the afternoon of Victor, a developer of the online shop Bookshop.
2. His change has three files: the page, its test, and a new one with the discount, discount.py.
3. The command pytest starts his tests: two passed.
4. Then git status shows each change. An M means: Git knows this file, and it is different now.
5. Two question marks mean: Git does not know this file. It is the discount file.
6. He types git commit with a and m. The a takes all changed files that Git knows, and only these.
7. Git answers: two files changed. It does not say a word about the third one.
8. He pushes. And in git status, the two question marks are still there.

### 3. The same code in an empty folder

**Picture:** The terminal at the left, two folders at the right: bookshop (four files) and clean. `git clone ~/shop.git ../clean` is the measured command; show it as `git clone` with the address of the shop on GitHub, shortened. Three files fall into the folder clean, and a red, dashed place stays for discount.py at “not in the copy”. Then `cd ../clean` and `python app.py`, with the last two lines of the real output: “from discount import reduced” and “ModuleNotFoundError: No module named 'discount'”. Under the two folders a green tick and a red cross at “same laptop”. At the last sentence, the shadow of a machine comes behind the folder clean, with a question mark.

1. The next day, Victor wants to see what his colleague saw.
2. The command git clone makes a fresh copy of the repository, in a new folder with the name clean.
3. He compares the two folders. The discount file is not in the copy.
4. He starts the app there, and Python stops at line one: no module named discount.
5. On the same laptop, the app starts in one folder, and it stops in the other one.
6. The fault was easy to see, but each person tests in an old folder, and nobody looked.
7. Victor does not repair it now. First, he wants a machine that finds it for him.

### 4. The cupboard at home

**Picture:** Soft 3D: a workshop at home. A man, a flat box with the parts of a cupboard, and a paper with the steps. He takes parts out of the box and builds the cupboard. At “pocket” his hand goes into his pocket and comes out with one screw: a small light mark on it. The cupboard stands, with a green tick. He closes the box, and it goes away on a van.

1. Think of a man who makes a cupboard and sells it in a box.
2. At home, he takes the parts out of the box and builds it, because he wants to test it.
3. One screw is not in the box. He takes one from his pocket, and does not think about it.
4. The cupboard stands, so he sends the box away.

### 5. A stranger in an empty room

**Picture:** Soft 3D: an empty white room. A stranger, the same box, the same paper. The parts come out one after the other, and a finger goes down the lines of the paper. At “missing” one hole in the cupboard is red, and the cupboard leans. At “nothing in the room” the camera shows the empty walls. At “machine” a small machine stands in the place of the stranger, and it stops: a red lamp.

1. Now a stranger opens the box in an empty room.
2. The stranger has only two things: the box, and the paper with the steps.
3. The stranger follows the paper, line after line, until one screw is missing.
4. This is a good test, because nothing in the room can help.
5. But a person looks for another screw. A machine does not look: it stops at once.

### 6. What is GitHub Actions?

**Picture:** Flat again. The known sign of GitHub. At the left the laptop of Victor, in the middle his repository on GitHub, at the right a row of machines (racks) of GitHub. At “push” an arrow goes from the laptop to the repository, and one machine gets light. At “box” the three files go from the repository to the machine; the laptop stays dark, and no arrow goes from it to the machine. At “paper” a small file with four lines. At “tick” the list of commits of GitHub with a green tick and a red cross. At “two places” the list of commits and the page of a pull request, each with the sign.

1. GitHub Actions gives you this stranger: machines of GitHub that do your commands.
2. They start when something happens in your repository, for example a push.
3. The repository is the box. The machine gets what is in it, and nothing from your laptop.
4. The steps are the paper. You write them one time, in a file.
5. At the end, GitHub shows a green tick or a red cross beside your commit.
6. You see this sign in two places: in the list of commits, and on a pull request.

### 7. What is a workflow?

**Picture:** The terminal: `mkdir -p .github/workflows`, no output. Beside it the folder bookshop as a tree: .github, in it workflows, each one comes at its word. Then the editor with the new file .github/workflows/ci.yml. It is empty first. At “first line” the line `name: ci` comes. At “colon” three marks on this line: name, colon, value. At “Spaces” two grey lines under it, one of them further to the right. The file stays on the screen for the next steps and grows.

1. The paper has a name: a workflow. It is a text file in your repository.
2. GitHub looks for it in only one place: the folder .github, and in it the folder workflows.
3. Victor makes the two folders with one command, mkdir. The option p makes both at one time.
4. Then he opens a new file there in his editor, with the name ci.yml.
5. CI is short for continuous integration: a machine tests each change when it arrives.
6. The first line is the name of the workflow. GitHub shows it on its pages.
7. The file is written in YAML: a name, a colon, a value. Spaces show what belongs together.

### 8. What is an event?

**Picture:** The same editor: line 2 comes, `on: push`, marked. At the right three small signs, each at its word: a pull request, a button “Run workflow”, a clock. At “run” a push arrow comes into the file, and a card “run 1” falls out of it, then with the next push “run 2”. At “only the pull request” the line is `on: pull_request` for a moment, a push arrow stops at it, and nothing falls out: a red cross. Then the line is `on: push` again, with a green tick.

1. When does the workflow start? The second line says it: on push.
2. An event is something that happens in the repository. A push is an event.
3. A new pull request is an event too. You can also use a button, or a time of the day.
4. Each time the event comes, GitHub starts the workflow one time. This is a run.
5. When the file names only the pull request, a push to main starts nothing, and no error comes.
6. Victor wants a test of each push, so he takes push.

### 9. What is a runner?

**Picture:** The editor with the lines `jobs:`, `test:`, `runs-on: ubuntu-latest`; only the last one is marked. At the right a new rack with the sign of Ubuntu. At “tools” small signs of Git and Python in it. At “none of your files” an empty folder. At “discount file” discount.py, a key and a wrench stand on the laptop of Victor at the left, and each one gets a line that stops before the runner. At “new machine again” the first rack goes, and an empty one comes in its place. At “empty room” the word stands under the rack for a moment; no scene of the room comes back.

1. Where do the commands run? On a runner: the computer that does the work of the workflow.
2. The line runs-on picks it. Victor takes ubuntu-latest: Linux, on a machine of GitHub.
3. This machine is new. It has many tools, such as Git and Python, but none of your files.
4. It does not have the discount file, your settings, or a tool that you added last year.
5. The next run gets a new machine again, so nothing old can help it.
6. This is the empty room of the stranger.

### 10. What is a job, and what is a step?

**Picture:** The editor: `jobs:` and `test:` are marked at “jobs” and at “test”. One line goes from the job to one rack. Then `steps:` comes, and under it two steps: “Install the tools” with `run: pip install -r requirements-dev.txt`, and “Run the tests” with `run: pytest`. Each comes at its word. At the right the same two commands in a small terminal of the laptop. At “fails” the first step turns red, and the second one gets grey with the word “skipped”.

1. What does the runner do? The file has a list of jobs. Each job gets its own runner.
2. Victor needs only one job. He gives it the name test.
3. A job has steps: small tasks, one after the other, from top to bottom.
4. The word run begins a step with a command, the same one that you type in your terminal.
5. The first command gets the tool pytest. The second one starts the tests.
6. When a step fails, the job stops there, and the steps below it do not start.

### 11. What is an action?

**Picture:** The same editor. Above the two steps, two empty places. The rack at the right has an empty folder with a question mark at “no code”. At “finished step” a card with a plug comes: action. The first place fills: “Get the code”, `uses: actions/checkout@v7`; the three files fall into the folder of the rack. The second place fills: “Get Python”, `uses: actions/setup-python@v7`, `python-version: "3.14"`; the sign of Python in the rack gets 3.14. At “sign at” a mark on @v7. At “no checkout” the first step goes away for a moment, the folder is empty, and the real line comes in red: “Could not open requirements file: 'requirements-dev.txt'” (shortened). Then the step comes back, green.

1. But the runner is empty. It has no code, so it has nothing to test.
2. You can write commands for this, or use a finished step. A finished step is an action.
3. An action comes from a repository of its own, and the word uses brings it in.
4. The first one, actions/checkout, copies your repository to the runner.
5. The second one, actions/setup-python, gets the Python version that you name.
6. The number after the sign @ is the version of the action. Here it is seven.
7. With no checkout, the next command does not find its file, and the run is red.

### 12. The full file in one picture

**Picture:** One picture in three fields, from left to right: Ask, Start, Work. Ask: the laptop, a push, a commit with app.py, test_app.py and ci.yml. Start: GitHub with the event push and the card “run”. Work: the runner with one job, test, and its four steps in a column. Below the runner the log, a page with lines. At the last sentence an arrow goes from the result back to the commit. The full file of 17 lines stands small at the edge, and the part that the voice names has a mark. discount.py is not in the picture of the commit.

1. This is the full workflow in one picture. It has three parts: ask, start, work.
2. You ask, with a push. The commit has your code and the workflow file.
3. GitHub starts a run, because the event in the file is a push.
4. The runner works. It has one job with four steps.
5. Get the code, get Python, install the tools, run the tests.
6. All that the steps write goes into a log, and the result goes back to your commit.

### 13. The first run

**Picture:** The terminal, folder bookshop. `git add .github`, `git commit -m "Test each push"` with “1 file changed, 17 insertions(+)”, `git push`. The old lines go away. typed: gh run watch. Then the list of the job as gh shows it: “test”, and under it “✓ Get the code”, “✓ Get Python”, “✓ Install the tools”, each at its word, and “X Run the tests” in red. No time and no number of the run on the screen. At the right the four steps on the rack in the same colors. At “good news” the red cross of the step gets a green note: fault found.

1. Now Victor sends the file to GitHub. It is new, so git add must take it first.
2. He adds the folder .github, commits it, and pushes. The push is the event, and a run starts.
3. The tool gh is GitHub for your terminal. With gh run watch, Victor sees each step of the run.
4. The code is there, Python is there, and pytest is there: three green ticks.
5. The fourth step is red: run the tests.
6. This red cross is good news. From now on, a machine looks at each push.

### 14. How does the machine know it?

**Picture:** The step “Run the tests” large. The program pytest ends, and one number drops out of it: 2, red. The text of the output beside it is grey and gets a line through it at “not read”. A small scale: 0 is a green step, each other number a red one. At “two” the run of Victor: “1 error”, no test started. At “one” a second example beside it: “1 failed, 1 passed”, and the number 1. At the end three tools in a row: pytest, a style check, docker build, each with its number.

1. How does the machine know that the tests failed? It does not read the text.
2. Each command gives back one number when it ends. This number is the exit code.
3. Zero means success, and each other number means a failure.
4. Here pytest ends with two, because the app did not load, and no test started.
5. When a test finds a wrong result, pytest ends with one. This step is red too.
6. So each tool that gives an honest exit code can be a step.

### 15. Read the log from the bottom

**Picture:** The terminal. typed: gh run view --log-failed. The output is long: many grey lines go by. Then it stops at the end, with five lines, shortened, in this order: “app.py:1: in <module>”, “    from discount import reduced”, “E   ModuleNotFoundError: No module named 'discount'”, “1 error in 0.16s” (leave the time out), “Process completed with exit code 2.” The mark begins at the bottom line and moves up at each sentence. At the last sentence the page of GitHub, tab Actions, with the same red step open.

1. The red cross says that something is wrong. The log says what.
2. The log is the text that the steps wrote: each command and its answer.
3. It can be long, so Victor asks only for the red step: gh run view, with log-failed.
4. He begins at the bottom. The last line has the exit code two.
5. Some lines above it stands the cause: no module named discount.
6. And above the cause stands the place: the first line of the app.
7. On the website of GitHub, you find the same text under the tab Actions.

### 16. The repair

**Picture:** The terminal, folder bookshop. typed: git add discount.py. `git status --short`, output “A  discount.py” in green. `git commit -m "Add the discount"`, `git push`. The file moves into the commit box of step 2, to its red place, and the place is green. At the right the old rack goes, a new one comes, and the four steps get their ticks. At “two passed” the line “2 passed”. At “tick” the list of commits: “Add the discount” with a green tick, “Test each push” with a red cross. At the end the terminal of the colleague: `python app.py`, output “The shop is open: http://localhost:8000”.

1. The repair is one command: git add, with the name of the file.
2. Now git status shows an A: the file is new, and the next commit takes it.
3. Victor commits and pushes, and the same four steps start again, on a new machine.
4. This time, the runner has the discount file, and pytest says: two passed.
5. The exit code is zero, the run is green, and a tick stands beside the commit.
6. Now his colleague can get the code, and the app starts.

### 17. What a green run does not say

**Picture:** Two cases, one after the other. First: the editor with discount.py, `PERCENT = 100`, and the test of the discount goes out of test_app.py. Four green ticks, “1 passed”. Then the page of the shop: “Harbour Lights: 20.00, now 0.00 dollars”, and a red cross. Second: the folder tree .github / workflow, the missing s as a red gap. A push arrow comes, no run falls out, and the tab Actions shows only an old green tick. At the last sentence, a mark on the list of runs: is the new run there?

1. What does green mean? Your tests passed. It does not say more.
2. Victor tries it. He sets the discount to one hundred percent, and takes its test away.
3. The run is green, and each book costs nothing.
4. A second fault is silent too: the folder has the name workflow, with no s at its end.
5. Then GitHub finds no file. No run starts, and no error comes.
6. So after your first push, look for the run, and not only for a red cross.

### 18. Do you need a workflow?

**Picture:** Two questions from top to bottom, with the answer at the right. First: “A small script, only for you”. The terminal lines `git clone` and `python app.py` in the folder clean, green. Second: “Other people use it, or you push each day”. The file ci.yml with its green tick. At the end a small note: public repository, standard runners: free.

1. Does each project need a workflow? Two cases help you.
2. You have a small script, and only you use it.
3. Then clone it into an empty folder and start it there. This is the same test, by hand.
4. Or other people start your code, and you push again and again.
5. Then a workflow is right, because it does not forget a test on a busy day.
6. In a public repository, the standard machines of GitHub are free.

### 19. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Beside the second one, small: `3.10` turns into `3.1`, and `"3.10"` stays. Beside the third one: `timeout-minutes: 5`. The last sentence is the third thing not to do.

1. Some rules help you from the first file on.
2. Get the code in the first step, because the machine is empty.
3. Put the Python version in quotes, because YAML reads three point ten as three point one.
4. Set a time limit, because a job with no limit can go on for six hours.
5. Do not print a password in a step, because other people can read the log.
6. Do not use your own computer for a public repository. A stranger can send code to it.
7. And do not begin with ten steps. Begin with one test that you have today.

### 20. The café again, and your turn

**Picture:** The café of the opening, with Victor and his laptop. `git push`, and the commit gets a red cross; the train still stands at the platform. The log line “No module named 'discount'”. Then `git add discount.py`, a second push, and the green tick. The table of the opening, small, with its green fourth leg. The claim as one large line. Below, two steps for the viewer: “1. Clone your project into an empty folder” and “2. Start the tests”.

1. Look at the café one more time, now with the workflow.
2. Victor pushes his work, and he waits for the result before he closes the laptop.
3. The commit gets a red cross before the train leaves, and the log names the lost file.
4. He adds it and pushes again. The run is green, and the demo starts.
5. After each push, a clean machine tests what is in the repository, not what is on your laptop.
6. Now take a project of your own, clone it into an empty folder, and start the tests.
7. Look at each fault. It can be a file or a setting that only your laptop has.
