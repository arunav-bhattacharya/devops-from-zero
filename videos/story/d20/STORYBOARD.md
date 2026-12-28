# Where the data of a container lives: storyboard

**Claim:** A container is made to be thrown away. Keep its data in a volume, outside of the container.

**The idea:** Adam sells tools in his online shop Nailbox. The first update since January replaces the container of the shop, and 1,042 orders are gone, because they were in a file in the old container. A swimming pool shows the reason one time, in steps 5 and 6: the staff empty the locker each evening, and the safe at home stays full. After that, the story is only the work of Nina, who wrote Nailbox. She loses order 1042 on her laptop, and then she takes the same order through the app, over a network, into Redis and into a volume.

| Real thing | In the story |
|---|---|
| The container | The locker that you use today |
| The files that the app writes there | The things in the locker |
| A restart | You swim, come back, and all is there |
| docker rm | The staff empty the locker |
| The volume | The safe at home |

## Where the comparison stops

1. In a real pool, the staff keep lost things for some days. The command docker rm keeps nothing.
2. The network and the name of a container have no partner in the pool. Steps 11 to 14 show them flat, with the signs that the industry knows.
3. Adam, the 1,042 orders and the months since January are an example. The terminal lines come from real runs on a laptop with the small shop of labs/nailbox (redo/brief/runs/d20). For step 22, a script wrote 1,042 orders.
4. Orders in Redis are a simple example. Many real shops take a database such as Postgres. The volume, the network and the name work in the same way.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The orders are gone |  | 43 s |
| 2 | Nina does the same on her laptop |  | 33 s |
| 3 | A restart keeps the order |  | 25 s |
| 4 | A new container has no orders |  | 33 s |
| 5 | A locker for one day | Swimming pool | 28 s |
| 6 | A safe at home | Swimming pool and home | 26 s |
| 7 | Why the file was in the container |  | 36 s |
| 8 | What is a volume? |  | 27 s |
| 9 | What is a mount? |  | 30 s |
| 10 | A database with a volume |  | 48 s |
| 11 | Localhost is only the app itself |  | 30 s |
| 12 | What is a container network? |  | 28 s |
| 13 | The name is the address |  | 31 s |
| 14 | Nailbox finds the database |  | 28 s |
| 15 | The way of one order |  | 25 s |
| 16 | She removes the database |  | 23 s |
| 17 | A new database, the old order |  | 23 s |
| 18 | A volume is not a backup |  | 37 s |
| 19 | She tests the backup |  | 27 s |
| 20 | Do you need a volume? |  | 34 s |
| 21 | Dos and don’ts |  | 36 s |
| 22 | The update of Adam again |  | 27 s |
| 23 | Your turn |  | 26 s |

Total: about 11:45.

### 1. The orders are gone

**Picture:** Adam behind the counter of his hardware shop, with a large phone: the page of Nailbox, orders: none. The sign "Expected: 1,042 orders" (green, tick) at "orders" in sentence 1, the sign "Wrong: No orders" (red, cross) at "empty". At "container" in sentence 4 the panel comes: a paper bin, the old container (a shipping container with the name Nailbox) in it, and in the container the order book with the number 1,042. The order book is red from "file with it". At the title, the order book stands on a shelf beside the container, in green, and only the empty old container is in the bin.

1. Adam opens his shop app in the morning, and the list of orders is empty.
2. Yesterday evening, the app got its first update since January, and the new page looks good.
3. But one thousand and forty-two orders are gone, and he does not know who paid.
4. The app runs in a container, and it kept the orders in a file in this container.
5. A restart keeps this file, so all was well for months.
6. The update threw the old container away, and the file with it.
7. A volume is a place for data outside of the container, so the data stays.
8. In this video, you keep data in a volume, replace a container, and connect two containers.

### 2. Nina does the same on her laptop

**Picture:** Nina and her laptop at the left, the terminal at the right, folder nailbox. typed: docker run -d --name nailbox -p 8000:8000 nailbox:1.0. At "container" a shipping container with the name nailbox comes under the terminal. At "hammer" the command curl with the order comes, then the answer "saved: 1042 hammer". A small paper "1042 hammer" goes from the terminal into the container.

1. Nina wrote this app. It is Nailbox, a small online shop for tools.
2. She wants to see the fault, so she does the same on her laptop.
3. First, docker build makes the image: a packed file with the app and all that it needs.
4. Then docker run starts a container from it: one running copy of the app.
5. Now she sends one order with the command curl: order ten forty-two, a hammer.
6. The app answers: saved.
7. She asks for the list, and the hammer is there.

### 3. A restart keeps the order

**Picture:** The same terminal. docker restart nailbox, then curl, then 1042 hammer. At the right the container goes dark for a moment and gets light again. It is the same box, and the paper 1042 stays in it. Under it the line of time: January to December, with small marks "restart", all green.

1. Now she stops the app and starts it again, with one command: docker restart.
2. She asks for the list again, and the order is still there.
3. The container only slept. It is the same container, with the same files.
4. This was the life of the shop since January: many restarts, and no lost order.
5. So all people in the shop believed that the orders were safe.

### 4. A new container has no orders

**Picture:** The terminal: docker rm -f nailbox, the docker run line of step 2 again, curl, and the answer "no orders" (red). At the right the old container with the paper 1042 falls into a bin at "removes". A new container with the same name comes from the image, and it is empty.

1. An update is different. A new version comes as a new image.
2. A container cannot change its image, so an update needs a new container.
3. Nina does what the update did. The command docker rm removes the old container.
4. Then she starts a new one from the image, with the same name.
5. She asks for the list, and the answer is: no orders.
6. No command gave an error, and order ten forty-two is gone.
7. So a restart keeps the files, and a remove deletes them.

### 5. A locker for one day

**Picture:** A swimming pool in soft 3D: a wall of lockers, one open, a guest with a bag and a towel. The bag goes into the locker. The guest swims and comes back, and the bag is there. At "evening" the light gets low, a member of the staff opens each locker and takes the things out.

1. A locker in a swimming pool works in the same way.
2. You put your bag into a locker, you swim, and you come back.
3. Your bag is still there.
4. At noon you take your towel out, and you go for one more swim. Nothing is lost.
5. But in the evening, the staff empty each locker for the guests of the next day.
6. A bag that you forgot is not in the locker any more.

### 6. A safe at home

**Picture:** The same guest at home, with a small safe in the wall. A gold ring goes from the bag into the safe. Beside it the locker, empty. Then the two names: at the locker "container", at the safe "volume".

1. So you do not keep a gold ring in the locker. You keep it in a safe at home.
2. The locker is for one day, and the safe is for years.
3. Tomorrow you get a different locker, and the ring is still in the safe.
4. Each evening, the staff can empty all lockers, and you lose nothing important.
5. The container is the locker, and the volume is the safe.

### 7. Why the file was in the container

**Picture:** A stack of flat layers: the image nailbox:1.0, with a lock on it, and on top one thin layer in blue, "writable layer". The paper 1042 goes into the thin layer. Then a second container beside the first one: the same image under both, and an own thin layer on each. At "removes" the first thin layer goes away with its paper, and the image stays. At the end the terminal: docker diff nailbox, C /app, A /app/orders.txt.

1. Why was the file in the container? Look into it.
2. A container starts from an image, and the image never changes.
3. So Docker puts one thin, empty layer on top. This is the writable layer.
4. Each file that the app writes goes into this layer, also the list of orders.
5. Two containers can use the same image, but each one has a writable layer of its own.
6. When Docker removes a container, it deletes this layer too.
7. The command docker diff shows what is in the layer: here, one new file, orders dot t x t.

### 8. What is a volume?

**Picture:** At the left a container with its writable layer. At the right, outside of the container, a shelf of Docker with one drawer: a volume. The paper 1042 lies in the drawer. The container goes, and the drawer stays. A new container comes, and the drawer is still there. At the last sentence a hand opens the drawer only with the command docker volume rm.

1. The orders need a place that lives longer than a container.
2. This place is a volume: a folder that Docker keeps outside of all containers.
3. A volume has a name, and it belongs to no container.
4. You can remove the container, and the volume stays.
5. You can start a new container, and give it the same volume.
6. Docker deletes a volume with a name only when you give the order.

### 9. What is a mount?

**Picture:** A container, open at the side, with its folders /app and /data. The volume nailbox-data stands outside. At "mount" a line joins the volume with the folder /data, and the folder gets the colour of the volume. A paper goes into /data and comes out in the volume. A second paper goes into /app and stays in the writable layer: red. At the end the text nailbox-data:/data, with its two halves in two colours.

1. But how does an app reach a folder that is outside of its container?
2. The volume gets a place in the container: a folder, for example slash data.
3. This connection is a mount.
4. The app writes into slash data as into each other folder, and the file lands in the volume.
5. A file in a different folder still lands in the writable layer.
6. In a command, you write two names: first the volume, then a colon, then the folder.

### 10. A database with a volume

**Picture:** The terminal at the left, folder nailbox. typed: docker volume create nailbox-data. Then the docker run line of Redis, with -v nailbox-data:/data marked in blue at "option". At the right a container with the sign of Redis comes, and the volume nailbox-data is joined to its folder /data. Sentences 2 and 3: two orders go into one file at the same time, and one is lost. In the database, the two orders stand one below the other.

1. Nina changes the shop. The orders move from the file into a database.
2. Why not only a file in the volume? Two orders can come in the same second.
3. In a file, the second one can write over the first one. A database takes them one after the other.
4. She takes Redis, a small and fast database. Many real shops take Postgres.
5. First she makes the volume. It gets the name nailbox data.
6. Then she starts Redis in a container of its own.
7. The option minus v mounts the volume at slash data, because Redis writes its files there.
8. The last words of the command tell Redis to write each change to its file at once.
9. Without them, Redis keeps new orders in memory first, and a sudden stop loses them.

### 11. Localhost is only the app itself

**Picture:** Two containers beside each other: nailbox and redis, each with a wall. In nailbox the arrow "localhost" leaves the app, turns, and comes back to the app: red. The terminal: docker rm -f nailbox, docker run with -e REDIS_HOST=localhost, curl, and the answer "no database at localhost". Redis stands beside it, and it runs.

1. Now the shop is two containers: Nailbox and Redis. Nailbox must find the database.
2. One setting tells Nailbox the address of the database.
3. Nina removes the old Nailbox, and starts it again with the address localhost.
4. On her laptop, this word means: this computer.
5. She asks for the orders, and the app says: no database at localhost.
6. In a container, localhost means only this container.
7. And the container of Nailbox has no Redis in it.

### 12. What is a container network?

**Picture:** The two containers stand apart. typed: docker network create nailbox-net. A frame with the name nailbox-net opens. At "connect" a cable goes from redis into the frame. A third container, a different app, stays outside, and its arrow stops at the frame. At the last sentence a paper goes from container to container in the frame, and no port of the laptop is open for Redis.

1. The two containers need a line between them: a container network.
2. It is a private network that Docker makes on your computer.
3. Containers in this network can talk to each other. Containers of other networks cannot come in.
4. With one command, Nina makes the network nailbox net.
5. With a second command, docker network connect, she puts Redis into it.
6. Redis needs no open port on the laptop, because only Nailbox talks to it.

### 13. The name is the address

**Picture:** The frame nailbox-net with redis in it, at the address 172.24.0.2. A small directory of Docker stands on the frame: redis = 172.24.0.2. Nailbox asks "redis?", and the directory answers with the address. Then redis goes, a new redis comes with 172.24.0.4, and the line of the directory changes. The name stays.

1. Each container in the network has an address: a row of numbers.
2. But a new container can get a different address, so Nina does not write numbers.
3. In a network that you make, Docker also keeps a list of names.
4. The name of the container is its name in the network, here redis.
5. Nailbox asks for redis, and Docker answers with the address of today.
6. The default network of Docker has no such list. So make a network for each app.

### 14. Nailbox finds the database

**Picture:** The terminal: docker rm -f nailbox, then docker run with four lines. --network nailbox-net is marked at "network", REDIS_HOST=redis at "name". Then curl, and the answer "no orders", this time in green: the database answers, and it is new. At the right nailbox comes into the frame, and a green line joins it with redis.

1. Nina removes the container of Nailbox. This is no loss now, because it keeps nothing.
2. She starts it again, and two parts of the command are new.
3. The first one puts Nailbox into the network.
4. The second one gives the name of the database: redis.
5. She asks for the list, and the answer is: no orders.
6. This time, the answer is good news. It comes from the database, and the database is new.

### 15. The way of one order

**Picture:** One big picture, from left to right: the laptop of Nina, the container nailbox, the container redis (both in the frame nailbox-net), and below redis, outside of the frame, the volume nailbox-data. The paper 1042 goes this way, one place at each sentence. The terminal is small at the top: curl -d "1042 hammer", saved: 1042 hammer.

1. Now order ten forty-two comes again. Follow it.
2. Nina sends it to Nailbox, through the open port of the laptop.
3. Nailbox sends it over the network to the name redis.
4. Redis takes the order and writes it to slash data.
5. And slash data is the mount, so the order lands in the volume.
6. The two containers keep nothing that the shop must not lose.

### 16. She removes the database

**Picture:** The same big picture. The terminal: docker rm -f redis, then curl with the answer "no database at redis" (red). The container redis falls into the bin. The volume stays, in green, with the paper 1042 in it. The command docker volume ls shows nailbox-data.

1. Then the hard test. Nina removes the container of the database.
2. She asks for the list, and the app says: no database at redis.
3. For the shop, this is a real fault: no customer can order now.
4. But look at the volume. The command docker volume ls still shows it.
5. The container is gone, and the data is not.

### 17. A new database, the old order

**Picture:** The terminal. typed: docker run -d --name redis with the network, the volume and appendonly, four lines. Then curl, and the answer "1042 hammer" in green. In the picture a new container redis comes, the mount joins it with the volume, and the line from nailbox to redis is there again. Nailbox did not move.

1. She starts a new Redis: the same name, the same network, the same volume.
2. She asks for the list one more time.
3. Order ten forty-two is there: one hammer.
4. The container is new, and the volume is the old one.
5. Nina did not touch Nailbox. It asks for the name redis, and the name is the same.

### 18. A volume is not a backup

**Picture:** The volume nailbox-data on the disk of the laptop. At "disk" the disk gets a red cross, and the volume goes dark with it. Back again. The terminal: docker stop redis, then docker run --rm with two mounts and tar, four lines. A small helper container comes, reads the volume, writes one file orders.tgz into the folder of Nina, and goes away. The file then goes to a second computer.

1. Now the orders live longer than a container. But they still have only one place.
2. The volume is on the disk of one computer. When this disk dies, the orders die too.
3. And a wrong delete in the app deletes the orders in the volume too.
4. So Nina makes a backup. She stops Redis first, so that no file changes.
5. Then a small helper container mounts two things: the volume, and her own folder.
6. It packs the volume into one file, orders dot t g z, and then it goes away.
7. This file belongs on a different computer.

### 19. She tests the backup

**Picture:** The terminal: docker rm -f redis, docker volume rm nailbox-data, docker volume create nailbox-data, then the docker run line with tar xzf. In the picture the volume goes, an empty one with the same name comes, and the helper container unpacks orders.tgz into it. Then Redis starts, curl, and "1042 hammer" in green.

1. A backup is only good when you can get the data back. So she tries it.
2. She removes the container, and this time she also removes the volume.
3. Now the order is really gone from Docker.
4. She makes a new, empty volume, and a helper container unpacks the file into it.
5. She starts Redis again, with the same command as before.
6. The list shows order ten forty-two. The backup works.

### 20. Do you need a volume?

**Picture:** Three questions from top to bottom, and at the right of each one what to use: no volume (an empty container with a tick), a volume, a database service of a cloud.

1. Do you need all this for each app? Ask three questions.
2. Does the app write nothing that you must keep? A page or a calculator is like this.
3. Then you need no volume, and you can throw the container away at each time.
4. Does it write files or run a database, on one computer?
5. Then use a volume. For a small app, a volume with one file is enough.
6. Does a company live from this data?
7. Then many teams rent a database in a cloud, and the cloud makes the backups.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep your data safe.
2. Give each volume a name, because Docker gives it a long random one if you do not.
3. Remove a container one time before the first customer comes, because then you see what is lost.
4. Copy the volume to a different computer, and test the way back.
5. Do not trust a restart as a test, because a restart keeps all files.
6. Do not type a volume name from memory, because a wrong name gives you a new, empty volume.
7. And do not write addresses into settings. Use the name, because addresses change.

### 22. The update of Adam again

**Picture:** Adam in his shop, and beside him the big picture with nailbox, redis and the volume. The terminal: docker rm -f nailbox, docker run with nailbox:1.1, curl localhost:8000, and the answer "Nailbox 1.1, orders: 1042" in green. The old container goes into the bin, and the bin has no order book. The phone of Adam shows 1,042 orders.

1. Look at the update of Adam one more time, now with a volume.
2. In the evening, the old container of Nailbox goes, and the new version comes.
3. The new page looks good, as before.
4. In the morning, Adam opens the app, and it shows one thousand and forty-two orders.
5. They were never in the container that went away.
6. A container is made to be thrown away. Its data is not.

### 23. Your turn

**Picture:** The terminal with two commands, one at each sentence: docker volume ls, then docker inspect nailbox with the format of the mounts, and its answer [] in red: this container has no mount. Beside it the same command for redis: volume nailbox-data /data, in green. At the end the claim, large.

1. Now look at your own computer.
2. The command docker volume ls shows your volumes.
3. Then take one container that writes data, and look at it with docker inspect.
4. Nailbox shows an empty list: no mount. This is correct, because it keeps nothing.
5. Redis shows its volume and the folder slash data.
6. If your database shows an empty list, copy its data out before you remove the container.
