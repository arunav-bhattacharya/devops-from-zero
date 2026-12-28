# The state: the memory of Terraform: storyboard

**Claim:** Terraform knows only what is in its state, so a team needs one state, in one place, with a lock.

**The idea:** Zoe makes a small change with Terraform, but the state is only on the laptop of Tom. So her Terraform builds a second, empty database, and she puts its address into the shop. A library shows the reason one time, in steps 4 and 5: a second clerk with an empty catalogue buys each book again. After that, the story is only the work of Zoe: she reads the state, saves the orders, removes the second database, puts the state in order, and moves it to one place with a lock.

| Real thing | In the story |
|---|---|
| The Terraform files | The list of the books that the library must have |
| The state | The catalogue: which book stands on which shelf |
| The real containers | The books on the shelves |
| A second, empty state | A new clerk with an empty catalogue, who buys all books again |

## Where the comparison stops

1. A clerk can walk to the shelves and look. Terraform does not search for things that are not in its state. Step 6 says this.
2. The Teashop, its orders and its meeting are examples. In the run, two folders on one computer stand for the two laptops, and the Docker of this computer stands for the server of the team.
3. random_pet makes other words in each run. Calm, owl, brave and fox are all in its word list, and the film uses these two names in place of the names of the run. The ids are real.
4. The shop of the lab is a small script. It reads its settings for each order. Many real shops read them only at the start, so they need a new start.
5. With the backend pg, the text of the lock names the run that was refused, and not the run that holds the lock. So the film does not show a name.
6. Each terminal line comes from a real run (redo/brief/runs/d33) with Terraform 1.17.3, the provider kreuzwerker/docker 4.7.0 and PostgreSQL 18. The film shows long outputs in a short form.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Where are the orders of the afternoon? |  | 41 s |
| 2 | Four to add, and she said yes |  | 29 s |
| 3 | The new address goes into the shop |  | 43 s |
| 4 | A library and its catalogue |  | 29 s |
| 5 | A second clerk with an empty catalogue |  | 22 s |
| 6 | The catalogue is the state |  | 29 s |
| 7 | What is the state? |  | 34 s |
| 8 | An address and a real id |  | 29 s |
| 9 | Why did no error come? |  | 29 s |
| 10 | A loud error is better |  | 29 s |
| 11 | The state knows the password |  | 31 s |
| 12 | What is a refresh? |  | 32 s |
| 13 | First, save the orders |  | 26 s |
| 14 | Then, remove the second database |  | 30 s |
| 15 | A new name in the file |  | 35 s |
| 16 | What is an import? |  | 37 s |
| 17 | What is drift? |  | 38 s |
| 18 | What is a backend? |  | 40 s |
| 19 | What is a state lock? |  | 35 s |
| 20 | Files, state, real world |  | 35 s |
| 21 | The small change, one more time |  | 33 s |
| 22 | Do you need a shared state? |  | 29 s |
| 23 | Dos and don’ts |  | 40 s |
| 24 | One book for the team, and your turn |  | 30 s |

Total: about 13:03.

### 1. Where are the orders of the afternoon?

**Picture:** Zoe, engineer of the Teashop, in the meeting room with her laptop (zoe-meeting). The large laptop screen shows the order list of the store: 1038 Assam, 1039 Sencha, 1040 Earl Grey, 1041 Rooibos with the note “morning”; at “no orders” the line “since noon: 0 orders” comes in red. At “no error” a small green point “shop: open”. At “small change” the terminal line “Apply complete!” for a moment. Signs: Expected “One database” (green), Wrong “Two databases” (red). Behind the scene, at “list”: two stock books on two desks, straight and large. The book on the desk of Tom lists “tea-db-calm-owl, 4 orders”. At “knew nothing” the book on the desk of Zoe is open and empty. At “second” one line comes into it, red: “tea-db-brave-fox, new, empty”. At “there” three small papers 1042, 1043, 1044 go to the red book. At “state” the word “state” stands on both books. At the title one book on a stand between the two desks, green, with a small lock; its cover has the names Tom and Zoe, and it lists one database.

1. In a meeting, the store says: we got no orders this afternoon.
2. But the shop is open, and it shows no error.
3. In the morning, you made a small change with Terraform, and no error came.
4. Terraform keeps a list of all that it built, but this list was only on the laptop of a colleague.
5. So your Terraform knew nothing, and it built a second database, new and empty.
6. You put its address into the shop, and since noon, all orders go there.
7. This list is the state: the memory of Terraform.
8. In this video, you read the state, repair it, and share it safely with your team.

### 2. Four to add, and she said yes

**Picture:** Zoe at her desk with her laptop; a small clock “this morning”. At “Git” the folder orders-db comes from Git with the files main.tf, shop.env and shop.sh. The editor: the line memory = 256 gets a minus, memory = 512 gets a plus. Then the terminal in the folder orders-db: terraform init with “Terraform has been successfully initialized!”, then terraform apply. At “one change” a small card “what she expected: 1 to change”. At “four to add” the line “Plan: 4 to add, 0 to change, 0 to destroy.” with a red mark on 4. At “yes” the lines “Enter a value: yes”, “Apply complete! Resources: 4 added, 0 changed, 0 destroyed.”, and at “name” the last line “database = "tea-db-brave-fox"”.

1. This is Zoe, an engineer of the Teashop. This morning, the database needed more memory.
2. So she got the Terraform files of the team from Git, and changed one number.
3. She typed terraform init and terraform apply, and she expected one change.
4. But the plan said: four to add, zero to change.
5. She did not read this line. She typed yes, and no error came.
6. At the end, Terraform printed the name of the database: brave fox.

### 3. The new address goes into the shop

**Picture:** The editor with shop.env: DB_HOST=tea-db-calm-owl. At “writes” this line gets a minus, and DB_HOST=tea-db-brave-fox comes with a plus. At “each new order” the paper 1042 goes from the shop along a line to the database brave-fox; the line to calm-owl is gone. At “makes one” an empty table “orders” appears in brave-fox. Then the terminal: docker ps with two rows “fe8419f9b6c4  tea-db-brave-fox” and “4b8d1bc0ec35  tea-db-calm-owl” (two columns only). At “morning” the command ./shop.sh list tea-db-calm-owl with 1038, 1039, 1040, 1041. At “afternoon” ./shop.sh list with 1042, 1043, 1044. At the right the two databases as containers with their orders in them; the store looks only at calm-owl. At “table” (sentence 4) the table large at the left: two columns, number and tea; the order 1042 is one row.

1. The shop has a small file of settings. One line in it is the address of the database: calm owl.
2. Zoe thinks: my change gave the database a new address. So she writes brave fox into this line.
3. The shop reads the line for each new order. If the table for the orders is missing, it makes one.
4. A table is a list in the database: one row for each order, and one column for each fact.
5. So no error comes here. Now Zoe types docker ps, and she sees two databases.
6. Calm owl has the four orders of the morning, and the store looks there.
7. Brave fox has the three orders of the afternoon, and nobody looks there.

### 4. A library and its catalogue

**Picture:** Soft 3D: a small library. At the left a paper “books that we must have” with three lines, on the desk an open catalogue, at the right the shelves. At “list of wishes” a mark on the paper, at “catalogue” on the book: each line has a title and a shelf. At “does not walk” the clerk stays at his desk. At “not in the catalogue” the third line of the paper has no partner, red outline. At “buys” the clerk puts a new book on the shelf, and the third line comes into the catalogue. At “equal” green ticks between the paper, the catalogue and the shelves.

1. Think of a library. A list of wishes says which books the library must have.
2. The clerk also has a catalogue. It says which book stands on which shelf.
3. He does not walk to the shelves. He compares the list of wishes with the catalogue.
4. One book is on the list, but not in the catalogue. So he buys it, and writes it down.
5. Now the list and the catalogue are equal, and he has nothing to do.

### 5. A second clerk with an empty catalogue

**Picture:** The same library, the same three books on the shelves. A second clerk comes to a second desk with the same paper. At “empty” her catalogue is open with no lines. At “only” her eyes go from the paper to the catalogue, not to the shelves. At “buys” three new books come, one after the other, and stand beside the first three; each one also writes a line into her catalogue. At “two times” each pair of equal books gets a red mark.

1. Then a second clerk comes. She has the same list of wishes, but her catalogue is empty.
2. All the books stand on the shelves. But she looks only into her catalogue.
3. So she buys each book again, and writes it into her own catalogue.
4. She followed the rules, and now the library has each book two times.

### 6. The catalogue is the state

**Picture:** Flat again. Pairs come one after the other, each at its word: the list of wishes = the file main.tf; the books on the shelves = the containers in Docker; the catalogue = the state (an open notebook); the second clerk = the laptop of Zoe with an empty notebook. At “walk” the clerk goes to the shelf, looks, green tick. At “does not search” Terraform stands before Docker with two databases and does not look at them; its line goes only to the notebook.

1. The list of wishes is the Terraform files. The books on the shelves are the real containers.
2. The catalogue is the state. It says which real thing belongs to which line of the files.
3. And the second clerk is the Terraform on the laptop of Zoe, with an empty state.
4. The picture stops at one point. A clerk can walk to the shelves and look.
5. Terraform does not search for things that are not in its state.

### 7. What is the state?

**Picture:** The laptop of Tom, with his name on it, folder orders-db. At “file” the folder shows its files: main.tf, shop.env, shop.sh and terraform.tfstate, a mark on the last one. The terminal. typed: terraform state list. Output: docker_container.main, docker_image.postgres, docker_volume.data, random_pet.name. At “address” a line joins docker_container.main in the terminal with the block resource "docker_container" "main" in main.tf. At “Git” the folder on the laptop of Zoe comes beside it: the same files, and at the place of terraform.tfstate a dashed empty place, red; between them Git with the line *.tfstate of .gitignore.

1. Where is the state? Terraform writes it into a file in the folder: terraform dot T F state.
2. Zoe goes to Tom. He built the database some months ago, so the file is on his laptop.
3. On this laptop, she types terraform state list. Four lines come.
4. Each line is an address: the kind of the thing, and its name in the Terraform files.
5. The container main is the database, and the volume data is its disk.
6. Git does not have the state file. So Zoe got only the files, and no memory.

### 8. An address and a real id

**Picture:** Two laptops side by side, Tom at the left, Zoe at the right. The terminal of Tom: terraform state show docker_container.main, output (shorter than the real output): id = "4b8d1bc0ec35...", name = "tea-db-calm-owl". At “docker ps” the row “4b8d1bc0ec35  tea-db-calm-owl”; a green line joins the two ids. At “joins” one large picture: address docker_container.main, a link, id 4b8d1bc0ec35. At “laptop of Zoe” the same address at the right with the id fe8419f9b6c4 and the name tea-db-brave-fox, red. At the last sentence two notebooks and two containers, one line each.

1. Next, she types terraform state show, with the address of the container.
2. The state has the name calm owl, and a long id. Docker shows the same id for the real container.
3. So the state joins two things: the address in your files, and the id of the real thing.
4. On the laptop of Zoe, the same address has another id: the id of brave fox.
5. The files are the same. But two states mean two databases.

### 9. Why did no error come?

**Picture:** Docker as one large field. At “same name” two containers with the same name sign tea-db meet, and a red cross comes; then they go. The editor: resource "random_pet" "name" {} and name = "tea-db-${random_pet.name.id}", a mark on random_pet.name.id. At “calm owl” the end calm-owl comes on the first container, at “state” also a line into the notebook of Tom: random_pet.name = calm-owl. At “empty state” the notebook of Zoe gets random_pet.name = brave-fox, and the second container gets this end. The two containers stand beside each other, no contact.

1. Docker does not permit two containers with the same name. So why did it not stop Zoe?
2. The name in the file has a random end. The resource random pet makes it from two words.
3. On the laptop of Tom, the words were calm owl. Terraform keeps them in the state too.
4. With an empty state, it makes two new words: brave fox.
5. So the second database has another name. It does not meet the first one.

### 10. A loud error is better

**Picture:** A test, marked “test”: two small folders, first and second. The editor: name = "tea-db-${random_pet.name.id}" gets a minus, name = "tea-db" a plus. The first folder builds the container tea-db, green. The terminal in the second folder: terraform apply, “Plan: 3 to add, 0 to change, 0 to destroy.”, “Enter a value: yes”, “Error: Unable to create container: ... Conflict.”, “The container name "/tea-db" is already in use”. At “stops” a red stop between the second folder and Docker; there is only one database. At “loud” a green tick at this error. At “random” the two names calm-owl and brave-fox come back small, with the notebook as the only thing that knows which one is which.

1. Zoe makes a test. She takes the random words out, so tea-db is the full name.
2. One folder builds the database. A second folder, with an empty state, tries to build it again.
3. She types apply, and yes. Docker stops the second one: this name is already in use.
4. This error is loud, but it comes before the first order gets lost.
5. Random names are good for two copies side by side. But only the state knows which is which.

### 11. The state knows the password

**Picture:** The editor with main.tf: the line env = ["POSTGRES_PASSWORD=${var.db_password}"]. At “hides” the terminal of Zoe, this morning, with terraform apply and the line of its plan: + env = (sensitive value), green. Then the terminal of Tom: grep PASSWORD terraform.tfstate, output "POSTGRES_PASSWORD=practice-only", red mark on practice-only. At “Git” the file terraform.tfstate moves to Git and stops at .gitignore with the line *.tfstate, green tick. At the last sentence a stand with a question mark between two laptops.

1. Why does the team not put the state into Git? Then each person has it.
2. The database has a password. In a plan, Terraform hides it: sensitive value.
3. But Zoe looks for the password in the state file, and it stands there in plain text.
4. Each person who can read the state can read this password.
5. So the file with the name git ignore keeps the state out of Git, and this is right.
6. The team needs another place for it.

### 12. What is a refresh?

**Picture:** The laptop of Tom. Left the notebook with its four lines, right Docker with both databases. At “asks” a small question goes from each line of the notebook to its real thing, one after the other, and an answer comes back. The terminal: terraform plan, the lines “random_pet.name: Refreshing state...”, “docker_volume.data: Refreshing state...”, “docker_container.main: Refreshing state...” (shorter than the real output), and “No changes. Your infrastructure matches the configuration.” At “brave fox” this container stays grey, and no question comes to it. At “empty” the notebook of Zoe this morning, with no line and no question.

1. The real world can change after Terraform wrote the state. So before each plan, it looks again.
2. It goes through the state, and asks for each id: are you still there, and what are your settings?
3. This look is the refresh. On the laptop of Tom, terraform plan shows one line for each thing.
4. It asks for calm owl, but not for brave fox. This id is not in the state of Tom.
5. And this morning, the state of Zoe was empty. So Terraform had nothing to ask for.

### 13. First, save the orders

**Picture:** The editor with shop.env: DB_HOST=tea-db-brave-fox gets a minus, DB_HOST=tea-db-calm-owl a plus. At the right the shop and the two databases: the line of new orders turns to calm-owl, green. Then the terminal, folder orders-db: one command in three lines: docker exec tea-db-brave-fox pg_dump \ / -U postgres --data-only -t orders postgres \ / | docker exec -i tea-db-calm-owl psql -U postgres; output only “COPY 3” (shorter than the real output). At “copies” the papers 1042, 1043, 1044 go as copies from brave-fox to calm-owl. At “list” the command ./shop.sh list with seven rows, 1038 to 1044, green tick.

1. Now the repair. First, no new order goes to the wrong place.
2. In the settings of the shop, Zoe writes calm owl again.
3. Then she copies the three orders. The tool pg_dump reads them from brave fox.
4. A pipe gives them to calm owl, where psql writes them into the table.
5. She lists the orders of the shop: seven orders, from the morning and from the afternoon.

### 14. Then, remove the second database

**Picture:** Two notebooks again: Tom with calm-owl, Zoe with brave-fox. At “which folder” a question mark between them, at “only” a mark on the notebook of Zoe. The terminal of Zoe: terraform destroy, lines “- name = "tea-db-brave-fox" -> null” and “Plan: 0 to add, 0 to change, 4 to destroy.”, at “reads” a blue mark on brave-fox, then “Enter a value: yes”, “Destroy complete! Resources: 4 destroyed.” At the right the container and the disk of brave-fox go away; calm-owl does not move. Then docker ps with one row “4b8d1bc0ec35  tea-db-calm-owl”, green tick.

1. Brave fox can go now. But in which folder does she remove it?
2. Only the state on her own laptop has brave fox. So she goes back to her folder.
3. She types terraform destroy. Before she says yes, she reads the name in the plan: brave fox.
4. Four things go: the container, its disk, the two words, and the line for the image.
5. Calm owl stays, because it is not in this state. With docker ps, she sees one database again.

### 15. A new name in the file

**Picture:** The laptop of Tom, both people in front of it. The editor with main.tf: resource "docker_container" "main" becomes resource "docker_container" "db". The terminal: terraform plan, “Plan: 1 to add, 0 to change, 1 to destroy.”, 1 and 1 red. At “moved” the new file moved.tf: moved { from = docker_container.main, to = docker_container.db }. The terminal gets clear: terraform plan with “# docker_container.main has moved to docker_container.db” and “Plan: 0 to add, 0 to change, 0 to destroy.”, then terraform apply, “Enter a value: yes”, “Resources: 0 added, 0 changed, 0 destroyed.” At “id” the notebook: the address main becomes db, and the id 4b8d1bc0ec35 beside it stays, green.

1. Now the state of Tom is the only one. Before they share it, they put it in order.
2. The address of the database is main. This name says nothing, so Zoe writes db in the file.
3. But the plan wants to destroy the database, and to build a new one.
4. The state has main, and the file has db. Terraform thinks that these are two things.
5. A moved block says that they are the same. She writes it, and plans again: three zeros.
6. She applies it. In the state, the address changes, and the id stays.

### 16. What is an import?

**Picture:** Docker with the database, its disk and the network tea-net, a line around the shop and the database; the network has a note “made by hand”. The notebook has four lines, and at “not in the state” a dashed fifth place, red. The terminal: docker network inspect -f '{{.Id}}' tea-net, output 01a215dd0a90... (shorter than the real output). The editor with network.tf: import { to = docker_network.tea, id = "01a215dd0a90..." } and resource "docker_network" "tea" { name = "tea-net" }; at “to” a mark on to, at “id” a mark on id, at “block of the network” a mark on resource. The terminal gets clear: terraform plan, “# docker_network.tea will be imported”, “Plan: 1 to import, 0 to add, 0 to change, 0 to destroy.”, blue mark on the last 0; terraform apply, “Enter a value: yes”, “Resources: 1 imported, 0 added, 0 changed, 0 destroyed.” The dashed place becomes the line docker_network.tea.

1. One thing is not in the state: the network between the shop and the database. Tom made it by hand.
2. An import brings a real thing into the state, and does not build it again.
3. Zoe asks Docker for the id of the network. Then she writes an import block.
4. To is the new address in the state, and id is the real thing.
5. Below it, she writes the normal block of the network.
6. She plans. One to import, and zero to destroy. This zero is important, because the shop needs it.
7. She applies, and the state has five lines.

### 17. What is drift?

**Picture:** A clock “the next morning”. The container calm-owl with a small settings card restart = unless-stopped. At “by hand” a hand changes it: the terminal line docker update --restart no tea-db-calm-owl, and the card says no, red. The file main.tf still says restart = "unless-stopped"; at “drift” a gap between the file and the card, with the word drift. The terminal. typed: terraform plan -refresh-only. Output: “Note: Objects have changed outside of Terraform”, “~ restart = "unless-stopped" -> "no"”. The terminal gets clear: terraform plan, “~ restart = "no" -> "unless-stopped"”, “Plan: 0 to add, 1 to change, 0 to destroy.”; then terraform apply, “Enter a value: yes”, “Resources: 0 added, 1 changed, 0 destroyed.”, and the card says unless-stopped, green. At the last sentence an arrow from the card to the file, “or write it into the file”.

1. The next morning, something is different. In the night, the database had a problem.
2. A teammate changed a setting by hand: after a fault, the database does not start again.
3. The file says one thing, and the real container says another. This difference is drift.
4. Zoe types terraform plan with the option refresh-only. It shows only the changes from outside.
5. A normal plan wants to set the old value again, because the file wins.
6. This is right here, so she applies it. The database starts again after a fault.
7. If the change by hand is the better one, write it into the file.

### 18. What is a backend?

**Picture:** At “one laptop” the laptop of Tom goes away into a bag with a sun, and the notebook goes with it, red. At “backend” the word, and two places: “the folder” and “a place for the team”. A server (rack) tea-server with a PostgreSQL named “state”, beside the database of the shop, not in it. The editor with backend.tf: terraform { backend "pg" {} }. At “password” a line export PG_CONN_STR=... goes from outside to Terraform, not into the file. The terminal. typed: terraform init -migrate-state. Output: “Do you want to copy existing state to the new backend?”, “Enter a value: yes”, “Successfully configured the backend "pg"!”. The notebook moves from the laptop of Tom to the server, green. Then the laptop of Zoe: at “from Git” the files come, terraform init with “Successfully configured the backend "pg"!”, terraform state list with five lines: docker_container.db, docker_image.postgres, docker_network.tea, docker_volume.data, random_pet.name.

1. The state is right now, but it is still on one laptop. If Tom is away, nobody else can work.
2. The place of the state has a name: the backend. Normally, it is your folder.
3. The team uses a second PostgreSQL database on its server, only for the state.
4. Zoe writes a backend block with the name pg. The address and the password are not in this file.
5. Tom types terraform init with migrate-state. Terraform asks to copy the state, and he types yes.
6. Zoe gets the new files from Git, and types terraform init.
7. Now she types terraform state list on her own laptop. The five lines are there.

### 19. What is a state lock?

**Picture:** The notebook on its stand in the middle, Tom left, Zoe right. The terminal of Tom: terraform apply, “Plan: 1 to add, 0 to change, 1 to destroy.”, “Enter a value:” and a cursor that waits. At “error” a small lock closes on the notebook. The terminal of Zoe: terraform plan, “Error: Error acquiring the state lock”, “Error message: Workspace is already locked: default” (shorter than the real output). At “without” for a moment two pens write into the same notebook, and the line of the first pen goes away, red. At “no” the terminal of Tom shows “Enter a value: no” and “Apply cancelled.”, and the lock opens; Zoe types terraform plan again, “No changes. Your infrastructure matches the configuration.”, green tick.

1. Now two people can use the state, also at the same time. Is this safe?
2. Tom wants a new password for the database. He types terraform apply, and reads the plan.
3. At this moment, Zoe types terraform plan. She gets an error: Terraform cannot get the state lock.
4. A state lock permits only one run at a time.
5. Without it, two runs read the same old state, and one of them writes over the work of the other.
6. Tom types no for now, and the lock opens. Zoe types plan again, and it works.

### 20. Files, state, real world

**Picture:** The big picture in three fields from left to right: Files, State, Real world. Files: main.tf, moved block, import block. State: the notebook with address and real id, on the stand “backend: PostgreSQL”, with the lock. Real world: the container tea-db-calm-owl, the volume, the network, and a hand “changes by hand”. The camera goes from field to field at “files”, “state” and “real world”. Lines at their words: refresh from State to Real world and back; plan compares Files and State; moved changes an address; import brings a real thing into State; drift stands between Files and Real world.

1. Look at the full picture. It has three fields: the files, the state, and the real world.
2. The files say what you want. The real world is what runs in Docker.
3. The state is between them. It joins each address with a real id.
4. The refresh looks at the real world, and the plan compares it with the files.
5. A moved block changes an address. An import adds a real thing. Drift is a change by hand.
6. The backend is the place of the state, and the lock lets in one run at a time.

### 21. The small change, one more time

**Picture:** The laptop of Zoe, folder orders-db. The editor: memory = 256 gets a minus, memory = 512 a plus. The terminal: terraform apply, “~ memory = 256 -> 512”, “Plan: 0 to add, 1 to change, 0 to destroy.”, at “reads” a green mark under the line, “Enter a value: yes”, “Resources: 0 added, 1 changed, 0 destroyed.”, “database = "tea-db-calm-owl"”. At the right the container calm-owl gets a larger memory bar and keeps its id 4b8d1bc0ec35. Then ./shop.sh list with seven rows. Below, small, two lines: “morning: 4 to add” red, “now: 1 to change” green.

1. Now Zoe makes her small change again: more memory for the database.
2. She types terraform apply on her own laptop. This time, she reads the last line of the plan.
3. Zero to add, one to change, zero to destroy. This is the change that she wants.
4. She types yes. The database is still calm owl, with the same id.
5. She lists the orders one more time, and all seven are there.
6. It is the same change and the same command as in the morning. Only the state is different.

### 22. Do you need a shared state?

**Picture:** Three questions from top to bottom, each with its answer at the right, each at its sentence. “Alone, one laptop?” with a laptop, a notebook in it and a second notebook as a copy, green. “Two people?” with two laptops and one notebook on a stand with a lock. “A pipeline?” with a pipeline and the same stand. At “from the first day” a small calendar with the first day marked.

1. Do you need a backend for the team? Ask who runs Terraform.
2. You work alone, on one laptop. Then the file in your folder is enough. Keep a safe copy of it.
3. Two people run it. Then you need one state, in one place, with a lock.
4. A pipeline runs it. Then you need this too, because the pipeline begins with an empty folder.
5. Do it from the first day, because then you never have a second state to repair.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Do: “Read the number of add too”, “Protect the state like a password”, “Say 0 to destroy before an import”. Do not: “Edit the state by hand”, “Commit the state to Git”, “Break the lock of a run that works”.

1. Some rules help you with each state.
2. Read the number before the word add too, because too many new things are a sign of an empty state.
3. Protect the state like a password, because it has passwords in plain text.
4. Apply an import only with zero to destroy, because a wrong block can replace the real thing.
5. Do not edit the state by hand, because one wrong id joins your file with another thing.
6. Do not put the state into Git, because Git keeps each old copy for a long time.
7. Do not break a lock that a run still needs, because then two runs write at the same time.

### 24. One book for the team, and your turn

**Picture:** Zoe in the meeting room again, calm, the laptop before her. The screen shows the order list of the store with 1038 to 1044, green. The stock book of the opening on its stand between the two desks, green, with the lock and the names Tom and Zoe; it lists one database, tea-db-calm-owl. At “morning” the red second book for a moment, then it goes away. Below two steps for the viewer: “1. Where is the state file, and who has it?” and “2. A laptop? Move it to a backend with a lock”.

1. The meeting again. The store sees all seven orders, and the shop has one database.
2. In the morning, the files were the same on both laptops. But there were two states.
3. Now the team has one state, in one place, with a lock.
4. Terraform knows only what is in its state.
5. Today, ask in your team: where is the state file, and who has it?
6. If the answer is a laptop, move the state to a backend with a lock.
