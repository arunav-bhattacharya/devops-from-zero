# Your first container: storyboard

**Claim:** A container brings its own files and its own Python, so the program finds the same things on each computer.

**The idea:** Nina writes the online shop Nailbox. The new version works on her laptop with Python 3.14, and ends with an error on the server with Python 3.10. A caravan shows the reason one time, in steps 5 and 6: the kitchen travels with the cook, so the kitchen of the place does not matter. After that, the story is only the work of Nina. She runs the one line that failed in two containers, starts a web server with a port, reads its log, stops and removes it. At the end the shop itself runs in a container on the old server.

| Real thing | In the story |
|---|---|
| The program | The cook |
| The files and the Python in the image | The kitchen in the caravan |
| The server | The camp site: it gives a place, water and power |
| The port that you open | The window of the caravan, where you give out the food |

## Where the comparison stops

1. A caravan is a full vehicle, but a container is only a process with walls. It uses the kernel of the server, as all caravans use the same water. Step 8 says this.
2. An image and a registry have no partner on the camp site. Step 9 shows them flat, with the signs that the industry knows.
3. Nina, the busy Saturday and the fifty minutes are an example. The terminal lines come from real runs (redo/brief/runs/d17). The laptop is a Mac with Python 3.14.7. The server is a container of ubuntu:22.04 with the Python 3.10.12 of Ubuntu.
4. The command of step 23 ran in Docker on the laptop, not on a rented server. It is the same command and the same image.
5. An image is made for one kind of processor. The images of this film exist for the processor of the laptop and of the server. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | It works on her laptop |  | 45 s |
| 2 | What is a server? |  | 32 s |
| 3 | The start on the server |  | 27 s |
| 4 | Two computers, two Pythons |  | 33 s |
| 5 | A kitchen that is not yours | Festival kitchen | 23 s |
| 6 | The kitchen travels with the cook | Camp site with a caravan | 28 s |
| 7 | What is a process? |  | 31 s |
| 8 | Who gives a process its files? |  | 53 s |
| 9 | What is a container? |  | 32 s |
| 10 | What is an image? |  | 39 s |
| 11 | The error of the server, on her laptop |  | 34 s |
| 12 | The same line, with the right Python |  | 30 s |
| 13 | What did docker run do? |  | 30 s |
| 14 | A small Linux in the Mac |  | 37 s |
| 15 | A program that stays |  | 32 s |
| 16 | What is a port? |  | 33 s |
| 17 | A page, and its line in the log |  | 31 s |
| 18 | She looks into the container |  | 29 s |
| 19 | She stops the container |  | 36 s |
| 20 | Back again, then gone |  | 28 s |
| 21 | All parts in one picture |  | 30 s |
| 22 | Do you need a container? |  | 34 s |
| 23 | Dos and don’ts |  | 38 s |
| 24 | The Saturday again |  | 39 s |
| 25 | Your turn |  | 29 s |

Total: about 13:52.

### 1. It works on her laptop

**Picture:** Nina in the office with her laptop (nina-office). Her screen is the terminal: python3 -m unittest, the answer OK in green at "green". Then the server: python3 app.py at "starts the new one", and the last line of the error in red at "error": ImportError: cannot import name 'UTC'. The sign "Expected: The shop opens" (green, tick) at "starts" in sentence 2, the sign "Wrong: Closed 50 minutes" (red, cross) at "closed". At "Python" in sentence 5 the panel comes, straight and large: a plug and a socket from two countries. The plug has the label 3.14 (laptop), the socket 3.10 (server). Red is the gap between them. At the title, the plug has its own socket with it, in one box. The box stands on the server, the plug is in, and the lamp is green.

1. On the laptop of Nina, the new version of her online shop starts, and all tests are green.
2. So she stops the old version on the server, and starts the new one.
3. It ends at once with an error, and the shop is closed for fifty minutes, on a busy Saturday.
4. The code is the same on the two computers.
5. But the laptop has Python three fourteen, and the server has Python three ten.
6. The new code uses a name that the older Python does not know.
7. A container is a box for a program, with its own files and its own Python.
8. In this video, you start your first container, open a port, read its log, stop it, and remove it.

### 2. What is a server?

**Picture:** Left the laptop of Nina with the folder nailbox-first and its file app.py. Right a server as a rack, with the words "Ubuntu 22.04" at "Linux". Between them, at "copies", the file app.py moves from the laptop to the server and stays on both. At "customers" three phones come at the right of the server, and a line goes from each phone to the server. At the last sentence, app.py on the server gets the sign of Python under it.

1. Nina is the developer of Nailbox, a small online shop for tools.
2. She writes the code on her laptop. In the evening she closes it, and nobody can reach it.
3. So the shop is on a server: a computer that is always on, and that answers its customers.
4. The server has Ubuntu, a well-known Linux.
5. For each new version, Nina copies the file of the shop to the server.
6. But she copies only her code. The server uses the Python that it already has.

### 3. The start on the server

**Picture:** Two terminals, one above the other. The upper one is the laptop, folder nailbox-first: python3 app.py, then "Nailbox 0.9 on port 8000" in green at "starts". The lower one is the server (bash, folder /srv/nailbox): python3 app.py at "same command", then the four lines of the error, with the last line in red at "last line". At "old version" a small shop sign turns from "closed" (red) to "open" (green), with "50 min" beside it.

1. On her laptop, Nina starts the shop with one command, and it starts.
2. On the server, she stops the old version and gives the same command.
3. This time, Python prints an error and ends.
4. Read the last line first: cannot import name UTC, from datetime.
5. She looks for a fault in her code, and she finds none.
6. After fifty minutes, she starts the old version again, and the shop opens.

### 4. Two computers, two Pythons

**Picture:** The same two terminals beside each other: laptop and server. In each one python3 --version: "Python 3.14.7" on the laptop, "Python 3.10.12" on the server. Below, an editor with one line of app.py: from datetime import UTC, datetime. The word UTC gets a blue mark at "UTC". Under it a line of versions: 3.10, 3.11, 3.12, 3.13, 3.14. At "three eleven" the name UTC appears at 3.11 and all versions after it get a green tick, and 3.10 gets a red cross. At "Ubuntu" two small programs of the server come with a line to Python 3.10.

1. Then Nina asks the two computers for the version of their Python.
2. The laptop says three fourteen, and the server says three ten.
3. One line of the shop takes the name UTC from the date library of Python.
4. This name is there only since Python three eleven.
5. So the line works on the laptop, and no test on the laptop can find the fault.
6. Can she change the Python of the server? Programs of Ubuntu itself use it.
7. And the next server has a different Python again.

### 5. A kitchen that is not yours

**Picture:** Soft 3D: a cook with a recipe in a rented kitchen at a festival. The pot of soup is good, green tick. Then a second kitchen with an old, small oven and other pots. The same recipe is in the hand of the cook, and the soup boils over: red cross at "fails". Then a caravan comes at "caravan", open at the side, with the kitchen of the cook in it.

1. Think of a cook who sells soup at festivals, each month in a different town.
2. At each place, the cook rents a kitchen.
3. One kitchen has a good stove. The next one has an old stove and small pots.
4. The recipe is the same, but the soup fails.
5. So the cook buys a caravan with a kitchen in it.

### 6. The kitchen travels with the cook

**Picture:** The caravan drives to a camp site, and then to a second one. At each one the same picture: the caravan stands, one line for water and one for power go to it, the window opens, and a guest gets a bowl. The labels come one after the other: cook = program, kitchen = files and Python, camp site = server, window = port.

1. Now the kitchen travels with the cook, and the soup is the same in each town.
2. The camp site gives only a place, water and power.
3. It does not matter which stove the camp site has, because the cook does not use it.
4. The guests get their soup through one window.
5. The cook is your program, and the kitchen is its files and its Python.
6. The camp site is the server.

### 7. What is a process?

**Picture:** The server as a large open box. At the bottom a wide bar: "kernel". Above it one shelf of files: Python 3.10, date library. The file app.py lies there, grey. At "start" it becomes a moving tile "python3 app.py" with a small number (a process ID). Two more tiles come at "other processes". Lines go from all tiles to the same shelf of files at "same files".

1. Now the real thing, from the bottom up. A file with code does nothing until you start it.
2. A program that runs now is a process.
3. The kernel starts it. The kernel is the core of the system, and it gives each process its memory.
4. On a server, many processes run beside each other.
5. Normally, all of them see the same files, so they also share one Python.
6. This was the trouble of Nailbox: its process saw the Python of the server.

### 8. Who gives a process its files?

**Picture:** The same server as in step 7: its files at the right, the kernel at the bottom. Two processes at the left: a program of Ubuntu, and Nailbox. Sentence 1: Python 3.10 at the right, and Nailbox needs a newer one. 2: a direct line from Nailbox to the files stops. 3: a question goes down to the kernel, and the kernel gets the file. 4: a card names the processor. 5: Nailbox sees only the answer. 6: a second folder comes, with Python 3.14, and the two processes ask. 7: the two answers come, 3.10 and 3.14. 8: the old Python gets pale for Nailbox. 9: a dashed wall comes around Nailbox and its folder.

1. The server must keep its old Python, and Nailbox needs a new one. Can the two live together?
2. Look at how a process opens a file. It cannot take the file from the disk itself.
3. It must ask the kernel: please open Python. The kernel gets the file, and gives it to the process.
4. The processor makes sure of this. It lets only the kernel use the disk and the network.
5. So a process knows only what the kernel tells it.
6. Now one change. Two processes ask for Python, and the kernel looks in two different folders.
7. The first process gets Python three ten, and the second one gets Python three fourteen.
8. The second one never hears of the old Python. For this process, the old file does not exist.
9. This is a wall around a process: a rule in the kernel that says what the process can see.

### 9. What is a container?

**Picture:** The same box with the same kernel bar. At "walls" a frame closes around one tile (a shipping container, open at the front). In it comes a shelf of its own: Python 3.14, date library, files of a small Linux. At "list" a small list in the container shows one process with the number 1. At "network" a small network sign is in the wall. At "kernel" a line goes from the container to the kernel bar of the server. At the last sentence a second container with Python 3.10 stands beside the first one, and the two have no line to each other.

1. A container is a process with such a rule. The kernel puts these walls around it.
2. In these walls, the process sees only its own files, with its own Python.
3. It has its own list of processes, and its own network.
4. It is not a second computer.
5. It uses the kernel of the server, as caravans use the water of the site.
6. So it is ready in less than one second.
7. And two containers with two different Pythons can run beside each other.

### 10. What is an image?

**Picture:** At the left a large flat package with a lock: the image. It opens at "packed", and one can see the files of a small Linux, Python 3.14 and the libraries. At "many containers" three containers come out of it, and the package stays the same. Below, large: python:3.14-slim. Its parts light up at their words: python, then the colon, then 3.14-slim. At the right, at "registry", a store with many packages and the sign of Docker Hub. Sentence 3: two images side by side: the image of a server has a kernel, the image of a container has none.

1. Where do the files of a container come from? They come from an image.
2. An image is a packed copy of all files that a program needs: a small Linux, Python and libraries.
3. It is not the image of a server. That one is a full disk, and this one has no kernel.
4. The image does not change, and you can start many containers from it.
5. It has a name, then a colon, then a tag. This tag says: three fourteen, in a small form.
6. Images are in a registry: a store on the internet for images.
7. If the name shows no registry, Docker asks Docker Hub.

### 11. The error of the server, on her laptop

**Picture:** The terminal, folder nailbox-first. typed: docker run --rm python:3.10-slim, second line python -c "from datetime import UTC". The parts light up at their words: docker run, the image, the program, --rm. Then the pull lines (short) and the three lines of the error, the last one red. Right of the terminal a container with "Python 3.10" comes, gets a red cross, and goes away at "removes".

1. Now Nina tests the Python of the server, but on her laptop.
2. The command docker run starts a container from an image.
3. After the image comes the program for the container: here, Python with the one line that failed.
4. The option minus minus r m removes the container when its program ends.
5. Docker gets the image from Docker Hub, and Python starts.
6. It is the same error as on the server, and this time no customer sees it.
7. With this one test on Friday, the shop stays open on Saturday.

### 12. The same line, with the right Python

**Picture:** The terminal goes on. The new command is the old one with 3.14-slim. At "digit" the 4 gets a blue mark. Then the pull lines (short), and then only the prompt, with a green tick at "good news". Right two containers beside each other: Python 3.10 with a red cross, Python 3.14 with a green tick. At "installed" the laptop, with no new Python on it.

1. She changes one digit of the command, and the image is Python three fourteen.
2. Docker does not find this image on the laptop, so it gets it first.
3. Then the prompt comes back with no text. Here, this is good news: the line works.
4. The laptop now has two Pythons in two images, and they do not touch each other.
5. And Nina installed nothing on her laptop.
6. The same image on the server gives her the same Python there.

### 13. What did docker run do?

**Picture:** Three large stations from left to right, each at its word: 1 the image comes from the registry to the laptop (a package moves), 2 a container comes out of the package, 3 the program in it starts (a tile gets light). At "ends" the tile goes dark and the container goes dark with it. At "second time" the package is there already and station 1 gets a tick: "3.3 s" for the first run, "0.4 s" for the next one.

1. One command did three jobs.
2. First, it looked for the image, and got it from the registry.
3. Second, it made a container from this image.
4. Third, it started the program in the container.
5. And when this program ends, the container ends too. This is the most important rule today.
6. The second time is faster, because the image is already on the laptop.
7. Nina measured it: three seconds the first time, and less than one second after that.

### 14. A small Linux in the Mac

**Picture:** The laptop of Nina, open like a doll house. In it a smaller box comes at "virtual machine": "small Linux", with its own kernel bar. The containers stand in this box. The terminal: uname -s, "Darwin"; docker run --rm python:3.14-slim uname -s, "Linux". At "server" the rack comes at the right: the containers stand directly on its kernel bar, with no box between them. Sentence 4: the small Linux shows its processor, its disk and its kernel, all played by a program.

1. One question stays. A container uses the kernel of Linux, and a Mac has a different kernel.
2. So Docker Desktop, the Docker app for the Mac, starts a small Linux in the background.
3. It is a virtual machine: a computer that is made of software.
4. A program on the Mac plays a computer, with its own processor, its own disk and its own kernel.
5. The command uname prints the name of the kernel. On the Mac, it says Darwin.
6. In a container, the same command says Linux.
7. The server has Linux already, so it does not need this machine.

### 15. A program that stays

**Picture:** The terminal is new. typed: docker run -d --name web, second line -p 8080:80 nginx:1.28. At "minus d" and "name" these parts light up, -p stays grey. An ID comes. Then docker ps, with the columns IMAGE, STATUS, PORTS and NAMES: nginx:1.28, Up 1 second, web. Right a container with the sign of nginx comes, with the name web, and it stays light.

1. The next part of the shop is a web server: a program that sends pages to browsers.
2. Nina takes nginx, and she does not have to install it.
3. A web server must not end, so it runs in the background. The option minus d does this.
4. The option minus minus name gives the container a name: web.
5. Docker prints a long number, the ID of the container, and the terminal is free again.
6. The command docker ps lists the containers that run now, and web is there.

### 16. What is a port?

**Picture:** Left the laptop, right the container web with a wall. In the container nginx waits behind a small door with the number 80. At "reach" a request from the laptop stops at the wall: red. At "minus p" the text 8080:80 stands large in the middle, the left half in the colour of the laptop, the right half in the colour of the container. A door 8080 opens at the laptop, and a pipe joins it with door 80. At the last sentence the request goes through: green.

1. A port is a number at which a program waits for requests.
2. In its container, nginx waits at port eighty.
3. But the container has its own network, so the laptop cannot reach this port.
4. The option minus p opens a way through the wall. It is the window of the caravan.
5. The left number is the port of the laptop, and the right number is the port in the container.
6. So a request to port eight thousand and eighty of the laptop goes to port eighty of nginx.

### 17. A page, and its line in the log

**Picture:** The same picture, smaller, at the right: laptop, pipe, container web. The terminal at the left: curl localhost:8080, and the line <h1>Welcome to nginx!</h1> (the page is longer: show only its title). A dot goes through the pipe and comes back at "page". Then typed: docker logs --tail 1 web, and the line GET / 200. "GET /" lights up at "page", 200 in green at "two hundred".

1. Nina asks for the page with the command curl, at port eight thousand and eighty.
2. The request goes through the wall, and the answer comes back: welcome to nginx.
3. What did nginx see? A program in the background has no window for its text.
4. Docker keeps each line that it prints. These lines are the log of the container.
5. With the command docker logs, she reads the last line.
6. It shows her request, and the status two hundred: all went well.

### 18. She looks into the container

**Picture:** The terminal: docker exec web grep PRETTY /etc/os-release, then PRETTY_NAME="Debian GNU/Linux 13 (trixie)". Right the container web, open at the side: a small second tile "grep" comes in at "second program", reads a file, and goes away. nginx, tile number 1, stays. At "Mac" the laptop with the word macOS stands beside it. At the last sentence a new container web without the change: a hand-made repair is gone, red cross.

1. Now she wants to look behind the wall.
2. The command docker exec starts a second program in a container that already runs.
3. She asks for the name of the system in there, and the answer is Debian.
4. Debian is a Linux. Nina has a Mac, and she never installed Debian.
5. These files came with the image of nginx.
6. Look with docker exec, but do not repair with it. The next container does not have your repair.

### 19. She stops the container

**Picture:** The terminal. typed: docker stop web, then "web". A paper "please end" goes to nginx; nginx puts its work down and goes dark. Then docker ps with only the head line, then docker ps -a with the line web, Exited (0). The 0 gets a green mark at "zero". Beside it, at "error", the last red line of step 10 comes small, with "exit code 1". Its container is not in the list, because --rm removed it.

1. Her test is over, so she stops the container with docker stop.
2. Docker does not pull a plug. It asks the program to end, and nginx finishes its work.
3. If a program does not end, Docker ends it by force after ten seconds.
4. Now docker ps shows nothing. But with minus a, it shows all containers, also the stopped ones.
5. Web is still there, with the status exited, zero.
6. This is the exit code: the number that a program gives back at its end. Zero means good.
7. The Python with the error gave back a one.

### 20. Back again, then gone

**Picture:** The terminal: docker start web, "web". The dark container gets light again: it is the same one. Then docker stop web and docker rm web. The container falls into a bin at "removes". The image nginx:1.28 stays on its shelf, with a green mark at "image stays". At the last sentence a new container comes out of the image, empty and clean.

1. A stopped container is not lost. The command docker start brings the same one back.
2. It has its old files and its old log.
3. To throw it away, she stops it again, and then she removes it with docker rm.
4. Now the container, its log and all files that it wrote are gone.
5. But the image stays on the laptop.
6. So a new container is only one docker run away, and it starts clean.

### 21. All parts in one picture

**Picture:** One map with three fields from left to right. Ask: the docker command on the laptop. Store: the registry, and below it the images on the computer. Run: Docker Engine, the container, the port. Each part comes at its word. Then one trip in order: command, Docker Engine, registry, image, container, port. At the end all parts stand there, in one calm colour, with the trip as a thin blue line.

1. Now all parts in one picture. It has three fields: ask, store and run.
2. You ask with the docker command.
3. Docker Engine gets the request. This is the program in the background that does the work.
4. If the image is missing, the engine gets it from the registry, and stores it on your computer.
5. From the image, it makes a container, and starts the program in it.
6. And the port is the way in, for you and for your customers.

### 22. Do you need a container?

**Picture:** Three questions from top to bottom, and at the right of each one what to use: a folder with .venv (tick), a container (tick), a virtual machine or a different system (tick). Each line comes at its question.

1. Do you need a container for each program? Ask three questions.
2. Is it a small script that only you use?
3. Then a virtual environment on your own computer is enough. It keeps the libraries of one project.
4. Does the program run on a second computer, or does a second person start it?
5. Then use a container, because Python and all its files come with it.
6. Does it need a different kernel, or a window with buttons, such as a desktop app?
7. Then a container is the wrong tool.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules help you from the first day.
2. Write a version after the image name, because without it you can get a different one tomorrow.
3. Give a container a name if it stays, because a name is easier than a long ID.
4. Use minus minus r m for a short test, because old containers fill your list.
5. Do not keep important files in a container, because docker rm deletes them.
6. Do not repair a container by hand, because the next one does not have the repair.
7. And do not open a port that nobody needs, because other computers can reach it too.

### 24. The Saturday again

**Picture:** Nina, and beside her the server as a rack. At "docker" the sign of Docker comes on the server. Python 3.10 is grey there, and nothing uses it. The terminal of the server (bash, folder /srv/nailbox): docker run -d --name nailbox, four lines, then curl localhost:8000 and "Nailbox 0.9 is open. Time: 06:23 UTC" in green. At "folder" the option -v lights up, and a line joins the folder of the server with the container. The container has Python 3.14 in it. At "Python of the server" the plug of the opening is in its own socket. The shop sign: open, 0 minutes closed.

1. Look at that Saturday one more time, now with a container.
2. The server now has Docker. It still has Python three ten, and nobody has to change it.
3. Nina starts the shop in a container with Python three fourteen.
4. The option minus v shows the folder of the shop to the container.
5. Later, the code goes into an image too.
6. She asks for the page, and the answer is: Nailbox is open.
7. It runs with Python three fourteen, and not with the Python of the server.
8. A container brings its own files, so the program finds the same things on each computer.

### 25. Your turn

**Picture:** The terminal with one command, in three pictures at its sentence: docker run --rm python:3.13-slim python --version, then "Python 3.13.18". Then docker ps -a with only the head line: nothing stays. At the end the claim, large, with the green box of the opening: the plug in its own socket.

1. Now start one container of your own.
2. Take a version of Python that you do not have, for example three thirteen.
3. The command docker run, with minus minus r m, asks it for its version.
4. After the answer, docker ps minus a shows that nothing stays behind.
5. Then take one line of your own code, and test it with the Python of your server.
6. If it fails, it fails on your desk, and not on a Saturday.
