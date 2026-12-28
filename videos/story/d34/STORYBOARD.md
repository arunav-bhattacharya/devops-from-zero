# One module for test and production: storyboard

**Claim:** Write the shape one time as a module, and give each environment only the few values that differ.

**The idea:** The mail program of the Teashop thanks Frank with the name Test Testman, because one line in the copied folder of production still names the test database. A paper pattern shows the cure one time, in steps 4 and 5: one shape, many sizes, and nobody draws the shirt again. After that, the story is only the work of Peter: he moves the mail program into a module, calls it from two short folders, brings the running containers over with moved blocks, and writes a test that catches the old mistake.

| Real thing | In the story |
|---|---|
| The module | The paper pattern |
| The inputs of the module | The size that you choose |
| The module call in each environment | One order for one size |
| The real containers | The finished shirts |
| The outputs | The label with the size in the collar |

## Where the comparison stops

1. A finished shirt stays as it is when the pattern changes. A change in a module reaches each environment that uses it, at its next apply. Step 6 says this.
2. The Teashop, Frank, his order, the two hundred emails and the twelve stamps are examples. In the lab, four settings carry the name of the environment or its port, and not twelve.
3. The mail program of the lab is a small script. It prints the email and sends nothing.
4. Both databases stand in one network, and neither asks for a password. With separate networks, the same fault gives an error: we measured it (more.log). Step 2 says that they share a network.
5. The mock provider also accepts settings that the real Docker refuses. Step 18 says this.
6. The Git address of step 21 is an example. We measured the same steps with a local repository.
7. Each terminal line comes from a real run (redo/brief/runs/d34) with Terraform 1.17.3 and the provider kreuzwerker/docker 4.7.0. The film shows long outputs in a short form.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Test Testman, thank you for your order |  | 46 s |
| 2 | The right address, the wrong order |  | 36 s |
| 3 | Two folders, and three lines that differ |  | 35 s |
| 4 | A paper pattern for each size |  | 24 s |
| 5 | Nobody draws the shirt again |  | 23 s |
| 6 | The pattern is a module |  | 29 s |
| 7 | What is an environment? |  | 37 s |
| 8 | What is a module? |  | 32 s |
| 9 | What does the module ask for? |  | 35 s |
| 10 | What does the module give back? |  | 26 s |
| 11 | Two short folders |  | 37 s |
| 12 | Terraform must find the module first |  | 22 s |
| 13 | What is a validation? |  | 31 s |
| 14 | The plan wants to destroy both things |  | 36 s |
| 15 | Test first |  | 27 s |
| 16 | Then production |  | 37 s |
| 17 | What is terraform test? |  | 42 s |
| 18 | What is a mock provider? |  | 36 s |
| 19 | The old mistake, on purpose |  | 32 s |
| 20 | One change for both |  | 35 s |
| 21 | A module from another team |  | 30 s |
| 22 | Do you need a module? |  | 27 s |
| 23 | Dos and don’ts |  | 40 s |
| 24 | Thank you, Frank Weber, and your turn |  | 32 s |

Total: about 13:03.

### 1. Test Testman, thank you for your order

**Picture:** Frank, a customer of the Teashop, in the hallway of his home with his phone (cu10-hallway). The large phone shows a mail app: from “Teashop”, to “frank@example.com”, subject “Your order 1250”. At “order” the text: “Thank you, Test Testman, for your order 1250: one test product”; red at “Test Testman”. At “forty euros” a small line “his order: Earl Grey tea, 40 euros”. Signs: Expected “Your tea order” (green), Wrong “Test Testman” (red). At “two hundred” the small line “today: 200 emails”. Behind the scene, at “copy”: a sheet of twelve equal stamps, straight and large. Each stamp is one setting of production and carries the word prod. At “one line” the stamp in the middle turns out to have another picture and the word test, red. At the title the sheet comes from one printing plate, and all twelve stamps carry the word prod, green.

1. Frank ordered tea for forty euros, and now an email from the shop comes.
2. Thank you, Test Testman, for your order of one test product.
3. Frank thinks that his order is lost, so he calls the shop.
4. This morning, two hundred customers got the same wrong email, and no program showed an error.
5. The settings of the real shop were a copy of the test settings, and one line was still old.
6. So the mail program had his right address, but it looked up his order in the test database.
7. A module cures this: you write the settings one time, and use them for test and for production.
8. In this video, you write one module, use it two times, and test it with no real server.

### 2. The right address, the wrong order

**Picture:** Peter, engineer of the Teashop, at his desk with his laptop. At “small program” at the right the mail program as a container mailer-prod with an envelope sign; from the left the shop gives it two small papers: “order 1250” and “frank@example.com”. At “database” a line goes from the container to a database. The terminal in the folder mailer: curl localhost:8202/mail/1250/frank@example.com, output “To: frank@example.com”, “Thank you, Test Testman, for your order 1250:”, “one test product”. Green mark on the address, red mark on Test Testman. At “practice orders” the database opens: it is db-test, its rows are 1249, 1250, 1251, each with Test Testman; beside it, grey, db-prod with 1250 Frank Weber, Earl Grey tea, 40 euros. At “same network” a line around both databases and the mail program.

1. This is Peter, an engineer of the Teashop. This morning, he started a new program for the emails.
2. The shop gives it two things: the number of the order, and the address of the customer.
3. The program looks up the number in a database, and writes the email.
4. With curl, Peter asks for the email of order twelve fifty. Right address, wrong name.
5. The test database is full of practice orders. It has one for each number, so it also has this one.
6. Both databases stand in the same network, so the program got an answer, and no error.

### 3. Two folders, and three lines that differ

**Picture:** The tree of the folder mailer: envs/test/main.tf and envs/prod/main.tf. At “copy” the first folder makes the second one. At “forty-one” the number 41 at each file. The terminal, folder mailer: diff envs/test/main.tf envs/prod/main.tf, output (only the lines with < and >): name = "mailer-test" and "mailer-prod", "SHOP_ENV=test" and "SHOP_ENV=prod", external = 8201 and 8202. Three green ticks. At “does not show” an empty place below with a question mark. The terminal gets clear: grep DB_HOST envs/*/main.tf, output “envs/prod/main.tf:    "DB_HOST=db-test",” and “envs/test/main.tf:    "DB_HOST=db-test",”; red mark on db-test in the line of prod. At “cannot know” the sign of Terraform with “No changes.” beside it.

1. The team has one folder for test and one for production. The second one began as a copy.
2. Each folder has one file with forty-one lines. Peter compares the two files with diff.
3. Three lines are different: the name, the kind of shop, and the port. All three are right.
4. But diff does not show a line that must be different and is not.
5. He looks for the database with grep. Production has the line of the test: db-test.
6. A database with this name is there. So Terraform cannot know that it is the wrong one.

### 4. A paper pattern for each size

**Picture:** Soft 3D: a sewing room with a large table. On the table a paper pattern of a shirt, with lines for the sizes small, medium and large. At “choose” the tailor marks the line medium. At “cut” the scissors follow this line in blue cloth. At “shirt” the finished shirt hangs on a rail, and in its collar the label “medium”.

1. Think of a person who sews shirts. She has a pattern: the shape of the shirt on paper.
2. The pattern has lines for each size. She chooses a size, puts the paper on the cloth, and cuts.
3. Then she sews the parts together, and puts a label with the size into the collar.
4. The first shirt is medium. It hangs on the rail.

### 5. Nobody draws the shirt again

**Picture:** The same sewing room. At “large” she takes the same paper and marks the line large; a second, larger shirt comes to the rail, with the label “large”. At “draws it again” for a moment a hand that draws a second pattern with free hand, one sleeve too short, red; then it goes away. The one paper pattern stays in the middle, with the two shirts at its right.

1. The next order is for a large shirt. She takes the same paper, and chooses another line.
2. She does not draw the shirt again for the next size.
3. If she draws it again, one sleeve can be wrong, and nobody sees it before the first customer.
4. With one pattern, both shirts have the same shape. Only the size is different.

### 6. The pattern is a module

**Picture:** Flat again. Pairs come one after the other, each at its word: the paper pattern = the module (a folder with files); the size = the inputs env and port; one order for one size = the call in each environment; the shirts = the containers mailer-test and mailer-prod; the label = the outputs. At “stops” a finished shirt on the rail beside a changed pattern: the shirt stays as it is. At “reaches” the module changes one line, and an arrow goes to test and to prod with the words “at the next apply”.

1. In Terraform, the paper pattern is a module, and the size is its input.
2. Each order for one size is a call of the module. The shirts are the real containers.
3. And the label in the collar is an output: the module tells you what it made.
4. The picture stops at one point. A finished shirt stays as it is when the pattern changes.
5. A change in a module reaches each place that uses it, at the next apply.

### 7. What is an environment?

**Picture:** Two equal fields side by side, “test” at the left and “production” at the right. In each one at its word: the mail program (mailer-test, mailer-prod) and the database (db-test, db-prod). At “engineers” Peter at the left field, at “customers” Frank at the right field. In test, the envelope goes to “test-inbox@example.com”; in production to “frank@example.com”. At “not equal” the three small tags name, port, database blink in both fields. At “crossed” the red line from mailer-prod to db-test, then it goes. At “gate” a card with the two meanings, side by side; it goes away before “Test is for the engineers”.

1. An environment is one full copy of a system for one purpose.
2. Be careful with this word. On GitHub, it was a gate before a job. Here, it is the full copy.
3. Test is for the engineers. They try each change there, and a mistake hurts nobody.
4. Production is for the customers. Its emails go to real people.
5. Both need the same shape, or the test tells you nothing about production.
6. But some values must be different: the names, the port, and the database.
7. And no line may go from one environment into the other. Here, this occurred.

### 8. What is a module?

**Picture:** The tree of the folder mailer. At “folder” the new folder modules/mailer comes, empty. At “moves” the two blocks resource "docker_image" "mail" and resource "docker_container" "mail" go from envs/test/main.tf into modules/mailer/main.tf. At “program itself” the file mailer.pl goes into the folder too. Then the editor with modules/mailer/main.tf: resource "docker_container" "mail" { name = "mailer-test" ... env = ["SHOP_ENV=test", "DB_HOST=db-test"] ... external = 8201 }. At “still” a blue mark on the four values with test and 8201.

1. A module is a folder with Terraform files that another folder can use.
2. Peter makes a new folder with the name modules slash mailer.
3. He moves two blocks into it: the image, and the container of the mail program.
4. The program itself is one small file, and it goes into this folder too.
5. Now the shape stands in one place. But the values of the test are still in it.
6. A pattern with only one size does not help. So these values must come from outside.

### 9. What does the module ask for?

**Picture:** The editor with modules/mailer/variables.tf: variable "env" { type = string } and variable "port" { type = number }; each comes at its word. Then modules/mailer/main.tf: each fixed value turns into a new one at its word: name = "mailer-${var.env}", "SHOP_ENV=${var.env}", "DB_HOST=db-${var.env}", external = var.port. At “prod” a small example moves: prod goes into ${var.env}, and mailer-prod and db-prod come out, green. At “nobody types” the line with DB_HOST large, green mark.

1. The values from outside are the inputs. In the module, each input is a variable block.
2. Peter asks only for what really differs: env, the word for the environment, and the port.
3. The module makes all other values from these two. The name is mailer, and then the word env.
4. The database gets its name in the same way: D B, and then the word env.
5. Give it the word prod, and the program reads the database of production.
6. So nobody types the name of the database again, and nobody can forget to change it.

### 10. What does the module give back?

**Picture:** A box modules/mailer in the middle with walls that hide what is in it: the image and the container, pale. At the left two openings env and port. At “see inside” a hand from outside stops at the wall. At “output” an opening at the right with address and container. The editor with modules/mailer/outputs.tf: output "address" { value = "http://localhost:${var.port}" } and output "container" { value = docker_container.mail.name }. At “shop” the shop takes the paper http://localhost:8202.

1. The shop must know where the mail program is. But another folder cannot see inside a module.
2. It sees only the outputs: the values that the module gives back.
3. Peter writes two of them. One is the address of the program, with its port.
4. The other one is the name of the container.
5. All other things stay inside. So he can change them later, and no other folder breaks.

### 11. Two short folders

**Picture:** Two editors side by side: envs/test/main.tf and envs/prod/main.tf. In both, the forty-one old lines go away, and the new file comes, block by block at its word: provider "docker" {}, then module "mailer" { source = "../../modules/mailer", env = "test", port = 8201 }, then output "address" { value = module.mailer.address }. At the right env = "prod" and port = 8202. At “two lines” a green mark on these two lines in both files, and “41 lines” becomes “21 lines”. At “state” one open notebook below each folder.

1. The folder where you type terraform has a name too: it is the root module.
2. Peter has two of them, one for test and one for production. He makes both files short.
3. First, the provider. Then one module block: source is the way to the folder of the module.
4. Below it stand the two inputs. In test, env is test. In production, env is prod.
5. The last block passes on the address. Now only two lines differ, and he can read them at a glance.
6. Each folder keeps a state of its own. So a plan for test never touches production.

### 12. Terraform must find the module first

**Picture:** The terminal, folder mailer: cd envs/test. Then terraform plan, output “Error: Module not installed” and “This module is not yet installed. Run "terraform init" to install all modules”, red. The terminal gets clear. typed: terraform init. Output: “Initializing modules...”, “- mailer in ../../modules/mailer”, “Terraform has been successfully initialized!”. At “writes down” a line goes from envs/test to modules/mailer in a small tree of the folders, green.

1. Peter begins with test. He goes into the folder envs slash test, and types terraform plan.
2. It stops with an error: module not installed.
3. After each new module block, Terraform needs an init, also when the provider is there already.
4. He types terraform init. It finds the folder of the module, and writes down the way to it.

### 13. What is a validation?

**Picture:** The editor with envs/test/main.tf: at “tset” env = "test" becomes env = "tset", red. A small picture: the module makes the name db-tset, and no database with this name is there. Then the editor with modules/mailer/variables.tf: in variable "env" the block validation { condition = contains(["test", "prod"], var.env), error_message = "The env must be test or prod." }. The terminal, folder test: terraform plan, output “Error: Invalid value for variable”, “var.env is "tset"”, “The env must be test or prod.” At “stops” a red stop between the plan and Docker. At “right word” env = "test" again, green.

1. One word now decides the names and the database. So a wrong word is dangerous.
2. A validation is a rule for an input. Peter writes it into the module: only test or prod.
3. He tries it, and changes two letters in the word test. Then he types terraform plan.
4. The plan stops: env must be test or prod. Terraform builds nothing.
5. The rule stands in the module, so it helps each folder that uses it.
6. He writes the right word again.

### 14. The plan wants to destroy both things

**Picture:** The terminal, folder test. typed: terraform plan. Output: “# docker_container.mail will be destroyed”, “# (because docker_container.mail is not in configuration)”, “# module.mailer.docker_container.mail will be created”, “Plan: 2 to add, 0 to change, 2 to destroy.”, red mark on the last 2. At “address” two addresses one above the other, large: docker_container.mail in the notebook, module.mailer.docker_container.mail in the file; red sign for “not equal”. At “moved” the editor with envs/test/moved.tf: moved { from = docker_container.mail, to = module.mailer.docker_container.mail } and the same for docker_image.mail. The terminal gets clear: terraform plan, “# docker_container.mail has moved to module.mailer.docker_container.mail”, “Plan: 0 to add, 0 to change, 0 to destroy.”, green.

1. He types terraform plan again. Two to add, and two to destroy: the image, and the container.
2. But the container runs already, and all its settings are the same. Why must it go?
3. In the state, its address is docker container dot mail. In a module, the address gets longer.
4. Now it begins with the words module dot mailer. For Terraform, this is another thing.
5. A moved block says that the old address and the new address are the same thing.
6. Peter writes one for the container, and one for the image. Then he plans again: three zeros.

### 15. Test first

**Picture:** The terminal, folder test: terraform apply, “Plan: 0 to add, 0 to change, 0 to destroy.”, “Enter a value: yes”, “Apply complete! Resources: 0 added, 0 changed, 0 destroyed.”, “address = "http://localhost:8201"”. At the right the container mailer-test with its id 2ca5c8372cdb; it does not move. The notebook of test: docker_container.mail becomes module.mailer.docker_container.mail, and the id 2ca5c8372cdb beside it stays, green. At “email” the command curl localhost:8201/mail/1250/frank@example.com with “To: test-inbox@example.com” and “Thank you, Test Testman, for your order 1250:”; green, because this is test.

1. He types terraform apply, and then yes. Zero added, zero changed, zero destroyed.
2. Only the address in the state is new. The container is the same one, with the same id.
3. At the end, Terraform prints the output: the address of the mail program.
4. Peter asks the test for an email. It says Test Testman, and here this is right.
5. Test works as before, now with the module. So production is next.

### 16. Then production

**Picture:** The terminal, folder prod: terraform init with “- mailer in ../../modules/mailer”. Then terraform plan: “# module.mailer.docker_container.mail must be replaced”, “~ env = [ # forces replacement”, “- "DB_HOST=db-test",”, “+ "DB_HOST=db-prod",”, “Plan: 1 to add, 0 to change, 1 to destroy.” Red mark on db-test, green mark on db-prod. The terminal gets clear: terraform apply, “Enter a value: yes”, “Apply complete! Resources: 1 added, 0 changed, 1 destroyed.” At the right the container mailer-prod fd76af41730b goes, and the new one 60ec4404dc25 comes; its line goes to db-prod, green, and no line goes to db-test any more. Then curl localhost:8202/mail/1250/frank@example.com: “To: frank@example.com”, “Thank you, Frank Weber, for your order 1250:”, “Earl Grey tea, 40 euros”, green tick.

1. In production, the short file is there. Peter adds the moved blocks, and types terraform init.
2. Then he types terraform plan, and reads it: one to add, and one to destroy.
3. This time, the plan is right. It shows the old mistake: D B test goes, and D B prod comes.
4. Docker cannot change this setting in a container that runs, so Terraform replaces it.
5. Peter types apply, and yes. The mail program is away for some seconds, and it has no data to lose.
6. He asks for order twelve fifty again. Thank you, Frank Weber, for your order: Earl Grey tea.

### 17. What is terraform test?

**Picture:** The tree: in modules/mailer the new folder tests with mailer.tftest.hcl. The editor with this file, block by block at its word: run "prod_reads_the_prod_database" { ... }, variables { env = "prod", port = 8202 }, assert { condition = docker_container.mail.env == toset(["SHOP_ENV=prod", "DB_HOST=db-prod"]) }, error_message = "Production must read db-prod." At “wrong word” the second block run "a_wrong_word_stops" with env = "prodd" and expect_failures = [var.env]. No terminal yet. At “toset” the line with toset is marked.

1. The module is right today. But who sees it when somebody breaks it next month?
2. Terraform has a tool for this: terraform test. It runs the module, and checks the result.
3. Peter writes a test file into the folder of the module. A run block is one test.
4. It gives the module two inputs: env is prod, and a port.
5. The assert block says what must be true: in the container, the database is D B prod.
6. For Terraform, these settings are a set: a group with no order. The word toset makes such a set.
7. A second run gives a wrong word on purpose. There, the test passes only if the rule says no.

### 18. What is a mock provider?

**Picture:** Left the test, right Docker with the two containers that run. At “real container” the test puts a real container into Docker for a moment, then takes it out again. At “mock provider” a stand-in, a plain cardboard sign with the sign of Docker, stands between the test and Docker; the line to Docker ends there. At “invents” it gives back a paper “id = n507zv1e”, with the note “example”. The editor: one line, mock_provider "docker" {}. The terminal, folder mailer (the module): terraform init, then typed: terraform test. Output: “run "prod_reads_the_prod_database"... pass”, “run "a_wrong_word_stops"... pass”, “Success! 2 passed, 0 failed.” At “no Docker” the whole Docker field turns pale, and the test stays green.

1. As it stands, this test builds a real container, and destroys it at the end.
2. In a cloud, this costs time and money, and it needs a password.
3. A mock provider is a stand-in. It says yes to each request, and invents values such as the id.
4. Peter needs one line for it. In the folder of the module, he types init, and terraform test.
5. Two passed, zero failed. The test also passes on a computer with no Docker at all.
6. But a stand-in does not know if the real Docker accepts your settings. Only an apply shows this.

### 19. The old mistake, on purpose

**Picture:** The editor with modules/mailer/main.tf: "DB_HOST=db-${var.env}" becomes "DB_HOST=db-test", red. The terminal, folder mailer: terraform test, output “run "prod_reads_the_prod_database"... fail”, “Error: Test assertion failed”, “- "DB_HOST=db-test",”, “+ "DB_HOST=db-prod",”, “Production must read db-prod.”, “Failure! 1 passed, 1 failed.” At “beside each other” the two lines large, red and green, with the words “actual” and “expected”. At “back” the editor has db-${var.env} again, and the terminal says “Success! 2 passed, 0 failed.” At “pipeline” a pipeline with the box “terraform test” before the merge.

1. Does the test really find the fault? Peter writes the old mistake into the module.
2. The database is D B test again, for each environment. He types terraform test.
3. One failed. It shows the wrong name and the right name, one below the other.
4. And his own message stands there too: production must read D B prod.
5. He puts the right line back, and the test passes.
6. In a pipeline, this test runs before each merge. So the mistake does not get to a customer.

### 20. One change for both

**Picture:** The full picture: in the middle modules/mailer with its test file; at the left envs/test with its notebook, at the right envs/prod with its notebook; below them the containers mailer-test with db-test and mailer-prod with db-prod. The camera looks at the module first. At “restart” one line in the module changes: restart = "unless-stopped" becomes "always". At “test first” the line runs to envs/test, and the terminal line “Plan: 0 to add, 1 to change, 0 to destroy.” comes there; at “production” the same at envs/prod. At “for bad ones” the line in the module is red for a moment, and both ways turn red too.

1. Look at the full picture. One module is in the middle, and two short folders use it.
2. Each folder has its own inputs, its own state, and its own real containers.
3. Peter changes one line in the module: the rule for a restart.
4. Now the plan for test shows one change, and the plan for production shows the same one.
5. He applies it in test first, looks at the result, and then applies it in production.
6. This is the strong side of a module, and its danger: a mistake in it reaches both too.

### 21. A module from another team

**Picture:** At “another team” a second repository “shared” with the folder mailer and two flags on its history: v1.0.0 and v1.1.0. The editor: source = "git::https://git.example.com/shared.git//mailer?ref=v1.0.0", broken into two lines, a mark on ref=v1.0.0. At “without” the part ?ref=v1.0.0 goes, and the way goes to the newest commit, red. At “new version” v1.0.0 becomes v1.1.0, then terraform init, terraform plan, “~ restart = "unless-stopped" -> "always"”, “Plan: 0 to add, 1 to change, 0 to destroy.”

1. A module can also come from another team, or from the public registry of Terraform.
2. Then the source is the address of a Git repository, and at its end stands an exact version.
3. Without a version, the next init can get newer files, and your plan changes with no work from you.
4. For a new version, Peter changes this number, types init, and reads the plan.
5. The plan shows what the other team changed. Test gets it first, and production later.

### 22. Do you need a module?

**Picture:** Three questions from top to bottom, each with its answer at the right, each at its sentence. “One environment, a small file?” with one folder, green: “a plain folder”. “The same shape two times?” with two folders and one module: “a module”. “A copy for one day?” with one folder and two notebooks: “a workspace”; at “names” the two names mailer-default and mailer-tryout.

1. Do you need a module? Ask how many times you need the same shape.
2. You have one environment and one small file. Then a plain folder is enough.
3. You have test and production. Then write a module, before you copy the folder.
4. You need a second copy for one day only. Then a workspace is enough.
5. A workspace is a second state for the same folder. The names in it must differ too.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Do: “Few inputs”, “One folder and one state for each environment”, “A test for each value that must differ”. Do not: “Copy a folder for production”, “A module around one single resource”, “A password as a fixed text in the module”.

1. Some rules help you with each module.
2. Ask for few inputs, because each input is one more value that somebody can set wrong.
3. Give each environment its own folder and state, because then a mistake in test stays in test.
4. Write a test for the values that must differ, because diff does not show them.
5. Do not copy a folder for production, because one old line is enough to send wrong emails.
6. Do not write a module around one single resource, because it only adds one more file to read.
7. Do not write a password into a module, because each person who uses the module can read it.

### 24. Thank you, Frank Weber, and your turn

**Picture:** Frank in the hallway again, calm, with his phone. The mail on the large phone: “Thank you, Frank Weber, for your order 1250: Earl Grey tea, 40 euros”, green. The sheet of twelve stamps of the opening, all with the word prod, green, and the printing plate beside it. At “copy” the red stamp for a moment, then it goes away. Below two steps for the viewer: “1. Compare the test folder and the production folder with diff” and “2. Look for the lines that do not differ, and must”.

1. The email again. Thank you, Frank Weber, for your order: Earl Grey tea for forty euros.
2. One old line in a copy gave production the wrong database, and no error came.
3. Now the shape stands in one module, and each environment gives it only two values.
4. Write the shape one time, and give each environment only what differs.
5. Today, compare your test folder and your production folder with diff.
6. Explain each line that differs. Then look for a line that must differ, and does not.
