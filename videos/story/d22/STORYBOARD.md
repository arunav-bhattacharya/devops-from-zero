# An image that is ready for the world: storyboard

**Claim:** All that ever went into a layer goes out with the image. So bring in only what the app needs.

**The idea:** A stranger finds the token of the company in the public image of Helen, although her build deletes the file. A restaurant shows the cure one time, in steps 7 and 8: the kitchen stays in the kitchen, and only the plate goes out. After that, the story is only the work of Helen: she opens the layers, brings the token in with a secret mount, builds in two stages, takes a normal user, scans, builds for two processors, and opens the layers one last time.

| Real thing | In the story |
|---|---|
| The build stage | The kitchen |
| The tools of the build | The pans and the knives |
| The token | The secret recipe |
| The final stage | The plate |
| The scan | The look at the plate before it goes out |

## Where the comparison stops

1. A guest can never see the kitchen from the plate. In an image with one stage, everybody can: each layer is still there. Step 8 says it.
2. A cook looks at the plate and sees all of it. A scan finds only faults that somebody reported, and secrets of a known form. Step 16 says it.
3. The secret mount and the platform have no partner in the restaurant. Steps 10, 18 and 19 show them flat.
4. The token nbx-practice-4711, the three months, the review and the address packages.nailbox.example are examples of the story. In the lab (labs/nailbox-release), the private store is a small container on the laptop, with the address host.docker.internal:8022. All other lines in the terminal come from runs (redo/brief/runs/d22).
5. The error of step 18 comes from the opposite case: an image for amd64 on a Mac with arm64. The text is the same. Above it, Docker prints a warning with the two platforms, and the film leaves it out.
6. The numbers of the scan are from the day of the test. They change each day.
7. The sizes of step 14 come from a new installation of Docker. An older one, which does not count the packed layers, says 154 MB and 149 MB.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A stranger has the token |  | 44 s |
| 2 | First, a new token |  | 37 s |
| 3 | How the token came in |  | 27 s |
| 4 | The container shows nothing |  | 22 s |
| 5 | She opens the image |  | 34 s |
| 6 | A delete only hides |  | 30 s |
| 7 | The kitchen of a restaurant | Restaurant | 23 s |
| 8 | Only the plate goes out | Restaurant | 29 s |
| 9 | Why ARG does not help |  | 39 s |
| 10 | What is a secret mount? |  | 31 s |
| 11 | The token comes in, and nothing stays |  | 29 s |
| 12 | What is a build stage? |  | 32 s |
| 13 | One folder goes over |  | 31 s |
| 14 | What did the image lose? |  | 38 s |
| 15 | What is a normal user? |  | 31 s |
| 16 | What is a scan? |  | 38 s |
| 17 | She reads the result |  | 32 s |
| 18 | What is a platform? |  | 35 s |
| 19 | One name for two processors |  | 30 s |
| 20 | The last look, as a stranger |  | 25 s |
| 21 | When is one stage enough? |  | 32 s |
| 22 | Dos and don’ts |  | 36 s |
| 23 | Now he finds only the app |  | 31 s |

Total: about 12:15.

### 1. A stranger has the token

**Picture:** Helen at her kitchen table in the evening, with an open laptop, and beside her the large window of a mail app. At "writes" in sentence 1 the mail comes: From: a stranger, Subject: Is this yours?, and the text "I found this in your public image: nbx-practice-4711". The sign "Expected: The file is deleted" (green, tick) at "deletes" in sentence 4, the sign "Wrong: The token is inside" (red, cross) at "keeps" in sentence 5. At "stack" in sentence 5 the panel comes: the X-ray picture of a suitcase, seen from the side, with a large label "nailbox:1.1". From the outside only the app is seen. In the X-ray picture flat layers lie one on the other, and between two of them lies a key. At "hid" in sentence 6 the key turns red. At the title the same X-ray picture has only three things in it: the app, its libraries, and Linux with Python, in green. The key lies outside, beside the suitcase.

1. A stranger writes to Helen, and he sends her the secret token of her company.
2. He found it in her image, and this image is public.
3. With this token, each person can read the private code of the company.
4. Helen is sure that this cannot be, because her build deletes the file with the token.
5. But an image is a stack of layers, and it keeps the files of each earlier step.
6. The delete only hid the file, so in three months nobody saw it.
7. An image that is ready for the world has only the things that the app needs.
8. In this video, you keep secrets out, build in two stages, and check an image before you share it.

### 2. First, a new token

**Picture:** At the left the shop Nailbox, a container with its sign. In sentence 2 a small packet with the name nailbox-prices goes into it. In sentence 3 the packet comes from a store with a counter and a closed door, name: private package store, packages.nailbox.example. In sentence 4 a key card with the text nbx-practice-4711 opens the door. In sentence 5 the card gets a red cross, and the terminal shows curl with the old token and the answer wrong token. A new card comes in green: nbx-practice-4712. In sentence 6 the image goes into the bin at the public registry, and three copies of it stay on three laptops of other people. In sentence 7 the old card in the hands of the three people is grey, and the door stays closed.

1. Helen is an engineer at Nailbox, an online shop for tools.
2. The shop uses a library that only this company has. It has the rules for the prices.
3. The library comes from a private package store.
4. The store opens only with a token: a secret text that a program shows in place of a password.
5. First, Helen makes the old token invalid, and tests it. The store says: wrong token.
6. She also deletes the public image. But other people have copies, and she cannot delete those.
7. So the new token is the real help. Now she looks for the reason.

### 3. How the token came in

**Picture:** The editor with the Dockerfile of nailbox:1.1, eight lines. In sentence 1 the line RUN pip install is bright. In sentence 2 a small second editor comes, pip.conf, with two lines: [global] and index-url = https://build:nbx-practice-4711@packages.nailbox.example/simple/. The token in it is marked. In sentence 3 the line COPY pip.conf /etc/pip.conf is marked, in sentence 4 the line RUN pip install, in sentence 5 the line RUN rm /etc/pip.conf. In sentence 6 a small page of a review with a green tick.

1. She opens the Dockerfile. In the build, the tool pip installs the libraries.
2. pip reads the address of the store and the token from a small file: pip dot conf.
3. So the first COPY brings this file into the image.
4. Then pip installs the private library.
5. And the next line deletes the file, because the app does not need it.
6. It looks clean. In the code review, everybody said yes.

### 4. The container shows nothing

**Picture:** The terminal, folder nailbox: docker run --rm nailbox:1.1 cat /etc/pip.conf and the answer cat: /etc/pip.conf: No such file or directory. Beside it the container with its open wall: only the app and the libraries, and at the place /etc an empty spot. In sentence 4 a green tick at the container. In sentence 5 the image, a closed stack of layers, moves in beside the container, and a magnifying glass goes to it.

1. Helen starts a container from the old image, Nailbox one dot one, and asks for the file.
2. The answer is: no such file.
3. She sees the app and its libraries, and no token.
4. So each look into a container says that all is well.
5. But the stranger did not start a container. He opened the image.

### 5. She opens the image

**Picture:** At the left the image as a stack of ten thin layers, at the right the terminal. In sentence 1 the stack goes into a file image.tar. In sentence 2 the layers move apart, each one is a small box with files. In sentence 3 the terminal: ./open-layers.sh nailbox:1.1 pip.conf, and a light goes through the layers from 1 to 10. In sentence 4 the output layer 6: etc/pip.conf comes, and layer 6 turns red. In sentence 5 the terminal: tar -xOf layers/6.tar etc/pip.conf, and the output with the line index-url. The token nbx-practice-4711 in it is red. The second line of the script output (layer 9) comes only in the next step. Sentence 3: a card says what an archive is.

1. Helen now does the same. The command docker save writes the full image into one file.
2. In this file, each layer is a small archive with its own files.
3. An archive is one file with many files in it. The tool tar opens it.
4. A short script saves the image, opens all ten layers, and looks for pip dot conf.
5. Layer six has the file.
6. She prints this file from the layer, and she can read the token.
7. She needed no password. Each person with the image can do this.

### 6. A delete only hides

**Picture:** One big picture: the stack of ten layers from the side, the lowest at the bottom, and only 6, 8 and 9 have names: 6 COPY pip.conf, 8 pip install, 9 RUN rm. In sentence 2 the file goes into layer 6. In sentence 3 layer 9 comes on top, and layer 6 does not move. In sentence 4 a small paper with the text "hidden: pip.conf" lies in layer 9, and the output of the script comes: layer 9: etc/.wh.pip.conf. In sentence 5 an eye looks from above onto the stack, and the paper covers the file. In sentence 6 the full stack goes to the right, to the registry, with the red file in layer 6. In sentence 7 the rule, large.

1. Each step of the build can make a layer, and a finished layer never changes.
2. COPY made layer six, with the file in it.
3. The delete made layer nine. It cannot change layer six.
4. It only adds a mark that says: hide this file.
5. A container shows the layers from above, so there the file is hidden.
6. But the image goes out with all ten layers.
7. So a secret must never go into a layer.

### 7. The kitchen of a restaurant

**Picture:** A restaurant in soft 3D. At the left the kitchen with a cook, pans on the stove, knives on the wall, and a paper on a hook with the words secret recipe. In sentence 3 the cook reads the paper and works with a pan. In sentence 4 a plate with a meal goes through a small window to the right, to a guest at a table. In sentence 5 the cook looks at the plate at the window, with a green tick, before it goes out.

1. A restaurant has the same problem, and solves it each evening.
2. In the kitchen are pans, knives, and a paper with a secret recipe.
3. The cook needs all of them to make the meal.
4. But the guest gets only the plate with the meal on it.
5. And before the plate goes out, the cook looks at it one more time.

### 8. Only the plate goes out

**Picture:** The same restaurant. In sentence 1 the pans, the knives and the recipe stand on the table of the guest too, and the recipe is red. In sentence 2 they go back into the kitchen, and only the plate stays. In sentence 3 the kitchen gets the label build stage, the plate gets the label final stage. In sentence 4 the look of the cook gets the label scan. In sentence 5 the small window closes. In sentence 6 the 3D scene goes, and the stack of the image with its open layers stands there.

1. Helen sent the guest the full kitchen, and the secret recipe with it.
2. She wants two places: one to build, and one for the result.
3. The kitchen is the build stage, and the plate is the final stage.
4. The last look at the plate is the scan.
5. In one point, an image is different: a guest cannot see the kitchen from the plate.
6. In an image with one stage everybody can, because each layer is still there.

### 9. Why ARG does not help

**Picture:** The editor with a changed Dockerfile: ARG TOKEN is marked in sentence 2, and the line RUN pip install --index-url https://build:$TOKEN@packages.nailbox.example/simple/ under it. Terminal: docker build --build-arg TOKEN=nbx-practice-4712 -t nailbox:arg . In sentence 4 typed: docker history --no-trunc nailbox:arg. In sentence 5 one line of the output: RUN |1 TOKEN=nbx-practice-4712 /bin/sh -c pip install ..., the token is red. In sentence 6 two small cards: VERSION=1.2 with a green tick, TOKEN=... with a red cross. Sentence 7: ENV stands beside ARG, also with a cross for a secret.

1. But the build needs the token. How can it get the token, and leave nothing in the image?
2. Her first idea is ARG: a value that comes in with the build command.
3. This makes no file, so no layer can have it. She tests this on her laptop.
4. Then she reads the history of the image. It has the text of each step.
5. And in the text of the install step is the token.
6. So ARG is good for a version number, and wrong for a secret.
7. The line ENV is no better: it writes a setting into the image, and each container shows it.

### 10. What is a secret mount?

**Picture:** The big picture of the build: at the left the laptop with the file pip.conf, in the middle the build with its steps, at the right the layers of the image. In sentence 2 the file is shown to the step pip install through a small window, with a clock. In sentence 3 pip reads it at the place /etc/pip.conf. At "ends" in sentence 4 the window closes, and the new layer at the right has only libraries, green. In sentence 5 the editor comes: the lines COPY pip.conf and RUN rm go away, red. In sentence 6 the install line gets the option --mount=type=secret,id=pipconf,target=/etc/pip.conf, and its three parts are marked: secret, pipconf, /etc/pip.conf.

1. Docker has its own way for this: the secret mount.
2. Docker lends a file to one step of the build, and only to this step.
3. The step sees the file at the usual place, so pip can read it.
4. When the step ends, the file is gone, and the new layer does not have it.
5. In the Dockerfile, the COPY line and the delete line go away.
6. The install line gets an option: use the secret pipconf, and show it at this place.

### 11. The token comes in, and nothing stays

**Picture:** The terminal, folder nailbox. typed: docker build --secret id=pipconf,src=pip.conf -t nailbox:1.2 . In sentence 2 the two parts id=pipconf and src=pip.conf are marked. In sentence 3 the end of the output: Successfully installed MarkupSafe-3.0.4 jinja2-3.1.4 nailbox-prices-1.4.0, and nailbox-prices is green. In sentence 4 ./open-layers.sh nailbox:1.2 pip.conf, in sentence 5 the answer 8 layers, and no pip.conf, green. Beside it the stack with eight green layers, and the key card lies outside.

1. The build command gets an option too. She gives the secret with minus minus secret.
2. It says: the secret pipconf is the file pip dot conf on my laptop.
3. Docker builds Nailbox one dot two, and pip gets the private library. So the token works.
4. Did the image keep it? She opens the layers again.
5. Eight layers, and no pip dot conf.
6. The secret is out. But the image still has more than the app needs.

### 12. What is a build stage?

**Picture:** At the left three things that the app needs: Python, libraries, code, in green, and pip beside them in sand. In sentence 3 the editor comes. In sentence 4 the first four lines: FROM python:3.13-slim AS build, COPY requirements.txt ., RUN --mount=... pip install --target=/libs -r requirements.txt. At the right a first place, name build, with pip and a folder /libs. In sentence 5 the second FROM python:3.13-slim comes under an empty line, and at the right a second, clean place. In sentence 6 the second place gets a frame with the name nailbox:1.2, and the first one stays on the laptop.

1. To run, the app needs Python, its libraries and its code. It does not need pip.
2. pip is a tool for the build, like a pan in the kitchen.
3. A build stage is a part of the Dockerfile that starts with its own FROM.
4. In the first stage, pip puts all libraries into one folder: libs.
5. Then comes a second FROM, and it starts clean. It has nothing from the first stage.
6. Only the last stage becomes the image. The first stage stays on the laptop.

### 13. One folder goes over

**Picture:** The same two places, build at the left and final at the right, and the editor. In sentence 2 the line COPY --from=build /libs /libs comes, and the folder /libs goes from the left to the right. In sentence 3 the line COPY app.py . and the file goes into the right place. In sentence 4 pip and the downloads stay at the left, grey. In sentence 5 a small pip from the base stands in the right place, and the line RUN pip uninstall -y pip comes. In sentence 6 two cards: pip hidden, green tick; token hidden, red cross.

1. But the second stage has only Python now. The libraries are still missing.
2. The line COPY minus minus from takes them out of the first stage: only this one folder.
3. Then comes the code of the shop.
4. All other things stay in the first stage, so nobody must delete them.
5. The base brings a pip of its own, so one more line deletes it.
6. This delete also only hides. For a tool this is good enough, for a secret it is not.

### 14. What did the image lose?

**Picture:** Two containers beside each other, nailbox:1.1 and nailbox:1.2. Terminal: docker run --rm nailbox:1.1 pip --version prints pip 26.2.2, and docker run --rm nailbox:1.2 pip --version prints exec: "pip": executable file not found in $PATH, green tick. In sentence 3 docker images nailbox and two bars: 218 MB and 210 MB, nearly the same length. In sentence 5 a third pair of bars with no number, name: Java, with a compiler: one long, one short. In sentence 6 two lists of parts: with pip and its own libraries, and without them.

1. She builds one dot two again, now with two stages, and compares it with the old image.
2. The old image has pip. In the new one, the command pip does not exist.
3. The old image has two hundred eighteen megabytes, and the new one has two hundred ten.
4. This is only a little less, because this small app needs few tools.
5. A Java app needs a compiler: a large tool that turns the code into orders for the computer.
6. There, two stages save much more.
7. Helen gets something else: fewer parts in the image, so fewer parts that can have a fault.

### 15. What is a normal user?

**Picture:** The terminal, folder nailbox. typed: docker run --rm nailbox:1.2 id, and the answer uid=0(root). Beside it the container with a person sign at the app: root, with a large bunch of keys, sand. In sentence 3 an attacker reaches the app and writes into app.py, red. In sentence 4 the editor: RUN useradd --uid 10001 app and USER 10001. In sentence 5 the same command again: uid=10001(app), green, and the sign at the app has no keys. In sentence 6 docker run --rm nailbox:1.2 sh -c "echo test >> app.py" and the answer Permission denied, green tick.

1. Which user runs the app in the container? The command id tells her.
2. It is root, the user who can do everything.
3. If an attacker gets into the app, he can also change each file in the container.
4. So Helen adds a normal user with the number ten thousand and one, and the line USER.
5. She builds and asks again. Now the app runs with this number.
6. As a test, she tries to change the code in the container. Permission denied.

### 16. What is a scan?

**Picture:** The image as an open box with its parts: one small part, app.py, by Helen, and many parts by other people: Linux, Python, Jinja2, MarkupSafe. In sentence 2 a list with public numbers comes at the right, name: known faults, one line CVE-2025-27516. In sentence 3 a light goes over the parts, and each part is compared with the list. In sentence 4 the sign of trivy. In sentence 5 two cards that the scan does not see: a fault that nobody reported, and the token nbx-practice-4711. Sentence 3: the three letters CVE at the start of each number light up, with their long form.

1. Only a small part of this image is the code of Helen. The other parts come from other people.
2. People find faults in such parts, and each known fault gets a public number.
3. It begins with C V E: common vulnerabilities and exposures. All people use the same number.
4. A scan compares each part of the image with the list of known faults.
5. Helen uses trivy, a free tool. It reads the image, and starts no container.
6. A scan cannot find a fault that nobody reported.
7. It also says nothing about the token in the old image, because it knows only the common kinds.

### 17. She reads the result

**Picture:** The terminal, folder nailbox: trivy image --ignore-unfixed nailbox:1.2, and a small table with three rows: Jinja2, installed 3.1.4, fixed 3.1.5, 3.1.5, 3.1.6. In sentence 3 the last column is marked, 3.1.6 in blue. In sentence 4 the editor with requirements.txt: jinja2==3.1.4 becomes jinja2==3.1.6, then the build, and the same scan: 0, green. In sentence 5 a second counter: 233 for the base, sand and not red, with the note "On the day of the test". In sentence 6 a calendar and a new base image, an arrow to a new build.

1. She scans one dot two. The option ignore unfixed shows only faults that have a repair.
2. Three lines come, and all three are about one library: Jinja2. It writes the page of the shop.
3. The last column has the version with the repair.
4. She writes the new version into her list, builds, and scans again: zero.
5. Without this option, the list has more than two hundred faults in the base.
6. They have no repair yet. So she builds again later, when a new base is ready.

### 18. What is a platform?

**Picture:** At the left the laptop of Helen with a chip arm64, at the right a server rack with a chip amd64. The image goes to the server, and the terminal of the server prints exec /usr/local/bin/python: exec format error, red cross. In sentence 2 a program as a plug with a shape, and two sockets with different shapes. In sentence 3 the names arm64 and amd64 stand at the chips. In sentence 4 the image gets the small label linux/arm64. In sentence 5 the label is marked: system and processor. Sentence 3: the same small order in the two forms, and the wrong processor does not know it.

1. On her Mac, the image runs. On the server it does not start: exec format error.
2. A program is made for one kind of processor, and there are two common kinds.
3. A program is a list of small orders, and each kind of processor knows only its own orders.
4. The Mac of Helen has the kind arm64, and the server has the kind amd64.
5. Docker builds for the computer on which it runs. So this image fits only the Mac.
6. The system and the processor together are the platform, for example Linux with amd64.

### 19. One name for two processors

**Picture:** The terminal, folder nailbox. In sentence 1 docker buildx create --name both, in sentence 2 the build command in four lines, each option comes at its word: --platform linux/amd64,linux/arm64, --secret id=pipconf,src=pip.conf, --push. At the right a small registry on the laptop, name localhost:5001. In sentence 5 two builds side by side, pip install for arm64 with a short bar (2 s) and for amd64 with a long bar (18 s). In sentence 6 in the registry one name nailbox:1.2 with two images under it, and the server and the Mac take each the right one, green.

1. First, Helen makes a builder that can build for both kinds.
2. In the build command, the option platform names the two. The secret comes in as before.
3. The option push sends the result to a registry.
4. This one is a small registry for tests, on her laptop.
5. Docker does all steps two times. For amd64 it needs longer, because the Mac must imitate it.
6. The result is one name with two images, and each computer takes the one that fits.

### 20. The last look, as a stranger

**Picture:** The terminal, folder nailbox: docker pull localhost:5001/nailbox:1.2, then ./open-layers.sh localhost:5001/nailbox:1.2 pip.conf and the answer 9 layers, and no pip.conf, green. Beside it the stack of nine layers, green, with the names Linux and Python, libraries, app. In sentence 4 docker run and curl localhost:8000, and the answer Drill: 89 euros. In sentence 5 the stack goes to a globe, name: public registry.

1. Before the world gets the image, Helen does what the stranger did.
2. She downloads it from the test registry, and opens its layers.
3. Nine layers with Python, the libraries and the app. No pip dot conf.
4. She starts the shop from it, and asks for the page. The drill costs eighty-nine euros.
5. All is well, so now the image goes to the public registry.

### 21. When is one stage enough?

**Picture:** Three questions from top to bottom, each with its answer at the right at its sentence: secret = secret mount, tools = two stages, leaves the laptop = normal user and scan. In sentence 5 all three questions get a grey "no", and one simple Dockerfile with one FROM stands there with a green tick. In sentence 6 two small places: the Dockerfile in a project, and a pipeline.

1. Do you need all of this for each image? Ask three questions.
2. Does the build need a secret? Then use a secret mount, each time.
3. Does the build need tools that the app does not need? Then use two stages.
4. Does the image leave your laptop? Then use a normal user, and scan it.
5. Three times no, for example for a small test? Then one simple stage is enough.
6. You meet these lines in the Dockerfile of many projects, and the scan in their pipelines.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules help you before an image goes out.
2. Open the layers before the first push, because the container does not show all files.
3. Copy files into the last stage by name, so nothing comes in by accident.
4. Scan your old images again, because people find new faults each day.
5. Do not give a secret with COPY, ARG or ENV, because the image keeps it.
6. Do not delete a secret in a later step, because the layer below still has it.
7. And do not only delete an image with a secret. Make the secret invalid first.

### 23. Now he finds only the app

**Picture:** Helen at her kitchen table again, relaxed, with the mail app: her answer "Thank you. Please look again." In sentence 2 the X-ray picture of the suitcase from the opening comes, and a light goes over it. In sentence 3 there are only Python, the libraries and the app in it, green, and the key lies outside. At sentence 4 the claim, large. In sentence 5 the terminal: docker history --no-trunc with the name my-app:1.0. In sentence 6 a light goes from line to line.

1. Helen writes back to the stranger: thank you, please look again.
2. He downloads the new image, and opens each layer.
3. This time, he finds only Python, the libraries and the app.
4. All that ever went into a layer goes out with the image. So bring in only what the app needs.
5. Now take one of your own images. Run docker history with the option no trunc.
6. Read each line. Do you see a token, or a file that a later line deletes?
