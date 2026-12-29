# Terraform on a real cloud: storyboard

**Claim:** Write the lock into the code, and let the pipeline close what somebody opened by hand.

**The idea:** The invoices of the Teashop were open to everybody for three months, because somebody turned off a block by hand, and this block stood in no file. A night guard with a list shows the cure one time, in steps 3 and 4: he compares each door with the list, and he gets a key for one round only. After that, the story is only the work of Peter: a private bucket in code, a shared state with a lock, a pipeline that borrows a role with a signed pass, and a plan each night that finds the open door.

| Real thing | In the story |
|---|---|
| The Terraform files | The list: which doors must be closed |
| terraform plan | The round of the guard, who compares |
| The public bucket | A door that somebody opened by hand |
| terraform apply | The guard closes this door |
| The role with OIDC | The key that the guard gets for one round only |
| The trust policy | The book of the clerk: who may borrow the key |

## Where the comparison stops

1. A guard walks each night. Terraform compares only when a person or a pipeline starts a plan. Step 5 says this.
2. The Teashop, Paula, the three months, the stranger, and customer 5120 are examples. The account 123456789012 and the numbers of the repository are examples too.
3. No AWS account was used. All terminals with Terraform and aws were run with moto, a program that answers like AWS on the own computer. aws login, the pass of GitHub, the trust policy at work and the pages of GitHub and AWS come from the documentation.
4. moto keeps the four switches and gives them back, but it does not act on them. The 403 of step 9 comes because the request has no signature. That the block stops a public rule is a fact from the documentation of AWS.
5. The plan finds the switches, because they stand in the code. It does not find the rule for everybody, which somebody wrote by hand: we measured it (more.log). With the switches on, this rule has no effect. The page says this.
6. A private repository needs GitHub Enterprise for the required reviewer of an environment. The page says this.
7. The email of a red night job goes to the person who last changed the schedule. In the story, this is Peter.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | We are sorry: your invoices were open |  | 39 s |
| 2 | Close it first, then ask why |  | 37 s |
| 3 | A night guard with a list |  | 27 s |
| 4 | A key for one round |  | 29 s |
| 5 | The guard is a plan |  | 32 s |
| 6 | What is a bucket, and what is its block? |  | 33 s |
| 7 | The private bucket as code |  | 46 s |
| 8 | What are credentials? |  | 31 s |
| 9 | The door is closed |  | 26 s |
| 10 | What is remote state? |  | 41 s |
| 11 | What is the state lock? |  | 31 s |
| 12 | What is OIDC? |  | 36 s |
| 13 | What are a role and its trust policy? |  | 38 s |
| 14 | One role to look, one role to change |  | 32 s |
| 15 | Ask, check, build |  | 34 s |
| 16 | What is a security scan? |  | 35 s |
| 17 | The plan on the page of the pull request |  | 35 s |
| 18 | A second person says yes |  | 26 s |
| 19 | Open the door again, on purpose |  | 33 s |
| 20 | The round of each night |  | 40 s |
| 21 | What it costs, and how it ends |  | 34 s |
| 22 | Do you need all this? |  | 30 s |
| 23 | Dos and don’ts |  | 36 s |
| 24 | The blind is down, and your turn |  | 35 s |

Total: about 13:38.

### 1. We are sorry: your invoices were open

**Picture:** Paula, a customer of the Teashop, in the entrance hall of her house with a letter in her hands (cu9-hall). The large screen is the letter, on paper, with the name Teashop at the top: “We are sorry. For three months, your invoices were open to everybody on the internet.” At “stand” three small lines come below: “your name”, “your address”, “all that you bought”. Signs: Expected “Only for Paula” (green), Wrong “Open to everybody” (red). Behind the scene, at “opened”: a shop window, straight and large, with a blind that goes up. Behind the glass the invoices lie in neat rows, and people in the street read them. The open blind is red, and the sign on it says “public”. At “closed” the calendar beside the window goes on by three pages. At the title the blind is down, with a small lock on it, green; the sign says “private, written in the code”.

1. We are sorry: for three months, your invoices were open to everybody on the internet.
2. Paula reads this in a letter from the Teashop, her online shop for tea.
3. On these invoices stand her name, her address, and all that she bought.
4. Somebody opened the storage by hand, to help one customer with a download.
5. Nobody closed it again. The shop worked as before, so no person and no program saw it.
6. With Terraform, the lock of this storage stands in the code, and each plan checks it.
7. In this video, you make a private store, share the state, and use a pipeline with no stored key.

### 2. Close it first, then ask why

**Picture:** Peter, engineer of the Teashop, at his desk with his laptop. At “stranger” an email on the screen: “I can read your invoices.” At “website” a flat page of the cloud with the title “Block all public access”: the switch goes from Off (red) to On (green), for the storage teashop-invoices-old. Then the terminal in the folder invoices: git log --oneline -S teashop-invoices-old. Nothing comes back, only the next prompt; at “No line” a mark at the empty place. At “by hand” the storage stands at the right and the project folder at the left, with no line between them. At “pull request” an empty page of a pull request, grey. At “in the code” the storage and its lock go into a file, green.

1. This is Peter, an engineer of the Teashop. A stranger found the open invoices, and wrote to him.
2. Peter closes the storage first. On the website of the cloud, he turns the block on again.
3. Then he asks: who opened it? With git log, he searches all changes for the name of the storage.
4. No line comes back. People made this storage by hand, so its name stands in no file.
5. So this change was in no pull request, and no second person looked at it.
6. To be more careful is not enough. The storage and its lock must stand in the code.

### 3. A night guard with a list

**Picture:** Soft 3D: the corridor of a large office house at night, with four doors and a guard with a lamp. At “list” the list comes, large: four doors, each with the word “closed”. At “walks” he goes from door to door, and a tick comes on the list for the first two doors. At “open” the third door stands open, with warm light, red mark. At “closes” he closes it, green tick.

1. Think of a large office house at night. A guard waits at the entrance, and he has a list.
2. The list says which doors must be closed.
3. Each night, he walks through the house, and compares each door with his list.
4. One door is open. Somebody needed it in the afternoon, and forgot it.
5. The guard does not have to know who it was. The list says closed, so he closes the door.

### 4. A key for one round

**Picture:** The same house, at the entrance: a desk with a clerk and a cabinet with keys. At “steals” for a moment a key at home on a hook and a hand that takes it, red; then it goes away. At “pass” the guard shows a pass with two lines: his name and the name of the house. At “book” the clerk looks into a book: “who may borrow this key”. At “gives” the key goes to the guard, green. At “morning” the window behind them gets light, and the key turns grey.

1. For his round, the guard needs a key. Where does he get it?
2. He never takes it home. If somebody steals it there, a thief can come each night.
3. At the start, he shows a pass at the desk. It has his name, and the name of the house.
4. The clerk looks into a book: who may borrow this key? Then the clerk gives it to him.
5. The key works for one round. In the morning, it opens nothing.

### 5. The guard is a plan

**Picture:** Flat again. Pairs come one after the other, each at its word: the list = the Terraform files; the open door = the open storage; the round = terraform plan; “the guard closes the door” = terraform apply; the key for one round = a role in the cloud; the pass = the pass from GitHub. At “stops” the guard at the left goes his round under a moon, and at the right the sign of Terraform stands still. At “pipeline” a small clock comes at the right side and starts it, green.

1. The list is your Terraform files. The open door is the storage that somebody opened by hand.
2. The round of the guard is terraform plan: it compares the real things with the files.
3. And terraform apply closes the door.
4. The key for one round is a role in the cloud, and the pass comes from GitHub.
5. The picture stops at one point. A guard walks each night. Terraform walks only when you start it.
6. So at the end, a pipeline starts it for us each night.

### 6. What is a bucket, and what is its block?

**Picture:** The sign of Amazon S3 and a bucket with the label teashop-invoices-old; three papers go in: 2205, 2206, 2207. At “block” a shutter comes in front of the bucket with four switches in a row, all on, green. At “single files” a bracket over the first two (block_public_acls, ignore_public_acls) with the words “rules on single files”; at “full bucket” a bracket over the last two (block_public_policy, restrict_public_buckets) with “the rule of the full bucket”. At “no effect” a stranger comes from the right with the paper “everybody may read” and stops at the shutter. At “turned” the four switches go off, red, and the shutter goes up; at “each invoice” the stranger reads the papers, red.

1. In the cloud of Amazon, files lie in a bucket: a store for files, with a name.
2. A new bucket is closed, and a block stands in front of it. The block has four switches.
3. Two switches are for rules on single files, and two are for the rule of the full bucket.
4. With all four on, a rule that lets everybody read has no effect.
5. But somebody turned the four switches off, and then wrote such a rule.
6. Two small changes for one customer, and each invoice was open.

### 7. The private bucket as code

**Picture:** The editor with bucket/main.tf, block by block at its word: resource "aws_s3_bucket" "invoices" { bucket = "teashop-invoices-${data.aws_caller_identity.me.account_id}" }. At “number” the last part turns into 123456789012, so the name teashop-invoices-123456789012 stands beside it. Then resource "aws_s3_bucket_public_access_block" "invoices" with block_public_acls = true, ignore_public_acls = true, block_public_policy = true, restrict_public_buckets = true; at “true” each line gets a green mark. At “Two more” only the first lines of aws_s3_bucket_versioning and aws_s3_bucket_server_side_encryption_configuration. At “on already” the four switches of the last step, green, beside the four lines; at “check” a line goes from each switch to its line of code.

1. Peter does not repair the old bucket. He builds a new one, and all of it stands in the code.
2. The first block is the bucket. Its name ends with the number of the account.
3. Usually, two buckets in AWS cannot have the same name. With this number, the name is free.
4. The second block has the four switches, and each one says true.
5. Two more blocks: one keeps the old versions of each file, and one encrypts the files.
6. To encrypt means: mix the text with a key. Without this key, nobody can read it.
7. In a new bucket, the four switches are on already. So why does Peter write them?
8. Because now a plan can check them, and a colleague can see them in a review.

### 8. What are credentials?

**Picture:** Left the laptop of Peter with the sign of Terraform, right the cloud of AWS with a closed door. At “who” the cloud asks “Who are you?”. At “proof” a card “credentials” between them. At “aws login” one line in the terminal: aws login --profile teashop (no output, it opens the browser); at “short keys” the card gets a small clock. At “No key” the editor with provider "aws" { region = "eu-central-1" }, green tick: no key in it. The terminal gets clear, folder bucket. typed: aws sts get-caller-identity. Output: { "UserId": "...", "Account": "123456789012", "Arn": "arn:aws:iam::123456789012:user/peter" }. Green mark on the account, then on user/peter.

1. Terraform must change things in the cloud. So the cloud asks: who are you?
2. The answer is the credentials: the proof of who you are.
3. Peter signs in with aws login, and his terminal gets temporary keys that end the same day.
4. Terraform finds these keys by itself. No key stands in the file.
5. Before he builds something, he asks who he is: aws sts get-caller-identity.
6. The number of the account is right, and the user is peter. So he can start.

### 9. The door is closed

**Picture:** The terminal, folder bucket: terraform plan, output (only the lines with #): “# aws_s3_bucket.invoices will be created”, “# aws_s3_bucket_public_access_block.invoices will be created”, “# aws_s3_bucket_server_side_encryption_configuration.invoices will be created”, “# aws_s3_bucket_versioning.invoices will be created”, “Plan: 4 to add, 0 to change, 0 to destroy.” The terminal gets clear: terraform apply, “Enter a value: yes”, “Apply complete! Resources: 4 added, 0 changed, 0 destroyed.” At the right the new bucket teashop-invoices-123456789012 comes with the shutter down. At “copies” one paper 2207 goes in: aws s3 cp ../invoice-2207.txt s3://teashop-invoices-123456789012/2207.txt. At “plain address” a stranger in a browser with the address https://teashop-invoices-123456789012.s3.eu-central-1.amazonaws.com/2207.txt; the answer is a large 403 Forbidden, green tick, because this is what we want.

1. He types terraform plan. Four to add: the bucket, the block, the versions, and the encryption.
2. Then he types terraform apply, and yes. The new bucket is there, and its block is on.
3. For a test, he copies one practice invoice into it.
4. Then he opens the plain address of this file, as a stranger does.
5. The answer is 403: forbidden. For a stranger, this door is closed.

### 10. What is remote state?

**Picture:** Left the laptop of Peter with an open notebook terraform.tfstate, right a second computer with the sign of GitHub and an empty place for a notebook. At “second bucket” the second computer wants to build one more bucket, red cross. At “one place” a new bucket comes in the middle: teashop-state-123456789012, with its shutter down. At “folder” the tree invoices/: bucket/main.tf, access/main.tf. The editor with bucket/backend.tf: backend "s3" { bucket = "teashop-state-123456789012", key = "invoices.tfstate", region = "eu-central-1", use_lockfile = true }; the last line is pale until the next step. The terminal, folder bucket. typed: terraform init -migrate-state. Output: “Do you want to copy existing state to the new backend?”, “Enter a value: yes”, “Successfully configured the backend "s3"!”. The notebook goes from the laptop into the bucket. At “no changes” both computers have a line to it, and “No changes.” stands there, green.

1. Terraform writes down what it built. This notebook is the state, and it lies on Peter’s laptop.
2. A pipeline runs on another computer. With no state, it wants to build all things a second time.
3. Remote state means: the notebook lies in one place for all, here in a second bucket.
4. Peter makes this bucket in a folder with the name access. It is private too, with old versions.
5. Then he writes a backend block. It says in which bucket the state lies.
6. He types terraform init, with migrate state, and yes. Terraform copies the notebook.
7. The next plan says: no changes. From now on, the laptop and the pipeline read the same state.

### 11. What is the state lock?

**Picture:** The state bucket large in the middle with the file invoices.tfstate; left the terminal of Peter, right the terminal of a second run. At “line” the editor line use_lockfile = true gets a blue mark. At “small file” the file invoices.tfstate.tflock comes beside the state, with a lock. Left terminal: terraform apply, “Enter a value:” (it waits). Right terminal, at “second run”: terraform plan, “Error: Error acquiring the state lock”, “Operation: OperationTypeApply”, red. At “nothing” the state file does not move. At “goes away” the small file leaves the bucket, and the right terminal gets a green tick.

1. Now two computers write in one notebook. What if both write at the same time?
2. One line in the backend block stops this: use lockfile.
3. When a run starts, it puts a small file beside the state. This file is the lock.
4. Peter types terraform apply, and reads the plan before he says yes.
5. At this moment, a second run starts. It finds the lock, and stops with an error.
6. It changes nothing. When the first run ends, the lock goes away.

### 12. What is OIDC?

**Picture:** Left GitHub with a job, right the cloud of AWS with a desk. At “store a key” a key lies in GitHub, grey; at “thief” a hand takes a copy, red; then the key goes away. At “OIDC” its name comes large. At “writes” GitHub writes a pass: a card with a seal of GitHub, “from: token.actions.githubusercontent.com”, “for: sts.amazonaws.com”, “sub: repo:teashop@1234567/invoices@7654321 : environment:production”, “ends: soon”. At “repository” a mark on the part repo, at “runs” a mark on environment:production. The pass goes to the desk; at “signature” a lens on the seal, green tick.

1. This work must run in a pipeline on GitHub. So GitHub needs a way into the cloud.
2. Many teams store a key there. It works until somebody deletes it, also for a thief.
3. OIDC is a way with no stored key. The job shows a pass, and the cloud checks it.
4. GitHub writes a new pass for each job, and signs it. The pass ends soon.
5. On it stand the repository, and the place that the job works for, here production.
6. The cloud checks the signature with the public key of GitHub. So it knows that the pass is real.

### 13. What are a role and its trust policy?

**Picture:** The desk of AWS large. At “stranger” a second pass comes, with the same real seal of GitHub and “sub: repo:stranger@5550001/tools@5550002 : environment:production”. At “role” a card “role teashop-apply” behind the desk, with no password and no key. At “trust policy” a paper on the desk: “who may borrow it”, with one line: repo:teashop@1234567/invoices@7654321 : environment:production. At “compares” the pass of Peter’s job lies under this line, sign by sign, green; the card teashop-apply comes back with short keys and a clock “one hour”. At “nothing” the pass of the stranger lies under the line, the part teashop is red, and it goes back with empty hands.

1. But each project on GitHub gets real passes, also the project of a stranger.
2. So the cloud must know two things: what may the job do, and which job may do it?
3. The first answer is a role: a name with rights, but with no password.
4. The second answer is its trust policy. It says who may borrow the role.
5. Peter writes one line into it: only our repository, and only for production.
6. AWS compares this line with the pass. They are equal, so the job gets keys for one hour.
7. The pass of a stranger has another repository on it. It gets nothing.

### 14. One role to look, one role to change

**Picture:** Two cards side by side: teashop-plan at the left, teashop-apply at the right. Left, at “reads”: a line with a lens to the switches of the invoices bucket and to the state; at “invoice” a stop at the paper 2207, with AccessDenied. Right, at “change”: a line with a pen to the switches and to the state. At “roles” both cards want to reach the folder access, and both stop. At “laptop” Peter with his laptop reaches it, green.

1. Peter makes two roles, because the pipeline does two kinds of work.
2. The first role is for the plan. It reads the settings of the bucket, and the state.
3. It can change nothing, and it cannot open one single invoice.
4. The second role is for the apply. It can change the settings, and write the state.
5. And no role can change the roles. So a pull request cannot give the pipeline more rights.
6. Only Peter changes them, in the folder access, from his laptop.

### 15. Ask, check, build

**Picture:** The one big picture for the camera, with three fields from left to right. Ask: the pull request, the job in GitHub Actions, the signed pass (OIDC). Check: the format, the security scan, the test, the plan for the reviewer, the trust policy. Build: the roles, the private bucket teashop-invoices-123456789012, the bucket teashop-state-123456789012. Each field comes at its word, and the camera goes from left to right. At “one change” a small dot goes from the pull request through all parts to the private bucket. At “other way” a second way from above, past all checks, with a hand and the word “website”, goes to the switches of the bucket, red and dotted.

1. Look at the full picture. It has three fields: ask, check, and build.
2. On the left, somebody asks for a change: a pull request, and a job with its pass.
3. In the middle stand the checks: the scan, the test, the plan, and the trust policy.
4. On the right stand the real things: the roles, the bucket for the invoices, and the state.
5. One change goes through all of it, and each step can stop it.
6. But one other way stays open: a person with rights can still change things on the website.

### 16. What is a security scan?

**Picture:** A page of a pull request from Kate, a colleague, with the title “Help customer 5120 with a download”. The change: - block_public_policy = true, + block_public_policy = false. At “scan” the check “security scan” starts, and the program reads the file from top to bottom, with no cloud beside it. At “line” it stops at line 27. The output: “AWS-0087 (HIGH): Public access block does not block public policies”, “main.tf:27”, “block_public_policy = false”, red. At “stops” the pull request has a red cross and the bucket at the right does not change. At “signed link” a link with a small clock goes to one single paper, green.

1. The invoices move here soon. A customer cannot download one, and Kate, a colleague, wants to help.
2. This time, the change is in the code: in a pull request, she turns one switch off.
3. A security scan starts. This program reads the files, and searches for known dangers.
4. It needs no cloud and no key, because it reads only text.
5. It finds the line of the switch, and says: high. The pull request gets a red cross.
6. For one customer, a signed link is enough. It opens one file, and only for a few minutes.

### 17. The plan on the page of the pull request

**Picture:** The editor with bucket/old-versions.tf: at “ninety” the line noncurrent_days = 90. Then a page of a pull request from Peter: “Delete old versions after 90 days”. The checks come one after the other at their words: terraform fmt -check, security scan, terraform test, each with a green tick. At “borrows” the pass goes to AWS, and the card teashop-plan comes back. At “page” the summary of the run: “# aws_s3_bucket_lifecycle_configuration.invoices will be created”, “+ noncurrent_days = 90”, “Plan: 1 to add, 0 to change, 0 to destroy.” Kate reads it, at “both” one mark on the code and one mark on the plan.

1. Peter has a change too. When he corrects an invoice, the bucket keeps the old version.
2. After ninety days, old versions can go. He writes this rule, and opens a pull request.
3. The checks with no cloud run first: the format, the scan, and the test. All three are green.
4. Then a job borrows the role for the plan, and types terraform plan.
5. The plan stands on the page of this run: one to add, zero to change, zero to destroy.
6. Kate now reads both: what the code says, and what it does to the real bucket.

### 18. A second person says yes

**Picture:** A page of a run in GitHub Actions: checks (green), then apply with a yellow clock and “Waiting for review: production”. At “yes” Kate presses “Approve and deploy”. At “pass” the pass goes to AWS with environment:production, and the card teashop-apply comes back with the clock “one hour”. The log of the job: terraform apply -auto-approve, “Apply complete! Resources: 1 added, 0 changed, 0 destroyed.”, green tick. At “No key” the page of the secrets of the repository, empty, green.

1. Kate accepts the change, and Peter merges it. Now the job for the apply waits.
2. It works for the environment production, and there a second person must say yes.
3. Kate says yes. Now the job starts, and its pass says: production.
4. It borrows the second role, and types terraform apply. One added.
5. One hour later, its keys open nothing. And in GitHub, no key of the cloud is stored.

### 19. Open the door again, on purpose

**Picture:** The page of the cloud “Block all public access” for the bucket teashop-invoices-123456789012, which has only the practice invoice 2207 in it. At “turns” the switch goes to Off, and the four small switches are red. At “No error” an empty inbox. Then the terminal, folder bucket. typed: terraform plan. Output: “# aws_s3_bucket_public_access_block.invoices will be updated in-place”, “~ block_public_acls = false -> true”, “~ block_public_policy = false -> true”, “~ ignore_public_acls = false -> true”, “~ restrict_public_buckets = false -> true”, “Plan: 0 to add, 1 to change, 0 to destroy.” Mark on the four lines. The terminal gets clear: terraform apply, “Enter a value: yes”, “Apply complete! Resources: 0 added, 1 changed, 0 destroyed.” The four switches turn green.

1. Does this really find an open door? Peter tests it, before the first real invoice goes in.
2. On the website of the cloud, he turns the four switches off, as somebody did with the old bucket.
3. The bucket works as before. No error comes, and no email.
4. Now he types terraform plan. It compares the real bucket with the files.
5. Four lines, and each one says: false becomes true. At the end stands: one to change.
6. He types terraform apply, and yes. The four switches are on again.

### 20. The round of each night

**Picture:** A calendar with a moon on each night; at “schedule” the editor line cron: "17 2 * * *". At “borrows” the pass and the card teashop-plan. Then two results side by side at their words: 0 “no changes”, green; 2 “something is different”, red. The command: terraform plan -detailed-exitcode. At “email” an email to Peter: “terraform: night failed”. At “looks” Peter reads the plan, then the apply of the pipeline closes the door. At “not see” a bucket “made by hand” outside of the files, grey, and the light of the plan does not reach it. At “one day” the calendar of three months from the opening gets short: one day.

1. Peter found it because he started a plan. Who starts one next month?
2. A schedule does. Each night, a job borrows the role for the plan, and makes its round.
3. One option makes the result clear: detailed exit code. Zero means no changes.
4. Two means that something is different. So the job turns red, and GitHub sends an email to Peter.
5. The night job changes nothing. Peter looks first, and then the pipeline closes the door.
6. A plan does not see a bucket that stands in no file. So write each bucket into the code.
7. Now a door is open for about one day, and not for three months.

### 21. What it costs, and how it ends

**Picture:** At “move” the papers go from teashop-invoices-old into teashop-invoices-123456789012, and the old bucket goes away. At “gigabyte” a small price tag on the bucket, at “nothing” the roles with a zero. At “budget” an email with an amount. Then the terminal of a test account, folder bucket: terraform destroy, “aws_s3_bucket_public_access_block.invoices: Destruction complete after 0s”, “Error: deleting S3 Bucket (teashop-invoices-123456789012): ...”, “BucketNotEmpty: The bucket you tried to delete is not empty”. At “block” the shutter of this bucket is gone, and the paper lies in it, red. At “prevent destroy” the editor with lifecycle { prevent_destroy = true }, and the terminal says “Error: Instance cannot be destroyed”, green, with the shutter still there.

1. The test is good, so the real invoices move into the new bucket. The old bucket goes.
2. You pay for each gigabyte in a bucket, each month. The roles cost nothing.
3. A budget sends an email when the cost grows. It stops nothing.
4. In a test account, terraform destroy ends the costs. But it cannot delete a bucket with files.
5. Read this error with care. The block is already gone, and the files are still there.
6. So empty a test bucket first. And for a real one, write prevent destroy: then Terraform refuses.

### 22. Do you need all this?

**Picture:** Four cases from top to bottom, each with its answer at the right, each at its sentence. One person and a small project: “laptop, short sign-in, private state bucket”. Two or more people: “pipeline, plan in the pull request”. A bucket with the pictures of a website: “public on purpose, in a bucket of its own”. Things that somebody made by hand: “import”. Green tick at each answer.

1. Do you need all this? Ask who changes your cloud.
2. You work alone on a small project. Then your laptop and a private bucket for the state are enough.
3. A second person comes. Then use the pipeline, because each of you must see the plan of the other.
4. You have files for everybody, for example pictures of a website. Give them a bucket of their own.
5. And you have things that somebody made by hand. Then import brings them into the code.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Do: “Write the four switches into the code”, “Give the plan a role that only reads”, “Start a plan each night”. Do not: “Store a key of the cloud in GitHub”, “Trust each repository”, “Silence the scan with no reason”.

1. Some rules keep your cloud closed.
2. Write the four switches into the code, because a plan checks only what stands there.
3. Give the plan a role that only reads, because it runs before a person looks at the change.
4. Start a plan each night, because Terraform never looks by itself.
5. Do not store a key of the cloud in GitHub, because it works for a thief too.
6. Do not trust each repository in the trust policy, because strangers get real passes too.
7. Do not silence the scan without a written reason, because later nobody can check it.

### 24. The blind is down, and your turn

**Picture:** Paula in the entrance hall again, calm. The shop window of the opening beside her: the blind is down, with its lock, green; the sign says “private, written in the code”. At “three months” the red open blind for a moment, then it goes. At “scan” a small shield on the file, at “plan” a small lamp on the real bucket. At “Write” the claim, large. Below two steps for the viewer: “1. Open the settings of one bucket: Block public access” and “2. All four switches must be on. Then write them into the code.”

1. The bucket is like a shop window, and now the blind is down: nobody in the street can read.
2. It was open for three months, because its lock stood in no file.
3. Now the scan watches the file, and the plan watches the real bucket.
4. Write the lock into the code, and let the pipeline close what somebody opened by hand.
5. Today, open the settings of one bucket that you have, and look for: block public access.
6. All four switches must be on. If one is off, ask why, and write the answer into the code.
