# One file for all containers: storyboard

**Claim:** Write in one file what belongs together, and let each part wait until the other one is ready.

**The idea:** Kate shows her shop Nailbox to a customer, and the page does not open. Docker says "started", but the database still reads two million orders, and the app asked only one time. An orchestra shows the cure one time, in steps 4 and 5: one score for all, and a sign from each player. After that, the story is only the work of Kate: five commands by hand become one file, she finds the gap between started and ready, and the same shop with the same data opens after a health check.

| Real thing | In the story |
|---|---|
| The file compose.yaml | The score on the desk |
| The containers | The players |
| docker compose up | The conductor who begins |
| The health check | The sign: I am ready |
| The network of the project | The hall, where all hear each other |

## Where the comparison stops

1. A conductor leads until the last note. Compose only starts the parts, and later Docker Engine alone looks after them.
2. The customer, the demo and the two years of orders are an example. The terminal lines come from real runs on a laptop with the shop of labs/nailbox-compose (redo/brief/runs/d21), with two million orders from a script.
3. The eight seconds are from one run. In other runs on the same shared laptop, Redis needed from 3 to 13 seconds for the same data.
4. The lists of docker compose ps show the columns NAME, SERVICE and STATUS. The real list also has IMAGE, COMMAND, CREATED and PORTS.
5. Many real apps try again at the start. Nailbox asks one time, so that the fault is easy to see.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Started, and not there |  | 43 s |
| 2 | One container has ended |  | 40 s |
| 3 | The log tells the reason |  | 42 s |
| 4 | One score for all players | Orchestra | 31 s |
| 5 | The sign: I am ready | Orchestra | 39 s |
| 6 | Five commands by hand |  | 36 s |
| 7 | How do you write it for a program? |  | 48 s |
| 8 | What is a Compose file? |  | 34 s |
| 9 | What is a service? |  | 43 s |
| 10 | The network comes by itself |  | 30 s |
| 11 | One command starts all |  | 33 s |
| 12 | What does depends_on do? |  | 33 s |
| 13 | The evening before the demo |  | 31 s |
| 14 | Started is not ready |  | 36 s |
| 15 | What is a health check? |  | 31 s |
| 16 | The answer must be PONG |  | 39 s |
| 17 | The app waits for healthy |  | 35 s |
| 18 | First healthy, then the app |  | 30 s |
| 19 | What is a restart policy? |  | 41 s |
| 20 | The app must ask again |  | 34 s |
| 21 | Down, and down with minus v |  | 31 s |
| 22 | All parts in one picture |  | 32 s |
| 23 | When is Compose enough? |  | 35 s |
| 24 | Dos and don’ts |  | 36 s |
| 25 | Ten o'clock again |  | 32 s |

Total: about 14:55.

### 1. Started, and not there

**Picture:** Kate at her high desk in the office, with a large laptop. Beside her the window of the laptop: a video call with one customer, and in it the shared browser: "This site can’t be reached, localhost refused to connect". The sign "Expected: The shop opens" (green, tick) at "customer" in sentence 1, the sign "Wrong: Page not reached" (red, cross) at "finds". At "command" a small terminal: docker compose up -d, Started, Started. At "asked" in sentence 4 the panel comes: a switchboard with five switches in a row: network, volume, database, ready, app. All are on but "ready": its lamp is dark. The switch "app" is red. At "eight" a clock over "ready" turns to 8 s. At the title all five switches are on, from left to right, the lamp over "ready" is green, and the app came last.

1. It is ten o'clock, a customer looks at the screen of Kate, and the browser finds no page.
2. Kate started her shop Nailbox with one command, and Docker answered: started.
3. She stops everything and starts everything again, and the page is still not there.
4. The app asked its database one time, got no good answer, and ended.
5. On all other days, the database was ready in less than a second.
6. For this demo, Kate loaded two years of orders, so now it needs eight seconds.
7. Docker Compose starts all containers from one file, and it can wait until the database is ready.
8. In this video, you write this file, and you make the app wait for the database.

### 2. One container has ended

**Picture:** The terminal, folder nailbox. At the right two shipping containers: web (the app Nailbox) and redis (the sign of Redis), and below redis the volume. typed: docker compose ps -a, at "lists". The list has two rows: redis, Up 1 second; web, Exited (1) Less than a second ago. At "exited" the row of web gets red, and the container web goes dark with a red cross. Redis stays light.

1. Kate asks the customer for five minutes, and opens her terminal.
2. The shop is two containers: the app, and a database with the orders.
3. A container is one running copy of a program, closed in a box of its own.
4. The database is Redis. It keeps the orders in a volume, on the disk outside of its container.
5. The command docker compose ps, with the option minus a, lists the two containers.
6. Redis runs. But the app, with the name web, has exited with code one.
7. Code one means: the app ended with an error.
8. So Docker did start the two containers, but the shop is closed.

### 3. The log tells the reason

**Picture:** The same terminal. typed: docker compose logs web. Two lines: "Nailbox reads the catalogue" and "Nailbox ends, no catalogue: Redis is loading the dataset in memory". The words after the colon get red at "answer". At the right web asks redis one time (one arrow), redis has a bar that fills from the disk, and web goes dark. At "again" in the last part the terminal gets empty, and docker compose up -d comes: redis Running, web Started. Web gets light, and the page opens.

1. Why did the app end? The command docker compose logs web shows its last words.
2. At its start, the app reads the catalogue: the list of all tools in the shop.
3. Then it shows the answer of the database: Redis is loading the dataset in memory.
4. In other words: I am here, but I still read my data from the disk.
5. The app asked one time, got this answer, and ended.
6. When Kate stopped and started everything, Redis had to read everything again.
7. Now Redis is ready. She types docker compose up, and only the app starts.
8. The demo goes on, five minutes late. But the next full start has the same fault.

### 4. One score for all players

**Picture:** A concert hall in soft 3D: a conductor, four players on chairs, and one large score on the desk. At "score" the score gets light. At "begin" the conductor lifts the hand, and notes come from all players at the same time. At the last sentence the score is gone, and the conductor walks from chair to chair.

1. An orchestra has the same problem, and an old way to solve it.
2. Many players must play together, and each one has a different part.
3. A violin plays from the first note, and a trumpet comes in much later.
4. So one score lies on the desk. It says who plays, and what each one plays.
5. The conductor reads it, and all begin from this one score.
6. Without the score, the conductor must go to each player and explain the part, each evening.

### 5. The sign: I am ready

**Picture:** The same hall. One player with a violin still turns the pegs, with a small clock beside. The conductor waits, the hand is down. Then the player nods: a small green sign "ready". The conductor lifts the hand, and the music begins. At "file" the names come: at the score "Compose file", at the players "containers", at the sign "health check".

1. But a player who sits on the chair is not always ready.
2. One player still tunes a violin, and this takes some seconds.
3. If the conductor begins now, this player misses the first notes.
4. Nobody stops the music for one player, so the full evening has a bad start.
5. So the conductor looks at the players, and waits for a small sign: I am ready.
6. Only then does the music begin, and nobody plays alone.
7. The score is the Compose file, and the players are the containers.
8. The sign is the health check, and the file of Kate had no such sign.

### 6. Five commands by hand

**Picture:** A small calendar goes back one month. The terminal, folder nailbox: the five commands, one at each sentence; old lines go away at the top, so that eight lines at most stand there. At the right each command makes its thing: the image nailbox:1.0, the volume nailbox-data, the frame of the network nailbox-net, the container redis in the frame and joined to the volume, the container nailbox in the frame with an open door 8000. At the last sentence a small number 1 to 5 stands at each thing.

1. Go back one month. Kate starts the shop by hand, with five commands.
2. The first one builds the image: the packed app, from which Docker makes a container.
3. The second one makes the volume for the orders.
4. The third one makes a network, so that the two containers can talk.
5. The fourth one starts Redis, with the volume and the network.
6. The fifth one starts the app, with its port and the name of the database.
7. The order is important, and each option is important.
8. And all this is only in the head of Kate.

### 7. How do you write it for a program?

**Picture:** An editor with a very small file, large. Sentence 2: tool: hammer, with the marks name, colon, value. 3: a second line, price: 12. 4: two tools with their prices under them. 5: the two spaces before price are marked. 6: a list of colours, each entry with a dash. 7: the name YAML, and a person and a program that read the same file. 8: one line with a wrong space, red, and the message of Compose.

1. Kate wants all this out of her head, and into a file. But a program must read it too.
2. So the file needs a fixed form. Start with one tool: a name, then a colon, then the value.
3. The tool is a hammer. The next line says that its price is twelve euros.
4. Now two tools and two prices. Which price belongs to the saw? The spaces show it.
5. Price stands two spaces further in, so it belongs to the name above it.
6. And for a list, each entry begins with a dash. This hammer comes in red and in blue.
7. This form of text is called YAML. A person can read it, and a program can read it too.
8. But each space counts. With one wrong space, the program refuses the file.

### 8. What is a Compose file?

**Picture:** An editor with the file compose.yaml, still almost empty. At "services" the line "services:" comes, at "volumes" the lines "volumes:" and "  orders:". The second command of step 6 stands small at the side and gets a tick at "replaces". Then the file lies in a folder beside app.py and Dockerfile, with the sign of Git, and three laptops of the team get the same file. At the last sentence: the file, an arrow to the sign of Docker Compose, an arrow to Docker.

1. Now the shop. All of it stands in one file, the Compose file: compose.yaml.
2. You do not write steps in it. You write what must be there.
3. Kate begins with two large parts: services, and volumes.
4. Under volumes stands one name: orders. This line replaces her second command.
5. The file lies beside the code, in the same Git repository.
6. So each person in the team gets the same shop, and sees each change of it.
7. Docker Compose is the program that reads this file and gives the orders to Docker.

### 9. What is a service?

**Picture:** The same editor, larger. The service web comes line by line: build: ., ports: - "8000:8000", environment: REDIS_HOST: redis. Then the service redis: image: redis:8.10.3, command: redis-server --appendonly yes, volumes: - orders:/data. Each line gets blue at its word, and at the right the same part gets blue: the container web, its door 8000, the container redis, the join to the volume. Do not show depends_on now. Sentence 3: a card tells the two meanings of the word service.

1. And what stands under services? One entry for each container.
2. Such an entry is a service: a name, and all that this container needs.
3. On a Linux server, a service was a program that always runs. Here, it is an entry in the file.
4. The first service is web, the app. The line build says: make the image from this folder.
5. The line ports opens port eight thousand, so that a browser can reach the shop.
6. The second service is redis. It takes a finished image, with an exact version.
7. Its line volumes puts the volume orders at the folder /data.
8. So each option of the two long commands is a line in the file now.

### 10. The network comes by itself

**Picture:** The five commands as five small cards; four have a tick, the card "network" has none. At "makes" a frame opens around the two containers, with the name nailbox_default, and the card gets its tick. At "address" the name "redis" stands on the container redis, and a paper "redis?" goes from web to redis. At "project" a thin line goes around all: network, two containers, volume, with the name nailbox. The names come: nailbox-web-1, nailbox-redis-1, nailbox_default, nailbox_orders, with the first word in blue.

1. One of the five commands is not in the file: the network.
2. Compose makes a network for each file by itself, and puts all services into it.
3. In this network, the name of a service is its address.
4. So the app finds the database with one word: redis.
5. All that Compose makes from one file is a project. Here the project is nailbox.
6. Its name stands in front of each thing, so two projects on one laptop do not mix.

### 11. One command starts all

**Picture:** The terminal, folder nailbox. typed: docker compose up -d. The rows come one after the other, each with a green tick: Image nailbox-web Built, Network nailbox_default Created, Volume nailbox_orders Created, Container nailbox-redis-1 Started, Container nailbox-web-1 Started; at the right each thing comes at its row. Then docker compose ps with two rows, Up. Then curl localhost:8000 and "Nailbox, tools: 3, orders: 0" in green. At "again" the same command: Running, Running. At "replaces" only the container web changes to a new one.

1. Now Kate needs only one command: docker compose up.
2. The option minus d means: run in the background, and give the terminal back.
3. Compose builds the image, makes the network and the volume, and starts the two containers.
4. The command docker compose ps shows that the two are up.
5. And the page opens: three tools, and no order yet.
6. When she types the same command again, nothing changes, because all is there already.
7. When she changes one service in the file, Compose replaces only its container.

### 12. What does depends_on do?

**Picture:** The editor with the service web. At "wrote" the two lines come in blue: depends_on: and - redis. At the right two containers and a small road from redis to web: redis starts (light), then web. At "care" a lens on redis: the box is light, but in it the program Redis has a question mark. The sign "container runs" with a tick, the sign "can answer" with an empty place.

1. Redis must start before the app. How does Compose know this?
2. Kate wrote it into the service web: depends on, and then the name redis.
3. This is the start order: Compose starts Redis first, and then the app.
4. But read it with care. This short form only waits until the container of Redis runs.
5. A container runs from the moment when its program starts.
6. Nobody asks this program if it can answer.
7. For one month, this was enough: with a few orders, Redis was ready at once.

### 13. The evening before the demo

**Picture:** The office in the evening, the terminal. The command docker compose run --rm web python fill.py, and its answer orders: 2000000. At the right a third small container comes, writes a stream of papers into redis, and goes away. The volume gets full. The number grows from 0 to 2,000,000. The page: Nailbox, tools: 3, orders: 2000000, green. Then docker compose down: the containers and the frame go, the full volume stays.

1. It is the evening before the demo, and Kate wants a shop that looks real.
2. Her script fill.py writes two years of orders: two million.
3. The command docker compose run starts it in one more container of the service web.
4. The script ends, and this extra container goes away.
5. Kate opens the page, and it shows two million orders.
6. All looks good, because Redis runs already, with all orders in its memory.
7. Then she types docker compose down, and goes home.

### 14. Started is not ready

**Picture:** One line of time from 0 to 10 seconds, over the full width, with two lanes. Lane redis: at 0 "started", then a blue bar "reads two million orders" that grows until 8, then a green point "ready". Lane web: at 1 a small point "started", a question to redis, the answer "loading", and a red cross "ended". After 8 the lane web stays empty. At "gap" a bracket from 0 to 8: "started" at the left, "ready" at the right. At the last sentence the bar gets very short, and the cross goes away. Small note: measured on one laptop.

1. Ten o'clock. Look at the first ten seconds of this start.
2. Compose starts the container of Redis. It runs, and the short form asks for nothing more.
3. Redis works in memory, so first it must read two million orders from the disk.
4. About one second later, the app starts, asks for the catalogue, and ends.
5. Redis reads for seven more seconds. Then it is ready, and nobody asks any more.
6. So started and ready are two different moments, and the gap grows with the data.
7. With little data on a laptop, nobody sees this gap.

### 15. What is a health check?

**Picture:** The container redis, large and open at the side, with the program Redis in it. A small hand of Docker puts a card "check" into the container, and it comes back with a number. A clock ticks: each 2 seconds one card. The numbers stand in a row: 1, 1, 1, 0. Over the container the state changes: "starting" (blue), at the 0 "healthy" (green). At "unhealthy" a second small container beside it: 1, 1, 1 and the state "unhealthy" (red).

1. Docker cannot know when Redis is ready. Somebody must ask.
2. This is the job of a health check: a small command that Docker runs in the container.
3. Docker repeats it, here every two seconds.
4. The command ends with a number, the exit code. Zero means good, and one means bad.
5. At first, the state of the container is starting.
6. After the first zero, the state is healthy.
7. And after too many bad answers in a row, the state is unhealthy.

### 16. The answer must be PONG

**Picture:** The terminal: docker compose exec redis redis-cli ping, the answer (error) LOADING Redis is loading the dataset in memory in red, then echo $? and 0, also marked in red. At the right the check card with 0 goes to Docker, Docker gives a green "healthy" too early, web starts and ends: red cross. Then the line of the check in two parts: redis-cli ping | grep PONG. At "grep" the answer LOADING goes into grep and a 1 comes out; then PONG goes in and a 0 comes out, green.

1. Redis has a command for this question: ping. A Redis that is ready answers pong.
2. So Kate takes this command as her check.
3. But look at it while Redis still reads its data: an error, and no pong.
4. And the exit code? It is zero, and for Docker, zero is good.
5. With this check, Redis is healthy too early, and the app ends again.
6. The program redis-cli got an answer, and it does not judge this answer.
7. So Kate adds a second program: grep. It looks for the word pong.
8. If the word is not there, grep ends with one, and Docker continues to ask.

### 17. The app waits for healthy

**Picture:** The editor with compose.yaml. First the service web: the line "- redis" under depends_on goes away, and redis: with condition: service_healthy comes in blue. Then the service redis: the block healthcheck with test, interval: 2s, timeout: 3s, retries: 30, one line at each word. At the right the road from redis to web has a gate now, and the gate has a lamp "healthy", still dark. At "more" a red stop sign "unhealthy" at the gate, web is not started.

1. The check gives the sign. Now the app must wait for this sign.
2. Kate writes the long form of depends on: for redis, the condition is service healthy.
3. Under the service redis, she writes the health check: the test, and three numbers.
4. The interval is two seconds, and one test can take three seconds at most.
5. Thirty bad answers in a row are too many. So Redis has about one minute.
6. If Redis needs more, Compose stops, and says that the container is unhealthy.
7. Then Kate sees a clear error, and the reason.

### 18. First healthy, then the app

**Picture:** The terminal: docker compose down, then docker compose up -d. The row "Container nailbox-redis-1" says Waiting, with a clock from 0 to 9 s, then Healthy 9.1s in green. Only then the row "Container nailbox-web-1" says Started 9.2s. At the right the check gives 1, 1, 1, 0, the lamp at the gate gets green, the gate opens, and web starts and gets the catalogue. Then curl localhost:8000: Nailbox, tools: 3, orders: 2000000, green.

1. Now the test, with the same two million orders: docker compose down, and docker compose up.
2. Compose starts Redis, and waits. The app does not start yet.
3. The check says: bad, bad, bad. And then: pong.
4. After nine seconds, Redis is healthy.
5. Only now does Compose start the app, and the app gets its catalogue.
6. The page opens, with all two million orders.
7. The start takes eight seconds longer, and it is a start that works.

### 19. What is a restart policy?

**Picture:** The terminal: docker compose exec redis redis-cli shutdown, then docker compose ps -a: redis Exited (0) 1 second ago, web Up. The container redis goes dark, and Compose (a small card) is gone from the picture. At "policy" the editor: the line restart: unless-stopped comes under redis in blue, then under web. At "Engine" the sign of Docker stands under the two containers, and an arrow in a circle goes from Docker to redis: ended, started again. At "herself" a hand stops redis, and the arrow stays still.

1. The start is safe. But what if Redis stops later, in the middle of the day?
2. Kate tries it: she tells Redis to shut down. The container exits, and it stays down.
3. Compose does not see this. It did its work at the start, and then it ended.
4. For this case, a service can have a restart policy: one line with the name restart.
5. Kate writes: unless stopped. Then Docker starts the container again when its program ends.
6. But when she stops it herself, with docker compose stop, it stays down.
7. This is the work of Docker Engine, the program behind all containers.
8. She gives this line to the two services.

### 20. The app must ask again

**Picture:** The terminal: docker compose up -d, then docker compose exec redis redis-cli shutdown, then curl localhost:8000 with "no database at redis" (red). At the right redis goes dark, Docker starts it again at once, and its bar fills. Web stays light all the time; its question goes to redis and comes back empty. The bar is full, the next question gets its answer: curl localhost:8000, Nailbox, tools: 3, orders: 2000000 (green).

1. Kate starts the shop with the new file, and shuts Redis down one more time.
2. Docker starts the container again. But Redis must read all its orders again.
3. In these seconds, the page says: no database at redis.
4. The start order does not help here, because the app runs already.
5. But this time, the app does not end. At each request, it asks the database again.
6. Some seconds later the page is back, and Kate typed nothing.
7. So the file protects the start. After the start, the app must protect itself.

### 21. Down, and down with minus v

**Picture:** The terminal at the left, the shop at the right. docker compose down: web, redis and the frame of the network go, each with its row (Removed). The volume nailbox_orders stays, green, with the number 2,000,000. Then docker compose up -d, and the number is on the page again. Then docker compose down -v: the same rows, and one more in red: Volume nailbox_orders Removed. The volume falls into a bin, and the number goes to 0.

1. In the evening, Kate stops the shop with docker compose down.
2. This command removes the two containers and the network. The volume stays.
3. In the morning, docker compose up brings all two million orders back.
4. But one small option changes this: minus v.
5. With it, the volume goes too, and all orders with it. Docker does not ask you first.
6. For a test this is good, because each test must start empty.
7. For data that you need, never type it.

### 22. All parts in one picture

**Picture:** One big map with three fields, from left to right: "The file" (compose.yaml with service web, service redis, health check, start order), "Run" (the frame nailbox_default with the container web and the container redis, a gate between them), "Keep" (the volume nailbox_orders). The camera goes from field to field. Each part gets blue at its sentence. The check card goes to redis and comes back with 0, the gate opens, web asks "redis?". Docker Engine stands below the two containers, with the arrow in a circle.

1. Look at all parts together.
2. The file says what must be there: two services, a volume, a check and the start order.
3. Compose reads the file, and makes what is not there yet.
4. Redis starts, and the health check asks it again and again.
5. After the first pong the app starts, and it finds the database by its name.
6. Docker Engine looks after the two containers, and starts them again when they end.
7. And the volume keeps the orders, when all the others go.

### 23. When is Compose enough?

**Picture:** Three questions from top to bottom, and at the right of each one what to use: one container and the line docker run; two containers and compose.yaml; three racks and the sign of Kubernetes. At "laptop" three small signs under the second line: a laptop, a pipeline, one server.

1. When do you need a Compose file? Ask three questions.
2. Is it one container, with no database? Then one docker run command is enough.
3. Are there two or more containers on one computer? Then write a Compose file.
4. This is the normal case on a laptop, in a test pipeline, and for a small shop on one server.
5. Must the shop stay open when this server dies?
6. Then Compose is not enough, because it knows only one computer.
7. A system such as Kubernetes uses many servers, and it needs much more work.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep your shop open.
2. Put the file into Git, because then the team sees who changed what, and why.
3. Give each image an exact version, because then all people get the same database.
4. Let the check read the answer, because an exit code of zero can hide an error.
5. Do not wait with a fixed pause, because the data grows, and the pause does not.
6. Do not open the port of the database, because only the app talks to it.
7. And do not type minus v from habit, because it deletes your data.

### 25. Ten o'clock again

**Picture:** Kate at her desk again, with the video call. The terminal: docker compose up -d, redis Waiting for some seconds, then Healthy, then web Started. The shared browser shows the shop: Nailbox, tools: 3, orders: 2000000, in green, and the customer smiles. Then the claim, large. At "Now" the terminal: grep -A 3 depends_on compose.yaml, with its four lines; condition: service_healthy gets a green tick.

1. It is ten o'clock again, and the customer looks at the screen.
2. Kate types one command. For some seconds, the terminal says: waiting.
3. Then Redis is healthy, the app starts, and the shop opens.
4. Write in one file what belongs together.
5. And let each part wait until the other one is ready.
6. Now open a Compose file of your own, and look for depends on.
7. If it does not wait for service healthy, write a check, and test it with much data.
