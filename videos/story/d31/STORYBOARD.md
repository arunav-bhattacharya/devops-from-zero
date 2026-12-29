# Your first Terraform: storyboard

**Claim:** Write down what must exist, and the tool compares this with the real world and makes the difference.

**The idea:** Rosa looks after the Teashop. Its server dies while she is on holiday, and its forty settings were only in her head. A builder with a drawing and a notebook shows the parts one time, in steps 4 and 5. After that, the story is only the work of Rosa: she writes one container as a file, reads the plan, builds it, changes it, loses it and gets it back from the file.

| Real thing | In the story |
|---|---|
| The Terraform file | The drawing |
| Terraform | The builder |
| The state | The notebook of the builder |
| The real container or server | The house |
| The plan of Terraform | The list of work before the start |

## Where the comparison stops

1. A builder can come alone and look. Terraform looks only when you call it, so a change by hand stays until the next run. Step 14 says this.
2. The Teashop, the forty settings, the two years and the closed day are examples. The film builds one container with few settings on a laptop, not a server in a cloud with forty.
3. The file gives the setup back, not the data. Step 18 says this.
4. Each terminal line comes from a real run (redo/brief/runs/d31) with Terraform 1.17.3 and the provider kreuzwerker/docker 4.7.0. The film shows long outputs in a short form. The rebuild after docker rm took 4 to 10 seconds in three runs, with a busy computer.
5. The two commands of the office in the last step ran in a new folder with only main.tf and the lock file, on the same laptop, not on a second server.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Forty settings in one head |  | 44 s |
| 2 | A server is more than one machine |  | 35 s |
| 3 | A list of commands is not enough |  | 36 s |
| 4 | The builder with no drawing | Building site | 24 s |
| 5 | A drawing, a notebook and the house | Building site | 34 s |
| 6 | What is Infrastructure as Code? |  | 34 s |
| 7 | Say what must exist |  | 28 s |
| 8 | What is a provider? |  | 33 s |
| 9 | What is a resource? |  | 40 s |
| 10 | Two checks that touch nothing |  | 26 s |
| 11 | What is the plan? |  | 36 s |
| 12 | Apply, and say yes |  | 26 s |
| 13 | What is the state? |  | 32 s |
| 14 | The same command again |  | 33 s |
| 15 | The full path in one picture |  | 25 s |
| 16 | A small change |  | 27 s |
| 17 | A large change |  | 35 s |
| 18 | The bad day, as a test |  | 34 s |
| 19 | Remove all of it |  | 24 s |
| 20 | When do you need it? |  | 24 s |
| 21 | Dos and don’ts |  | 40 s |
| 22 | The garden gate again, and your turn |  | 34 s |

Total: about 11:46.

### 1. Forty settings in one head

**Picture:** Rosa on holiday at a garden gate with her phone (rosa-phone). The large phone shows a call from “Office”, with the words “The server is dead.” and at sentence 2 “How was it set up?”. Signs: Expected “Open in minutes” (green), Wrong “Closed all day” (red). Behind the scene, at “plan”: a building plan on a drawing board, straight and large, with exact lines for walls and doors. Small rooms have names: “shop page”, “payments”, “stock”. The largest field in the middle has only a dashed edge and is empty: “server of the shop”, red. At the title the same plan with the field filled in green: a drawn room with its measures and the sign “main.tf”.

1. Your phone rings on holiday, and it is the office: the server of the tea shop is dead.
2. The team has a new, empty server, but nobody knows how the old one was set up.
3. Two years ago, you clicked through its forty settings by hand, and you wrote nothing down.
4. Now you stand at a garden gate and try to remember each one. The shop is closed all day.
5. A server that runs needs no plan, so for two years, nobody saw that no plan was there.
6. With Terraform, you write the setup into a file, and the tool builds it from this file.
7. In this video, you write such a file, read the plan, and let the tool build a small shop.

### 2. A server is more than one machine

**Picture:** Rosa at her desk with a laptop. At the left the page of a cloud provider as a form with many fields (four rows by ten small fields, no brand): “size”, “system”, “disk”, “port 443” can be read; one of them gets a mark at “setting”, with a question mark beside it at “who”. A counter goes to 40 at “forty”. At “gone” the page goes away, and only the empty white sheet at the right stays. At “infrastructure” three known signs with names: server (rack), network, storage, and a bracket over them with the word “infrastructure”. A small note: “Example numbers”.

1. This was the holiday of Rosa, an engineer who looks after the Teashop, an online shop for tea.
2. Back at her desk, she opens the page of the cloud, where she clicked the forty settings.
3. A page shows a setting, for example the size or a port, but not who chose it, or why.
4. Now the server is gone, and an empty sheet is all that she has.
5. All that an app needs around it has a name: infrastructure.
6. It is the servers, the networks and the storage. Rosa wants to write it down.

### 3. A list of commands is not enough

**Picture:** The black terminal in the home folder (~, because the folder teashop comes in step 8). First the command docker run in two lines with its output, the long id (shortened: 127ae5defd24...), and at the right a shipping container with the name tea-shop. Then the same command again: “Conflict. The container name "/tea-shop" is already in use”, red mark on “already in use”. At “steps” a paper with three numbered lines: 1. get the image, 2. start the container, 3. open the port; a red cross on line 2 at the second run. At the end docker rm -f tea-shop, and the container goes away.

1. Her first idea is a script: a file with the commands, one after the other.
2. She tries it with Docker on her laptop. Docker run starts a container with the name tea-shop.
3. A container is a closed box with one program. Here it is a web server for a small shop page.
4. Then she runs the same command again, and it fails: the name is already in use.
5. A script knows only the steps. It does not look at what is there already.
6. So for each new case, Rosa must write more code. She removes the container again.

### 4. The builder with no drawing

**Picture:** Soft 3D: a building site in the sun. A builder with a helmet stands before a finished house with a red door and two windows. No paper in the hand; a thought with a question mark. At “second” a second plot beside it: the house there gets three windows and a door at the wrong side. A dashed line compares the two; the wrong window and the door are red.

1. Think of a builder who builds a house, with no drawing.
2. Everything is in the head of the builder: the walls, the door, the windows.
3. The house is good, and nobody asks a question.
4. Two years later, somebody wants the same house one more time.
5. The builder tries to remember, but the door is in another place, and one window is too many.

### 5. A drawing, a notebook and the house

**Picture:** The same site. Now a drawing board with the drawing of the house stands at the left, the builder with a notebook in the middle, the house at the right. At “compares” three thin lines come one after the other: drawing, notebook, house. In the drawing is a small shed that the house does not have: at “missing” its place at the house has a dashed edge. The builder shows a short list: “+ one shed”. After a nod the shed comes, green, and the notebook gets one new line. At the next visit the list is empty, with a green tick.

1. A better builder works from a drawing. It shows how the house must be at the end.
2. And in a notebook, the builder writes what is built, and where it stands.
3. At each visit, the builder compares three things: the drawing, the notebook and the house.
4. Then the builder shows a list of the work that is missing, and waits for a yes.
5. The shed is missing, so the builder builds the shed, and nothing else.
6. At the next visit, nothing is missing. The list is empty, and the builder goes home.

### 6. What is Infrastructure as Code?

**Picture:** Flat again. Four pairs come one after the other, each at its word: the file main.tf = the drawing; Terraform (its known sign) = the builder; the state = the notebook; the container = the house. Then the pairs go away and the file main.tf stands large in the middle, on a branch of Git with three commits: “add the shop page”, “open port 8090”, “restart rule”. At “reviews” a pull request with one green plus line and a tick. Under it “Infrastructure as Code”.

1. Rosa wants this builder for her shop. The drawing is a text file, and the builder is Terraform.
2. The notebook is the state, and the house is the real container or the real server.
3. This way of work has a name: Infrastructure as Code.
4. The setup is a text file, so it can live in Git, beside the code of the shop.
5. Git shows who changed a setting, when, and why. A teammate reviews the change before it is real.
6. And with the file, a second person can build the same thing again.

### 7. Say what must exist

**Picture:** Two cards of equal size. Left “Steps”: a list 1, 2, 3 with arrows (get the image, start the container, open the port). Right “Result”: one container with three labels: name tea-shop, port 8090, page “The Teashop is open”. At “desired state” the right card gets the blue mark and this name. Below: Terraform between the card and a dashed empty place; at “makes the difference” the empty place becomes the container.

1. A script says: do this, then this. A Terraform file says something different.
2. It says what must exist at the end: one container, with this name, on this port.
3. This is the desired state. The order of the steps is the job of Terraform.
4. Terraform is a program for the terminal. It reads the file, and looks at the real world.
5. Then it makes the difference: what is missing comes, and what is there already stays.

### 8. What is a provider?

**Picture:** The editor with the first ten lines of main.tf; the block required_providers gets a mark, then source and version at their words. Beside it Terraform in the middle, with a plug at its side; three platforms at the right: Docker, AWS, GitHub (known signs), each with its own plug. Only the one of Docker lights up. Then the terminal. typed: terraform init. Output, four lines: “Initializing provider plugins...”, “- Installing kreuzwerker/docker v4.7.0...”, “Terraform has created a lock file .terraform.lock.hcl”, “Terraform has been successfully initialized!”. The lock file comes as a small file with a padlock and “4.7.0” at “lock file”.

1. Terraform itself does not know Docker, or a cloud. For each platform, it needs a provider.
2. A provider is a small program that translates between Terraform and one platform.
3. Rosa makes a folder and a file, main.tf. At the top, she names the provider for Docker.
4. The source says where it comes from, and the version says which one.
5. Then she types terraform init. Terraform gets the provider from the internet.
6. It also writes a lock file with the exact version, so each teammate gets the same one.

### 9. What is a resource?

**Picture:** The editor with lines 12 to 30 of main.tf, large; the block docker_image comes at “first”, the block docker_container at “second”. In the container block one mark goes with the voice: name, image, ports (external 8090), upload (content). At the right the container is drawn as a dashed outline that gets each label at its word: “tea-shop”, “nginx:1.28”, a door with “8090”, a page with “The Teashop is open”. At “image” an arrow goes from docker_image.nginx.image_id up to the first block. The outline stays dashed: nothing exists yet.

1. A resource is one thing that must exist. In the file, it is a block with two names.
2. The first name is the kind of the thing. The second one is the name that Rosa gives it.
3. The first block is the image: the packed web server, from which a container starts.
4. The second block is the container. Its name in Docker is tea-shop.
5. Its image comes from the block above, so Terraform knows that the image is first.
6. Port eighty ninety is its door on the laptop. The last setting is the text of the shop page.
7. Now the full setup of this small shop stands in thirty lines.

### 10. Two checks that touch nothing

**Picture:** The terminal: terraform fmt with the output main.tf; beside it the editor, where one line moves by one space and the equal signs stand in one column. Then terraform validate with “Success! The configuration is valid.” Before the success, at “wrong word”, for a short time the word “extern” in red in the editor with “Did you mean "external"?”, then it is external again. At the last sentence the image name “nginx:1.28” gets a question mark and the note “validate does not ask Docker”.

1. Two small commands check the file before Terraform does any work.
2. Terraform fmt puts the lines in order: the same spaces for each person in the team.
3. Terraform validate reads the file and finds a wrong word, for example extern in place of external.
4. The answer for the file of Rosa: the configuration is valid.
5. This does not mean that the setup works, because the check does not ask Docker.

### 11. What is the plan?

**Picture:** The terminal. typed: terraform plan. The output, seven lines: “# docker_container.shop will be created”, “+ name = "tea-shop"”, “+ restart = "no"”, “+ id = (known after apply)”, “+ external = 8090”, “# docker_image.nginx will be created”, “Plan: 2 to add, 0 to change, 0 to destroy.” (a note: “shorter than the real output”). At “plus” the plus signs turn green. At “last line” a mark on the last line, its three numbers large at the right: 2 add, 0 change, 0 destroy. At “empty” docker with no container in it.

1. Now Rosa types terraform plan. The plan is the list of work that Terraform shows before it starts.
2. Each line with a plus is new. The container and the image do not exist, so the list has both.
3. Rosa finds her settings again: the name, the port, and a restart rule with its normal value, no.
4. Known after apply means: Docker gives this value later, the id for example.
5. The last line is the most important one: two to add, zero to change, zero to destroy.
6. Docker is still empty. A plan reads, but it does not build.

### 12. Apply, and say yes

**Picture:** The terminal. typed: terraform apply. Then “Plan: 2 to add, 0 to change, 0 to destroy.”, “Enter a value: yes”, “docker_image.nginx: Creation complete after 0s”, “docker_container.shop: Creation complete after 1s”, “Apply complete! Resources: 2 added, 0 changed, 0 destroyed.” At the right Docker: at “image” the image comes, at “container” the dashed outline of step 9 becomes a real container with the name tea-shop. Then the terminal gets clear: curl localhost:8090, output “The Teashop is open”, and a small browser page with the same text and a green tick.

1. To build it, she types terraform apply. It makes a new plan and shows the list again.
2. Then it stops and waits. Only the word yes starts the work.
3. Rosa types yes. The image comes first, and then the container, in about one second.
4. Two added. But is the shop really open? She asks the port with curl.
5. The answer is the text from her file: the Teashop is open.

### 13. What is the state?

**Picture:** At the left the folder teashop with a new file: terraform.tfstate. It opens as a notebook page (flat) with two columns, “name in the file” and “real id”: docker_container.shop | 2b9a62a62049. At the right the terminal: docker ps, with “2b9a62a62049   tea-shop”. At “same” a line joins the two ids. Then main.tf, state and container stand in one row, with the state in the middle. At “password” a red mark on the state file, and a crossed line from it to Git.

1. After apply, the folder has a new file: terraform.tfstate. This is the state.
2. It is the notebook. It keeps the name from the file and the real id together.
3. In the file, the container is docker container shop. In Docker, a long id stands for it.
4. Rosa looks with docker ps, and finds the same id there.
5. Without the state, Terraform does not know which container belongs to its file.
6. The state can also hold a password as normal text, so it does not go into Git.

### 14. The same command again

**Picture:** The terminal: terraform apply, output “docker_container.shop: Refreshing state... [id=2b9a62a62049...]” and “No changes. Your infrastructure matches the configuration.” Above it the three things in one row: main.tf, state, container, with two lines between them; each line gets a green tick, one after the other. Small at the left the failed docker run of step 3 with its red cross. At “by hand” a hand turns a setting on the container; Terraform sleeps (grey) until a command comes, then the line turns red.

1. What happens when Rosa runs apply a second time? The script failed at this point.
2. Terraform takes each id from the state and asks Docker for the real settings.
3. The file, the state and the container agree. The answer: no changes.
4. So she can run it as frequently as she wants, and the result is the same.
5. One difference from the builder: Terraform never comes by itself. It looks only when you call it.
6. If somebody changes the container by hand, nobody sees it until the next plan.

### 15. The full path in one picture

**Picture:** One big picture with three fields from left to right: Write, Compare, Build. Write: main.tf with the provider and the two resources. Compare: Terraform with the plan, the state below it. Build: Docker with the container tea-shop. The camera goes from field to field with the voice. At “back” the id goes from the container back into the state. At the end all three fields are seen, and a round arrow leads from Build back to Write.

1. This is the full path in one picture: write, compare, build.
2. Rosa writes main.tf. It names the provider and the things that must exist.
3. Plan compares the file, the state and the real world, and shows the difference.
4. Apply builds the difference through the provider, here in Docker.
5. The new id goes back into the state, and the next change begins at the file again.

### 16. A small change

**Picture:** The editor: the new line restart = "unless-stopped" comes into the container block, green plus in front. The terminal: terraform apply, then “# docker_container.shop will be updated in-place”, “~ restart = "no" -> "unless-stopped"”, “Plan: 0 to add, 1 to change, 0 to destroy.”, “Enter a value: yes”, “Apply complete! Resources: 0 added, 1 changed, 0 destroyed.” The wave sign stands large beside it at “wave”. At the right the container: its label restart changes, and its id 2b9a62a62049 stays, with a green tick.

1. Now something changes. When the container stops because of an error, Docker must start it again.
2. Rosa adds one line to the file: the restart rule, unless stopped.
3. Apply shows a new sign: a small wave. It means that a setting changes, and the thing stays.
4. Zero to add, one to change, zero to destroy. She types yes.
5. Docker changes the rule on the same container. Its id is the same as before.

### 17. A large change

**Picture:** The editor: 8090 becomes 8091 in the line external. The terminal: terraform apply, then “# docker_container.shop must be replaced”, “~ external = 8090 -> 8091 # forces replacement”, “Plan: 1 to add, 0 to change, 1 to destroy.” “forces replacement” and “1 to destroy” get red marks at their words. The signs minus and plus stand large. Only after the yes: at the right the container with the id 2b9a62a62049 goes away, then a new one comes with the id 96df932c2aae. At “database” a cylinder with data for a moment, which becomes empty (red). Then curl localhost:8091 with “The Teashop is open”.

1. The next change looks small too: the port, from eighty ninety to eighty ninety-one.
2. But this time, the plan shows a minus and a plus. The line ends with: forces replacement.
3. Docker cannot change the port of a container. So the old one goes, and a new one comes.
4. The last line says it too: one to add, one to destroy.
5. For this small shop, that is fine: a short break, and a new id for the container.
6. For a database, it can be the loss of all data. So read the plan before you type yes.

### 18. The bad day, as a test

**Picture:** The terminal. typed: docker rm -f tea-shop. The container falls out of the picture. curl localhost:8091: “Failed to connect to localhost port 8091”, red. Then the terminal gets clear: terraform apply, “Plan: 1 to add, 0 to change, 0 to destroy.”, “Enter a value: yes”, “Apply complete! Resources: 1 added, 0 changed, 0 destroyed.” The container comes back with name, port and page, each label taken from main.tf; its id is new: 4762960a3816. curl shows “The Teashop is open”, green tick. At “orders” a box “orders” that stays empty, red, and beside it a backup as a cylinder with the word backup.

1. Now Rosa tests the bad day. With docker rm, she removes the container by hand.
2. The shop does not answer. This time, it is only her laptop.
3. She types apply. The state knows an id, but Docker does not have it any more: one to add.
4. She types yes, and in seconds, the shop is open again, with the same name, port and page.
5. Nobody had to remember a setting. Everything came from the file.
6. But the file gives back the setup, not the data. The orders of a shop need a backup.

### 19. Remove all of it

**Picture:** The terminal: terraform destroy, “Plan: 0 to add, 0 to change, 2 to destroy.”, “Enter a value: yes”, “Destroy complete! Resources: 2 destroyed.” At the right Docker with two containers: tea-shop, with a thin line to the state, and by-hand, with no line. At “only” tea-shop goes away and its line in the notebook too; by-hand stays with a green tick. At “file” main.tf glows at the left: it is still there.

1. The test is over, so Rosa removes the shop with terraform destroy.
2. The list has only minus signs: two to destroy. She reads it, and types yes.
3. Terraform removes only what is in its state.
4. Another container, which she started by hand, stays. Terraform does not know it.
5. The file is still there, so one apply brings the shop back again.

### 20. When do you need it?

**Picture:** Two questions from top to bottom, each with its answer at the right. First: “One or two containers on one computer” with the file compose.yaml and docker compose up, green. Second: “Servers, networks, storage, and others must build it again” with main.tf and Terraform, green. Between them a small scale: one computer, many platforms.

1. Do you need Terraform for each container? Two cases help you.
2. You have one or two containers on one computer.
3. Then Docker Compose is enough. It is also a file, and you learn less.
4. Or you have servers, networks and storage, and other people must build them again.
5. Then write them in Terraform. One tool and one language work for many platforms.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. The last sentence gets a line of its own below the two columns.

1. Some rules help you from the first file on.
2. Read the last line of the plan aloud, because one small edit can destroy a thing.
3. Commit the lock file, because then all of you work with the same provider.
4. Build the setup from the file one time as a test, because only this shows that nothing is missing.
5. Do not commit the state, because it can hold passwords.
6. Do not change a thing by hand, because the next apply takes your change away.
7. Do not write yes before you read, because Terraform has no way back.
8. And think of the data: the file does not keep it.

### 22. The garden gate again, and your turn

**Picture:** Rosa at the garden gate again, calm, the phone in her hand. The phone shows a message from the office: “New server is ready. Where is the setup?” and her answer: “In Git: folder teashop”. Then the terminal of the office with two commands: terraform init, terraform apply, the plan, yes and “Apply complete!”; then a message of the office on the phone: “The shop is open!”. The building plan of the opening, small, with its green field main.tf. Below two steps for the viewer: “1. Choose one server or service” and “2. Write its first three settings into a file”.

1. Look at the garden gate one more time. The server is dead again, but now the setup is in Git.
2. The office takes the folder from Git and types two commands: terraform init, and terraform apply.
3. They read the plan, type yes, and the shop is open. Rosa stays on holiday.
4. Write down what must exist. The tool compares it with the real world, and makes the difference.
5. Now choose one server or service of yours. Can another person build it again today?
6. If not, write its first three settings into a file.
