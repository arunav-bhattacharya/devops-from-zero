# What the viewer knows: the concepts in the order of the scripts

Made from the film scripts of 62 lessons on 28 December 2026 (state of 08:09). `CONCEPTS.md` comes from the pages and the plans; this list has only what the **films** build up. 1373 rows.

**How to use it:** find your lesson in `redo/content/course.json`. All rows of the lessons before it are known. Give such a concept one sentence of reminder at its first use. A concept that is not here before your lesson needs a step of its own.

“First look” means: the film gives one sentence, and a later lesson builds the concept up. Do not let your lesson stand on a first look.

Lessons with no script yet: none. When one of them is written, its concepts come into this list. The course order counts, not the day of writing: d56, d62 and d67 use Helm, and d45 must build it up.

## Words that had no ground

The first reading (`FIRST.md`) found 95 words with no ground. All have it now, and the list shows the step: for example database (d07), network and connection (d10), encrypt (d11), the slash in an address (d12), the kernel (d17), YAML (d21), the next word of an AI model (d65). If you find a word that a film uses before its ground, say it in your report.

## Words with more than one meaning

Say in half a sentence which one you mean.

| Word | Meanings |
|---|---|
| image | finished disk of a server (d14) · packed files of a program (d17) |
| environment | settings of a program (d07) · gate before a job (d27) · test and production (d34) |
| role | rights in AWS (d13) · folder of Ansible (d37) · rights in Kubernetes (d64) |
| module | folder of Terraform (d34) · small program of Ansible (d36) |
| service | program that runs (d06) · entry in Compose (d21) · fixed name in Kubernetes (d41) · small program with one job (d57) |
| cluster | group of servers (d38) · list of copies in Envoy (d58) |
| key | sign-in without a password (d07) · secret of a certificate (d11) · name in a pair (d32) · number of a payment (d55) |
| token | secret text (d16) · signed pass (d59) · word in a log store (d55) |
| tag | label of an image (d18) · fixed name in Git (d23) · note in a cloud bill (d67) |
| variable | setting of a program (d07) · of Terraform (d32) · of a dashboard (d53) |
| platform | shared tools (d01, d67) · system and processor (d22) · list of versions (d29) |
| index | drawer in a log store (d55) · number in a list (d32) |
| worker | helper of nginx (d11) · place in an app that takes one request (d58) |

## The list

The rows are made by known.py: from the tables in the notes, and from the first reading for what no table has.

### Start here

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Queue before a step, work against wait | d01, 1 | built up from the ground |
| Operations team | d01, 2 | built up from the ground |
| Production | d01, 5 | The live system that the customers use. |
| Release (the set of changes) | d01, 6 | A set of changes that goes to the customers together. To release is a decision of people. |
| DevOps | d01, 7 | A way of work in which one team builds the software and also runs it. |
| Pipeline | d01, 8 | Fixed steps that a machine does in the same order for each change. |
| Code as text, program, build | d01, 9 | The work that makes one program from the text of the code. A computer can start the program. |
| Shared code, continuous integration, pull request | d01, 10 | Each person adds small changes to the shared code each day, and a machine builds and tests each one. |
| Test | d01, 11 | built up from the ground |
| Package of the shop, version number, continuous delivery and deployment | d01, 12 | Each change that passes is ready for the customers at any time. |
| Deployment, rollback | d01, 13 | The work of the machine that puts a new version into production. |
| To release (a decision) against to deploy (the work), a switch in the code | d01, 14 | A set of changes that goes to the customers together. To release is a decision of people. |
| Graph page of the shop, observability | d01, 15 | built up from the ground |
| Observability, dashboard page | d01, 15 | graphs show it from outside |
| Feedback, the loop | d01, 16 | built up from the ground |
| Deployment frequency | d01, 17 | The work of the machine that puts a new version into production. |
| Lead time, median | d01, 18 | built up from the ground |
| Change fail rate, recovery time | d01, 19 | built up from the ground |
| Rework rate, DORA (DevOps Research and Assessment) | d01, 20 | A way of work in which one team builds the software and also runs it. |
| DORA numbers, rework rate | d01, 20 | five numbers, speed and safety |
| Platform, script | d01, 23 | first look |
| Platform (first look) | d01, 23 | shared tools for many teams |
| Concept | d01, page only | Known from, or new |
| GitHub | d02, 2 | first look; full in step 22 |
| Terminal | d02, 2 | first look; full in step 5 |
| Full path of a file | d02, 2 | The list of folders in which the shell looks for a tool, in this order. |
| Shell, Z shell | d02, 5 | The program in the terminal. It reads your line, finds the tool and starts it. |
| PATH | d02, 6 | The list of folders in which the shell looks for a tool, in this order. |
| Copy of the list for each window | d02, 8 | built up from the ground |
| eval, brackets that run first | d02, 9 | built up from the ground |
| Package manager, Homebrew | d02, 11 | A tool that installs, updates and removes other tools. On a Mac, Homebrew is the usual one. |
| Link in the file system | d02, 11 | built up from the ground |
| Server | d02, 12 | first look; full in d03 |
| Version check | d02, 12 | built up from the ground |
| Database | d02, 13 | one sentence with three orders; full in d07 |
| What an installation leaves | d02, 13 | built up from the ground |
| Container, Docker | d02, 14 | first look; full in d17 |
| System of a computer: macOS, Linux | d02, 15 | built up from the ground |
| Engine of Docker | d02, 15 | built up from the ground |
| Python package | d02, 17 | d01 has the package of the shop: another meaning, so the voice says "Python packages" |
| Virtual environment | d02, 18 | A folder with the Python packages of one project. |
| Port, localhost, 127.0.0.1 | d02, 20 | first look; full in d10 |
| Localhost, port (first look) | d02, 20 | same computer; door with number |
| Repository, commit | d02, 21 | first look; full in d08 |
| Remote, push, --public, the dot | d02, 22 | first look; full in d09 |
| Concept | d02, page only | Known from, or new |

### The Linux command line

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Log | d03, 1 | one sentence; full in d04 |
| Backup | d03, 1 | one sentence in step 1; built up in step 19 |
| Command `rm`, the star | d03, 1 | built up from the ground |
| Server | d03, 2 | computer that is always on |
| SSH, Secure Shell | d03, 6 | one sentence; full in d07 |
| Prompt | d03, 6 | built up from the ground |
| Shell: bash and zsh | d03, 7 | reads line, finds, starts program |
| Argument | d03, 9 | A piece of the line after the command. The program gets it as text. |
| Option | d03, 10 | An argument that begins with a dash and changes how the program works. |
| Folder tree, path | d03, 11 | The address of a file or a folder. A full path begins with a slash. |
| Working directory, `pwd`, `cd`, `ls` | d03, 12 | The folder where you stand. Short paths begin here. |
| Full and short path | d03, 13 | The address of a file or a folder. A full path begins with a slash. |
| Wildcard | d03, 14 | A sign such as `*` or `?`. The shell writes the names that fit in its place. |
| Hidden file | d03, 16 | A file whose name begins with a dot. `ls` and the star leave it out. |
| echo | d03, 17 | prints its arguments, does nothing |
| rm has no trash | d03, 18 | only a backup brings back |
| mkdir, mv | d03, 22 | make a folder, move things |
| Concept | d03, page only | Known from, or new |
| Payment service | d04, 1 | the service of a server comes in d06 |
| On call | d04, 2 | built up from the ground |
| Health check | d04, 5 | built up from the ground |
| Log level: INFO, WARN, ERROR | d04, 6 | A text file where a program writes one line for each event. |
| `find` | d04, 7 | the star is from d03 |
| `wc`, `cat` | d04, 8 | built up from the ground |
| `less` | d04, 9 | built up from the ground |
| `grep`, pattern | d04, 10 | A tool that prints each line with your text. |
| Regular expression, `[0-9]`, `+` | d04, 14 | A pattern that describes a shape, for example one or more digits. |
| The line `\|` as "or" | d04, 15 | built up from the ground |
| Key with an end date | d04, 16 | one sentence |
| Context | d04, 18 | The lines before and after a result. |
| `tail -f` | d04, 19 | built up from the ground |
| The line `\|` for the shell (a pipe) | d04, 22 | first look; full in d05 |
| Concept | d04, page only | Known from, or new |
| Address of a computer | d05, 1 | one sentence and a card; d10 builds it up |
| Attacker who tries passwords | d05, 1 | built up from the ground |
| Request | d05, 2 | one question, one line in the log |
| Status number | d05, 2 | built up from the ground |
| `head` | d05, 2 | built up from the ground |
| Output | d05, 5 | The result that a program writes. It goes to the screen, if you give it no other place. |
| Pipe | d05, 6 | The sign `/`. It gives the output of one tool to the next one. |
| Filter | d05, 7 | A tool that reads lines and writes lines, for example `sort`. |
| awk, field, `$1` | d05, 8 | built up from the ground |
| Braces and quotes of awk | d05, 8 | an argument is known from d03 |
| Condition of awk | d05, 9 | built up from the ground |
| uniq, sort | d05, 10 | built up from the ground |
| Redirection, error output, number two | d05, 15 | The result that a program writes. It goes to the screen, if you give it no other place. |
| JSON, jq | d05, 18 | A form of text for data, where each value has a name. The tool jq reads it. |
| jq | d05, 19 | takes a value by name |
| Many computers share one address | d05, 20 | The number of a computer that sends or gets data. Many computers can share one. |
| Web server, nginx, reload | d05, 21 | it takes each request first |
| Concept | d05, page only | Known from, or new |
| root | d06, 1 | The user with the number 0. Linux checks almost no permission for it. |
| sudo | d06, 1 | A command that runs one other command as root, or as a different user. |
| User | d06, 5 | a name and a number |
| Owner of a file, `ls -l` | d06, 8 | built up from the ground |
| Group | d06, 9 | built up from the ground |
| Permissions r, w, x and three blocks | d06, 10 | The right to read, to write or to run a file. |
| Permissions rwx | d06, 10 | read, write, run; three blocks |
| Who makes a file owns it | d06, 12 | built up from the ground |
| chown, chmod | d06, 13 | built up from the ground |
| www-data | d06, 14 | the user of the web server |
| Process | d06, 15 | A program that runs. It has a number and a user. |
| Service, `Exec start`, `User`, `Type` | d06, 16 | An account with a name and a number. A person or a program can have one. |
| systemd | d06, 17 | The first process on most Linux servers. It starts the services and keeps their log. |
| Timer, `Persistent` | d06, 18 | built up from the ground |
| `[Install]`, `WantedBy` | d06, 18 | one sentence and a picture |
| Timer, cron (first look) | d06, 18 | says when a service runs |
| Journal, `journalctl` | d06, 20 | built up from the ground |
| Concept | d06, page only | Known from, or new |
| Database | d07, 2 | a file loses the order of Ben, one program keeps the list, then the name |
| Table, row | d07, 3 | on the same three orders |
| Byte, megabyte, gigabyte | d07, 4 | built up from the ground |
| Script | d07, 5 | built up from the ground |
| Environment variable, `env` | d07, 9 | A setting with a name and a value. A program gets a copy from the program that starts it. |
| Exit code | d07, 13 | The number that a program gives back at its end. 0 is good, and each other number is an error. |
| cron, crontab | d07, 14 | starts jobs at fixed times |
| Strict mode (`-e`, `-u`, `pipefail`) | d07, 15 | The line `set -euo pipefail`. A Bash script then stops at an error. |
| Output, error output, number two | d07, 19 | d05; number one and the sign `&` are new |
| SSH, SSH key | d07, 20 | Two files that belong together: the private part signs, and the public part checks. |
| Passphrase | d07, 20 | one sentence |
| Private and public part | d07, 20 | what each one can do |
| Signature | d07, 21 | a name that everybody can write, a number that fits one text, then the name |
| SFTP, SCP | d07, 23 | one sentence each, long forms on the screen and on the page |
| SQL | d07, 24 | one sentence at the first question; d84 builds it up |
| Restore | d07, 24 | built up from the ground |
| New file first, then replace | d07, 26 | old backup stays until proof |
| Concept | d07, page only | Known from, or new |
| Column, `SELECT`, `FROM`, `WHERE` | d07, page only | on the page only |

### Version control with Git

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| `git log` | d08, 2 | built up from the ground |
| Working folder | d08, 5 | The files that you open and change. The documentation says "working tree". |
| Repository (`.git`), `git init` | d08, 5 | The memory of a project: the hidden folder `.git` with all commits. |
| Staging area, `git add`, `git status` | d08, 6 | The place where you prepare the next commit with `git add`. Its other name is "index". |
| Commit, id, parent, history | d08, 7 | The full state of all its files at one moment, with an id, a parent, a name, a time and a message. |
| Branch as a name | d08, 9 | A name that points at one commit. It moves with each new commit. |
| HEAD, `HEAD~1` | d08, 10 | The sign for where you are now. Usually it points at a branch. |
| Reset: soft, normal, hard | d08, 11 | built up from the ground |
| Reflog | d08, 13 | The list of all places where HEAD was, only on this laptop. |
| `git diff` | d08, 17 | one sentence: each line that is different |
| `git restore` | d08, 17 | built up from the ground |
| Revert | d08, 19 | built up from the ground |
| `.gitignore` | d08, 20 | built up from the ground |
| Concept | d08, page only | Known from, or new |
| Push with force | d09, 1 | built up from the ground |
| Conflict | d09, 3 | Both sides changed the same place in different ways, so Git stops and a person decides. |
| Branch as a line of work | d09, 5 | A line of work. In Git, it is a name that points at one commit. |
| Remote, origin, push, fetch | d09, 6 | first look in d02 |
| `origin/name`, two dots | d09, 8 | built up from the ground |
| Merge, commit with two parents | d09, 9 | Join two branches. Git compares each side with their last common commit, the merge base. |
| Rebase | d09, 14 | Write your commits again on top of a different commit. They get new numbers. |
| Why a straight history is better | d09, 14 | go back one by one to the commit that brought the fault |
| Interactive rebase, fixup | d09, 15 | Write your commits again on top of a different commit. They get new numbers. |
| Lease | d09, 18 | The condition of a push with force: only if the branch at origin is as your last fetch saw it. |
| Cherry-pick | d09, 19 | built up from the ground |
| Fast-forward | d09, 21 | A merge that only moves the name of the branch forward, and makes no commit. |
| `@{u}` | d09, 24 | one sentence |
| Concept | d09, page only | Known from, or new |

### Networking and the cloud

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Server and request | d10, 5 | waits for questions, answers them |
| Network, router, internet | d10, 6 | A group of computers that are joined by cable or by radio. A router passes a message on to the next network. |
| IP address, its four parts, the part that a network shares | d10, 7 | d05 (one sentence), new from the ground |
| DNS | d10, 8 | The address book of the internet. One line in it, a record, gives the address for a name. |
| Record, name server, dig | d10, 9 | built up from the ground |
| Resolver, cache | d10, 10 | A helper in your network. It asks the name servers for you, and keeps the answers. |
| Time to live | d10, 11 | The number of seconds that a resolver can keep an answer. Its short name is TTL. |
| Port | d10, 14 | d02 (a door with a number), new from the ground |
| Connection, TCP | d10, 15 | An agreement between two programs: one asks if the other one listens, and it says yes. Data goes only after this. |
| nc, an open port | d10, 16 | A number from 0 to 65535 that leads to one program on a machine. |
| Refused, timeout, firewall | d10, 17 | built up from the ground |
| nginx passes a request on (`proxy_pass`) | d10, 20 | d11 has more |
| Concept | d10, page only | Known from, or new |
| curl | d11, 2 | request like a browser, text |
| HTTP, host, status code | d11, 5 | The rules for the messages between a browser and a web server. The messages are text, and each answer begins with a status code, such as 200 |
| To encrypt, a secret number | d11, 6 | To change a text with a secret number, so that only a person who knows the number can read it. |
| One secret for two computers | d11, 7 | built up from the ground |
| TLS, HTTPS | d11, 8 | it uses steps 6 and 7 |
| Certificate, public and private key | d11, 9 | d07 has the two parts of an SSH key |
| The proof with the private key | d11, 10 | The secret partner of the public key. It stays on the server, and only it can make the signature that proves the server. |
| Certificate authority | d11, 11 | A small signed file with a name, two dates and a public key. |
| Pipe, error output, `/dev/null` | d11, 12 | d05, reminded; the empty file is new |
| Disk and memory | d11, 14 | here, two sentences |
| Reload, worker | d11, 15 | built up from the ground |
| Renewal, and why the time is short | d11, 16 | built up from the ground |
| Renewal, certbot | d11, 16 | new certificate before the end |
| Reverse proxy | d11, 18 | A server in front of your apps. It takes each request and gives it to one of them. |
| 502 | d11, 19 | built up from the ground |
| Load balancer, upstream, zone | d11, 20 | d10 (one sentence), new from the ground |
| Concept | d11, page only | Known from, or new |
| Cloud, provider, AWS | d12, 5 | built up from the ground |
| Region | d12, 6 | built up from the ground |
| Zone | d12, 7 | One or more data centres in a region, such as Frankfurt, with their own power and their own cables. The full name in AWS is Availability Zon |
| Private network, VPC | d12, 8 | Your private network in the cloud, with a block of addresses that you choose. |
| A block of addresses, 256 | d12, 9 | built up from the ground |
| The slash: `/24`, `/16`, `/0` | d12, 10 | built up from the ground |
| Subnet | d12, 11 | A small block of the addresses of a network, for example 10.0.1.0/24 with 256 addresses. In AWS, it stands in one zone. |
| Overlap | d12, 13 | built up from the ground |
| Private and public address | d12, 14 | A private address, such as 10.0.1.5, works only in its own network. A public address exists one time in the world, so the internet can find  |
| Route, internet gateway, `0.0.0.0/0` | d12, 15 | it uses steps 10 and 14 |
| NAT gateway | d12, 16 | A way out for private servers. It writes its own public address on each request, and gives the answer back to the server that asked. Nobody  |
| Database with a standby | d12, 19 | built up from the ground |
| Security group | d12, 20 | ports from d10 |
| Call, IAM, policy, bucket | d12, 21 | A file with rights: which action, on which thing. |
| IAM, policy, bucket (first look) | d12, 21 | file with rights; file store |
| Budget | d12, 23 | built up from the ground |
| Concept | d12, page only | Known from, or new |
| Access key: ID and secret | d13, 2 | An ID and a secret for programs. It has no end, until somebody deletes it. |
| Signature with a shared secret (a number from request and secret, calculated two times) | d13, 2 | signature known from d07; here new, with the number |
| Root user of an account | d13, 6 | root of a server known from d06; new |
| Second proof, MFA | d13, 7 | A second proof after the password, for example a passkey on your laptop or a code on your phone. |
| Budget and its delay | d13, 8 | built up from the ground |
| Command line of AWS, aws login, profile | d13, 10 | A set of settings for the command line with a name: which user or role, and which region. |
| Short keys | d13, 10 | built up from the ground |
| STS | d13, 11 | long form |
| ARN | d13, 11 | long form and the parts of one |
| Bucket, S3 | d13, 13 | S3 in the film as "the storage service", long form on the page |
| Why the name of a bucket exists one time (it is a part of a web address) | d13, 13 | web address known from d10; new |
| Versions of a file | d13, 14 | built up from the ground |
| Signed link | d13, 15 | stands on the signature of step 2 |
| Policy: allow, action, thing | d13, 16 | built up from the ground |
| Role, trust policy | d13, 17 | A name with rights, and with no password and no stored key. Who takes it gets short keys. |
| Concept | d13, page only | Known from, or new |
| Instance: a rented server | d14, 6 | A rented server in AWS. You pay for each second that it runs. |
| Processor | d14, 6 | the part that calculates; the opening does not use the word |
| Image of a server, AMI | d14, 7 | Amazon Machine Image: a finished disk with a system on it. A new server starts with a copy. |
| Machine image (AMI) | d14, 7 | finished disk to start from |
| 0.0.0.0/0 | d14, 8 | the slash known from d12; new: no number is fixed |
| Agent, Session Manager | d14, 9 | The service that checks who you are and connects you with the agent of a server. |
| Instance role | d14, 10 | server takes short keys itself |
| User data: the script of the first start | d14, 11 | A script that a new server runs one time, on its first start, as root. |
| Dry run | d14, 12 | built up from the ground |
| Port forwarding | d14, 17 | built up from the ground |
| Alarm: a rule with a limit and a time | d14, 18 | A rule about one number. When the number is too high, for example for ten minutes, it sends a message. |
| Stop and terminate | d14, 21 | built up from the ground |
| Concept | d14, page only | Known from, or new |

### Python scripts for automation

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| try, except, pass | d15, 4 | built up from the ground |
| Exception | d15, 8 | An error in Python, with a name. It stops the script when no line catches it. |
| Exit codes 0, 1, 2 with a meaning of their own | d15, 9 | The number that a program gives back when it ends. 0 means success. |
| Exit codes 0, 1, 2 with sense | d15, 9 | good, look shop, look script |
| Standard output, standard error | d15, 11 | result one way, messages other |
| Argument, option, argparse | d15, 12 | A word after the name of a script, for example the file that it must read. An option is an argument with a name. |
| Argument and option of a script | d15, 12 | words after the name; argparse |
| Limit, percent of failed requests | d15, 14 | built up from the ground |
| JSON, jq | d15, 16 | A form of text for data, where each value has a name. Programs in all languages can read it. |
| pipefail in a pipeline | d15, 18 | one failure fails the line |
| Concept | d15, page only | Known from, or new |
| Library | d16, 2 | built up from the ground |
| API, with its long form | d16, 5 | The door of a service for programs. A program sends a request to an address and gets data. |
| Interface: a place where two sides meet | d16, 5 | built up from the ground |
| Status codes 200, 404, 502 | d16, 6 | good, nothing there, server problem |
| Page of a list | d16, 7 | One piece of a long list. Each page needs a request of its own. |
| Header and body | d16, 9 | A line with a name and a value on a request or on an answer. It stands beside the data. |
| Token | d16, 10 | A secret text that says who the program is. It works like a key. |
| Loop: while | d16, 12 | built up from the ground |
| Time limit | d16, 15 | The longest time that a program waits for an answer. In code, its name is `timeout`. |
| Retry, a wait that grows | d16, 16 | A new try after a failure that can go away, with a wait before it. |
| 429, a limit for requests | d16, 17 | built up from the ground |
| Test, mock (stand-in) | d16, 18 | test known from d01; mock new |
| Paginator | d16, 21 | built up from the ground |
| Concept | d16, page only | Known from, or new |

### Docker

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Process | d17, 7 | built up from the ground |
| Kernel | d17, 7 | The core of an operating system. It starts processes and gives them memory. |
| A process must ask the kernel for each file and each connection | d17, 8 | a step of its own |
| Wall around a process: a rule in the kernel that says what it can see | d17, 8 | The core of an operating system. It starts processes and gives them memory. |
| Container | d17, 9 | stands on step 8 |
| Image of a container | d17, 10 | not the image of a server (d14 |
| Image, tag, registry (first look) | d17, 10 | packed files; name; store |
| docker run, --rm | d17, 11 | built up from the ground |
| Virtual machine: a program that plays a computer | d17, 14 | built up from the ground |
| Port, option -p | d17, 16 | port known from d10; -p new |
| Published port | d17, 16 | way through the container wall |
| Log of a container | d17, 17 | A process with its own files and its own view of the computer. It starts from an image. |
| docker logs | d17, 17 | what the container printed |
| docker exec | d17, 18 | built up from the ground |
| Stop and remove | d17, 19 | built up from the ground |
| Concept | d17, page only | Known from, or new |
| Layer | d18, 5 | The files that one step of the build added, changed or deleted. It does not change after the build. |
| A deleted file stays in a layer below | d18, 7 | The files that one step of the build added, changed or deleted. It does not change after the build. |
| Tag, latest | d18, 9 | A label on an image, for example 1.1. It can move to other content. |
| Registry, push | d18, 10 | store for images, layers travel |
| docker run does not ask for a newer image | d18, 12 | built up from the ground |
| Digest: a number from the content | d18, 13 | d13 had a number from a request and a secret |
| Concept | d18, page only | Known from, or new |
| Dockerfile | d19, 5 | A text file with the steps that make an image. |
| FROM, WORKDIR, COPY, RUN, CMD | d19, 6 | built up from the ground |
| pip | d19, 8 | built up from the ground |
| Build context | d19, 10 | The folder that you give to `docker build`. `COPY` can take files only from it. |
| Build cache | d19, 12 | The stored results of earlier steps. Docker uses them when nothing is new. |
| Why all later steps run again (a later step can read the files of an earlier one) | d19, 13 | a step of its own, with three and four words |
| What changes often comes last | d19, 15 | stands on step 13 |
| .dockerignore | d19, 19 | A file with the names that stay out of the build context. |
| Concept | d19, page only | Known from, or new |
| Writable layer | d20, 7 | The thin layer on top of the image, for the files that one container writes. It goes away with the container. |
| Volume | d20, 8 | Storage that Docker keeps outside of all containers. It stays when a container goes. |
| Mount | d20, 9 | The connection between a storage outside and a folder in a container. |
| Database | d20, 10 | d07; new here: why it is better than a file, with two orders in one second |
| Redis, Postgres | d20, 10 | built up from the ground |
| localhost in a container | d20, 11 | localhost known from d10; new |
| Container network | d20, 12 | network known from d10; new |
| Name of a container as its address | d20, 13 | The name from `--name`. In a network that you make, it is also the address. |
| Name in the network | d20, 13 | name stays, address can change |
| Backup, and the test of the way back | d20, 18 | built up from the ground |
| Concept | d20, page only | Known from, or new |
| YAML: name, colon, value; spaces; dash | d21, 7 | a step of its own |
| Compose file, Docker Compose | d21, 8 | The file `compose.yaml`. It says which containers and volumes an app needs. |
| Service in Compose | d21, 9 | not a service of Linux (d06), one sentence |
| Project, name of a service as its address | d21, 10 | One entry in the Compose file: a name, and all that its container needs. |
| depends_on, start order | d21, 12 | The start order: which service must be there before this one starts. |
| Started and ready | d21, 14 | built up from the ground |
| Health check, healthy | d21, 15 | A small command that Docker repeats in a container, to know if the program in it is ready. |
| PONG, grep as a judge | d21, 16 | grep known from d04; new |
| condition: service_healthy | d21, 17 | built up from the ground |
| Restart policy | d21, 19 | The rule that tells Docker when to start a container again after its program ended. |
| down and down -v | d21, 21 | built up from the ground |
| Concept | d21, page only | Known from, or new |
| Package store | d22, 2 | built up from the ground |
| Archive, tar | d22, 5 | built up from the ground |
| Open the layers of an image | d22, 5 | each layer keeps its files |
| A delete only hides | d22, 6 | lower layer never changes |
| ARG | d22, 9 | built up from the ground |
| ENV | d22, 9 | environment known from d07; new: it stays in the image |
| Secret mount | d22, 10 | mount known from d20; new |
| Build stage | d22, 12 | A part of a Dockerfile that starts with its own `FROM`. Only the last one becomes the image. |
| Compiler | d22, 14 | one sentence |
| Normal user in a container | d22, 15 | app cannot change its code |
| Scan, known fault | d22, 16 | A comparison of the parts of an image with a list of known faults. |
| CVE, with its long form | d22, 16 | The public number of one known fault, for example CVE-2025-27516. |
| Processor, and its own list of orders | d22, 18 | processor known from d14; new: a program is a list of orders |
| Platform, arm64, amd64 | d22, 18 | The system and the processor that an image fits, for example linux/amd64. |
| Concept | d22, page only | Known from, or new |

### CI/CD with GitHub Actions

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Pull request, reviewer | d23, 8 | page asks: may this in |
| Diff | d23, 9 | only the lines that change |
| Check | d23, 10 | machine tests branch with main |
| Review: comment, approve, request changes | d23, 12 | three answers of a reviewer |
| CODEOWNERS | d23, 14 | file names people for places |
| Rule on main | d23, 15 | only by pull request, approved |
| Merge with squash | d23, 16 | some commits become one |
| Delivery and deployment | d23, 18 | person clicks, or nobody clicks |
| Version with three numbers | d23, 19 | break, new thing, repair |
| Git tag | d23, 20 | name stays at one commit |
| GitHub Actions | d24, 6 | machines of GitHub do commands |
| Workflow, YAML | d24, 7 | file: name, colon, value, spaces |
| Event, run | d24, 8 | what happens starts one run |
| Runner | d24, 9 | new clean machine each time |
| Job and step | d24, 10 | own runner; small tasks inside |
| Action, uses | d24, 11 | finished step from other repository |
| Log of a run | d24, 15 | read it from the bottom |
| CI pipeline with jobs | d25, 6 | jobs side by side |
| Style check, lint, ruff | d25, 7 | A check that reads the code and does not start it. |
| Import, exit code 1 | d25, 7 | d07, d15 |
| needs, skipped | d25, 8 | built up from the ground |
| Matrix | d25, 10 | A list of values. GitHub makes one job for each value from one text. |
| The sign ${{ matrix.python }} | d25, 10 | d26 goes on |
| fail-fast | d25, 11 | built up from the ground |
| Cache | d25, 12 | d10, d19, new here |
| Cache key, hash | d25, 13 | hash on the page |
| Report of the tests, artifact | d25, 14 | A file that a job saves at GitHub before its machine goes away. |
| Condition, !cancelled() | d25, 14 | d26 goes on |
| Ruleset, required check | d25, 17 | no green, no merge |
| Skipped counts as passed | d25, 18 | built up from the ground |
| Squash, base branch | d25, 19 | d23, base branch new |
| A check only for some files (paths) | d25, 21 | built up from the ground |
| Concept | d25, page only | Known from, or new |
| Condition (if) | d26, 6 | A question in front of a step or a job. If the answer is no, GitHub skips it. |
| success() hidden in front | d26, 7 | built up from the ground |
| Status functions | d26, 8 | A question about what happened before: success, failure, cancelled or always. |
| success, failure, cancelled, always | d26, 8 | questions about the steps before |
| Input of a run | d26, 9 | A value that a person or another workflow gives for one run. |
| Input of a workflow | d26, 9 | value for one run |
| Step output, GITHUB_OUTPUT | d26, 12 | A value that a step writes into the file GITHUB_OUTPUT for others. |
| GITHUB_SHA and its first seven signs | d26, 12 | built up from the ground |
| Step output, job output | d26, 12 | value left for the next |
| Job output, needs | d26, 13 | needs: d25, output: new |
| Expression | d26, 14 | A small formula between ${{ and }}. GitHub puts its result into the text. |
| Text from strangers | d26, 15 | built up from the ground |
| Composite action | d26, 17 | Some steps in one file, used as one step. |
| Reusable workflow | d26, 18 | A full workflow that a job of another workflow calls. |
| Concept | d26, page only | Known from, or new |
| Coded text (base64) is not secret | d27, 3 | A value in the safe of GitHub, which a workflow gets by its name. |
| Version tag of an action | d27, 7 | tag: d23, new use |
| Tag of an action can move | d27, 7 | owner puts name on commit |
| Commit id from the content | d27, 8 | name can move, id cannot |
| Lockfile | d27, 9 | A file with the commit id of each action that your workflows use. |
| Secret in GitHub | d27, 10 | A value in the safe of GitHub, which a workflow gets by its name. |
| GITHUB_TOKEN | d27, 11 | token: d16, new use |
| Least privilege, permissions | d27, 12 | A key gets only the rights that its work needs. |
| Environment as a gate (not the settings of a program, d07) | d27, 14 | A gate in front of a job, with its own rules and secrets. |
| OIDC, OpenID Connect | d27, 18 | built up from the ground |
| Dependabot | d27, 19 | built up from the ground |
| Pull request from a stranger, pull_request_target | d27, 20 | built up from the ground |
| Concept | d27, page only | Known from, or new |

### Builds with Gradle

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Compiler | d28, 6 | built up from the ground |
| Build tool, jar file | d28, 7 | A program that gets the libraries, compiles, tests and packs an app with one command. |
| Wrapper | d28, 8 | Four files in a project that name one Gradle version, get it and start it. |
| Build script, settings file | d28, 11 | The file `build.gradle` or `build.gradle.kts`. It describes one project for Gradle. |
| Plugin | d28, 12 | A package that brings new tasks and settings into a build. |
| Task, inputs, outputs | d28, 13 | One piece of work with a name, with input files and output files. |
| Task graph | d28, 14 | One piece of work with a name, with input files and output files. |
| Up to date | d28, 15 | The inputs and the outputs of a task are the same as in the last build, so Gradle skips it. |
| Fingerprint of a file | d28, 16 | built up from the ground |
| Three phases of a build | d28, 18 | built up from the ground |
| Checksum (a fingerprint, step 16) | d28, 22 | built up from the ground |
| Concept | d28, page only | Known from, or new |
| Dependency with three names | d29, 6 | group, name, version of library |
| Transitive dependency | d29, 7 | comes because another needs it |
| Highest version wins | d29, 8 | one place, one version only |
| Two lists: compile and run | d29, 11 | compiler sees other list |
| Version catalog | d29, 16 | one place for all versions |
| Platform of libraries (BOM) | d29, 17 | list of versions that fit |
| Swap | d30, 3 | "extra room on the disk" |
| Heap | d30, 6 | The memory where Java keeps the data of the app. |
| Memory limit | d30, 7 | The most memory that a container can use. |
| Garbage collection | d30, 8 | The work of Java that removes data that nobody needs any more. |
| Thread | d30, 9 | built up from the ground |
| Signal, 15 and 9 | d30, 10 | a step of its own |
| Exit code 137 = 128 + 9 | d30, 11 | built up from the ground |
| OOM killed | d30, 11 | built up from the ground |
| A quarter of the limit, MaxHeapSize | d30, 12 | built up from the ground |
| MaxRAMPercentage | d30, 13 | The option that gives the heap a part of the memory limit. |
| Build cache of Gradle | d30, 15 | A store of Gradle with finished work. The key is a code from all inputs. |
| JDK, JRE | d30, 17 | The part of Java that runs programs. The JDK also has the compiler. |
| Cache mount | d30, 18 | d20 (mount |
| OutOfMemoryError | d30, 21 | exception from d15 |
| Concept | d30, page only | Known from, or new |

### Terraform

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Infrastructure | d31, 2 | servers, networks, storage around app |
| Desired state | d31, 7 | what must exist, not steps |
| Provider, lock file of Terraform | d31, 8 | translates for one platform |
| Resource | d31, 9 | one thing, block, two names |
| Plan (+, ~, -) | d31, 11 | list of work before start |
| Apply | d31, 12 | builds after the word yes |
| Forces replacement | d31, 17 | old goes, new comes, empty |
| Destroy | d31, 19 | removes only what state knows |
| Variable of Terraform | d32, 7 | named setting with a default |
| Type (string, number, list) | d32, 8 | kind of value it takes |
| Validation | d32, 9 | own rule with own message |
| Expression | d32, 10 | small text gives a value |
| Local value | d32, 11 | result with a name inside |
| Output | d32, 12 | answer that a folder shows |
| count | d32, 13 | copies known by their number |
| for_each, map, key and value | d32, 19 | copies known by their name |
| moved block | d32, 20 | old and new address, same |
| Random end of a name | d33, 9 | built up from the ground |
| Password in the state | d33, 11 | The list of all things that Terraform built, with their addresses, ids and settings. |
| Refresh | d33, 12 | The look at the real world before a plan. Terraform asks only for ids in its state. |
| pg_dump, psql, pipe | d33, 13 | pipe: d05, tools: new |
| Import | d33, 16 | built up from the ground |
| Drift | d33, 17 | A difference between the files and the real world, because of a change from outside. |
| Backend | d33, 18 | The place where Terraform keeps the state. |
| State lock | d33, 19 | The list of all things that Terraform built, with their addresses, ids and settings. |
| Concept | d33, page only | Known from, or new |
| Environment: a full copy (not the gate of d27) | d34, 7 | One full copy of a system for one purpose, for example test or production. |
| Environment: test and production | d34, 7 | full copy for one purpose |
| Module | d34, 8 | A folder with Terraform files that another folder can use. |
| Root module | d34, 11 | A folder with Terraform files that another folder can use. |
| terraform test, run, assert | d34, 17 | Runs a module with chosen inputs, and checks what must be true. |
| Set, toset | d34, 17 | built up from the ground |
| Mock provider | d34, 18 | mock: d16, new use |
| Workspace | d34, 22 | A second state for the same folder, with a name of its own. |
| Concept | d34, page only | Known from, or new |
| Block on public access, four switches | d35, 6 | Four switches in front of a bucket. With all four on, no rule can open it for everybody. |
| Credentials | d35, 8 | proof of who you are |
| Remote state | d35, 10 | notebook in one shared bucket |
| OIDC pass | d35, 12 | signed by GitHub for job |
| Role with trust policy | d35, 13 | what may, and which job |
| Security scan of code | d35, 16 | A program that reads your files and searches for known dangers. |
| Drift, plan each night | d35, 19 | drift: d33, night: new |
| Budget, prevent destroy | d35, 21 | budget: d12, prevent: new |
| Concept | d35, page only | Known from, or new |

### Ansible

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| The bank signs its cards itself (own office) | d36, 3 | built up from the ground |
| Ansible, control node | d36, 6 | The computer that runs Ansible, for example your laptop. |
| Inventory, group | d36, 7 | The file with the names of your servers and their groups. |
| Ansible ping | d36, 8 | built up from the ground |
| Ad-hoc command | d36, 9 | One command to many servers that you do not save in a file. |
| Module of Ansible (not the module of d34) | d36, 10 | A small program of Ansible for one job. It looks first, and then it reports `ok` or `changed`. |
| Module of Ansible: ok, changed | d36, 10 | compares, then repairs the difference |
| Step and state | d36, 11 | state: d31, step: new |
| Playbook | d36, 12 | A YAML file with tasks for a group of servers. Each task is one state. |
| Task | d36, 13 | built up from the ground |
| Handler, notify | d36, 14 | A task that runs at the end, and only when another task changed something. |
| Check mode, diff | d36, 15 | A run that shows what Ansible wants to change, and changes nothing. |
| Facts (first look) | d36, 16 | built up from the ground |
| Idempotent | d36, 17 | Two runs have the same result as one run. The second run changes nothing. |
| absent | d36, 19 | built up from the ground |
| Concept | d36, page only | Known from, or new |
| Variable of Ansible | d37, 5 | A name for a value, for example `mail_port` for 25. |
| Template, fields | d37, 6 | A file with empty fields that Ansible fills for each server. |
| Fact | d37, 7 | value from the server itself |
| group_vars, host_vars, dash E | d37, 8 | Two folders with values: one file for each group, and one file for each server. |
| Precedence | d37, 9 | The order of strength. It says which value wins when one name has two values. |
| Module debug | d37, 10 | built up from the ground |
| Role of Ansible (a folder, not the rights of d13) | d37, 12 | A folder for one job, with its tasks, templates, handlers and values. |
| Defaults and vars | d37, 13 | built up from the ground |
| Vault | d37, 17 | built up from the ground |
| Concept | d37, page only | Known from, or new |

### Kubernetes

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Desired and actual state, controller | d38, 6 | loop compares and repairs it |
| Image, tag and push again | d38, 8 | two files, build, send |
| Cluster | d38, 10 | servers that work as one |
| Node | d38, 11 | one server in the cluster |
| Pod | d38, 12 | thin box around a container |
| Control plane: API server, etcd, controllers, scheduler | d38, 13 | door, plan, compare, pick node |
| kubelet | d38, 14 | does the work on node |
| kind, kubectl | d38, 17 | laptop cluster; command for it |
| Manifest | d39, 5 | file that describes an object |
| apiVersion, kind, metadata, spec | d39, 6 | rules, kind, name, what runs |
| spec and status | d39, 7 | you write, Kubernetes writes back |
| Label | d39, 8 | key and value, finds Pods |
| Namespace | d39, 9 | folder for objects in cluster |
| Phases of a Pod | d39, 13 | Pending, Running, Succeeded, Failed |
| CrashLoopBackOff | d39, 14 | waits longer before each start |
| Events, describe | d39, 15 | notes: what happened, who says |
| Log of the run before | d39, 16 | reason stands in old log |
| Port-forward to a Pod | d39, 18 | test way from the laptop |
| Init container | d39, 19 | helper that must finish first |
| Sidecar | d39, 20 | helper that stays beside app |
| Deployment | d40, 5 | plan: image, settings, copies |
| Pod template | d40, 6 | form for each equal copy |
| ReplicaSet | d40, 7 | keeps one number of Pods |
| Rollout | d40, 9 | new in, old out, stepwise |
| maxSurge, maxUnavailable | d40, 10 | extra copies; copies that miss |
| Started is not ready | d40, 11 | runs, but cannot work yet |
| Undo, revision | d40, 12 | back to the old template |
| Readiness check | d40, 14 | kubelet asks: can you work |
| Recreate | d40, 19 | all old stop, then new |
| Network, address of a Pod | d41, 4 | d10, d12; the Pod part is new |
| Service of Kubernetes, against a service of Linux | d41, 5 | d06 has the other meaning |
| Selector | d41, 8 | The question of a Service: which Pods have this label? |
| Endpoint, EndpointSlice | d41, 9 | The list of the addresses of all Pods that fit, each one with the mark ready or not ready. An endpoint is the address of one Pod with its po |
| ClusterIP | d41, 10 | The fixed address of a Service. It works only in the cluster, and no program listens there. It is also the name of the normal type. |
| kube-proxy, a rule in Linux | d41, 11 | A helper on each node. It writes the rules that send a call from the ClusterIP to a Pod. |
| Cluster DNS, CoreDNS | d41, 12 | The DNS server in the cluster, normally CoreDNS. It makes the ClusterIP from the name of a Service. |
| port and targetPort | d41, 13 | The port on which the app in the Pod listens. The port of the Service itself is `port`. |
| NetworkPolicy | d41, 19 | A list of the allowed callers for a group of Pods. |
| NodePort, LoadBalancer | d41, 21 | load balancer d11 |
| Concept | d41, page only | Known from, or new |
| resolv.conf, iptables, sessionAffinity, headless Service | d41, page only | An object that gives a group of Pods one fixed name and one fixed address. It is not a program that runs, as a service of Linux is. |
| kubectl exec, printenv | d42, 2 | d39; printenv is new |
| ConfigMap | d42, 4 | An object with a list of names and texts, for settings that are not secret. |
| Text and number, quotes in YAML | d42, 7 | built up from the ground |
| envFrom | d42, 9 | A field of a container. It makes one variable from each entry of a list. |
| configured | d42, 11 | built up from the ground |
| Why a new value makes no new copies | d42, 12 | built up from the ground |
| Deployment watches only its template | d42, 12 | new value makes no copies |
| rollout restart | d42, 14 | A command that makes new copies of an app, one after the other, with the same version. |
| Mounted file | d42, 15 | d20 (mount); new for a ConfigMap |
| A new name for each change | d42, 17 | built up from the ground |
| CreateContainerConfigError | d42, 18 | built up from the ground |
| Secret | d42, 19 | An object as a ConfigMap, for passwords and keys. The right to read it is a right of its own. |
| base64 | d42, 20 | A way to write each content with simple signs. It has no key, and each person can turn it back. |
| Encrypt, encryption at rest | d42, 21 | encrypt d35; at rest is new |
| Concept | d42, page only | Known from, or new |
| subPath, immutable, RESTARTS, etcd | d42, page only | page only (etcd d38 |
| Memory | d43, 5 | built up from the ground |
| Megabyte and mebibyte | d43, 5 | built up from the ground |
| Average and the fullest copy | d43, 7 | built up from the ground |
| Processor time, 250m | d43, 9 | built up from the ground |
| Processor limit | d43, 10 | built up from the ground |
| Request | d43, 11 | The part of a server that is kept free for one copy. The scheduler and the autoscaler read it. |
| Liveness check | d43, 13 | A question of the kubelet: are you stuck? After some failures, the container starts again. |
| How often, how long, how many failures | d43, 14 | built up from the ground |
| Startup check | d43, 15 | A check for a slow start. The other two checks wait for its first yes. |
| Events, probe | d43, 16 | d39, new word |
| Load test | d43, 17 | built up from the ground |
| Metrics server, kubectl top | d43, 18 | built up from the ground |
| Peak (highest value) | d43, 18 | built up from the ground |
| Percent of the request | d43, 20 | The part of a server that is kept free for one copy. The scheduler and the autoscaler read it. |
| Autoscaler, HPA, borders | d43, 21 | An object that changes the number of copies, from their measured use and their request. |
| Drain | d43, 24 | built up from the ground |
| Disruption budget | d43, 24 | A rule for planned work on servers: so many copies must stay ready. |
| Concept | d43, page only | Known from, or new |
| Class of a Pod (BestEffort, ...) | d43, page only | page only |
| Memory leak | d43, page only | page only |
| A Service gives no way in from outside | d44, 2 | built up from the ground |
| Price for an hour and a month | d44, 4 | built up from the ground |
| GET | d44, 8 | in the voice |
| List: one line for each app | d44, 9 | built up from the ground |
| New kind (CRD) | d44, 11 | built up from the ground |
| Envoy Gateway | d44, 12 | The public door of a cluster as an object: its port, its names and its certificate. |
| helm | d44, 12 | d45 builds it up |
| Gateway | d44, 13 | The public door of a cluster as an object: its port, its names and its certificate. |
| Class of a Gateway | d44, 13 | The public door of a cluster as an object: its port, its names and its certificate. |
| Listener, port 443 | d44, 13 | d10 (port); listener new |
| Certificate for all names | d44, 14 | built up from the ground |
| The encrypted part ends at the door | d44, 14 | built up from the ground |
| PROGRAMMED | d44, 15 | built up from the ground |
| `curl -K door.txt` | d44, 15 | built up from the ground |
| HTTPRoute, parent, backend | d44, 16 | One line of the list at the door: which host or path goes to which Service. |
| Who owns which file | d44, 17 | built up from the ground |
| Accepted, ResolvedRefs | d44, 18 | built up from the ground |
| Weight | d44, 19 | d59 comes later; new |
| A share jumps with few requests | d44, 20 | built up from the ground |
| `kubectl cp` | d44, 22 | built up from the ground |
| Persistent volume | d44, 23 | A disk of the cluster that stays when the Pod goes. |
| PersistentVolumeClaim, Gi | d44, 24 | Mi from d43 |
| Pending, Bound | d44, 24 | d39 (Pending of a Pod); new here |
| Access mode | d44, 24 | built up from the ground |
| StorageClass | d44, 25 | It names the program that makes the disk, the kind of the disk, and what happens at its end. |
| Rule at the end: Delete, Retain | d44, 27 | built up from the ground |
| Ingress | d44, 30 | built up from the ground |
| Concept | d44, page only | Known from, or new |
| SNI | d44, page only | page only |
| diff, the signs < and >, 6c6 | d45, 6 | git diff in d08; the tool is new |
| The same line in two places gets different (drift) | d45, 7 | built up from the ground |
| A line with a hole, and a list | d45, 8 | built up from the ground |
| Template | d45, 9 | Pod template in d40 has another meaning, page |
| Values | d45, 9 | The list with names and values that fills the holes of a chart. |
| Braces, .Values, .copies | d45, 9 | The list with names and values that fills the holes of a chart. |
| Helm, helm template | d45, 10 | A file with holes. Helm fills the holes and gives out a normal file. |
| Chart, Chart.yaml, templates | d45, 11 | A file with holes. Helm fills the holes and gives out a normal file. |
| Version of a chart | d45, 11 | A folder with templates, default values, a name and a version: the package of an app for Kubernetes. |
| Default | d45, 13 | here |
| Order of the lists, option f | d45, 14 | built up from the ground |
| Release of Helm (against release in d01) | d45, 16 | meaning |
| helm get values | d45, 17 | The list with names and values that fills the holes of a chart. |
| helm upgrade, --set | d45, 18 | built up from the ground |
| One value takes the place of the full list | d45, 19 | The list with names and values that fills the holes of a chart. |
| --reset-then-reuse-values, --reuse-values | d45, 23 | built up from the ground |
| Base, patch, overlay, Kustomize | d45, 24 | In Kustomize: a folder with normal files that all places share. |
| kubectl kustomize, option k | d45, 26 | built up from the ground |
| Concept | d45, page only | Known from, or new |
| Schema of the values | d45, page only | The list with names and values that fills the holes of a chart. |
| required, if, .Release.Name | d45, page only | page only |
| --wait, --rollback-on-failure | d45, page only | page only |
| Traces that a restart takes away | d46, 3 | built up from the ground |
| Fixed order of questions | d46, 4 | built up from the ground |
| Way of a Pod, six stations | d46, 6 | the parts are in d38 to d41; the way is new |
| Station as a part of a status word | d46, 12 | built up from the ground |
| ImagePullBackOff, ErrImagePull | d46, 13 | The node did not get the image, and it waits before the next try. |
| `kubectl get configmaps` | d46, 16 | built up from the ground |
| Last state | d46, 19 | as a word (d43 shows it |
| Highest use of a container | d46, 20 | d43 (peak); the file of Linux is new |
| Why one change | d46, 23 | built up from the ground |
| A second fault at a later station | d46, 23 | built up from the ground |
| Image with no shell | d46, 25 | built up from the ground |
| Debug container, `kubectl debug` | d46, 25 | A helper container with tools that you put into a Pod while its app goes on. |
| Forbidden, `kubectl auth can-i` | d46, 26 | the word in d39 for a field |
| NotReady, old report | d46, 27 | d38 has the node; the old report is new |
| When a restart is right | d46, 29 | `rollout restart` in d42, stuck in d43 |
| Concept | d46, page only | Known from, or new |
| Events stay one hour | d46, page only | page only |
| Option `-o wide`, column NODE | d78, 2 | built up from the ground |
| Why a machine must stop for an update | d78, 3 | d43 only says that it needs one |
| A Pod does not move | d78, 4 | built up from the ground |
| Start time of a copy is the length of the break | d78, 4 | built up from the ground |
| Cordon, uncordon | d78, 9 | Close a machine for new Pods. The Pods that run there stay. |
| DaemonSet | d78, 10 | here (d56 comes later |
| Eviction | d78, 11 | The request that one Pod leaves its machine. The cluster can say no. |
| A machine is chosen only one time | d78, 12 | built up from the ground |
| Spread rule: topologyKey, maxSkew, ScheduleAnyway | d78, 14 | Lines in a Deployment that put the copies on different machines. The scheduler reads them when a Pod starts. |
| Allowed disruptions (one minus) | d78, 17 | built up from the ground |
| A no that means "ask again" | d78, 18 | built up from the ground |
| A copy finishes its work before it ends | d78, 19 | built up from the ground |
| Time limit of drain | d78, 20 | Close a machine and ask each of its Pods to leave. |
| `--disable-eviction` | d78, 21 | built up from the ground |
| Control plane first | d78, 23 | built up from the ground |
| Version skew | d78, 24 | The distance between the versions of two parts of a cluster. |
| API version, beta | d78, 25 | d39 (first line of a file); its meaning is new |
| Dry run on the server | d78, 27 | built up from the ground |
| Replace a machine, `delete node` | d78, 28 | built up from the ground |
| Concept | d78, page only | Known from, or new |
| Descheduler, unhealthyPodEvictionPolicy, 429, preStop | d78, page only | page only |

### GitOps with Argo CD

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| `kubectl patch` | d47, 5 | built up from the ground |
| Drift | d47, 8 | d33, for a cluster new |
| GitOps | d47, 9 | A way of work: the files in Git say what must run, and a program in the cluster keeps it so. |
| Push and pull (deploy) | d47, 10 | Push: a machine outside sends the files into the cluster. Pull: a program in the cluster gets them. |
| Argo CD, repo server, application controller, server | d47, 11 | A short file for Argo CD: this folder in Git belongs to this namespace in this cluster. |
| Server-side apply | d47, 12 | built up from the ground |
| Practice Git server (a stand-in) | d47, 13 | built up from the ground |
| Application, source, destination, sync policy | d47, 14 | A short file for Argo CD: this folder in Git belongs to this namespace in this cluster. |
| Sync | d47, 15 | The step in which Argo CD applies the files from Git, so that the cluster is equal to them. |
| Synced, OutOfSync | d47, 16 | built up from the ground |
| Healthy, Progressing, Degraded | d47, 17 | built up from the ground |
| Self-heal | d47, 21 | An option of Argo CD. It takes back a change that somebody made by hand in the cluster. |
| Refresh, the interval of the questions | d47, 23 | built up from the ground |
| Webhook | d47, 24 | A short message that one system sends to another one when something happens, for example after a push. |
| Prune | d47, 25 | An option of Argo CD. It deletes an object that is not in Git any more. |
| Concept | d47, page only | Known from, or new |
| Custom resource definition | d47, page only | only on the page |
| Tracking note, finalizer, app of apps | d47, page only | only in "Go deeper" |
| Big and small letters: a changed line with no error | d48, 4 | built up from the ground |
| Image ID in the state of a Pod | d48, 5 | In the state of a Pod: the content that the server got. |
| `prod` as the short word | d48, 5 | built up from the ground |
| The same name for two contents, in two folders | d48, 9 | built up from the ground |
| A number from a content: add the digits | d48, 10 | built up from the ground |
| Two contents with the same number (27) | d48, 10 | built up from the ground |
| A server keeps its images and does not ask again | d48, 13 | d18 for `docker run`; for Kubernetes new |
| `newTag`, `digest`, the at sign | d48, 14 | A number that is calculated from the content: sha256 and 64 signs. It cannot move. |
| Build one time | d48, 16 | its reason is measured |
| ApplicationSet | d48, 17 | A template and a list for Argo CD. It makes one Application for each entry of the list. |
| Smoke test | d48, 21 | One short, real use of the app, directly after a new version starts. |
| Promotion | d48, 22 | A tested image goes one place further, for example from test to production. Nobody builds again. |
| What a reader of this pull request must see | d48, 23 | built up from the ground |
| The same image with other settings | d48, 25 | In the state of a Pod: the content that the server got. |
| Comparison of the finished plans, names of settings | d48, 27 | built up from the ground |
| A change in the base reaches both places | d48, 28 | built up from the ground |
| Concept | d48, page only | Known from, or new |
| `imagePullPolicy` | d48, page only | only on the page |
| Generator, `goTemplate` | d48, page only | only on the page |
| Job, hook PostSync | d48, page only | only in "Go deeper" |

### Monitoring with Prometheus

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| On call | d49, 2 | One person gets the alarms for some days, also at night, and acts on them. |
| Symptom and cause | d49, 6 | What the customers feel: an error, a slow page or no answer. The thing behind it is a cause. |
| SLI, metric | d49, 8 | Service level indicator: the measured share of good requests. |
| SLO | d49, 10 | Service level objective: the target for an SLI in a time, for example 99.9 percent in 30 days. |
| Error budget | d49, 12 | The part that can fail: 100 percent minus the SLO. |
| Burn rate | d49, 14 | How fast the budget goes: the failed share divided by the budget. With 1, it lasts exactly to the end of the time. |
| Page | d49, 16 | An alarm that wakes a person or stops the work of a person. |
| Why 14.4: two percent in one hour | d49, 17 | built up from the ground |
| Ticket, ten percent in three days | d49, 18 | A line in the list of work for the day. |
| Note for an alarm | d49, 20 | built up from the ground |
| Prometheus (only the name) | d49, 21 | built up from the ground |
| Concept | d49, page only | Known from, or new |
| Label of a metric | d50, 1 | known word from d39 (Kubernetes); here new |
| Metric page, metric | d50, 2 | A number with a name, for example `shop_orders_total`. |
| Prometheus | d50, 7 | built up from the ground |
| Scrape, target | d50, 8 | One page with numbers that Prometheus visits. |
| Job in Prometheus | d50, 8 | the word is known from d24 |
| Exporter | d50, 9 | A small helper that shows numbers for a program with no such page, for example for Linux. |
| up | d50, 11 | built up from the ground |
| instance | d50, 12 | built up from the ground |
| Time series | d50, 12 | One name with one set of labels, and all its values with their times. |
| Counter, gauge | d50, 13 | built up from the ground |
| Histogram | d50, 14 | A metric that counts times or sizes in boxes with fixed limits. |
| Question with braces, =~ and count | d50, 15 | pattern from d04 |
| Cardinality | d50, 15 | The number of time series that a metric has. The values of all labels multiply. |
| Write-ahead log | d50, 17 | built up from the ground |
| topk, count by | d50, 18 | built up from the ground |
| TSDB | d50, 18 | built up from the ground |
| Sample, sample limit | d50, 20 | built up from the ground |
| Concept | d50, page only | Known from, or new |
| Pushgateway, summary, relabel rule | d50, page only | built up from the ground |
| Raw counter | d51, 1 | built up from the ground |
| Query, PromQL | d51, 1 | A question to Prometheus. It only reads. |
| No rows | d51, 7 | built up from the ground |
| Label filter and pattern | d51, 7 | braces keep only fitting rows |
| Window [1m] | d51, 8 | All values of a time, for example `[5m]`: the last five minutes. |
| rate() | d51, 9 | The growth of a counter for each second, also over a restart. |
| sum by | d51, 12 | Adds rows, and keeps only the labels that you name. |
| Error share | d51, 14 | share from d49; name new |
| or vector(0) | d51, 15 | built up from the ground |
| p95 | d51, 16 | The time that 95 of 100 requests do not exceed. |
| le | d51, 17 | built up from the ground |
| histogram_quantile | d51, 17 | built up from the ground |
| Recording rule, record, expr | d51, 19 | A query that Prometheus runs again and again. It keeps the answer under a new name. |
| Concept | d51, page only | Known from, or new |
| increase(), irate(), RED, extrapolation | d51, page only | built up from the ground |
| Limit, alert rule | d52, 2 | A query with a limit and a name. Each row of its answer is one alarm. |
| The short form of a number, `e+08` | d52, 4 | built up from the ground |
| Alertmanager | d52, 5 | The program that decides who gets a message, when, and how often. |
| Grouping, `group_wait` | d52, 6 | Alarms with an equal label go out as one message. |
| Silence | d52, 6 | A planned pause for an alarm, with an end, a name and a reason. |
| Label, severity | d52, 8 | label d39 and d50; severity new |
| Summary, `$value` | d52, 8 | built up from the ground |
| `for`, inactive, pending, firing | d52, 9 | Pending: the limit is broken, but the time of `for` is not over. Firing: the time is over, and the alarm goes out. |
| Rule test, `eval_time`, `got:[]` | d52, 11 | A file with invented numbers, and the alarm that must come. The tool is `promtool test rules`. |
| Rule test (promtool) | d52, 11 | invented numbers, expected alarm |
| Receiver, route, `matchers` | d52, 14 | The receiver is the place for messages. The route reads the labels, and chooses the receiver. |
| `ALERTS`, a metric of the active alarms | d52, 15 | built up from the ground |
| Repeat, `repeat_interval` | d52, 16 | built up from the ground |
| `absent()` | d52, 18 | built up from the ground |
| Operator, Prometheus Operator, PrometheusRule | d52, 19 | An object in Kubernetes that contains rules. The Prometheus Operator gives them to Prometheus. |
| The label that a Prometheus looks for | d52, 20 | label d39; the filter new |
| Concept | d52, page only | Known from, or new |
| Group of rules in the file (`groups`) | d52, page only | built up from the ground |
| Inhibition | d52, page only | built up from the ground |
| `predict_linear` | d52, page only | built up from the ground |

### Dashboards with Grafana

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Dashboard | d53, 2 | A page with pictures of numbers. A person looks at it to see if all is well. |
| The three questions | d53, 4 | built up from the ground |
| Grafana | d53, 7 | A program that asks other programs for numbers and draws the answers on a page. |
| Where the numbers are | d53, 8 | built up from the ground |
| Data source | d53, 9 | One program that Grafana can ask, with its kind and its address. |
| Store (a small database) | d53, 11 | word for Redis |
| Panel, Stat | d53, 13 | One box on a dashboard: a question, and a picture for its answer. |
| Unit, percent, millisecond | d53, 14 | built up from the ground |
| Threshold | d53, 15 | A limit that changes the colour of a panel. |
| Points of a graph, step | d53, 19 | built up from the ground |
| Rate interval | d53, 20 | The window `$__rate_interval`. Grafana makes it as wide as the gap between two points. |
| Path of a page | d53, 22 | built up from the ground |
| Variable | d53, 23 | for a page; the reader knows it from code |
| Provisioning | d53, 28 | Grafana reads its sources and dashboards from files, so nobody clicks them together. |
| Concept | d53, page only | Known from, or new |
| Log, log line | d54, 2 | d03, d04; "a graph counts, a line says why" is new |
| Log file of a container, its number | d54, 3 | built up from the ground |
| Two names for one app | d54, 3 | built up from the ground |
| Time zone | d54, 4 | d74 comes later |
| UTC, world time | d54, 4 | the word was only a name in d17 |
| Shelf and sign (comparison) | d54, 7 | built up from the ground |
| Loki | d54, 9 | A store for log lines. It finds them by a few labels, and reads the text when you ask. |
| Stream | d54, 10 | All log lines in Loki that have exactly the same labels. |
| The label finds, the text is read | d54, 11 | built up from the ground |
| A list with each value (no word "index") | d54, 12 | only the need and the price |
| 864,000 and 3,600 lines | d54, 12 | calculation |
| Bad label, too many streams | d54, 13 | d50 has it for numbers; new for lines |
| Alloy, collector | d54, 14 | A collector: it reads the log lines of the containers, puts labels on them, and sends them to Loki. |
| Name that Compose writes on a container | d54, 15 | service of Compose d21; the plate is new |
| Two Compose files, option f | d54, 16 | built up from the ground |
| Seconds since 1970, a moment | d54, 17 | built up from the ground |
| LogQL, braces | d54, 19 | braces d50; LogQL new |
| "Contains" (pipe and equals sign) | d54, 20 | pipe d05; new |
| JSON, reading of the names | d54, 21 | d05; new for a question |
| Explore, two sides with one time | d54, 22 | The page of Grafana for a question that you ask one time. |
| Count of lines over a time | d54, 24 | rate d51; new for lines |
| Limit five, one minute, with both costs | d54, 25 | built up from the ground |
| Contact point | d54, 26 | receiver d52; new name |
| Empty answer with two meanings | d54, 27 | d52 (absent); new for a collector |
| Concept | d54, page only | Known from, or new |
| Structured metadata, small filters | d54, page only | built up from the ground |

### Logs and traces

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Log of a container | d55, 2 | Docker keeps it, goes along |
| Log line as JSON | d55, 7 | named values, one event, one line |
| Fluent Bit: input, filter, output | d55, 9 | built up from the ground |
| Elasticsearch, list of words | d55, 10 | A store that makes a list of all words, so it finds lines quickly. |
| Document and index | d55, 11 | A document is one line with its fields. An index is a named group of documents, here one for each day. |
| Token as a word (not the secret text of d16) | d55, 14 | A word as Elasticsearch stored it, in small letters. A search compares full tokens. |
| Text and keyword | d55, 15 | A type for values that stay in one piece, such as an order number. You can group and count them. |
| Kibana, data view, KQL | d55, 18 | Kibana is the web page for Elasticsearch. KQL is its short search language: a field, a colon, a value. |
| A key for one payment, and no secret | d55, 20 | A number for one payment, and no secret. The payment service remembers it, so a second request with the same key takes no money. |
| ES QL | d55, 21 | pipe: d05, new |
| Loki (only the name) | d55, 23 | built up from the ground |
| Concept | d55, page only | Known from, or new |
| 429 of a store | d56, 3 | built up from the ground |
| Log file on the node | d56, 7 | built up from the ground |
| The name of a log file | d56, 8 | built up from the ground |
| Why 5 files of 10 MB | d56, 9 | built up from the ground |
| DaemonSet | d56, 10 | A rule of Kubernetes: one Pod on each node, also on a node that comes later. |
| Taint and toleration | d56, 13 | A taint is a sign at a node: no normal Pods. A toleration is the permit of a Pod for such a node. |
| Filter of Fluent Bit, Kubernetes filter | d56, 15 | The part of Fluent Bit that adds the Pod, the namespace and the node to a line. |
| Event in pieces | d56, 16 | built up from the ground |
| Multiline rule | d56, 17 | A rule that puts many lines together into one event, for example a Python error. |
| Deletion of a day as one piece | d56, 18 | built up from the ground |
| The short form K8s | d56, 18 | built up from the ground |
| Days x size = full disk | d56, 19 | built up from the ground |
| Watermark, flood stage | d56, 20 | A mark for the disk of Elasticsearch: 85, 90 and 95 percent. At the last one, the store takes no new line. |
| Why 95 and not 99 or 80 | d56, 20 | built up from the ground |
| Lines that wait in memory and on the node | d56, 22 | built up from the ground |
| Lost lines | d56, 23 | built up from the ground |
| The second mark, where the store opens | d56, 24 | built up from the ground |
| Why 7 days and not 10; why an alarm at 80 | d56, 25 | built up from the ground |
| Lifecycle | d56, 25 | A rule with an age and an action, for example: delete an index after seven days. |
| Index template, pattern with a star | d56, 26 | Settings and types that each new index with a certain name gets. |
| The rule for old indices | d56, 27 | built up from the ground |
| Two lists in two Pods | d56, 28 | built up from the ground |
| Service: a small program with one job (not the Service of d41) | d57, 2 | A small program with one job. Other programs ask it over the network. In Kubernetes, a Service is a fixed name for Pods. |
| Service in an app of many | d57, 2 | small program with one job |
| Millisecond, microsecond | d57, 3 | built up from the ground |
| The wait before the door | d57, 4 | built up from the ground |
| Trace | d57, 7 | The way of one request through all programs, with the time of each step. |
| Span, parent | d57, 8 | One step in a trace: a name, a start, a length and a parent. |
| Trace ID | d57, 9 | The way of one request through all programs, with the time of each step. |
| OpenTelemetry | d57, 11 | An open standard with free tools. It makes traces, metrics and logs in the same form for all languages. |
| Collector | d57, 13 | A program that takes the spans of all services, changes or drops some, and sends them on. |
| Jaeger, waterfall | d57, 14 | built up from the ground |
| Average | d57, 17 | d49 page, new use |
| Connections that all orders share | d57, 18 | built up from the ground |
| Worker of a job | d57, 18 | built up from the ground |
| Sampling | d57, 21 | Keep only a part of the traces, for example all slow ones and 10 percent of the others. |
| Concept | d57, page only | Known from, or new |

### Service mesh

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Worker that waits | d58, 3 | slow copy stops all pages |
| Proxy beside an app (Envoy) | d58, 8 | makes calls for the app |
| Envoy, listener, port | d58, 9 | The address and the port where Envoy takes requests. |
| Route | d58, 10 | built up from the ground |
| Cluster of Envoy (not the cluster of d38) | d58, 11 | A list of copies of one service. It is not a cluster of Kubernetes. |
| Limit for request and try | d58, 13 | one try is much shorter |
| Price of a retry | d58, 15 | The same request one more time after a failure, if possible to a different copy. |
| Outlier detection | d58, 16 | Envoy counts the failures of each copy, and takes a bad copy out of the list for a fixed time. |
| Admin page | d58, 17 | built up from the ground |
| Sidecar proxy | d58, 20 | second container takes each call |
| Service mesh, control plane | d58, 21 | Many proxies beside the services, and one control plane that sends them their settings. |
| Concept | d58, page only | Known from, or new |
| Open text on the way, packet | d59, 4 | here (d11 shows it for one server |
| Why an address or a label is no name | d59, 5 | d41 has both parts |
| Istio, istiod | d59, 8 | The main program of Istio. It adds the proxies, signs the certificates and sends the rules. |
| Profile of an installation | d59, 9 | built up from the ground |
| Label of the namespace, the question before a Pod is made (admission webhook) | d59, 10 | built up from the ground |
| Service account | d59, 11 | The identity of a program in Kubernetes. For Istio, it is the name of the program. |
| Signature | d59, 12 | d11 only names it |
| Token of a Pod | d59, 12 | d16: token as a secret text |
| Certificate of a program, one day | d59, 13 | built up from the ground |
| Mutual TLS | d59, 14 | TLS in which the two sides show a certificate: the caller and the service. |
| Permissive mode | d59, 15 | built up from the ground |
| Custom resource (a new kind) | d59, 16 | built up from the ground |
| Peer, peer authentication, strict mode | d59, 17 | built up from the ground |
| Authentication and authorization | d59, 18 | built up from the ground |
| Authorization policy, allow list, no for all others | d59, 19 | The list that says which names may call a service, and with which methods and paths. |
| 403, and no status at all | d59, 20 | d11 has the first digit |
| Open connection keeps the old rule | d59, 22 | d11: a new connection |
| Canary | d59, 25 | A new version that gets only a small share of the calls. |
| Weight | d59, 26 | d44 has it at the Gateway |
| Network plugin | d59, 27 | built up from the ground |
| Concept | d59, page only | Known from, or new |
| SPIFFE name, trust domain | d59, page only | built up from the ground |
| Principal, RBAC in the answer | d59, page only | The word for the name of a caller in a policy, for example `cluster.local/ns/shop/sa/checkout`. |
| VirtualService, DestinationRule, subset | d59, page only | built up from the ground |
| Linkerd | d60, 4 | A service mesh with a small proxy of its own in each Pod. It encrypts the calls from the start. |
| Trust anchor, root certificate | d60, 8 | The certificate that each proxy believes with no proof. Its other name is root certificate. |
| Issuer | d60, 10 | A certificate with its key in the cluster. The anchor signed it, and it signs the names of the proxies. |
| End date and renewal | d60, 11 | built up from the ground |
| Connection ("line"): the papers count only at its start | d60, 12 | built up from the ground |
| Trust bundle, `--force` | d60, 15 | The list of the anchors that a proxy believes. It can have two during a change. |
| Cilium, network plugin | d60, 17 | network plugin: d41 |
| Beta ("test version") | d60, 18 | built up from the ground |
| HTTP route, Gateway API, GAMMA | d60, 19 | An HTTP route of the Gateway API with a service as its parent. It is good for calls inside the cluster. |
| Hop, latency | d60, 22 | One stop of a call at a program on the way, for example at a proxy. |
| Millisecond, average, median, slow end, p99 | d60, 23 | p95: d51 |
| Memory of an idle proxy | d60, 25 | built up from the ground |
| Concept | d60, page only | Known from, or new |
| Edge and stable release, license | d60, page only | built up from the ground |
| UTC | d60, page only | built up from the ground |
| Webhook of Linkerd | d60, page only | A service mesh with a small proxy of its own in each Pod. It encrypts the calls from the start. |

### Dynatrace

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Connection, and why there is a limit | d61, 3 | d10, limit: new |
| Go down to the last sick part | d61, 6 | built up from the ground |
| OneAgent | d61, 8 | agent: d14, new |
| ActiveGate | d61, 10 | The door between your network and Dynatrace. It also asks things that have no agent, for example a database. |
| Grail | d61, 11 | The store of Dynatrace for all signals. You ask it with DQL. |
| Smartscape | d61, 12 | The map of all things and their links: who calls whom, and what runs where. |
| PurePath | d61, 13 | trace: d57, new name |
| Event, usual band | d61, 14 | One thing that is not normal, for example a slow service or a database that does not answer. |
| Dynatrace Intelligence, Davis | d61, 15 | The engine that joins events and finds the probable cause. Its older name is Davis. |
| Problem | d61, 16 | One card for one incident, with its events, the affected parts and the probable cause. |
| Playground | d61, 18 | built up from the ground |
| DQL (first look) | d61, 20 | built up from the ground |
| Concept | d61, page only | Known from, or new |
| Time range of a query | d62, 5 | no range: last two hours |
| Operator | d62, 7 | program installs and tends another |
| DynaKube | d62, 8 | order: what to collect here |
| DQL, record, field | d62, 10 | chain of commands, only reads |
| null | d62, 13 | value that is not there |
| summarize, by | d62, 14 | one number from many records |
| Release check with a limit | d62, 19 | too many errors stop release |

### Run a live system

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Live system | d76, 2 | A system that real customers use now. You cannot stop it for a repair. |
| A page with a small program in it (JavaScript) | d76, 3 | built up from the ground |
| One payment is two requests | d76, 3 | built up from the ground |
| A command that an old browser does not know | d76, 4 | built up from the ground |
| Success rate, "of 100", percent | d76, 6 | Of 100 customers who try, how many get to the end. |
| Canary release, new group, old group | d76, 9 | here (one step in d59 |
| Weight, as a wheel with 20 fields | d76, 11 | here (named in d44 |
| A choice for each request against a choice for each customer | d76, 12 | built up from the ground |
| Cookie | d76, 13 | A small text that a server gives to a browser. The browser brings it back with each request. |
| Rule from a number to a group, then its name: hash | d76, 14 | d18 has a digest |
| split_clients, the star | d76, 15 | built up from the ground |
| Chance, as a coin and as ten groups of the same page | d76, 18 | built up from the ground |
| Group size against chance | d76, 19 | built up from the ground |
| Why 5 percent: the time until the group is full | d76, 19 | built up from the ground |
| Limit, written down before, and why 5 points | d76, 20 | built up from the ground |
| User-Agent | d76, 22 | built up from the ground |
| An average hides a few | d76, 22 | built up from the ground |
| Blue-green | d76, 25 | Two complete copies of an app and one switch. All customers change at one moment. |
| Feature flag, feature | d76, 26 | An `if` in the code that reads a setting while the app runs. It switches one part on or off. |
| Bring the code and switch it on are two things | d76, 27 | built up from the ground |
| Two flags make four ways | d76, 29 | built up from the ground |
| Concept | d76, page only | Known from, or new |
| Variable of nginx (`$visitor`), `map` | d76, page only | built up from the ground |
| Session persistence | d76, page only | built up from the ground |
| Table, row, column | d75, 2 | A table is a list in a database. Each row is one thing, and each column has a name and one kind of value. |
| Primary key: each number comes one time | d75, 2 | the name stands only on the page |
| SQL, `SELECT ... FROM ... WHERE`, psql, the prompt `wheelaway=#` | d75, 3 | The language in which you ask and change a database, for example `SELECT` and `UPDATE`. |
| The error "column does not exist" | d75, 3 | built up from the ground |
| One name in the table and in the app | d75, 4 | built up from the ground |
| `ALTER TABLE`, rename | d75, 6 | built up from the ground |
| Pause | d75, 7 | built up from the ground |
| Two columns can be different | d75, 9 | built up from the ground |
| The four steps: add, copy, change, remove | d75, 10 | built up from the ground |
| Migration | d75, 10 | A planned change of a table, written as a file that runs one time on each database. |
| `UPDATE` | d75, 11 | built up from the ground |
| Transaction, `BEGIN`, `COMMIT`, `ROLLBACK` | d75, 11 | A group of commands that a database saves together, or not at all. |
| Lock | d75, 12 | a lock of the Terraform state is known from d33 |
| Weak lock, strong lock, `ACCESS EXCLUSIVE` | d75, 13 | A mark on a table or a row that makes other commands wait until the transaction ends. |
| `\timing`, the list of the columns | d75, 14 | built up from the ground |
| `NULL`, an empty place | d75, 14 | d62 has it for DQL |
| Default | d75, 15 | The value that a database writes when nobody gives one. |
| `DROP COLUMN` | d75, 15 | built up from the ground |
| The line for a lock | d75, 16 | A mark on a table or a row that makes other commands wait until the transaction ends. |
| `lock_timeout` | d75, 17 | The longest time that a command waits for a lock. After it, the command stops with an error. |
| Rule `NOT NULL` | d75, 18 | built up from the ground |
| `INSERT`, `%(code)s` | d75, 19 | built up from the ground |
| Write to both | d75, 19 | built up from the ground |
| Row lock | d75, 21 | A mark on a table or a row that makes other commands wait until the transaction ends. |
| Batch | d75, 22 | A small group of rows that a program changes and saves together. |
| `count(*)`, `IS DISTINCT FROM` | d75, 22 | built up from the ground |
| Concept | d75, page only | Known from, or new |
| Index, trigger, vacuum, `NOT VALID` | d75, page only | only on the page |
| Expand and contract, Flyway and others | d75, page only | only on the page |
| Rate: so many in each second | d77, 5 | How many come in one unit of time, for example 33 guests in each second. |
| Worst minute against the hour | d77, 5 | built up from the ground |
| Place (window), and how long one guest keeps it | d77, 6 | built up from the ground |
| A queue that grows when more come than go | d77, 7 | d01 has the queue before a step; the sum is new |
| Full and not busy | d77, 8 | built up from the ground |
| k6 | d77, 11 | built up from the ground |
| Report of k6 | d77, 11 | built up from the ground |
| Iteration (one guest of k6) | d77, 11 | built up from the ground |
| Virtual user | d77, 12 | An invented guest in a load test program. It sends requests as a person does. |
| Polite guests (closed model) | d77, 13 | built up from the ground |
| Arrival rate (open model) | d77, 14 | How many come in one unit of time, for example 33 guests in each second. |
| Virtual users in reserve | d77, 14 | An invented guest in a load test program. It sends requests as a person does. |
| Threshold in a test | d77, 16 | d53 has the word for a colour |
| docker stats | d77, 20 | built up from the ground |
| Connection pool | d77, 21 | d57 has four shared connections |
| Idle in transaction | d77, 22 | A line on which a transaction began, but the database has nothing to do for it now. |
| Guests in each second = places : seconds | d77, 23 | from 6 |
| Bottleneck | d77, 24 | The first part of a system that is full. All others wait for it. |
| Dropped iteration | d77, 29 | A guest whom k6 did not send, because all its virtual users were taken. |
| A crowd on a strange shop is an attack | d77, 31 | d05 has the attacker; new here |
| Concept | d77, page only | Known from, or new |
| Kinds of load tests | d77, page only | page only |
| Little's law | d77, page only | page only |
| RPO | d74, 5 | the piece of the line of time before the accident |
| RTO | d74, 6 | the piece after the accident |
| Dump | d74, 7 | a file with commands and rows, first seen, then named |
| Index of a table | d74, 8 | three names in a sorted list (another thing than the index of d55 |
| Memory and disk | d74, 10 | as a pair: one forgets, one keeps |
| Journal, WAL | d74, 11 | two lines in a notebook, then the name |
| Base copy, pg_basebackup | d74, 13 | a copy of all files, then the name |
| Point in time recovery | d74, 14 | one copy, three lines, two stops |
| Piece of the journal (16 MB), archive | d74, 15 | the old pieces are used again, so a second place |
| Counter of failed copies | d74, 15 | Postgres keeps the piece, counts, tries again |
| Archive timeout | d74, 16 | one quiet evening |
| Count of rows, count of different names | d74, 17 | two numbers on a paper |
| UPDATE and WHERE | d74, 18 | one row, then all rows |
| Transaction | d74, 19 | 1,003 rows as one change with one number |
| Time zone, UTC | d74, 21 | only on the page. The film shows +00 and does not name it |
| recovery.signal, restore command, target, promote | d74, 22 | one sentence each, as settings that tell one thing |
| The mark of the test | d74, 28 | one row with the time |
| Why each week | d74, 28 | how long a fault can hide |
| Concept | d74, page only | Known from, or new |
| Checkpoint | d74, page only | only on the page |
| Checksum, timeline | d74, page only | only in "Go deeper", each with its explanation |
| A chat as a source: when people write, not when they act | d73, 3 | built up from the ground |
| Fact with a time, a hole in the page | d73, 4 | built up from the ground |
| Two changes that cross | d73, 7 | built up from the ground |
| Incident | d73, 10 | here (d69 stands later in the course |
| Level (severity) | d73, 11 | built up from the ground |
| Two jobs that need words | d73, 12 | built up from the ground |
| Lead | d73, 13 | The person who knows the full picture and decides the next step. The lead repairs nothing. |
| Worker (here: the person who changes the system) | d73, 14 | The only person who changes the system during an incident. |
| Say it, do it, say what you see | d73, 15 | built up from the ground |
| Speaker, a message with three parts | d73, 16 | The person who tells customers and the boss what is known, and when the next news comes. |
| Writer | d73, 17 | The person who writes each fact, change and decision with its time. |
| Timeline | d73, 17 | another thing than the timelines of Postgres in d74 |
| What changed last | d73, 20 | built up from the ground |
| Why ten minutes | d73, 22 | from the five minutes of the graph |
| The incident is over, said aloud | d73, 22 | A fault that customers feel, that needs a second team, or that is still open after an hour. It goes before all other work. |
| A person or a cause: put another person in the place | d73, 24 | built up from the ground |
| No blame | d73, 25 | built up from the ground |
| Five times why | d73, 26 | built up from the ground |
| More than one cause | d73, 27 | built up from the ground |
| Task with a name, a date, a check | d73, 28 | built up from the ground |
| Second look at the tasks | d73, 29 | built up from the ground |
| Giving the lead away, "Yes, I lead" | d73, 30 | The person who knows the full picture and decides the next step. The lead repairs nothing. |
| Incident commander, postmortem | d73, 30 | names of others |
| Concept | d73, page only | Known from, or new |

### The cloud in daily work

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Prescription: no yes is a no | d81, 5 | comparison, new |
| A right as one sentence with four parts | d81, 7 | built up from the ground |
| Object | d81, 9 | built up from the ground |
| Effect, statement | d81, 9 | One sentence about a right: may or may not, do what, with which thing. |
| Policy file, version of the language | d81, 10 | A JSON file with one or more statements. It says what a role or a user may do. |
| Action: service, colon, what to do | d81, 11 | One word for a kind of request, for example `s3:DeleteObject`: the service, a colon, what to do. |
| List, get, put, delete as four rights | d81, 11 | built up from the ground |
| Resource: the bucket or its files | d81, 12 | In a policy: the full name (ARN) of the thing. A star at the end takes each name that begins so. |
| Star in a policy | d81, 13 | star of the shell from d03; here new, three sizes |
| No sentence means no | d81, 16 | as a rule |
| AccessDenied and its parts | d81, 17 | d13 showed the word; new: how to read it |
| Identity-based policy | d81, 17 | only in a message |
| Deny, explicit deny | d81, 18 | A statement with `Deny`: a written no. It wins against each yes. |
| Order of the decision | d81, 19 | built up from the ground |
| Why a list of noes is never complete | d81, 20 | built up from the ground |
| Request log; get, put, delete as kinds of requests | d81, 21 | log d04, GET d11; new here for a bucket |
| CloudTrail, data events | d81, 22 | built up from the ground |
| Last accessed information | d81, 23 | A list of AWS: when a role last used each service. |
| Condition | d81, 27 | One more test in a statement. If it is false, the statement does not count. |
| Look at 90 days, one service at a time | d81, 29 | built up from the ground |
| Concept | d81, page only | Known from, or new |
| IAM Access Analyzer | d81, page only | built up from the ground |
| Two copies that both take orders, split brain | d79, 3 | order 5004 two times |
| The work that a database makes (six lines) | d79, 4 | one picture for each line |
| Small new version of Postgres | d79, 4 | built up from the ground |
| Managed database, RDS | d79, 7 | after the list and the laundry |
| Relational | d79, 7 | data in tables |
| No way into the machine | d79, 7 | built up from the ground |
| Instance class | d79, 8 | one machine with three empty places |
| Size of the disk, only larger | d79, 8 | a sum for 1,000 orders |
| Password that AWS makes, store for secrets | d79, 9 | secret d42, d64; new for AWS |
| Address of the database | d79, 10 | name and address d10 |
| Synchronous | d79, 12 | three orders, one lost |
| Read-only | d79, 13 | here for a database |
| Multi-AZ | d79, 14 | one line |
| Promote | d79, 16 | d74 has it as a setting |
| Failover | d79, 16 | seen first, then the name |
| Watcher, three missing answers | d79, 18 | d69 has the missing answers; new as a program that acts |
| First off, then on (fencing) | d79, 18 | the name only on the page |
| New connection after an error | d79, 20 | built up from the ground |
| Silence is no error; a limit for it | d79, 21 | d58 has the time limit; new for a dead machine |
| Forced failover as a test | d79, 23 | The change to the second copy when the first one fails. |
| Number of days (retention) | d79, 25 | zero, one, seven |
| Restore to a point in time as a second database | d79, 26 | d74 has the idea; new for RDS |
| Deletion protection | d79, 27 | A setting that refuses each command to delete the database, until you turn it off. |
| Maintenance window | d79, 28 | The half hour in each week in which the cloud may begin updates. |
| Limit for a disk that grows | d79, 29 | built up from the ground |
| Index, EXPLAIN | d79, 29 | index d74; EXPLAIN new, only on the page |
| Superuser, extension | d79, 30 | the film says only "an extension or a right" (30 |
| Concept | d79, page only | Known from, or new |
| Read replica, cluster with two standbys, Patroni | d79, page only | only in "Go deeper", each with one sentence |
| Direct call (ask, and stand still) | d80, 2 | A program asks a second one and waits for its answer. Both must run at the same moment. |
| Order number, a new one at each click | d80, 3 | built up from the ground |
| Both programs at the same moment | d80, 5 | built up from the ground |
| Slip on a rail, the cook is away | d80, 6 | comparison, new |
| SQS, Simple Queue Service | d80, 8 | A service that keeps pieces of work until a program has done them. |
| Address of a queue | d80, 9 | A service that keeps pieces of work until a program has done them. |
| Message | d80, 10 | the slip with two facts first |
| Waiting | d80, 11 | built up from the ground |
| Why take and delete are two things | d80, 13 | built up from the ground |
| Hidden message | d80, 13 | One piece of work in a queue: a small text, often JSON. |
| Visibility timeout | d80, 14 | The time in which a taken message is hidden from other workers. After it, the message comes back. |
| Number of tries | d80, 14 | built up from the ground |
| Death between work and delete | d80, 15 | built up from the ground |
| At least once | d80, 16 | The promise of a queue: each message comes one time, or more often. |
| Copies on some servers | d80, 16 | built up from the ground |
| Hidden time against length of the work | d80, 17 | built up from the ground |
| Number that belongs to the work | d80, 19 | for a worker |
| Gap between two systems | d80, 21 | built up from the ground |
| One row takes a number one time (PRIMARY KEY) | d80, 22 | d75 table and row; the rule is new |
| At sign refused by the mail program | d80, 23 | built up from the ground |
| Four days in a queue | d80, 23 | A service that keeps pieces of work until a program has done them. |
| Dead-letter queue | d80, 24 | A service that keeps pieces of work until a program has done them. |
| Why three tries (not one, not thirty) | d80, 24 | built up from the ground |
| Send a failed message again | d80, 25 | One piece of work in a queue: a small text, often JSON. |
| Function | d80, 26 | built up from the ground |
| Lambda | d80, 26 | built up from the ground |
| handler, event, Records | d80, 27 | built up from the ground |
| Cold start | d80, 28 | built up from the ground |
| Seconds times memory | d80, 29 | built up from the ground |
| Limit of 30 minutes | d80, 30 | built up from the ground |
| Table with a mark as a small queue | d80, 30 | A service that keeps pieces of work until a program has done them. |
| Concept | d80, page only | Known from, or new |
| Synchronous, asynchronous | d80, page only | built up from the ground |
| Receipt of a try | d80, page only | built up from the ground |
| Transactional outbox | d80, page only | built up from the ground |
| FIFO queue | d80, page only | A service that keeps pieces of work until a program has done them. |
| Place (word of this lesson) | d82, 5 | The word of this lesson for the part of a machine that one copy reserves, here 250m of processor time. |
| A machine is full: 4 x 250 = 1000 | d82, 6 | d43 has it with memory |
| Reserved against used, a promise | d82, 7 | built up from the ground |
| Two growths: copies and machines | d82, 8 | built up from the ground |
| Node autoscaler, Cluster Autoscaler | d82, 9 | A program that orders a machine when Pods wait, and takes one away when its Pods fit on the others. |
| How many machines: a division | d82, 10 | built up from the ground |
| Highest number of machines | d82, 10 | built up from the ground |
| Option `--field-selector` | d82, 12 | built up from the ground |
| Insufficient cpu | d82, 12 | d43 has memory; new for the processor |
| Taint | d82, 12 | page only (the film says: takes no copies |
| A machine joins the cluster | d82, 13 | built up from the ground |
| Pieces of the wait | d82, 14 | built up from the ground |
| An empty machine does not stay | d82, 16 | built up from the ground |
| Program pause, placeholder | d82, 17 | A Pod that sleeps and only keeps a place for a more important one. |
| Priority | d82, 18 | A number for each Pod. When a place is missing, the larger number wins. |
| Preemption | d82, 18 | The scheduler stops a weaker Pod, so that a stronger one gets its place. |
| PriorityClass, globalDefault, priorityClassName | d82, 19 | built up from the ground |
| Border at minus ten | d82, 23 | built up from the ground |
| Size of the reserve: a multiplication | d82, 24 | built up from the ground |
| When a machine may go: fits on the others, ten minutes | d82, 27 | built up from the ground |
| Concept | d82, page only | Known from, or new |
| Allocatable, Karpenter, kube-state-metrics | d82, page only | What a machine has for all its Pods, without the part for Linux and the kubelet. |
| Database service of the cloud, DynamoDB | d83, 2 | cloud d12; the service is new |
| Why the test table has the same name | d83, 2 | built up from the ground |
| Size of a table: reads in a second (capacity) | d83, 3 | built up from the ground |
| Error when the reads are over | d83, 3 | 429 in d16; here new |
| Why the errors come in the evening | d83, 3 | built up from the ground |
| A name exists one time in an account and region | d83, 6 | for buckets d13 |
| Account in the cloud: number, bill, users, things | d83, 10 | the word is in d13 with no ground; new here |
| Two meanings of "account" | d83, 10 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Region against account | d83, 11 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Colour of an account: red for production, green for test | d83, 11 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Organization, one bill | d83, 12 | A family of accounts, with one bill and with rules from one place. |
| Management account ("top account") | d83, 12 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Invitation of an old account | d83, 13 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Role in a different account | d83, 15 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Reader, admin as roles | d83, 15 | d81 (all rights); the names are new |
| Name in the prompt against number of AWS | d83, 16 | built up from the ground |
| Why a rule in the account does not bind its admin | d83, 19 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Service control policy (SCP) | d83, 20 | A rule above an account. It gives no right, and it limits all users and roles inside, also the root user. |
| First yes above (`FullAWSAccess`) | d83, 21 | built up from the ground |
| Yes from above and yes from inside | d83, 21 | "no sentence means no" d81 |
| Our sum against an answer of AWS | d83, 22 | built up from the ground |
| An exception makes a hole | d83, 24 | built up from the ground |
| The account leaves the organization, and no rule holds | d83, 24 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Group of accounts (OU) | d83, 25 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Organization trail, log account | d83, 27 | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| Landing zone, guardrail | d83, 28 | A prepared set of accounts with its rules, for teams that come later. |
| AWS Control Tower | d83, 29 | built up from the ground |
| Concept | d83, page only | Known from, or new |
| Order: option, variable, profile | d83, page only | built up from the ground |
| Levels: top, group, account, role | d83, page only | In the cloud: a closed set of things, users and rights with one number and one bill. Rights end at its border by default. |
| IAM Identity Center | d83, page only | built up from the ground |

### DevSecOps

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Voucher code | d84, 1 | daily life |
| Row, column, table | d84, 3 | built up from the ground |
| Question to a database, SQL (SELECT, FROM, WHERE) | d84, 4 | The language in which a program asks a database: which columns, which table, which rows. |
| Quote mark, text against command | d84, 5 | built up from the ground |
| Glue a question from pieces | d84, 6 | built up from the ground |
| A quote mark in the word | d84, 7 | built up from the ground |
| UNION | d84, 8 | built up from the ground |
| `--` (ignore the rest) | d84, 9 | built up from the ground |
| SQL injection | d84, 10 | The language in which a program asks a database: which columns, which table, which rows. |
| Threat | d84, 13 | built up from the ground |
| List of threats, the four questions | d84, 13 | The bad things that somebody can do to your app, with an answer for each one. |
| Door (a place where something comes in) | d84, 14 | built up from the ground |
| The three questions at a door | d84, 15 | built up from the ground |
| Code scan | d84, 16 | A program reads the code, does not start it, and looks for patterns that are often a hole. |
| Bandit, its option -r | d84, 17 | option: d03 |
| Finding, its number and its line | d84, 17 | A line that fits a pattern of a scan. A person decides if it is a hole or a false alarm. |
| Severity | d84, 17 | built up from the ground |
| Follow a value | d84, 18 | built up from the ground |
| Fixed list (a dictionary with two entries) | d84, 19 | built up from the ground |
| False alarm of a scan | d84, 19 | built up from the ground |
| Confidence | d84, 20 | built up from the ground |
| Parameter | d84, 22 | A value for an empty place in a question. It goes on its own way and is never read as a command. |
| Mark nosec, with a reason | d84, 24 | built up from the ground |
| Shape of a key, AKIA | d84, 25 | built up from the ground |
| Secret scanner, betterleaks, `--redact` | d84, 25 | built up from the ground |
| End a key before the line goes | d84, 26 | here (d64 shows it in full |
| Missing lock | d84, 27 | built up from the ground |
| Concept | d84, page only | Known from, or new |
| `%27` and other signs in an address | d84, page only | page only |
| `sqlite_schema`, `OR 1=1`, ORDER BY | d84, page only | page only |
| Semgrep, CodeQL | d84, page only | page only, one sentence each |
| SAST, DAST, STRIDE | d84, page only | page only, each with its long form |
| Software supply chain | d63, 3 | all parts and all tools |
| Fixed version, full list | d63, 6 | exact number for each package |
| Hash of a package | d63, 7 | fingerprint; other content stops build |
| SBOM | d63, 10 | list of parts with versions |
| Scanner and its limit | d63, 12 | knows only what was reported |
| Signature of an image | d63, 16 | private signs, public key checks |
| Signature says who, not what | d63, 18 | bad image can be signed |
| Admission check, Kyverno | d63, 19 | entrance says yes or no |
| Database, sign-in | d64, 2 | built up from the ground |
| History of Git | d64, 4 | All old versions of all files. Each copy of the repository has it. |
| Search in the history (`-S`, `-p`, minus and plus) | d64, 5 | built up from the ground |
| Rotate | d64, 9 | End the old password and start a new one. |
| Random password | d64, 9 | built up from the ground |
| Session | d64, 10 | built up from the ground |
| Secret store | d64, 14 | One safe place for all passwords, with a list of who read which one. |
| Role in Kubernetes | d64, 15 | d13 has the role of AWS |
| Role binding, RBAC | d64, 16 | Role-based access control: a role lists what is permitted, and a role binding gives it to somebody. |
| Audit, Deny, report | d64, 24 | built up from the ground |
| Store of the cluster on the disk of a server, `hostPath` | d64, 26 | d38 (etcd) in short; the way is new |
| Pod Security | d64, 26 | A check of Kubernetes with three ready levels. The level `baseline` stops known ways from a Pod to its server. |
| Scanner for secrets | d64, 28 | d22 scans for faults |
| Concept | d64, page only | Known from, or new |
| CEL | d64, page only | built up from the ground |
| Push protection | d64, page only | built up from the ground |

### AI in DevOps

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| AI model: writes what is likely, not what is true | d65, 4 | A program that learned from many texts. It writes the text that is likely to come next, piece by piece. Likely is not the same as true. |
| Learned from examples | d65, 4 | built up from the ground |
| Check of the form (validate) | d65, 8 | A check that reads the names and the types in a file, for example `terraform validate`. |
| Security scan and its list | d65, 11 | finds only faults it knows |
| Team rule as code | d65, 13 | One fact of your team as code. It stops a change that breaks this fact. |
| Context, AGENTS.md | d65, 15 | All the text that the model reads for one answer: your question, files, errors and the talk before it. |
| Review of an AI change | d65, 17 | what did nobody ask for |
| Concept | d65, page only | Known from, or new |
| AI agent, host | d66, 3 | model in loop, program around |
| Tool of an agent | d66, 4 | action with name and value |
| Prompt injection | d66, 5 | order hides in read text |
| Three dangerous rights | d66, 8 | strangers, secret, public, all together |
| Split the job | d66, 11 | no job has all three |
| Approval | d66, 14 | person says yes before public |
| MCP, tool server | d66, 16 | common plug for the tools |
| Identity of its own | d66, 17 | small rights, ends after hour |
| chat helper: a program that takes a question and gives an answer | d72, 2 | built up from the ground |
| different answers to one question | d72, 4 | built up from the ground |
| Ollama, `ollama pull` | d72, 5 | built up from the ground |
| next piece with a chance in percent | d72, 6 | built up from the ground |
| token of a model | d72, 7 | the token of an API is d16 |
| hallucination | d72, 8 | An invented fact that a model writes in a sure sentence. |
| instruction of the app | d72, 9 | a file with rules for an assistant is d65 |
| tokens in, tokens out | d72, 9 | built up from the ground |
| time to the first word, time to the last word | d72, 12 | built up from the ground |
| tokens in one second | d72, 13 | built up from the ground |
| middle value, slowest value | d72, 14 | p95 is d51, not used |
| price for one million tokens, cost of 1,000 answers | d72, 15 | built up from the ground |
| test case | d72, 17 | for text answers |
| quality in percent, 8 of 10 | d72, 18 | The right answers divided by all answers of your test. It speaks only about these questions. |
| a program that judges, its two rules | d72, 19 | built up from the ground |
| a good answer that the program calls wrong, a false one that it calls right | d72, 21 | built up from the ground |
| run, and luck between two runs | d72, 24 | built up from the ground |
| gate | d72, 25 | A stop with limits in front of the release. A version that breaks a limit does not go through. |
| Concept | d72, page only | Known from (lesson) or new |
| temperature, `num_predict`, a model as a judge | d72, page only | A large file of numbers. A computer calculates with them which piece of text can come next. |

### AIOps

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Rack | d69, 2 | A tall cupboard for servers in a data centre. One network box connects its servers with all others. |
| Network box (switch) | d69, 2 | built up from the ground |
| Missed answer, three misses | d69, 3 | built up from the ground |
| Alarm storm | d69, 4 | Hundreds of alarms in a few minutes, usually from one or a few faults. |
| Incident | d69, 7 | d61 says "problem"; new here |
| The repair as a test for the cause | d69, 7 | built up from the ground |
| Alarm as one line: time and text | d69, 9 | built up from the ground |
| CSV | d69, 9 | built up from the ground |
| True causes in a second file | d69, 10 | built up from the ground |
| Near in time, limit in seconds | d69, 11 | built up from the ground |
| The three words of the output: hidden, split, right | d69, 12 | built up from the ground |
| Hidden alarm | d69, 13 | An alarm in a group where most alarms have a different cause, so nobody looks at it. |
| Place, list of places | d69, 15 | built up from the ground |
| Split alarm | d69, 17 | An alarm with the same cause as a group, but outside of it. |
| Likeness of two texts | d69, 19 | How equal two texts are, from 0 to 1: the words in both, divided by all words. The usual name is Jaccard index. |
| Limit for the likeness | d69, 20 | How equal two texts are, from 0 to 1: the words in both, divided by all words. The usual name is Jaccard index. |
| "Too few orders" has the box as its cause | d69, 21 | built up from the ground |
| Alarm to read first | d69, 22 | built up from the ground |
| Test with a night that made no rule | d69, 23 | built up from the ground |
| Main group of a cause (how 18 of 96 are counted) | d69, 24 | built up from the ground |
| AIOps, operations | d69, 25 | Artificial intelligence for IT operations: programs look for a pattern in many signals, and a person decides. |
| Mute (inhibition) | d69, 26 | A rule of Alertmanager: while one alarm is there, certain other alarms send no message. |
| Concept | d69, page only | Known from, or new |
| Stock list | d71, 2 | built up from the ground |
| Fixed limit | d71, 3 | One number for all hours. The alarm rings when the value is below it, or above it. |
| One number with two meanings | d71, 4 | built up from the ground |
| Usual number | d71, 5 | built up from the ground |
| Middle of an even count | d71, 10 | built up from the ground |
| Why eight weeks | d71, 10 | built up from the ground |
| Distance from the usual number | d71, 11 | built up from the ground |
| Spread | d71, 12 | In this lesson: how far a value usually is from the usual number. The usual name is median absolute deviation (MAD). |
| Number of spreads | d71, 13 | In this lesson: how far a value usually is from the usual number. The usual name is median absolute deviation (MAD). |
| Band, lower and upper edge | d71, 14 | The values that are normal for one hour, from a lower edge to an upper edge. |
| Anomaly | d71, 15 | A value outside of the band. It is unusual, but it is not always a fault. |
| Smallest spread, and why two | d71, 16 | In this lesson: how far a value usually is from the usual number. The usual name is median absolute deviation (MAD). |
| Hour of the week, 168 | d71, 17 | One of 168 hours, for example Monday at ten. Each one has its own usual number. |
| False alarm (d84 has it for a scan), missed fault | d71, 18 | for an alarm |
| Chance | d71, 22 | built up from the ground |
| Two low hours in a row, its price, and why not three | d71, 23 | built up from the ground |
| List of holidays | d71, 24 | built up from the ground |
| An hour that can never ring | d71, 25 | built up from the ground |
| No history, and why five old values | d71, 26 | built up from the ground |
| Slow loss | d71, 27 | built up from the ground |
| Trend | d71, 29 | built up from the ground |
| Concept | d71, page only | Known from, or new |
| MAD, false positive, false negative | d71, page only | names for known things |
| Connection leak | d70, 4 | A program opens connections and does not close them, until no place is left for others. |
| Limit of connections, new start ends all connections | d70, 5 | built up from the ground |
| Reader of the map, driver | d70, 7 | the comparison |
| Read and not read | d70, 11 | The list of the logs that nobody opened for an answer. The program writes it, not the model. |
| Send the model back | d70, 14 | built up from the ground |
| What a log cannot show (nothing was closed) | d70, 14 | built up from the ground |
| List of connections with the name of the program, `count(*)`, `GROUP BY` | d70, 15 | SQL: d75, d84; the list: new |
| Reserved connections | d70, 17 | Places of a database that are kept for special users, so that they get in when it is full. |
| Action against sentence; a claim with no action | d70, 18 | built up from the ground |
| Evidence: file, number, words | d70, 20 | A line with its file and its number, or a count, that another person can look up. |
| Look up a quote: same, different, no such line | d70, 22 | built up from the ground |
| Sure voice, word of doubt | d70, 27 | built up from the ground |
| Concept | d70, page only | Known from, or new |
| `pg_stat_activity`, `pg_read_all_stats`, view, role in PostgreSQL | d70, page only | A view of PostgreSQL with one row for each connection at this moment. |
| Thinking of a model | d70, page only | on the page only |

### Platform engineering

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Golden path | d67, 1 | A ready and tested way to do a common job, for example to start a new service. |
| kubectl, namespace, option -n, option -L | d67, 3 | d39; -L is new |
| Rule against ready way | d67, 4 | built up from the ground |
| Platform team | d67, 7 | A team that builds tools for the other teams, so they can do common jobs alone and at once. |
| Service template | d67, 9 | A project with all first files. Each new service starts as a copy of it. |
| Placeholder (my-team) and its check | d67, 10 | built up from the ground |
| Catalog | d67, 14 | built up from the ground |
| Team label | d67, 15 | A key and a value on a Pod that name its team, for example `team: print`. |
| What happens when Kyverno itself stops (`failurePolicy: Ignore`), and the gap that it leaves | d67, 18 | built up from the ground |
| Price of a processor, cost of a Pod | d67, 20 | built up from the ground |
| Showback (page: chargeback, FinOps) | d67, 22 | Each team sees its own cost. The money stays in one budget. |
| Idle cost | d67, 23 | The price of the part of a server that nobody reserved. |
| Tag in the cloud, switch for the bill | d67, 24 | built up from the ground |
| Off, wait, delete | d67, 25 | built up from the ground |
| Concept | d67, page only | Known from, or new |
| Unit cost | d67, page only | only on the page |
| Final project | d68, 1 | One system that uses many parts together, so that one change goes from you to the users. |
| Joint (two good parts that fail together) | d68, 3 | The place where one part gives something to the next one. A word of this lesson. In books you find integration. |
| Greeting | d68, 6 | word, explained as the first line of the page |
| Result that goes from one part to the next | d68, 7 | built up from the ground |
| Stage | d68, 7 | One piece of the way, with a result that you can look at. |
| Acceptance check | d68, 8 | A command that says pass or fail for one stage. With a pass, you accept the stage as ready. |
| A check that cannot say fail | d68, 9 | built up from the ground |
| The four groups: build, run, watch, protect | d68, 10 | built up from the ground |
| Game day | d68, 21 | A planned time in which you break one part of your own system on purpose, and compare with what you expected. |
| Expectation, written before | d68, 21 | built up from the ground |
| Runbook | d68, 27 | no lesson before has the word |
| Decision record, price | d68, 28 | A short page for one choice: what, why, its price, and when to look at it again. Also called ADR, architecture decision record. |
| Concept | d68, page only | Known from, or new |
| Chaos engineering, walking skeleton, integration test | d68, page only | only as words for a search |
