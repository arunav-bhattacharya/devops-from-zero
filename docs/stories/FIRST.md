# First-principles reading: findings

Read on 28 December 2026 (state of 08:09): the scripts of 62 lessons, in the order of the course. Each finding is seen with the eyes of a person who can write a small program and use a phone, and who knows only what the earlier lessons built up. The film script is the only source: a page can explain more.

Not written yet, so not read: d44, d45, d46, d78, d48, d54, d60, d76, d75, d77, d74, d73, d81, d79, d80, d82, d83, d72, d69, d71, d70, d68.

**Kind:** 1 too early · 2 a name without ground · 3 a circle, or one word with a second meaning · 4 a claim without a reason. **How bad:** A the viewer cannot follow the lesson · B the viewer stops for a moment · C small.

**Sum:** 95 findings: 3 A, 33 B, 59 C. By kind: 60 of kind 1, 16 of kind 2, 8 of kind 3, 11 of kind 4.

Where the proposal says “New step”, give the need, the example, the name and the rule in this order (MAKE.md, the first rule). All other proposals are sentences that go directly before or after the sentence in the first column.

## Table

| Lesson | Title | A | B | C |
|---|---|---|---|---|
| d01 | What DevOps is | – | 3 | 2 |
| d02 | Set up your laptop | – | 6 | 4 |
| d03 | The shell and the file system | – | 1 | 3 |
| d04 | Search in log files | – | – | 4 |
| d05 | Pipes and small tools | 1 | 3 | 1 |
| d06 | Users, permissions and services | – | – | 2 |
| d07 | Scripts that you can trust | 1 | 2 | 4 |
| d08 | How Git keeps your work | – | – | 1 |
| d09 | Branches and a safe push | – | 1 | 1 |
| d10 | Names, addresses and ports | – | 3 | 3 |
| d11 | HTTPS and the server in front | – | 2 | 3 |
| d12 | A small network in the cloud | 1 | 2 | 1 |
| d13 | An AWS account with no stored key | – | – | 3 |
| d14 | A server with no open door | – | – | 2 |
| d15 | A script that tells the truth | – | – | 1 |
| d16 | Read an API to its last page | – | – | 1 |
| d17 | Your first container | – | 1 | 2 |
| d18 | Images, layers and versions | – | – | 1 |
| d19 | A Dockerfile that builds in seconds | – | 1 | – |
| d20 | Where the data of a container lives | – | 1 | – |
| d21 | One file for all containers | – | 1 | – |
| d22 | An image that is ready for the world | – | – | 4 |
| d23 | Pull requests and code review | – | – | – |
| d24 | Your first GitHub Actions workflow | – | – | – |
| d25 | A CI pipeline that people wait for | – | – | 1 |
| d26 | When does a step run? | – | – | 1 |
| d27 | Publish an image safely | – | – | 3 |
| d28 | What Gradle does | – | – | 1 |
| d29 | Which version of a library do you get? | – | – | – |
| d30 | Java in a container: fast builds and a memory limit | – | 1 | – |
| d31 | Your first Terraform | – | – | – |
| d32 | Terraform: names, not numbers | – | – | – |
| d33 | The state: the memory of Terraform | – | – | 1 |
| d34 | One module for test and production | – | – | 1 |
| d35 | Terraform on a real cloud | – | – | 1 |
| d36 | Ansible: one instruction for all servers | – | 1 | 1 |
| d37 | Ansible roles: which value wins? | – | – | 1 |
| d38 | Why Kubernetes | – | – | – |
| d39 | Your first Pod | – | – | – |
| d40 | New versions with a Deployment | – | – | – |
| d41 | A fixed name with a Service | – | – | 1 |
| d42 | Settings: ConfigMap and Secret | – | – | – |
| d43 | Health, limits and more copies | – | – | – |
| d47 | GitOps with Argo CD | – | – | – |
| d49 | SLOs, error budgets and alarms | – | 1 | – |
| d50 | How Prometheus collects numbers | – | – | 1 |
| d51 | Questions to Prometheus with PromQL | – | – | – |
| d52 | Alarms with Prometheus and Alertmanager | – | 1 | – |
| d53 | A dashboard that you read in one minute | – | – | – |
| d55 | All logs in one place | – | 1 | – |
| d56 | Collect the logs of a whole cluster | – | – | – |
| d57 | Follow one request with OpenTelemetry | – | – | 1 |
| d58 | Why a service mesh | – | – | 1 |
| d59 | Istio: who may call whom | – | – | – |
| d61 | Dynatrace: one problem, one cause | – | – | 1 |
| d62 | DQL: ask the right question | – | – | – |
| d84 | Find the hole before the release | – | – | – |
| d63 | The software supply chain | – | – | – |
| d64 | Secrets, access and policies | – | – | – |
| d65 | Check what an AI assistant writes | – | 1 | – |
| d66 | AI agents with tools | – | – | – |
| d67 | Golden paths and the cost of each team | – | – | – |

No finding (21): d23, d24, d29, d31, d32, d38, d39, d40, d42, d43, d47, d51, d53, d56, d59, d62, d84, d63, d64, d66, d67.

## The pattern behind the findings

1. **A few base words have no lesson of their own.** Database, network, connection, web server, processor, “encrypt” and “sign” come into the story as if the viewer knew them. Each writer thought that an earlier lesson has the word. The new words of a lesson itself are nearly always built up well.
2. **The ground comes, but too late.** d84 step 3 and d64 step 2 build up the database, d59 step 12 the signature, d43 steps 5 and 9 memory and the processor, d62 step 7 the operator. Many lessons before them stand on these words. The cure is to move or copy these steps to the first lesson that needs them.
3. **The addresses of a network are the largest hole.** Private and public address, `10.0.0.0/16`, `/24` and `0.0.0.0/0` come in d12 and d14. Only d65 step 3 says what the four zeros mean.
4. **One word, two things.** image (d14, d17), environment (d07, d27, d34), role (d13, d37, d64), module (d34, d36), service (d06, d41), key (d11, d55). d58 does it right: “Be careful with this word.”
5. **The first lessons have the most findings.** The groups Start here, Linux, Networking and Cloud have 26 of the 36 findings A and B. From d36 on, the scripts give a reminder or a full explanation at nearly each first use.
6. **Not counted, for the owner of the rule:** MAKE.md forbids a name in the title of a step before the need. 351 of 1,486 step titles begin with “What is” or “What are”.

Two sentences in d47 are only a question mark (21.4 and 24.5): a measured time is still missing there. This is no finding of this list.

## Repair these first

| Lesson | Step | Word | Why first |
|---|---|---|---|
| d07 | 1.1 | database | The film saves, loads and counts one. 36 of the 62 scripts use the word. |
| d12 | 8.7 | slash sixteen, slash twenty-four | Steps 8 to 11 calculate with it. d14, d35 and d65 need it too. |
| d05 | 1.1 | address | The film counts addresses. The first explanation is in d10. |
| d11 | 6.2 | TLS, the sealed envelope | No lesson says what “encrypt” does to a text. |
| d07 | 19.3 | signs a message | d11, d13, d27, d35 and d63 stand on it. |
| d19 | 12.7 | and all steps after it | It is the claim of the film, and it has no reason. |
| d17 | 8.1 | walls around a process | It is the answer to “What is a container?”. |
| d12 | 12.1 | private and public address | Gateway and NAT make no sense without it. |
| d10 | 14.2 | to open a connection | “Refused” and “timed out” stand on it, later also d57, d59 and d61. |
| d65 | 4.2 | what an AI model does | d66 and the lessons on AIOps stand on this one sentence. |

## Start here

### d01 · What DevOps is

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 8.5 | builds the shop from the code | 1 | B | "Build" is one of the four stations and one of the nine parts in step 14, but the film never says what a build makes or why code needs it. | People write code as text. A build turns this text into a program that a computer can start. |
| 14.3 | the team releases it, and the machine deploys it | 3 | B | Step 6 (release: goes to the customers) and step 12 (deployment: into production) sound the same. The picture shows them as two parts. | To release is a decision: the customers may have this version. To deploy is the work: the machine puts it into production. |
| 18.3 | DORA | 1 | C | No long form at the first use. | DORA stands for DevOps Research and Assessment. |
| 18.5 | recovery time in the group "fast" | 4 | C | Step 17 counts it under "changes that hurt"; one step later it is a number for speed. | Recovery time is here too, because a repair is also a change that must reach the customers fast. |
| 18.7 | speed and safety go together | 4 | B | Only "the research says". The reason was on the screen in step 6. | The reason is the size: a small change is fast to bring, and its error is easy to find. |

### d02 · Set up your laptop

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 2.3 | the website GitHub | 1 | B | The lost tool of the whole film talks to GitHub, but what GitHub keeps comes only in step 20. | GitHub is a website that keeps the code of a team, so that each person can get it. |
| 9.4 | eval runs it here | 1 | C | The line on the screen has eval, quotes, a dollar sign and brackets. | The part in the brackets runs first and prints a line. The word eval then runs this line in the open window. |
| 11.6 | a link to each tool | 1 | B | A viewer knows only the link of a web page. The reason why one folder is enough depends on it. | A link is a small file that only points to another file. When the shell opens it, the real tool starts. |
| 12.4 | kind, a group of servers | 1 | B | "Server" gets its first sentence in d03 step 2. | A server is a computer that is always on and answers other computers. With kind, one laptop acts like some servers. |
| 13.2 | container | 2 | B | The name comes in the same breath as the definition, with no need and no example before it. | Mia needs a database for one test. An installation puts its files between all her own files, and they stay there. |
| 13.4 | database | 1 | B | The word is never built up in d01 to d07, and it comes back in almost each lesson (see d07). | A database is a program that keeps data, such as orders, and finds each one again in a moment. |
| 13.5 | Linux | 1 | B | "Containers need Linux" is the reason for the engine, but Linux has no sentence. | Linux is the system that starts the programs on most servers. On a Mac, macOS does this job. |
| 18.2 | port eight thousand | 2 | C | Why does a computer need a door with a number? (d10 answers it.) | Many programs can wait on one computer. So each one waits at its own door, and the port is its number. |
| 18, picture | 127.0.0.1 and localhost | 1 | C | The terminal shows 127.0.0.1, the browser and the voice say localhost. | The terminal writes this address as 127.0.0.1. It is the number for the same name, localhost. |
| 20.4 | `--public --source=. --push` | 1 | C | Three options on the screen; the voice names only the jobs. | Public means that each person can read it. The dot is this folder, and push sends the commit. |

## The Linux command line

### d03 · The shell and the file system

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 1.1 | log folders | 1 | C | "Log" comes in d04. | A log is a file in which a program writes what it does. Old ones only take space. |
| 1.6 | backup | 1 | B | The cost of the mistake (no photos of today) depends on it, and step 17 too. | A backup is a second copy of the files in another place. The shop makes one each night. |
| 5.4 | the window is connected to the server | 1 | C | How a window on a laptop reaches a shell on a server is not said until d07 step 18. | A tool with the name SSH makes this line between the two computers. You see it in a later video. |
| 15.3 | the password of the database | 1 | C | See d02 step 13. | The database keeps all orders, and the shop needs a password to read it. |

### d04 · Search in log files

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 1.2 | payment service | 1 | C | "Service" is built up in d06. | The payment service is one program of the shop. Its only job is to ask the bank for the money. |
| 2.2 | on call | 1 | C | No half sentence. | He was on call: this night, his phone rings when the shop has a problem. |
| 17.5 | a health check that said OK | 1 | C | Also a card in step 5. | A health check is a small question, each minute: do you still run? |
| 22.3 | its own meaning in the terminal | 4 | C | The meaning (a pipe) comes only in d05. | For the shell, this line means: give the output to another tool. The quotes tell the shell to leave it. |

### d05 · Pipes and small tools

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 1.1 | address | 1 | A | The full lesson counts addresses. IP addresses come in d10. A viewer thinks of a street or a mail address. | Each computer in a network has a number, its address, such as 203.0.113.66. The shop sees who asks. |
| 1.5 | the attacker | 2 | B | What does the attacker do, and why does this make errors? Without it, "most errors = attacker" is only a claim. | An attacker tries many passwords, one after the other. Each wrong one is an error in the log. |
| 2.4 | one line for each request | 1 | B | "Request" has no ground here, and it is the unit of the count. | A request is one question from a browser to the shop, for example: give me the page of my cart. |
| 9, picture | braces, quotes, dollar sign | 1 | C | Nobody says why the program for awk stands in quotes. | The quotes keep the full text together, so that the shell gives it to awk as one argument. |
| 21.1 | the web server, nginx | 1 | B | First use, and the repair happens in it. | The web server is the program that takes each request first and gives the page back. Here it is nginx. |

### d06 · Users, permissions and services

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 14.5 | the web server can write too | 1 | C | See d05 step 21; the user www-data on the screen has no word. | The web server is the program that sends the pages. It runs as the user www-data. |
| 18.2 | `[Install], WantedBy` | 1 | C | On the screen, no word. | The last line says when systemd switches it on: together with all other timers. |

### d07 · Scripts that you can trust

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 1.1 | database | 2 | A | The lesson saves, loads and counts a database, but the word was never built up. d84 step 3 and d64 step 2 do it from the ground, about 50 lessons later. | NEW STEP before step 3. Need: four programs change one file with orders, and one order gets lost. Example: a list with three orders; a question goes in, "which order is not paid?", and one answer comes out. Name: "A program that keeps lists and answers questions about them is a database." Then: "A table is one such list, with one row for each order." |
| 2.6 | two hundred thousand bytes | 1 | C | First unit of size in the course. d18, d22, d30 and d43 calculate with megabytes and gigabytes. | A byte is the space for one letter. A megabyte is one million of them, and a gigabyte is one thousand megabytes. |
| 17.5 | two, greater than, and, one | 1 | B | d05 gave the number two. The one and the "and" have no word, so the viewer can only copy it. | The normal output has the number one. So the line says: send number two to the place of number one. |
| 18.7 | passphrase | 1 | C | It has no sentence. | A passphrase is a password for the key file itself. |
| 19.3 | signs a message | 2 | B | Why can the public part check, and why can nobody copy the sign? d11, d13, d27, d35, d59 and d63 stand on it. d59 step 12 explains it for the first time (one letter changes, and the stamp does not fit). | NEW STEP before step 19. Need: a stranger says "I am Zoe". Example: change one letter in a message, and its sign does not fit any more. Name: "The private part calculates a sign from the message. This is a signature." Then: "The public part can check this sign, but it cannot make one." |
| 20.3 | SFTP, SCP | 1 | C | Two abbreviations with no long form. | Both copy files through SSH. S F T P is the way, and S C P is the command. |
| 21.4 | `SELECT count(*) FROM orders` | 1 | C | First SQL in the course. | This is a question to the database: how many rows are in the table orders? |

## Version control with Git

### d08 · How Git keeps your work

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 17.3 | git diff | 1 | C | Named as the safe look, but nobody says what it shows. | The command git diff shows each line that is different from the saved state. |

### d09 · Branches and a safe push

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 14.6 | one straight line | 4 | B | The rebase gives "one straight line", the merge "two lines". Why is straight better, so that Tom takes the risk of force later? | In a straight line, each commit comes after the one that it was tested with. So a person reads it from top to bottom. |
| 24, picture | `HEAD..@{u}` | 1 | C | The task of the viewer has a sign that the film never had. | The sign at, braces, u means: my branch at origin. |

## Networking and the cloud

### d10 · Names, addresses and ports

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 6.2 | a network | 1 | B | "Each machine on a network has a number". d12, d20 and d41 build networks, but no lesson says what one is. The routers in the picture have no word. | A network is a group of computers that are joined by cable or radio. A router passes each message on to the next network. |
| 13.5 | web pages with HTTPS | 1 | C | HTTPS comes in d11. | HTTPS is the protected way to send web pages. The next video shows it. |
| 14.2 | to open a connection | 2 | B | Steps 14 to 17 depend on it (refused, timed out, part two "connect"). | Before the first message, one machine asks: do you listen? The other one says yes. This is a connection. |
| 17.2 | curl | 1 | C | First sentence about curl is in d11 step 2. | The tool curl asks for a web page like a browser, and shows the answer as text. |
| 18.2 | web server, nginx | 1 | C | Good sentence here, but d05 and d06 used the word before. | Put this sentence into d05 step 21 also. |
| 21.3 | load balancer | 1 | B | Comes in d11 step 17. One of three answers of the step depends on it. | A load balancer is one server in front. It gives each request to one of the servers behind it. |

### d11 · HTTPS and the server in front

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 6.2 | TLS works like a sealed envelope | 2 | B | Only the comparison. What changes in the text, and why can the phone and the server read it, but the script not? The word "encrypt" is never built up in any lesson (first use d35 step 7). | NEW STEP after step 6. Example: "Move each letter three places on: BILL becomes ELOO." "Only a person who knows the number three can read it." Name: "To mix a text with a secret number is to encrypt it." Then: "The phone and the server agree on a new, very long number for each connection." |
| 7.7 | without the private key, the copy does not work | 4 | B | Step 18 says "proves it with the private key", but the proof itself is never shown. | The browser sends a new number, and the server signs it with the private key. A thief cannot make this sign. |
| 9, picture | `</dev/null 2>/dev/null` | 1 | C | The viewer has to type this command at the end. | These signs send nothing in, and throw the messages away. Only the certificate goes on. |
| 11.2 | the memory | 1 | C | Disk against memory is the cause of the fault. | The memory is the fast place for a program that runs. It is a copy, and it does not follow the disk. |
| 13.6 | ninety days at most | 4 | C | Why so short? | The time is short, because a stolen key then works only for some weeks. |

### d12 · A small network in the cloud

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 8.7 | slash sixteen: more than sixty-five thousand | 2 | A | The number falls from the sky, and /24 = 256 in step 9 too. Steps 8 to 11 (block, subnet, plan, overlap) and d14, d35, d65 stand on it. The viewer can only copy the plan. | NEW STEP before step 9. Need: Kate must give each zone its own addresses. Example: "An address has four numbers, and each one goes from zero to two hundred and fifty-five." "Ten, zero, one and a star: the last number is free, so there are two hundred and fifty-six addresses." Name: "Slash twenty-four means: the first three numbers are fixed." "Slash sixteen fixes only two, so two hundred and fifty-six times two hundred and fifty-six are free." |
| 12.1 | private and public address | 1 | B | Why is 10.0.x.x not reachable from the internet? "Public address" comes first in step 18, as a cost. NAT and the gateways depend on it. | Addresses that begin with ten work only inside a private network. To talk to the internet, a server also needs a public address. |
| 13.3 | NAT gateway | 1 | B | No long form, and no reason why answers find the way back but strangers do not. | NAT is short for network address translation. The gateway writes its own public address on the request, and remembers who asked. |
| 17.2 | IAM, a call | 1 | C | It has no sentence. | I A M means identity and access management. A call is one order to AWS, such as: read this file. |

### d13 · An AWS account with no stored key

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 2.3 | the script signs each request | 2 | C | Third lesson with "sign" (d07, d11, d13) and still no picture of how a sign is made. | The script calculates a number from the request and the secret. AWS calculates it too, and compares. |
| 11.5 | Arn | 1 | C | No long form; the sign comes back in d14, d35 and d64. | A R N means Amazon resource name. It is the full name of one thing in AWS. |
| 13.3 | two buckets cannot have the same name | 4 | C | It has no sentence. | The name of a bucket is a part of a web address, so it must exist only one time. |

### d14 · A server with no open door

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 1.5 | uses the full processor | 1 | C | Step 18 measures it in percent. | The processor is the part that calculates. When one program takes all of it, all others wait. |
| 8, picture | 0.0.0.0/0 | 1 | C | On the screen in steps 1, 2 and 8. The voice says "all addresses" only in step 8. | Zero, slash zero means: no number is fixed, so each address in the internet fits. |

## Python scripts for automation

### d15 · A script that tells the truth

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 17, picture | report.yaml | 1 | C | First YAML file of the course; the form comes later. | This file tells GitHub the steps. Each line has a name and a value. |

### d16 · Read an API to its last page

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 5.1 | API | 1 | C | Good picture ("a door for programs"), but no long form. | A P I means application programming interface: a door that a program uses, not a person. |

## Docker

### d17 · Your first container

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 8.1 | the kernel puts walls around it | 2 | B | The central claim of the lesson. How can a wall around a process exist, when all is one computer? The kernel gets one half sentence in 7.3. | A process cannot open a file alone: it must ask the kernel. So the kernel decides what each process sees. |
| 9.2 | image | 3 | C | In d14 step 7, an image was a finished disk for a full server. Same word, other thing. | This is not the image of a server from AWS. It has only the files of one program, and no kernel. |
| 13.3 | virtual machine | 2 | C | "A computer that is made of software" is a name only. | A program on the Mac plays a full computer, with a processor, a disk and its own kernel. |

### d18 · Images, layers and versions

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 23.2 | a compose file | 1 | C | Comes in d21, but the task of the viewer needs it. | A compose file is a list of all containers of an app. The next videos show it. |

### d19 · A Dockerfile that builds in seconds

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 12.7 | and all steps after it | 4 | B | This is the claim of the film. Why must Docker do the later steps too? The film only says that it does. | A later step can read the files of this step. So its old result can be wrong, and Docker makes it again. |

### d20 · Where the data of a container lives

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 10.1 | from the file into a database | 2 | B | First lesson that brings a database in. A volume alone repairs the story, so why a database? | Two orders can come in the same second, and in a file one can destroy the other. A database keeps both. |

### d21 · One file for all containers

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 7.1 | compose dot yaml | 1 | B | First file in YAML that the viewer must write. The meaning of colon, spaces and dash comes only in d24 step 7. | The form of this file is YAML: a name, a colon, a value. Spaces at the start show what belongs together, and a dash begins one entry of a list. |

### d22 · An image that is ready for the world

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 5.2 | a small archive | 1 | C | The commands with tar have no word. | An archive is one file with many files in it. The tool tar opens it. |
| 16.2 | a public number | 1 | C | CVE stands only in the picture; d63 and d84 use the word. | This number begins with C V E, for example C V E 2025 27516. All people in the world use the same one. |
| 18.2 | made for one kind of processor | 4 | C | The fault of the step, with no reason. | Each kind of processor knows its own orders. A program for one kind is a list of orders that the other kind cannot read. |
| 22.5 | ENV | 1 | C | Not in d19, not in this film. | ENV writes a setting into the image. Each container gets it, and each person can read it. |

## CI/CD with GitHub Actions

### d23 · Pull requests and code review

No finding.

### d24 · Your first GitHub Actions workflow

No finding.

### d25 · A CI pipeline that people wait for

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 10, picture | `${{ matrix.python }}` | 1 | C | The sign comes back in d26 and d27. | GitHub puts the value in the place of this sign before the step starts. |

### d26 · When does a step run?

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 12, picture | `${GITHUB_SHA::7} >> "$GITHUB_OUTPUT"` | 1 | C | The voice explains the paper, but not this line. | GITHUB_SHA is the id of the commit, and the seven takes only its first signs. The two arrows add a line to the file. |

### d27 · Publish an image safely

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 3.1 | The line is coded | 2 | C | A viewer thinks of a secret code that needs a key. d42 stands on this difference. | Coded is not secret: this form needs no key, and each person can turn it back. |
| 14.2 | an environment | 3 | C | In d07 and d16 "environment" was the list of settings of a program. Here it is a gate. | This is a different thing from the environment variables of a program. Only the name is the same. |
| 18.4 | OIDC, a signed paper | 1 | C | No long form, and "signed" was never built up (see d07 step 19). | O I D C means OpenID Connect. The cloud checks the sign of GitHub with the public key of GitHub. |

## Builds with Gradle

### d28 · What Gradle does

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 22.4 | checksum | 1 | C | It has no sentence. | The checksum is the fingerprint of the download. If one byte is different, the wrapper refuses it. |

### d29 · Which version of a library do you get?

No finding.

### d30 · Java in a container: fast builds and a memory limit

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 10.2 | a signal | 1 | B | The number 137 is the heart of the lesson, and it opens into "128" and "signal nine". What a signal is has no word. d43 uses it again. | A signal is a short message from Linux to a program, and each one has a number. Fifteen asks it to end, nine ends it at once. |

## Terraform

### d31 · Your first Terraform

No finding.

### d32 · Terraform: names, not numbers

No finding.

### d33 · The state: the memory of Terraform

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 3.3 | the table for the orders | 1 | C | PostgreSQL and "table" have no sentence in the course. | A table is a list in the database: one row for each order, one column for each fact. |

### d34 · One module for test and production

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 17, picture | `toset([...])` | 1 | C | In the test that the viewer copies. | The word toset says that the order in the list is not important. |

### d35 · Terraform on a real cloud

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 7.5 | one encrypts the files | 1 | C | First "encrypt" of the course; d42 and d64 stand on it. | To encrypt means: mix the text with a key. Without the key, nobody can read it. |

## Ansible

### d36 · Ansible: one instruction for all servers

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 2.3 | certificate | 3 | B | In d11, the server shows its own certificate. Here, three servers need a copy of a file from the bank. The missing copy is the fault of the film, so the difference counts. | The bank signs its cards itself, and no other computer knows this sign yet. So each server needs one file to check it. |
| 9.2 | module | 3 | C | In d34 a module was a folder with Terraform files. | This word has a different meaning in Terraform. Here, a module is a small program for one job. |

### d37 · Ansible roles: which value wins?

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 12.1 | role | 3 | C | In d13 and d35 a role was a set of rights that a program takes. | This role has nothing to do with rights. In Ansible, a role is only a folder for one job. |

## Kubernetes

### d38 · Why Kubernetes

No finding.

### d39 · Your first Pod

No finding.

### d40 · New versions with a Deployment

No finding.

### d41 · A fixed name with a Service

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 7.1 | Service | 3 | C | In d06 a service was a program that runs, and in d21 an entry in a file. Step 6 says "no program", but not that the word changed. | On a Linux server, a service is a program that runs. In Kubernetes, a Service is only a fixed name with rules. |

### d42 · Settings: ConfigMap and Secret

No finding.

### d43 · Health, limits and more copies

No finding.

## GitOps with Argo CD

### d47 · GitOps with Argo CD

No finding.

## Monitoring with Prometheus

### d49 · SLOs, error budgets and alarms

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 16.5 | a burn rate of fourteen point four | 4 | B | The number that wakes a person is only "from a book of Google". d52 uses it again. All other numbers of the film can be calculated in the head. | At this speed, one hour takes two percent of the budget of a month. That is too much to wait for the morning. |

### d50 · How Prometheus collects numbers

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 15, picture | `{__name__=~"shop_.*"}` | 1 | C | The viewer types such a question in the task of step 24; the signs come in d51. | This question means: each metric whose name begins with shop. |

### d51 · Questions to Prometheus with PromQL

No finding.

### d52 · Alarms with Prometheus and Alertmanager

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 19.1 | the Prometheus Operator | 2 | B | A name only, and the silent fault of the step (created, but not there) happens in it. | An operator is a controller for one program. This one reads rule objects in the cluster, and writes the file of Prometheus. |

## Dashboards with Grafana

### d53 · A dashboard that you read in one minute

No finding.

## Logs and traces

### d55 · All logs in one place

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 19.4 | the same key | 3 | B | This is the fault to repair in the shop. Until here, "key" was always a secret that opens something. d58 step 15 needs the idea too. | Here, a key is no secret. It is a number for one payment, and the payment service remembers it. So a second request with the same number takes no money. |

### d56 · Collect the logs of a whole cluster

No finding.

### d57 · Follow one request with OpenTelemetry

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 18.1 | four connections to the store | 2 | C | The cause of the eight seconds. Why four, and why not one for each order? (See also d10 step 14.) | To open a connection takes time. So the service opens four at its start, and all requests share them. |

## Service mesh

### d58 · Why a service mesh

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 15.6 | a protection against this | 1 | C | Which one? The step says only that it must be there. | Such a protection is one number for each payment. The payment service then sees that the second try is the same payment. |

### d59 · Istio: who may call whom

No finding.

## Dynatrace

### d61 · Dynatrace: one problem, one cause

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 3.3 | a fixed number of places for connections | 4 | C | The cause of the evening. Why fixed? | Each open connection takes memory of the database. So the database sets a limit, for example one hundred. |

### d62 · DQL: ask the right question

No finding.

## DevSecOps

### d84 · Find the hole before the release

No finding.

### d63 · The software supply chain

No finding.

### d64 · Secrets, access and policies

No finding.

## AI in DevOps

### d65 · Check what an AI assistant writes

| Step | Word | Kind | Bad | What is missing | Proposal |
|---|---|---|---|---|---|
| 4.2 | writes the text that is likely after your words | 2 | B | The only place in the course that says what an AI model does. d66 and the lessons on AIOps stand on it. There is no example that the viewer can do in the head. | Read this: the sky is ... Most people say blue. A model does the same: it writes the word that came next in most examples. |

### d66 · AI agents with tools

No finding.

## Platform engineering

### d67 · Golden paths and the cost of each team

No finding.
