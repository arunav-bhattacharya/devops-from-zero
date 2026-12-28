# A Dockerfile that builds in seconds: storyboard

**Claim:** Docker makes a changed step again, and all steps after it. So copy the things that change often last.

**The idea:** Ines changes one word in her online shop Nailbox, and the build takes eleven minutes, because all libraries are installed again. A suitcase shows the reason one time, in steps 3 and 4: what you need each day must lie on top. After that, the story is only the work of Ines: a small copy of the shop on her laptop, a slow Dockerfile, one wrong word, and the same steps in a better order.

| Real thing | In the story |
|---|---|
| A step of the Dockerfile | One thing in the suitcase |
| The libraries | The heavy jacket |
| The code and the page | The shirt, which she changes each day |
| The cache | The things below, which stay in their place |

## Where the comparison stops

1. You can put the same jacket back into the suitcase. Docker cannot do this: it runs each step after the change again, also when the result is the same.
2. FROM, CMD and the build context have no partner in the suitcase. Steps 6 to 10 show them flat, with the signs that the industry knows.
3. The eleven minutes and the twenty changes each day are an example of a large shop. The terminal lines and the times come from real builds of a small copy with three libraries on a laptop (labs/nailbox-build, redo/brief/runs/d19). There, the install takes 11 to 14 seconds in the run of the film. In other runs it took 4 to 38 seconds, because other programs also worked on the laptop.
4. The three libraries are there to make the build slow, as in a real shop. The start page does not use them.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One word, eleven minutes |  | 45 s |
| 2 | Ines looks for the slow step |  | 38 s |
| 3 | The shirt at the bottom | Suitcase | 27 s |
| 4 | The shirt on top | Suitcase | 22 s |
| 5 | What is a Dockerfile? |  | 39 s |
| 6 | FROM and WORKDIR |  | 23 s |
| 7 | COPY brings files in |  | 24 s |
| 8 | RUN starts a command |  | 31 s |
| 9 | CMD waits for the start |  | 24 s |
| 10 | What is the build context? |  | 29 s |
| 11 | The first build |  | 22 s |
| 12 | What is the build cache? |  | 34 s |
| 13 | Why do the later steps run again? |  | 52 s |
| 14 | One word, and all libraries again |  | 35 s |
| 15 | She turns the order |  | 25 s |
| 16 | The first build stays slow |  | 21 s |
| 17 | The same change, in seconds |  | 29 s |
| 18 | When the install must run |  | 26 s |
| 19 | What must stay out |  | 38 s |
| 20 | The correct word is on the page |  | 18 s |
| 21 | Do you need a Dockerfile? |  | 29 s |
| 22 | Dos and don’ts |  | 38 s |
| 23 | Twenty changes, and your turn |  | 32 s |

Total: about 11:43.

### 1. One word, eleven minutes

**Picture:** Ines at her desk in her small flat, with a large laptop: the terminal with docker build and its clock. The sign "Expected: Some seconds" (green, tick) at "starts" in sentence 1, the sign "Wrong: Eleven minutes" (red, cross) at "Eleven" in sentence 2. The terminal shows the clock of the build: 11:00, and at sentence 3 again 11:00. At "file" in sentence 5 the panel comes: a tower of blocks, from the bottom: base, app files, libraries, start command. The low block "app files" turns red, and at "installs" all blocks above it turn red. At the title, the libraries are below and the app files are on top: one small block is new, and all others are green.

1. Ines corrects one word on the start page of her online shop, and starts the build.
2. Eleven minutes later the new page is ready, and one word is wrong.
3. She corrects the word, and waits eleven minutes again.
4. She does this twenty times each day, so she waits for more than three hours.
5. The word is in one small file, but Docker installs all libraries again each time.
6. The result is always correct, so no tool tells her that two lines stand in the wrong order.
7. A Dockerfile is the list of steps that packs your app, and its order decides the time.
8. In this video, you write a Dockerfile, find the slow step, and put the steps in the right order.

### 2. Ines looks for the slow step

**Picture:** Ines and her laptop at the left, the terminal at the right, folder nailbox. At "libraries" in sentence 2 three small packets with the names pillow, reportlab, stripe, and in sentence 3 their jobs: photos, invoices, payments. At "builds" the end of the output of the first build comes: the four numbered lines [1/4] to [4/4], each with its time at the right edge. At "copy" in sentence 5 the line COPY is marked, at "install" in sentence 6 the line RUN pip install is marked in red. In sentence 7 the bar of this line grows: a long list of packets for the large shop, "Example: more than 10 minutes".

1. Ines works on Nailbox, a small online shop for tools.
2. To find the reason, she makes a small copy of the shop, with only three libraries.
3. A library is finished code of other people: here for photos, for invoices and for payments.
4. She builds the small copy, and reads the output. Each line has its time at the end.
5. The step that copies her files takes less than one second.
6. The step with pip install takes more than ten seconds. This is most of the time.
7. Her real shop has many more libraries, so there this one step takes more than ten minutes.

### 3. The shirt at the bottom

**Picture:** A bedroom in soft 3D: a bed with an open suitcase, Ines beside it. In sentence 2 a shirt goes into the suitcase first, then the shoes, then a heavy jacket on top. In sentence 3 the shirt at the bottom gets light. Sentence 4: the jacket goes out onto the bed, then the shoes, then the shirt. Sentence 5: all goes in again, one after the other.

1. The same thing can go wrong with a suitcase.
2. On a trip, Ines puts her shirts in first, then the shoes, and a heavy jacket on top.
3. In the morning she needs a clean shirt, and the shirts are at the bottom.
4. So the jacket goes out, the shoes go out, and then she gets the shirt.
5. Then she puts the shoes and the jacket in again. She does this each morning.

### 4. The shirt on top

**Picture:** The same bed and suitcase. In sentence 1 the suitcase is empty and she starts again. Sentence 2: jacket and shoes go in first. Sentence 3: the shirts go on top. Sentence 4: one shirt goes out and a different one goes in, and the things below do not move, with a green tick. At the end the two suitcases stand beside each other: the same things, two orders.

1. So one morning, she changes the order.
2. The jacket and the shoes go in first, because she does not need them each day.
3. The shirts go on top.
4. Now she takes a clean shirt in seconds, and all things below stay in their place.
5. The same things are in the suitcase. Only the order is different.

### 5. What is a Dockerfile?

**Picture:** An editor with an empty file, name Dockerfile. In sentence 3 six lines come, only their first words are bright: FROM, WORKDIR, COPY, RUN, CMD. In sentence 4 a mark goes from the top line to the bottom line. In sentence 5 at the right one box: the image. In sentence 6 the box opens: flat layers, one on the other, one for each step that changes files. In sentence 7 the stack gets the name image.

1. The build of Ines works like this suitcase. One step stands on the other.
2. The steps are in a text file. Its name is Dockerfile, with nothing after it.
3. Each line starts with one word in capital letters. This word names the job.
4. Docker reads the lines from top to bottom, and does one step after the other.
5. The result is an image: a packed file with the app and all that it needs.
6. Each step that changes files adds a layer: only the files that are new or different.
7. So an image is a stack of layers, and each layer stands on the ones below.

### 6. FROM and WORKDIR

**Picture:** The editor at the left, the stack of layers at the right. This is the picture of steps 6 to 9: each line in the editor gets its layer in the stack. Line 1 comes: FROM python:3.13-slim. The base layer comes in the stack, with the known sign of Python and the word Linux. Then line 2: WORKDIR /app. A folder with the name /app comes in the stack.

1. Ines writes her first Dockerfile. The first line is FROM.
2. FROM takes a finished image as the base, so she does not start from zero.
3. Her base has a small Linux system, and Python three thirteen.
4. The second line is WORKDIR. It makes a folder in the image: slash app.
5. All lines after it use this folder.

### 7. COPY brings files in

**Picture:** The same picture. At the left under the editor the folder of Ines with app.py, page.html and requirements.txt. Line 3 comes: COPY . . In sentence 4 the first dot gets a line to her folder, the second dot a line to /app in the image. The files go from the folder into a new layer. In sentence 5 the layer goes away for a moment: the stack has Python, and no shop.

1. The base knows nothing about Nailbox. Her files must go into the image.
2. The line COPY brings files from her folder into the image.
3. It says two things: what to take, and where to put it.
4. The first dot means her full folder. The second dot means the folder slash app.
5. Without this line, the image has Python, but it has no shop.

### 8. RUN starts a command

**Picture:** The same picture. The file requirements.txt opens: three lines, pillow, reportlab, stripe. Line 4 comes: RUN pip install -r requirements.txt. In sentence 4 three packets come from the store of Python (PyPI) into the image, and in sentence 5 they become one large layer: 83 MB. In sentence 6 the clock "build" is bright, and the clock "start" is dark.

1. The shop also needs its three libraries. A small text file has their names.
2. The line RUN starts a command during the build.
3. Here the command is pip install. pip is the tool that gets libraries for Python.
4. It reads the list, and downloads and installs each library.
5. The result is a new layer in the image, and it is a large one: eighty-three megabytes.
6. So RUN does its work one time, at the build, and not at each start of the shop.

### 9. CMD waits for the start

**Picture:** The same picture. The last line comes: CMD ["python", "app.py"]. In the stack no new layer comes: only a small label on the stack with the words python app.py. In sentence 4 a shipping container starts from the stack, and the label goes into it and gets bright: python app.py. At the end two columns: RUN = at the build, CMD = at the start.

1. The last line is CMD. At the build, it starts nothing.
2. It only writes down a command for later: python app dot p y.
3. This command runs when a container starts.
4. A container is one running copy of the image, so each container starts the shop in the same way.
5. In short: RUN is for the build, and CMD is for the start.

### 10. What is the build context?

**Picture:** The terminal, folder nailbox. typed: docker build -t nailbox:1.0 . In sentence 2 the part -t nailbox:1.0 is marked, in sentence 3 the dot at the end, large. In sentence 4 a frame closes around her folder with its files, with the name build context. In sentence 5 a file outside of the frame: an arrow from COPY goes to it and stops at the frame, red cross.

1. All lines are there, so Ines can start the build. The command is docker build.
2. The option minus t gives the image a name and a version: Nailbox, one dot zero.
3. At the end of the command stands one dot. It is small, and it is necessary.
4. This dot names the build context: the folder from which Docker can take files.
5. A file outside of this folder does not exist for the build, so COPY cannot take it.

### 11. The first build

**Picture:** The terminal with the end of the real output, only the four numbered lines and the line naming. At the right the stack grows with each line. Then docker run and curl localhost:8000, and the answer <h1>Tools for yuor home</h1>. At "wrong" the word yuor gets a red mark. Beside it the page in a browser window, with the same word.

1. Docker does the four steps, from top to bottom.
2. Less than twenty seconds later, the image is ready.
3. Ines starts a container from it, and asks for the start page.
4. The shop answers, and now she sees the fault: in the word your, two letters are wrong.
5. This is the word that she must correct.

### 12. What is the build cache?

**Picture:** The stack of layers at the left, a shelf at the right with the name build cache: for each layer a copy goes there in sentence 1. In sentence 3 a mark goes from layer to layer, from the bottom, with the question "new?". In sentence 4 two small cards: COPY = content of the files, RUN = text of the command. In sentence 6 the terminal: the same docker build, and three lines with CACHED in green, total 0.3s. In sentence 7 one layer turns red, and then all layers above it.

1. First she builds one more time, with no change. Docker kept the result of each step.
2. This store is the build cache.
3. At each step, from top to bottom, Docker asks: is something new here?
4. For COPY it compares the content of the files. For RUN it compares the text of the line.
5. When nothing is new, Docker takes the stored result. The output says: cached.
6. So this build needs less than one second.
7. But when one step is new, Docker does this step again, and all steps after it.

### 13. Why do the later steps run again?

**Picture:** A very small example with two steps, the first one at the top as in the Dockerfile. Step 1 copies a paper with three words: hammer, saw, drill. Step 2 counts the words and writes 3. Sentence 3: a fourth word, lamp, comes on the paper, and step 1 is new. 4: step 2 has the same line. 5: the old result says 3, the paper has 4 words, red. 6: an arrow from the paper to step 2: it reads this file. 7: Docker looks only at the line of the command. 8: step 2 runs again and writes 4, green. 9: always correct, and sometimes slow.

1. Why the later steps too? Their lines are the same. Look at a very small example.
2. Step one copies a file with three words. Step two counts the words, and writes: three.
3. Now the file gets one more word. So step one is new, and Docker does it again.
4. The line of step two is still the same: count the words. Can Docker take the old result?
5. No. The old result says three, and now the file has four words.
6. A later step can read the files of an earlier step. So its old result can be wrong.
7. And Docker does not know which files a command reads. It sees only the text of the line.
8. So it takes the safe way: after a new step, it does all later steps again.
9. This is always correct. But it can do much work that nobody needs.

### 14. One word, and all libraries again

**Picture:** The editor with page.html: yuor becomes your. Then the terminal: docker build (the same command), and the four lines. In sentence 2 WORKDIR gets CACHED in green. In sentence 3 the line COPY . . is red. In sentence 4 the line RUN pip install is red, with its time. At the right the stack: the layer of the files is red, and the layer of the libraries above it turns red. In sentence 6 a small picture of the suitcase is not there: only the stack.

1. Now Ines corrects the word in the file page dot h t m l, and builds again.
2. Docker compares. The base and the folder are not new.
3. COPY takes all her files, and one of them is new. So this step runs again.
4. The install comes after it, so pip gets all three libraries again, for more than ten seconds.
5. The list of libraries is the same. But a step below the install is new, and this is enough.
6. This is the fault. Her page lies below the libraries, as the shirts lay below the jacket.

### 15. She turns the order

**Picture:** The editor with the Dockerfile. At "list" in sentence 2 a new line comes under WORKDIR: COPY requirements.txt . In sentence 3 RUN pip install stands under it. In sentence 4 the line COPY . . moves down, under RUN. At the right the stack changes in the same way: list, libraries, and the files of the shop on top. In sentence 6 a scale beside the stack: below "changes rarely", on top "changes often".

1. So she changes the order of the lines.
2. First, she copies only one file: the list of the libraries.
3. Then RUN installs the libraries from this list.
4. And only after that, COPY brings in all other files, with the code and the page.
5. This is one more line, and the result is the same shop.
6. The rule is short: what changes often comes last.

### 16. The first build stays slow

**Picture:** The terminal: docker build, and the five numbered lines. The line [4/5] RUN pip install has its time in sand, not in red: it is expected. At the right the stack: list, libraries and files are all new (blue). In sentence 4 the shelf build cache gets the new layers.

1. She builds, and the install runs again, for more than ten seconds.
2. Is the new order wrong? No.
3. The copy of the list is a new step, so all steps after it must run one time.
4. Now their results are in the cache.
5. Only the second build shows if the order is good.

### 17. The same change, in seconds

**Picture:** The editor: Tools becomes Good tools in page.html. The terminal: docker build, typed. The lines come: CACHED [2/5], CACHED [3/5], CACHED [4/5] in green, each at its sentence, then [5/5] COPY . . in blue. At the right the stack: three layers green, only the top layer is new. In sentence 5 two bars: before (13.8 s), now (1.1 s). In sentence 6 the two bars of the large shop, with the note Example.

1. Now the test. She changes a word again: good tools for your home.
2. The list of libraries is the same, so this step is cached.
3. The install comes after it, and its text is the same. It is cached too.
4. Only the last step is new: the copy of her files.
5. The full build takes about one second.
6. In her real shop, the large install also does not run. So eleven minutes become some seconds.

### 18. When the install must run

**Picture:** The editor with requirements.txt: a fourth line comes, qrcode==8.3.1. The terminal: docker build, WORKDIR is CACHED, the line COPY requirements.txt is new, and RUN pip install runs, with its time. At the right the stack: the layer of the list is new, so libraries and files above it are new too. The colour is blue, not red: this is correct.

1. Can Docker use an old install by mistake? Not when the list changes.
2. Ines wants a new library, qrcode. It draws square codes that a phone can read.
3. She writes it into the list, and builds.
4. The list is new, so the install runs again, and the new library goes in.
5. This wait is correct. And it comes a few times in a month, not twenty times each day.

### 19. What must stay out

**Picture:** The terminal: docker run --rm nailbox:1.0 ls -A, and its list. In sentence 3 .git and .venv are marked in sand, in sentence 4 .env in red, and beside it its content: DB_PASSWORD=example. Then the editor with the new file .dockerignore: three lines. In sentence 6 the frame of the build context: the three things stand outside of it now. The terminal: docker build -t nailbox:1.1 . and then ls -A again: the three names are gone, green.

1. One line can still do harm. The last COPY takes her full folder.
2. Ines lists the files in the image, and three of them do not belong there.
3. Dot git is the history of her code, and dot venv has the libraries of her laptop.
4. But dot env has the password of her database. Each person who gets the image can read it.
5. So she writes a file with these three names: dot dockerignore.
6. Docker keeps them out of the build context, so COPY cannot take them.
7. She builds version one dot one, and the three are gone. The build is faster too.

### 20. The correct word is on the page

**Picture:** The terminal: docker rm -f nailbox, typed: docker run -d --name nailbox -p 8000:8000 nailbox:1.1, then curl localhost:8000 and the answer <h1>Good tools for your home</h1>, green. Beside it the browser window with the page. The container has the name nailbox and the version 1.1.

1. Now Ines removes the old container, and starts one from version one dot one.
2. She opens the start page: good tools for your home.
3. Each word is correct, and no password is in the image.
4. From the change to the new page, she needs some seconds.

### 21. Do you need a Dockerfile?

**Picture:** Two questions from top to bottom, and at the right what to use for each one: the known sign of Redis with "finished image", then the sign of Nailbox with "Dockerfile". At sentence 6 three small places: the main folder of a project, a code review, a pipeline.

1. Do you need a Dockerfile for each program? Ask two questions.
2. Do you want a program that is finished, for example the database Redis?
3. Then take its finished image, and write no Dockerfile.
4. Is it your own app, or a program with your own files in it?
5. Then write a Dockerfile, and keep it in Git beside the code.
6. You meet it in the main folder of a project, in code reviews, and in each build pipeline.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep each build fast and safe.
2. Copy the list of libraries first and the code last, because the code changes each day.
3. Write exact versions into the list, because a cached install does not look for new ones.
4. Write dot dockerignore on the first day, because COPY takes all that it finds.
5. Do not put a password into an image, because each person with the image can read it.
6. Do not turn the cache off for a slow build, because then each step runs each time.
7. And do not just accept a slow build. Read the output, and find the slow line.

### 23. Twenty changes, and your turn

**Picture:** Ines at her desk, relaxed, with the tower of the opening beside her: the libraries below in green, the files on top. A counter goes from 1 to 20, and the top block changes each time, and nothing below moves. At sentence 4 the claim, large. At sentence 5 the terminal with docker build, then a changed word, then docker build again. At sentence 6 the lines with CACHED get a count: 1, 2, 3.

1. Look at the day of Ines one more time.
2. She changes one word, twenty times, and each time she waits only some seconds.
3. She did not buy a faster computer. She changed the order of the steps.
4. Docker makes a changed step again, and all steps after it. So copy what changes often last.
5. Now take your own app. Build it, change one word, and build it again.
6. In the second output, count the lines that say cached. Is the install one of them?
