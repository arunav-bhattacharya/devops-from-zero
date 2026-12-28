# Concepts: which lesson builds up what

In the order of the course. This file is made by `redo/tools/concepts.py`; `concepts.py <id>` shows what a reader knows before a lesson. A lesson that is not written yet shows the words of its plan.

| Concept | Lesson | In one sentence |
|---|---|---|
| DevOps | d01 | A way of work in which one team builds the software and also runs it. |
| Production | d01 | The live system that the customers use. |
| Build | d01 | The work that makes one program from the text of the code. A computer can start the program. |
| Release | d01 | A set of changes that goes to the customers together. To release is a decision of people. |
| Pipeline | d01 | Fixed steps that a machine does in the same order for each change. |
| Continuous integration (CI) | d01 | Each person adds small changes to the shared code each day, and a machine builds and tests each one. |
| Continuous delivery (CD) | d01 | Each change that passes is ready for the customers at any time. |
| Deployment | d01 | The work of the machine that puts a new version into production. |
| Concept | d01 | built up in step Step |
| Queue before a step, work against wait | d01 | built up in step 1, 2 |
| Operations team | d01 | built up in step 2 |
| Release (the set of changes) | d01 | built up in step 6 |
| Code as text, program, build | d01 | built up in step 9 |
| Shared code, continuous integration, pull request | d01 | built up in step 10 |
| Test | d01 | built up in step 11 |
| Package of the shop, version number, continuous delivery and deployment | d01 | built up in step 12 |
| Deployment, rollback | d01 | built up in step 13 |
| To release (a decision) against to deploy (the work), a switch in the code | d01 | built up in step 14 |
| Graph page of the shop, observability | d01 | built up in step 15 |
| Feedback, the loop | d01 | built up in step 16 |
| Deployment frequency | d01 | built up in step 17 |
| Lead time, median | d01 | built up in step 18 |
| Change fail rate, recovery time | d01 | built up in step 19 |
| Rework rate, DORA (DevOps Research and Assessment) | d01 | built up in step 20 |
| Platform, script | d01 | built up in step 23 |
| Terminal | d02 | The window in which you type. It shows text. |
| Shell | d02 | The program in the terminal. It reads your line, finds the tool and starts it. |
| PATH | d02 | The list of folders in which the shell looks for a tool, in this order. |
| Package manager | d02 | A tool that installs, updates and removes other tools. On a Mac, Homebrew is the usual one. |
| Container | d02 | A program, packed with all that it needs, that runs apart from the other programs. |
| Virtual environment | d02 | A folder with the Python packages of one project. |
| Repository | d02 | A folder with a history. Git keeps this history. |
| Remote | d02 | The saved address of a second copy of a repository, for example on GitHub. Its usual name is `origin`. |
| GitHub | d02 | built up in step 2 |
| Full path of a file | d02 | built up in step 2 |
| Shell, Z shell | d02 | built up in step 5 |
| Copy of the list for each window | d02 | built up in step 8 |
| eval, brackets that run first | d02 | built up in step 9 |
| Package manager, Homebrew | d02 | built up in step 11 |
| Link in the file system | d02 | built up in step 11 |
| Server | d02 | built up in step 12 |
| Version check | d02 | built up in step 12 |
| Database | d02 | built up in step 13 |
| What an installation leaves | d02 | built up in step 13 |
| Container, Docker | d02 | built up in step 14 |
| System of a computer: macOS, Linux | d02 | built up in step 15 |
| Engine of Docker | d02 | built up in step 15, 16 |
| Python package | d02 | built up in step 17 |
| Port, localhost, 127.0.0.1 | d02 | built up in step 20 |
| Repository, commit | d02 | built up in step 21 |
| Remote, push, --public, the dot | d02 | built up in step 22 |
| Argument | d03 | A piece of the line after the command. The program gets it as text. |
| Option | d03 | An argument that begins with a dash and changes how the program works. |
| Working directory | d03 | The folder where you stand. Short paths begin here. |
| Hidden file | d03 | A file whose name begins with a dot. `ls` and the star leave it out. |
| Wildcard | d03 | A sign such as `*` or `?`. The shell writes the names that fit in its place. |
| Log | d03 | built up in step 1 |
| Backup | d03 | built up in step 1, 19 |
| Command `rm`, the star | d03 | built up in step 1, 2; built up in 8 and 14 |
| SSH, Secure Shell | d03 | built up in step 6 |
| Prompt | d03 | built up in step 6 |
| Folder tree, path | d03 | built up in step 11 |
| Working directory, `pwd`, `cd`, `ls` | d03 | built up in step 12 |
| Full and short path | d03 | built up in step 13 |
| Log level | d04 | A word in the line that says how serious the event is for the program, for example INFO or WARN. |
| grep | d04 | A tool that prints each line with your text. |
| Pattern | d04 | The text or the shape that you search for. |
| Regular expression | d04 | A pattern that describes a shape, for example one or more digits. |
| Context | d04 | The lines before and after a result. |
| find | d04 | A tool that looks through folders and shows the files that fit, by name, age or size. |
| Log rotation | d04 | The log gets a new name when it is old or large, and an empty file starts. |
| Payment service | d04 | built up in step 1 |
| On call | d04 | built up in step 2 |
| Health check | d04 | built up in step 5, 17 |
| Log level: INFO, WARN, ERROR | d04 | built up in step 6, 17 |
| `find` | d04 | built up in step 7 |
| `wc`, `cat` | d04 | built up in step 8 |
| `less` | d04 | built up in step 9 |
| `grep`, pattern | d04 | built up in step 10 |
| Regular expression, `[0-9]`, `+` | d04 | built up in step 14 |
| Key with an end date | d04 | built up in step 16 |
| `tail -f` | d04 | built up in step 19 |
| Address | d05 | The number of a computer that sends or gets data. Many computers can share one. |
| Request | d05 | One question to a web server, for example: give me this page. |
| Output | d05 | The result that a program writes. It goes to the screen, if you give it no other place. |
| Pipe | d05 | The sign `/`. It gives the output of one tool to the next one. |
| Filter | d05 | A tool that reads lines and writes lines, for example `sort`. |
| Redirection | d05 | The signs `>`, `>>` and `2>`. They send an output into a file. |
| Error output | d05 | The second way out of a program, for messages. It has the number 2, and it does not go through a pipe. |
| JSON | d05 | A form of text for data, where each value has a name. The tool jq reads it. |
| Address of a computer | d05 | built up in step 1, 2 |
| Many computers share one address | d05 | built up in step 20 |
| Attacker who tries passwords | d05 | built up in step 1 |
| Status number | d05 | built up in step 2 |
| `head` | d05 | built up in step 2 |
| awk, field, `$1` | d05 | built up in step 8 |
| Braces and quotes of awk | d05 | built up in step 8 |
| Condition of awk | d05 | built up in step 9 |
| uniq, sort | d05 | built up in step 10 to 13 |
| Redirection, error output, number two | d05 | built up in step 15 to 17 |
| JSON, jq | d05 | built up in step 18 to 20 |
| Web server, nginx, reload | d05 | built up in step 21 |
| User | d06 | An account with a name and a number. A person or a program can have one. |
| root | d06 | The user with the number 0. Linux checks almost no permission for it. |
| sudo | d06 | A command that runs one other command as root, or as a different user. |
| Owner and group | d06 | The user to whom a file belongs, and one set of users with rights of their own. |
| Permission | d06 | The right to read, to write or to run a file. |
| Process | d06 | A program that runs. It has a number and a user. |
| Service | d06 | A program that the server starts. A file says what runs, and with which user. |
| systemd | d06 | The first process on most Linux servers. It starts the services and keeps their log. |
| Owner of a file, `ls -l` | d06 | built up in step 8 |
| Group | d06 | built up in step 9 |
| Permissions r, w, x and three blocks | d06 | built up in step 10, 11 |
| Who makes a file owns it | d06 | built up in step 12 |
| chown, chmod | d06 | built up in step 13, 14 |
| www-data | d06 | built up in step 14 |
| Service, `Exec start`, `User`, `Type` | d06 | built up in step 16 |
| Timer, `Persistent` | d06 | built up in step 18 |
| `[Install]`, `WantedBy` | d06 | built up in step 18 |
| Journal, `journalctl` | d06 | built up in step 20 |
| Environment variable | d07 | A setting with a name and a value. A program gets a copy from the program that starts it. |
| cron | d07 | A program that starts jobs at fixed times. The timetable of a user is the crontab. |
| Exit code | d07 | The number that a program gives back at its end. 0 is good, and each other number is an error. |
| Strict mode | d07 | The line `set -euo pipefail`. A Bash script then stops at an error. |
| Signature | d07 | A number that the private part of a key calculates from a text. The public part checks that the two fit. |
| SSH key | d07 | Two files that belong together: the private part signs, and the public part checks. |
| Table, row | d07 | built up in step 3 |
| Column, `SELECT`, `FROM`, `WHERE` | d07 | built up in step - |
| SQL | d07 | built up in step 24 |
| Byte, megabyte, gigabyte | d07 | built up in step 4 |
| Script | d07 | built up in step 5 |
| Environment variable, `env` | d07 | built up in step 9 |
| Strict mode (`-e`, `-u`, `pipefail`) | d07 | built up in step 15, 16 |
| Output, error output, number two | d07 | built up in step 19 |
| SSH, SSH key | d07 | built up in step 20 |
| Passphrase | d07 | built up in step 20 |
| Private and public part | d07 | built up in step 20, 21 |
| SFTP, SCP | d07 | built up in step 23 |
| Restore | d07 | built up in step 24 |
| Working folder | d08 | The files that you open and change. The documentation says "working tree". |
| Staging area | d08 | The place where you prepare the next commit with `git add`. Its other name is "index". |
| Commit | d08 | The full state of all its files at one moment, with an id, a parent, a name, a time and a message. |
| Branch | d08 | A name that points at one commit. It moves with each new commit. |
| HEAD | d08 | The sign for where you are now. Usually it points at a branch. |
| Reflog | d08 | The list of all places where HEAD was, only on this laptop. |
| Reset and revert | d08 | A reset moves the branch to another commit. A revert makes a new commit that does the opposite of an old one. |
| `git log` | d08 | built up in step 2 |
| Repository (`.git`), `git init` | d08 | built up in step 5 |
| Staging area, `git add`, `git status` | d08 | built up in step 6 |
| Commit, id, parent, history | d08 | built up in step 7 |
| Branch as a name | d08 | built up in step 9 |
| HEAD, `HEAD~1` | d08 | built up in step 10 |
| Reset: soft, normal, hard | d08 | built up in step 11, 12 |
| `git diff` | d08 | built up in step 17 |
| `git restore` | d08 | built up in step 17 |
| Revert | d08 | built up in step 19 |
| `.gitignore` | d08 | built up in step 20 |
| Fetch | d09 | Get the new commits from the remote. Your own branches and files do not change. |
| Merge | d09 | Join two branches. Git compares each side with their last common commit, the merge base. |
| Conflict | d09 | Both sides changed the same place in different ways, so Git stops and a person decides. |
| Fast-forward | d09 | A merge that only moves the name of the branch forward, and makes no commit. |
| Rebase | d09 | Write your commits again on top of a different commit. They get new numbers. |
| Lease | d09 | The condition of a push with force: only if the branch at origin is as your last fetch saw it. |
| Branch as a line of work | d09 | built up in step 5 |
| Remote, origin, push, fetch | d09 | built up in step 6, 8 |
| `origin/name`, two dots | d09 | built up in step 8 |
| Merge, commit with two parents | d09 | built up in step 9 |
| Why a straight history is better | d09 | built up in step 14 |
| Interactive rebase, fixup | d09 | built up in step 15 |
| Push with force | d09 | built up in step 1 (first look), 17 |
| Cherry-pick | d09 | built up in step 19 |
| `@{u}` | d09 | built up in step 24 |
| Network | d10 | A group of computers that are joined by cable or by radio. A router passes a message on to the next network. |
| IP address | d10 | The number of a machine on a network, for example 203.0.113.80. |
| DNS | d10 | The address book of the internet. One line in it, a record, gives the address for a name. |
| Resolver | d10 | A helper in your network. It asks the name servers for you, and keeps the answers. |
| Cache | d10 | A store of answers, so that nobody must ask again. |
| Time to live | d10 | The number of seconds that a resolver can keep an answer. Its short name is TTL. |
| Port | d10 | A number from 0 to 65535 that leads to one program on a machine. |
| Connection | d10 | An agreement between two programs: one asks if the other one listens, and it says yes. Data goes only after this. |
| Network, router, internet | d10 | built up in step 6 |
| IP address, its four parts, the part that a network shares | d10 | built up in step 7 |
| Record, name server, dig | d10 | built up in step 9 |
| Resolver, cache | d10 | built up in step 10 |
| Connection, TCP | d10 | built up in step 15 |
| nc, an open port | d10 | built up in step 16 |
| Refused, timeout, firewall | d10 | built up in step 17 |
| nginx passes a request on (`proxy_pass`) | d10 | built up in step 20 |
| HTTP | d11 | The rules for the messages between a browser and a web server. The messages are text, and each answer begins with a status code, such as 200 or 502. |
| Encrypt | d11 | To change a text with a secret number, so that only a person who knows the number can read it. |
| TLS | d11 | The rules for an encrypted connection that also proves the name of the server. HTTP with TLS is HTTPS. |
| Certificate | d11 | A small signed file with a name, two dates and a public key. |
| Private key | d11 | The secret partner of the public key. It stays on the server, and only it can make the signature that proves the server. |
| Certificate authority | d11 | An office that checks who controls a name and then signs the certificate. |
| Reverse proxy | d11 | A server in front of your apps. It takes each request and gives it to one of them. |
| Load balancer | d11 | A server that shares the requests between copies of an app. |
| HTTP, host, status code | d11 | built up in step 5 |
| To encrypt, a secret number | d11 | built up in step 6 |
| One secret for two computers | d11 | built up in step 7 |
| TLS, HTTPS | d11 | built up in step 8 |
| Certificate, public and private key | d11 | built up in step 9 |
| The proof with the private key | d11 | built up in step 10 |
| Pipe, error output, `/dev/null` | d11 | built up in step 12 |
| Disk and memory | d11 | built up in step 14 |
| Reload, worker | d11 | built up in step 15 |
| Renewal, and why the time is short | d11 | built up in step 16 |
| 502 | d11 | built up in step 19 |
| Load balancer, upstream, zone | d11 | built up in step 20 |
| Zone | d12 | One or more data centres in a region, such as Frankfurt, with their own power and their own cables. The full name in AWS is Availability Zone. |
| Private and public address | d12 | A private address, such as 10.0.1.5, works only in its own network. A public address exists one time in the world, so the internet can find it. |
| VPC | d12 | Your private network in the cloud, with a block of addresses that you choose. |
| Subnet | d12 | A small block of the addresses of a network, for example 10.0.1.0/24 with 256 addresses. In AWS, it stands in one zone. |
| Route | d12 | A line in a table that says where a message to an address goes. |
| NAT gateway | d12 | A way out for private servers. It writes its own public address on each request, and gives the answer back to the server that asked. Nobody outside can start a connection through it. |
| Security group | d12 | A list of those who may send a request to a server. All others stay out. |
| Policy | d12 | A file with rights: which action, on which thing. |
| Cloud, provider, AWS | d12 | built up in step 5 |
| Region | d12 | built up in step 6 |
| Private network, VPC | d12 | built up in step 8 |
| A block of addresses, 256 | d12 | built up in step 9 |
| The slash: `/24`, `/16`, `/0` | d12 | built up in step 10 |
| Overlap | d12 | built up in step 13 |
| Route, internet gateway, `0.0.0.0/0` | d12 | built up in step 15 |
| Database with a standby | d12 | built up in step 19 |
| Call, IAM, policy, bucket | d12 | built up in step 21 |
| Budget | d12 | built up in step 23 |
| Access key | d13 | An ID and a secret for programs. It has no end, until somebody deletes it. |
| Root user | d13 | The first user of an account, with its email address. It can do all things, so you keep it for rare work. |
| MFA | d13 | A second proof after the password, for example a passkey on your laptop or a code on your phone. |
| Profile | d13 | A set of settings for the command line with a name: which user or role, and which region. |
| Bucket | d13 | A store for files in AWS, with a name. A new one is closed for the internet. |
| Signed link | d13 | An address with an end time and a signature. It opens one file, for each person who has it. |
| Role | d13 | A name with rights, and with no password and no stored key. Who takes it gets short keys. |
| Trust policy | d13 | The part of a role that says who may take it. |
| Access key: ID and secret | d13 | built up in step 2 |
| Signature with a shared secret (a number from request and secret, calculated two times) | d13 | built up in step 2 |
| Root user of an account | d13 | built up in step 6 |
| Second proof, MFA | d13 | built up in step 7 |
| Budget and its delay | d13 | built up in step 8 |
| Command line of AWS, aws login, profile | d13 | built up in step 10 |
| STS | d13 | built up in step 11 |
| ARN | d13 | built up in step 11 |
| Short keys | d13 | built up in step 10, 12 |
| Bucket, S3 | d13 | built up in step 13 |
| Why the name of a bucket exists one time (it is a part of a web address) | d13 | built up in step 13 |
| Versions of a file | d13 | built up in step 14, 20 |
| Policy: allow, action, thing | d13 | built up in step 16 |
| Role, trust policy | d13 | built up in step 17, 18 |
| Instance | d14 | A rented server in AWS. You pay for each second that it runs. |
| AMI | d14 | Amazon Machine Image: a finished disk with a system on it. A new server starts with a copy. |
| SSM agent | d14 | A small program on the server. It calls AWS from the inside, and keeps the connection open. |
| Session Manager | d14 | The service that checks who you are and connects you with the agent of a server. |
| User data | d14 | A script that a new server runs one time, on its first start, as root. |
| Instance role | d14 | The rights of a server. Programs on it get short keys, and no key is on the disk. |
| Alarm | d14 | A rule about one number. When the number is too high, for example for ten minutes, it sends a message. |
| Instance: a rented server | d14 | built up in step 6 |
| Processor | d14 | built up in step 6, then 18 |
| Image of a server, AMI | d14 | built up in step 7 |
| 0.0.0.0/0 | d14 | built up in step 8 |
| Agent, Session Manager | d14 | built up in step 9 |
| User data: the script of the first start | d14 | built up in step 11 |
| Dry run | d14 | built up in step 12 |
| Port forwarding | d14 | built up in step 17 |
| Alarm: a rule with a limit and a time | d14 | built up in step 18, 19 |
| Stop and terminate | d14 | built up in step 21 |
| Exception | d15 | An error in Python, with a name. It stops the script when no line catches it. |
| Traceback | d15 | The text that Python writes for an exception: the lines that led to it, and its name. |
| Standard output | d15 | The way out for the result of a program. A pipe and the sign `>` take this one. |
| Standard error | d15 | The way out for messages to people. It does not go through a pipe. |
| try, except, pass | d15 | built up in step 4 |
| Exit codes 0, 1, 2 with a meaning of their own | d15 | built up in step 9 |
| Argument, option, argparse | d15 | built up in step 12 |
| Limit, percent of failed requests | d15 | built up in step 14 |
| API | d16 | The door of a service for programs. A program sends a request to an address and gets data. |
| Status code | d16 | A number in each answer that says how the request went, for example 200, 404 or 502. |
| Page | d16 | One piece of a long list. Each page needs a request of its own. |
| Header | d16 | A line with a name and a value on a request or on an answer. It stands beside the data. |
| Token | d16 | A secret text that says who the program is. It works like a key. |
| Time limit | d16 | The longest time that a program waits for an answer. In code, its name is `timeout`. |
| Retry | d16 | A new try after a failure that can go away, with a wait before it. |
| Mock | d16 | A stand-in for a real service in a test. It gives answers that you wrote before. |
| Library | d16 | built up in step 2 |
| API, with its long form | d16 | built up in step 5 |
| Interface: a place where two sides meet | d16 | built up in step 5 |
| Page of a list | d16 | built up in step 7 |
| Header and body | d16 | built up in step 9 |
| Loop: while | d16 | built up in step 12 |
| Retry, a wait that grows | d16 | built up in step 16 |
| 429, a limit for requests | d16 | built up in step 17 |
| Test, mock (stand-in) | d16 | built up in step 18 |
| Paginator | d16 | built up in step 21 |
| Image | d17 | A packed copy of all files that a program needs. It does not change. |
| Tag | d17 | The part of the image name after the colon, for example 3.14-slim. |
| Registry | d17 | A store for images. If the image name shows no registry, Docker asks Docker Hub. |
| Docker Engine | d17 | The program in the background that gets images and starts containers. |
| Kernel | d17 | The core of an operating system. It starts processes and gives them memory. |
| Exit code of a container | d17 | The number that its first program gives back at its end. 0 means good. |
| A process must ask the kernel for each file and each connection | d17 | built up in step 8 |
| Wall around a process: a rule in the kernel that says what it can see | d17 | built up in step 8 |
| Image of a container | d17 | built up in step 10 |
| docker run, --rm | d17 | built up in step 11 |
| Virtual machine: a program that plays a computer | d17 | built up in step 14 |
| Port, option -p | d17 | built up in step 16 |
| Log of a container | d17 | built up in step 17 |
| docker exec | d17 | built up in step 18 |
| Stop and remove | d17 | built up in step 19, 20 |
| Layer | d18 | The files that one step of the build added, changed or deleted. It does not change after the build. |
| Base image | d18 | The finished image in the line FROM. Your own layers lie on top of it. |
| latest | d18 | The tag that Docker uses when you give no tag. It does not mean the newest image. |
| Manifest | d18 | The list of the layers and settings of one image. |
| Digest | d18 | A number that is calculated from the content. The digest of an image is the SHA-256 of its manifest. |
| A deleted file stays in a layer below | d18 | built up in step 7 |
| Tag, latest | d18 | built up in step 9 |
| docker run does not ask for a newer image | d18 | built up in step 12 |
| Digest: a number from the content | d18 | built up in step 13 |
| Dockerfile | d19 | A text file with the steps that make an image. |
| Build context | d19 | The folder that you give to `docker build`. `COPY` can take files only from it. |
| Build cache | d19 | The stored results of earlier steps. Docker uses them when nothing is new. |
| .dockerignore | d19 | A file with the names that stay out of the build context. |
| pip | d19 | built up in step 8 |
| FROM, WORKDIR, COPY, RUN, CMD | d19 | built up in step 6 to 9 |
| Why all later steps run again (a later step can read the files of an earlier one) | d19 | built up in step 13 |
| What changes often comes last | d19 | built up in step 15 |
| Writable layer | d20 | The thin layer on top of the image, for the files that one container writes. It goes away with the container. |
| Volume | d20 | Storage that Docker keeps outside of all containers. It stays when a container goes. |
| Mount | d20 | The connection between a storage outside and a folder in a container. |
| Bind mount | d20 | A mount of a folder of your own computer. |
| Anonymous volume | d20 | A volume with no name of yours. Docker gives it a random name of 64 characters. |
| Container network | d20 | A private network that Docker makes. Containers on it can talk to each other. |
| Name of a container | d20 | The name from `--name`. In a network that you make, it is also the address. |
| Redis, Postgres | d20 | built up in step 10 |
| localhost in a container | d20 | built up in step 11 |
| Name of a container as its address | d20 | built up in step 13 |
| Backup, and the test of the way back | d20 | built up in step 18, 19 |
| YAML | d21 | A form of text for settings. A line has a name and a value, and the spaces show what belongs together. |
| Compose file | d21 | The file `compose.yaml`. It says which containers and volumes an app needs. |
| Project | d21 | All things that Compose makes from one file. They have the same name in front. |
| depends_on | d21 | The start order: which service must be there before this one starts. |
| Restart policy | d21 | The rule that tells Docker when to start a container again after its program ended. |
| YAML: name, colon, value; spaces; dash | d21 | built up in step 7 |
| Compose file, Docker Compose | d21 | built up in step 8 |
| Service in Compose | d21 | built up in step 9 |
| Project, name of a service as its address | d21 | built up in step 10 |
| depends_on, start order | d21 | built up in step 12 |
| Started and ready | d21 | built up in step 14 |
| Health check, healthy | d21 | built up in step 15 |
| PONG, grep as a judge | d21 | built up in step 16 |
| condition: service_healthy | d21 | built up in step 17, 18 |
| down and down -v | d21 | built up in step 21 |
| Whiteout | d22 | A mark in a layer that hides a file of a lower layer. |
| Secret mount | d22 | A file that Docker lends to one step of the build. No layer keeps it. |
| Build stage | d22 | A part of a Dockerfile that starts with its own `FROM`. Only the last one becomes the image. |
| CVE | d22 | The public number of one known fault, for example CVE-2025-27516. |
| Scan | d22 | A comparison of the parts of an image with a list of known faults. |
| Platform | d22 | The system and the processor that an image fits, for example linux/amd64. |
| Package store | d22 | built up in step 2 |
| Archive, tar | d22 | built up in step 5 |
| ARG | d22 | built up in step 9 |
| ENV | d22 | built up in step 9 |
| Compiler | d22 | built up in step 14 |
| Scan, known fault | d22 | built up in step 16, 17 |
| CVE, with its long form | d22 | built up in step 16 |
| Processor, and its own list of orders | d22 | built up in step 18 |
| Platform, arm64, amd64 | d22 | built up in step 18, 19 |
| Pull request | d23 | A page that asks to bring one branch into another one. People and checks look at it before the merge. |
| Diff | d23 | The list of the lines that a change removes and adds. |
| Check | d23 | A machine that tests a pull request and answers with a green tick or a red cross. |
| Review | d23 | A second person reads the change and answers: comment, approve, or request changes. |
| CODEOWNERS | d23 | A file that names the people for each part of the project. GitHub asks them for a review. |
| Squash | d23 | A way to merge: all commits of the branch become one commit on main. |
| Continuous integration | d23 | Short: CI. All people bring small changes into main often, and a machine tests each one. |
| Workflow | d24 | A file in .github/workflows that says what GitHub does, and when. |
| Event | d24 | Something that happens in the repository and starts a workflow, for example a push. |
| Run | d24 | One time that a workflow did its work, with its own log and result. |
| Runner | d24 | The machine that does one job. GitHub gives a new one for each job. |
| Job | d24 | A group of steps on one runner. |
| Step | d24 | One task in a job: a command of yours, or an action. |
| Action | d24 | A finished step from another repository. The word uses brings it in. |
| CI pipeline | d25 | The row of checks that each change goes through before the merge. |
| Lint | d25 | A check that reads the code and does not start it. |
| Matrix | d25 | A list of values. GitHub makes one job for each value from one text. |
| Cache key | d25 | The name of a cache. A part of it comes from the list of packages. |
| Artifact | d25 | A file that a job saves at GitHub before its machine goes away. |
| Required check | d25 | A check that must pass before the merge, because a rule names it. |
| Ruleset | d25 | A list of rules on GitHub for a branch, for example main. |
| Style check, lint, ruff | d25 | built up in step 7 |
| Import, exit code 1 | d25 | built up in step 7 |
| needs, skipped | d25 | built up in step 8 |
| The sign ${{ matrix.python }} | d25 | built up in step 10, sentence 6 |
| fail-fast | d25 | built up in step 11 |
| Cache key, hash | d25 | built up in step 13 |
| Report of the tests, artifact | d25 | built up in step 14 |
| Condition, !cancelled() | d25 | built up in step 14, sentence 5 |
| Skipped counts as passed | d25 | built up in step 18 |
| Squash, base branch | d25 | built up in step 19 |
| A check only for some files (paths) | d25 | built up in step 21 |
| Condition | d26 | A question in front of a step or a job. If the answer is no, GitHub skips it. |
| Status function | d26 | A question about what happened before: success, failure, cancelled or always. |
| Input | d26 | A value that a person or another workflow gives for one run. |
| Expression | d26 | A small formula between ${{ and }}. GitHub puts its result into the text. |
| Step output | d26 | A value that a step writes into the file GITHUB_OUTPUT for others. |
| Job output | d26 | A value that a job gives to the jobs that need it. |
| Composite action | d26 | Some steps in one file, used as one step. |
| Reusable workflow | d26 | A full workflow that a job of another workflow calls. |
| Condition (if) | d26 | built up in step 6 |
| success() hidden in front | d26 | built up in step 7 |
| Status functions | d26 | built up in step 8 |
| Input of a run | d26 | built up in step 9 |
| Step output, GITHUB_OUTPUT | d26 | built up in step 12 |
| GITHUB_SHA and its first seven signs | d26 | built up in step 12 |
| Job output, needs | d26 | built up in step 13 |
| Text from strangers | d26 | built up in step 15 |
| Version tag | d27 | A name that the owner puts on a commit. The owner can move it. |
| Commit id | d27 | Forty signs that Git makes from the content of a commit. It is also called SHA. |
| Lockfile | d27 | A file with the commit id of each action that your workflows use. |
| Secret | d27 | A value in the safe of GitHub, which a workflow gets by its name. |
| GITHUB_TOKEN | d27 | A key that GitHub makes for one job. It ends with the job. |
| Least privilege | d27 | A key gets only the rights that its work needs. |
| Environment | d27 | A gate in front of a job, with its own rules and secrets. |
| Coded text (base64) is not secret | d27 | built up in step 3 |
| Version tag of an action | d27 | built up in step 7 |
| Secret in GitHub | d27 | built up in step 10 |
| Least privilege, permissions | d27 | built up in step 12 |
| Environment as a gate (not the settings of a program, d07) | d27 | built up in step 14 |
| OIDC, OpenID Connect | d27 | built up in step 18 |
| Dependabot | d27 | built up in step 19 |
| Pull request from a stranger, pull_request_target | d27 | built up in step 20 |
| Compile | d28 | To translate the code that people write into a form that Java can run. |
| Build tool | d28 | A program that gets the libraries, compiles, tests and packs an app with one command. |
| Wrapper | d28 | Four files in a project that name one Gradle version, get it and start it. |
| Build script | d28 | The file `build.gradle` or `build.gradle.kts`. It describes one project for Gradle. |
| Plugin | d28 | A package that brings new tasks and settings into a build. |
| Task | d28 | One piece of work with a name, with input files and output files. |
| Task graph | d28 | The plan of all tasks for your command, in the order in which they need each other. |
| Up to date | d28 | The inputs and the outputs of a task are the same as in the last build, so Gradle skips it. |
| Build tool, jar file | d28 | built up in step 7 |
| Build script, settings file | d28 | built up in step 11 |
| Task, inputs, outputs | d28 | built up in step 13 |
| Fingerprint of a file | d28 | built up in step 16 |
| Three phases of a build | d28 | built up in step 18 |
| Checksum (a fingerprint, step 16) | d28 | built up in step 22 |
| Dependency | d29 | A library that your code needs. |
| Coordinates | d29 | The three names of a library: group, name and version. |
| Transitive dependency | d29 | A library that comes because a different library needs it. |
| Version conflict | d29 | Two requests for the same library, with different versions. |
| Classpath | d29 | The list of jar files that the compiler or the app can use. |
| Version catalog | d29 | The file `gradle/libs.versions.toml`, with the names and versions of all libraries of a build. |
| Heap | d30 | The memory where Java keeps the data of the app. |
| Garbage collection | d30 | The work of Java that removes data that nobody needs any more. |
| Memory limit | d30 | The most memory that a container can use. |
| Signal | d30 | A short message from Linux to a program, only a number: 15 asks it to end, 9 ends it at once. |
| Exit code 137, OOMKilled | d30 | 128 and 9: signal 9 stopped the program. OOMKilled true says that the memory was the reason. |
| MaxRAMPercentage | d30 | The option that gives the heap a part of the memory limit. |
| JRE | d30 | The part of Java that runs programs. The JDK also has the compiler. |
| Swap | d30 | built up in step 3 |
| Thread | d30 | built up in step 9 |
| Signal, 15 and 9 | d30 | built up in step 10 |
| Exit code 137 = 128 + 9 | d30 | built up in step 11 |
| OOM killed | d30 | built up in step 11 |
| A quarter of the limit, MaxHeapSize | d30 | built up in step 12 |
| Build cache of Gradle | d30 | built up in step 15 |
| JDK, JRE | d30 | built up in step 17 |
| Cache mount | d30 | built up in step 18 |
| OutOfMemoryError | d30 | built up in step 21 |
| Infrastructure | d31 | All that an app needs around it: servers, networks and storage. |
| Infrastructure as Code | d31 | The setup is a text file in Git, and a tool makes the real things agree with it. |
| Provider | d31 | A program that lets Terraform talk to one platform, for example Docker. |
| Resource | d31 | One thing that must exist, for example a container. |
| Desired state | d31 | What must exist at the end, as the file says it. |
| State | d31 | The file `terraform.tfstate`. It joins each name in the file with the real id. |
| Plan | d31 | The list of the changes that Terraform wants to make. It changes nothing. |
| Replace | d31 | Terraform removes a thing and builds a new one, because the setting cannot change on the old one. |
| Variable | d32 | A setting with a name. People can give it a value from outside of the files. |
| Type | d32 | The kind of value that a variable takes, for example a number or a list of texts. |
| Validation | d32 | Your own rule for a value, with your own error message. |
| Local value | d32 | A name for a result that Terraform calculates in the folder. |
| count | d32 | Makes a number of copies from one block. Each copy has a number, from zero. |
| for_each | d32 | Makes one copy for each key of a map or a set. Each copy has its key as its name. |
| Real id | d33 | The name or number that the provider uses for one real thing, for example the id of a container. |
| Refresh | d33 | The look at the real world before a plan. Terraform asks only for ids in its state. |
| moved block | d33 | Gives a thing a new address in the state. The real thing stays. |
| import block | d33 | Brings a real thing into the state, and does not build it. |
| Drift | d33 | A difference between the files and the real world, because of a change from outside. |
| Backend | d33 | The place where Terraform keeps the state. |
| State lock | d33 | Permits only one run at a time to use the state. |
| Random end of a name | d33 | built up in step 9 |
| Password in the state | d33 | built up in step 11 |
| pg_dump, psql, pipe | d33 | built up in step 13 |
| Import | d33 | built up in step 16 |
| Module | d34 | A folder with Terraform files that another folder can use. |
| Root module | d34 | The folder where you type `terraform`. It has the state. |
| Module call | d34 | A `module` block: the way to the module, and the values for its inputs. |
| Source | d34 | The place of a module: a folder, a Git address, or a name in the registry. |
| Workspace | d34 | A second state for the same folder, with a name of its own. |
| terraform test | d34 | Runs a module with chosen inputs, and checks what must be true. |
| Mock provider | d34 | A stand-in for a provider in a test. It builds nothing, and it invents values such as ids. |
| Environment: a full copy (not the gate of d27) | d34 | built up in step 7 |
| terraform test, run, assert | d34 | built up in step 17 |
| Set, toset | d34 | built up in step 17 |
| Block public access | d35 | Four switches in front of a bucket. With all four on, no rule can open it for everybody. |
| Credentials | d35 | The proof of who you are, for example short keys after a sign-in. |
| Remote state | d35 | The state in one place that all computers of the team use. |
| OIDC | d35 | A way to sign in with a signed pass from another system, and with no stored key. |
| Security scan | d35 | A program that reads your files and searches for known dangers. |
| Block on public access, four switches | d35 | built up in step 6 |
| Security scan of code | d35 | built up in step 16 |
| Drift, plan each night | d35 | built up in step 19, 20 |
| Budget, prevent destroy | d35 | built up in step 21 |
| Control node | d36 | The computer that runs Ansible, for example your laptop. |
| Inventory | d36 | The file with the names of your servers and their groups. |
| Ad-hoc command | d36 | One command to many servers that you do not save in a file. |
| Idempotent | d36 | Two runs have the same result as one run. The second run changes nothing. |
| Playbook | d36 | A YAML file with tasks for a group of servers. Each task is one state. |
| Handler | d36 | A task that runs at the end, and only when another task changed something. |
| Check mode | d36 | A run that shows what Ansible wants to change, and changes nothing. |
| The bank signs its cards itself (own office) | d36 | built up in step 3 |
| Ansible, control node | d36 | built up in step 6 |
| Inventory, group | d36 | built up in step 7 |
| Ansible ping | d36 | built up in step 8 |
| Module of Ansible (not the module of d34) | d36 | built up in step 10 |
| Step and state | d36 | built up in step 11 |
| Handler, notify | d36 | built up in step 14 |
| Check mode, diff | d36 | built up in step 15 |
| Facts (first look) | d36 | built up in step 16 |
| absent | d36 | built up in step 19 |
| group_vars and host_vars | d37 | Two folders with values: one file for each group, and one file for each server. |
| Precedence | d37 | The order of strength. It says which value wins when one name has two values. |
| Template | d37 | A file with empty fields that Ansible fills for each server. |
| Fact | d37 | A value that comes from the server itself, for example its name or its system. |
| Ansible Vault | d37 | The part of Ansible that encrypts a value or a file with a password. |
| Variable of Ansible | d37 | built up in step 5 |
| Template, fields | d37 | built up in step 6 |
| group_vars, host_vars, dash E | d37 | built up in step 8 |
| Module debug | d37 | built up in step 10 |
| Role of Ansible (a folder, not the rights of d13) | d37 | built up in step 12 |
| Defaults and vars | d37 | built up in step 13 |
| Vault | d37 | built up in step 17 |
| Cluster | d38 | A group of machines that Kubernetes manages as one. |
| Node | d38 | One machine of the cluster. |
| Pod | d38 | One copy of your app in the cluster: one container, or some containers that belong together, with one IP address. |
| Controller | d38 | A program that compares the desired state with the actual state again and again, and acts on the difference. |
| Control plane | d38 | The programs that store the objects and make the decisions: API server, etcd, scheduler and controller manager. |
| kubelet | d38 | The program on each node that starts the containers of its Pods, looks after them and reports. |
| Label | d39 | A pair of a key and a value on an object, for example `app: reader`. Other objects and people find it by this pair. |
| Namespace | d39 | A folder for names in a cluster. A name can come only one time for each kind of object in it. |
| Phase | d39 | The short state of a full Pod: `Pending`, `Running`, `Succeeded`, `Failed` or `Unknown`. |
| CrashLoopBackOff | d39 | The app stopped more than one time, and the kubelet waits before the next start. |
| Init container | d39 | A container that must end with success before the app starts. |
| Sidecar | d39 | A helper container that starts before the app and stays beside it. |
| Pod template | d40 | The part of the file from which each Pod is made. A change in it is a new version. |
| ReplicaSet | d40 | It has one template and one number, and it keeps this number of Pods. |
| Rollout | d40 | The change of the copies from one version to the next, step by step. |
| maxSurge | d40 | How many copies more than the wanted number can exist during a rollout. |
| maxUnavailable | d40 | How many of the wanted copies can be missing during a rollout. |
| Readiness check | d40 | A question that the kubelet asks each copy again and again: can you take customers? In the file, it has the name `readinessProbe`. |
| Revision | d40 | The number of a version of the Pod template in the history of a Deployment. |
| Selector | d41 | The question of a Service: which Pods have this label? |
| EndpointSlice | d41 | The list of the addresses of all Pods that fit, each one with the mark ready or not ready. An endpoint is the address of one Pod with its port. |
| ClusterIP | d41 | The fixed address of a Service. It works only in the cluster, and no program listens there. It is also the name of the normal type. |
| kube-proxy | d41 | A helper on each node. It writes the rules that send a call from the ClusterIP to a Pod. |
| Cluster DNS | d41 | The DNS server in the cluster, normally CoreDNS. It makes the ClusterIP from the name of a Service. |
| targetPort | d41 | The port on which the app in the Pod listens. The port of the Service itself is `port`. |
| NetworkPolicy | d41 | A list of the allowed callers for a group of Pods. |
| Network, address of a Pod | d41 | built up in step 4 |
| Service of Kubernetes, against a service of Linux | d41 | built up in step 5, 6, 7 |
| Endpoint, EndpointSlice | d41 | built up in step 9 |
| kube-proxy, a rule in Linux | d41 | built up in step 11 |
| Cluster DNS, CoreDNS | d41 | built up in step 12 |
| port and targetPort | d41 | built up in step 13 |
| NodePort, LoadBalancer | d41 | built up in step 21 |
| resolv.conf, iptables, sessionAffinity, headless Service | d41 | built up in step  |
| ConfigMap | d42 | An object with a list of names and texts, for settings that are not secret. |
| envFrom | d42 | A field of a container. It makes one variable from each entry of a list. |
| Mounted file | d42 | A file in the container that comes from outside, here from a ConfigMap. The kubelet changes it when the list changes. |
| Rollout restart | d42 | A command that makes new copies of an app, one after the other, with the same version. |
| Base64 | d42 | A way to write each content with simple signs. It has no key, and each person can turn it back. |
| Encryption at rest | d42 | Kubernetes mixes a Secret with a key before it writes it to the disk of the cluster. Without the key, nobody can read it. |
| kubectl exec, printenv | d42 | built up in step 2 (reminder) |
| Text and number, quotes in YAML | d42 | built up in step 7 |
| configured | d42 | built up in step 11 |
| Why a new value makes no new copies | d42 | built up in step 12 |
| A new name for each change | d42 | built up in step 17 |
| CreateContainerConfigError | d42 | built up in step 18 |
| Encrypt, encryption at rest | d42 | built up in step 21 (reminder) |
| subPath, immutable, RESTARTS, etcd | d42 | built up in step  |
| OOMKilled | d43 | The word of Kubernetes for a container that Linux killed for its memory. OOM means out of memory. |
| Liveness check | d43 | A question of the kubelet: are you stuck? After some failures, the container starts again. |
| Startup check | d43 | A check for a slow start. The other two checks wait for its first yes. |
| Autoscaler (HPA) | d43 | An object that changes the number of copies, from their measured use and their request. |
| Disruption budget | d43 | A rule for planned work on servers: so many copies must stay ready. |
| Memory | d43 | built up in step 5 |
| Megabyte and mebibyte | d43 | built up in step 5, 6 |
| Average and the fullest copy | d43 | built up in step 7 |
| Processor time, 250m | d43 | built up in step 9 |
| Processor limit | d43 | built up in step 10 |
| Class of a Pod (BestEffort, ...) | d43 | built up in step  |
| How often, how long, how many failures | d43 | built up in step 14 |
| Events, probe | d43 | built up in step 16 |
| Load test | d43 | built up in step 17 |
| Metrics server, kubectl top | d43 | built up in step 18 |
| Peak (highest value) | d43 | built up in step 18 |
| Percent of the request | d43 | built up in step 20 |
| Autoscaler, HPA, borders | d43 | built up in step 21 |
| Drain | d43 | built up in step 24 |
| Memory leak | d43 | built up in step  |
| Gateway API | d44 | *planned* |
| Gateway | d44 | *planned* |
| HTTPRoute | d44 | *planned* |
| TLS at the Gateway | d44 | *planned* |
| weight | d44 | *planned* |
| PersistentVolumeClaim | d44 | *planned* |
| StorageClass | d44 | *planned* |
| Values | d45 | The list with names and values that fills the holes of a chart. |
| Chart | d45 | A folder with templates, default values, a name and a version: the package of an app for Kubernetes. |
| Default | d45 | The value that counts when nobody gives a different one. |
| Release (Helm) | d45 | One installation of a chart in a cluster, with a name. |
| Base | d45 | In Kustomize: a folder with normal files that all places share. |
| Overlay and patch | d45 | An overlay is the folder for one place. It names the base and its patches, the small pieces that change it. |
| state of a Pod | d46 | *planned* |
| events | d46 | *planned* |
| last state and exit code | d46 | *planned* |
| the log before the last start | d46 | *planned* |
| ImagePullBackOff | d46 | *planned* |
| empty list of a Service | d46 | *planned* |
| debug container | d46 | *planned* |
| Forbidden (RBAC) | d46 | *planned* |
| cordon | d78 | *planned* |
| eviction | d78 | *planned* |
| spread rule | d78 | *planned* |
| API version | d78 | *planned* |
| version skew | d78 | *planned* |
| GitOps | d47 | A way of work: the files in Git say what must run, and a program in the cluster keeps it so. |
| Push and pull (deploy) | d47 | Push: a machine outside sends the files into the cluster. Pull: a program in the cluster gets them. |
| Application | d47 | A short file for Argo CD: this folder in Git belongs to this namespace in this cluster. |
| Sync | d47 | The step in which Argo CD applies the files from Git, so that the cluster is equal to them. |
| Synced and Healthy | d47 | Two answers. Synced: the cluster is equal to Git. Healthy: the objects do their work. |
| Self-heal | d47 | An option of Argo CD. It takes back a change that somebody made by hand in the cluster. |
| Prune | d47 | An option of Argo CD. It deletes an object that is not in Git any more. |
| Webhook | d47 | A short message that one system sends to another one when something happens, for example after a push. |
| `kubectl patch` | d47 | built up in step 5 |
| Argo CD, repo server, application controller, server | d47 | built up in step 11 |
| Server-side apply | d47 | built up in step 12 |
| Practice Git server (a stand-in) | d47 | built up in step 13 |
| Application, source, destination, sync policy | d47 | built up in step 14 |
| Custom resource definition | d47 | built up in step - |
| Synced, OutOfSync | d47 | built up in step 16, 19 |
| Healthy, Progressing, Degraded | d47 | built up in step 17, 26 |
| Refresh, the interval of the questions | d47 | built up in step 23 |
| Tracking note, finalizer, app of apps | d47 | built up in step - |
| overlay | d48 | *planned* |
| image tag | d48 | *planned* |
| ApplicationSet | d48 | *planned* |
| promotion | d48 | *planned* |
| pull request for production | d48 | *planned* |
| smoke test | d48 | *planned* |
| Symptom | d49 | What the customers feel: an error, a slow page or no answer. The thing behind it is a cause. |
| SLI | d49 | Service level indicator: the measured share of good requests. |
| SLO | d49 | Service level objective: the target for an SLI in a time, for example 99.9 percent in 30 days. |
| Error budget | d49 | The part that can fail: 100 percent minus the SLO. |
| Burn rate | d49 | How fast the budget goes: the failed share divided by the budget. With 1, it lasts exactly to the end of the time. |
| Ticket | d49 | A line in the list of work for the day. |
| Symptom and cause | d49 | built up in step 6 |
| SLI, metric | d49 | built up in step 8 |
| Why 14.4: two percent in one hour | d49 | built up in step 17 |
| Ticket, ten percent in three days | d49 | built up in step 18 |
| Note for an alarm | d49 | built up in step 20 |
| Prometheus (only the name) | d49 | built up in step 21 |
| Metric | d50 | A number with a name, for example `shop_orders_total`. |
| Target | d50 | One page with numbers that Prometheus visits. |
| Scrape | d50 | One visit of Prometheus to a target. |
| Exporter | d50 | A small helper that shows numbers for a program with no such page, for example for Linux. |
| Time series | d50 | One name with one set of labels, and all its values with their times. |
| Histogram | d50 | A metric that counts times or sizes in boxes with fixed limits. |
| Cardinality | d50 | The number of time series that a metric has. The values of all labels multiply. |
| Metric page, metric | d50 | built up in step 2 and 5 |
| Label of a metric | d50 | built up in step 1 (short), 6 |
| Prometheus | d50 | built up in step 7 (the need in 2 to 4) |
| Scrape, target | d50 | built up in step 8 |
| Job in Prometheus | d50 | built up in step 8: a group of targets |
| up | d50 | built up in step 11 |
| Counter, gauge | d50 | built up in step 13 |
| Question with braces, =~ and count | d50 | built up in step 15, sentence 2 |
| topk, count by | d50 | built up in step 18, sentence 2 |
| TSDB | d50 | built up in step 18: long form at once |
| Sample, sample limit | d50 | built up in step 20 |
| Write-ahead log | d50 | built up in step 17: the disk gives the rows back (without the name) |
| Pushgateway, summary, relabel rule | d50 | built up in step only on the page |
| Query | d51 | A question to Prometheus. It only reads. |
| PromQL | d51 | The Prometheus Query Language, the language of these questions. |
| Window | d51 | All values of a time, for example `[5m]`: the last five minutes. |
| rate() | d51 | The growth of a counter for each second, also over a restart. |
| sum by | d51 | Adds rows, and keeps only the labels that you name. |
| Error share | d51 | Failed requests divided by all requests. |
| p95 | d51 | The time that 95 of 100 requests do not exceed. |
| Recording rule | d51 | A query that Prometheus runs again and again. It keeps the answer under a new name. |
| Raw counter | d51 | built up in step 1: the number as it is |
| Query, PromQL | d51 | built up in step 1 (long form), 6 |
| No rows | d51 | built up in step 7, 15 |
| Window [1m] | d51 | built up in step 8 |
| or vector(0) | d51 | built up in step 15 |
| le | d51 | built up in step 17: less than or equal |
| histogram_quantile | d51 | built up in step 17 |
| Recording rule, record, expr | d51 | built up in step 19, 20 |
| increase(), irate(), RED, extrapolation | d51 | built up in step only on the page |
| Alert rule | d52 | A query with a limit and a name. Each row of its answer is one alarm. |
| Pending and firing | d52 | Pending: the limit is broken, but the time of `for` is not over. Firing: the time is over, and the alarm goes out. |
| Rule test | d52 | A file with invented numbers, and the alarm that must come. The tool is `promtool test rules`. |
| Alertmanager | d52 | The program that decides who gets a message, when, and how often. |
| Route and receiver | d52 | The receiver is the place for messages. The route reads the labels, and chooses the receiver. |
| Grouping | d52 | Alarms with an equal label go out as one message. |
| Silence | d52 | A planned pause for an alarm, with an end, a name and a reason. |
| PrometheusRule | d52 | An object in Kubernetes that contains rules. The Prometheus Operator gives them to Prometheus. |
| The short form of a number, `e+08` | d52 | built up in step 4 |
| Limit, alert rule | d52 | built up in step 2 in one sentence, 7 in full |
| Label, severity | d52 | built up in step 8 |
| Summary, `$value` | d52 | built up in step 8 |
| Group of rules in the file (`groups`) | d52 | built up in step page only |
| `for`, inactive, pending, firing | d52 | built up in step 9 |
| Rule test, `eval_time`, `got:[]` | d52 | built up in step 11, 12 |
| Receiver, route, `matchers` | d52 | built up in step 14 |
| `ALERTS`, a metric of the active alarms | d52 | built up in step 15 |
| Grouping, `group_wait` | d52 | built up in step 6, 16 |
| Repeat, `repeat_interval` | d52 | built up in step 16 |
| Inhibition | d52 | built up in step page only |
| `absent()` | d52 | built up in step 18 |
| Operator, Prometheus Operator, PrometheusRule | d52 | built up in step 19 |
| The label that a Prometheus looks for | d52 | built up in step 20 |
| `predict_linear` | d52 | built up in step page only |
| Dashboard | d53 | A page with pictures of numbers. A person looks at it to see if all is well. |
| Grafana | d53 | A program that asks other programs for numbers and draws the answers on a page. |
| Data source | d53 | One program that Grafana can ask, with its kind and its address. |
| Panel | d53 | One box on a dashboard: a question, and a picture for its answer. |
| Threshold | d53 | A limit that changes the colour of a panel. |
| Rate interval | d53 | The window `$__rate_interval`. Grafana makes it as wide as the gap between two points. |
| Dashboard variable | d53 | A place with a name in the questions of a page. You choose its value in a list at the top. |
| Provisioning | d53 | Grafana reads its sources and dashboards from files, so nobody clicks them together. |
| The three questions | d53 | built up in step 4 |
| Where the numbers are | d53 | built up in step 8 |
| Store (a small database) | d53 | built up in step 11, one sentence |
| Panel, Stat | d53 | built up in step 13 |
| Unit, percent, millisecond | d53 | built up in step 14 |
| Points of a graph, step | d53 | built up in step 19 |
| Path of a page | d53 | built up in step 22, as "page of the site" |
| log line | d54 | *planned* |
| Loki | d54 | *planned* |
| label and stream | d54 | *planned* |
| Alloy | d54 | *planned* |
| LogQL | d54 | *planned* |
| Explore | d54 | *planned* |
| alert rule in Grafana | d54 | *planned* |
| contact point | d54 | *planned* |
| Key for a payment | d55 | A number for one payment, and no secret. The payment service remembers it, so a second request with the same key takes no money. |
| Container log | d55 | The lines that the program in a container writes. Docker keeps them until the container is deleted. |
| Structured log | d55 | A log where each line has names and values, usually as JSON. |
| Elasticsearch | d55 | A store that makes a list of all words, so it finds lines quickly. |
| Document and index | d55 | A document is one line with its fields. An index is a named group of documents, here one for each day. |
| Keyword | d55 | A type for values that stay in one piece, such as an order number. You can group and count them. |
| Kibana and KQL | d55 | Kibana is the web page for Elasticsearch. KQL is its short search language: a field, a colon, a value. |
| Fluent Bit: input, filter, output | d55 | built up in step 9 |
| Elasticsearch, list of words | d55 | built up in step 10 |
| Token as a word (not the secret text of d16) | d55 | built up in step 14 |
| Text and keyword | d55 | built up in step 15 |
| Kibana, data view, KQL | d55 | built up in step 18 |
| A key for one payment, and no secret | d55 | built up in step 20 |
| ES QL | d55 | built up in step 21 |
| Loki (only the name) | d55 | built up in step 23 |
| DaemonSet | d56 | A rule of Kubernetes: one Pod on each node, also on a node that comes later. |
| Taint and toleration | d56 | A taint is a sign at a node: no normal Pods. A toleration is the permit of a Pod for such a node. |
| Kubernetes filter | d56 | The part of Fluent Bit that adds the Pod, the namespace and the node to a line. |
| Multiline | d56 | A rule that puts many lines together into one event, for example a Python error. |
| Watermark | d56 | A mark for the disk of Elasticsearch: 85, 90 and 95 percent. At the last one, the store takes no new line. |
| Lifecycle | d56 | A rule with an age and an action, for example: delete an index after seven days. |
| Index template | d56 | Settings and types that each new index with a certain name gets. |
| Retention | d56 | The number of days that you keep a log. |
| 429 of a store | d56 | built up in step 3 |
| Log file on the node | d56 | built up in step 7 |
| The name of a log file | d56 | built up in step 8 |
| Filter of Fluent Bit, Kubernetes filter | d56 | built up in step 15 |
| Event in pieces | d56 | built up in step 16 |
| Multiline rule | d56 | built up in step 17 |
| Deletion of a day as one piece | d56 | built up in step 18 |
| Days x size = full disk | d56 | built up in step 19 |
| Watermark, flood stage | d56 | built up in step 20 |
| Lines that wait in memory and on the node | d56 | built up in step 22 |
| Lost lines | d56 | built up in step 23 |
| The second mark, where the store opens | d56 | built up in step 24 |
| Index template, pattern with a star | d56 | built up in step 26 |
| The rule for old indices | d56 | built up in step 27 |
| Two lists in two Pods | d56 | built up in step 28 |
| Trace | d57 | The way of one request through all programs, with the time of each step. |
| Span | d57 | One step in a trace: a name, a start, a length and a parent. |
| Trace ID | d57 | The random number that all spans of one request have. |
| traceparent | d57 | The header that takes the trace ID to the next service. |
| OpenTelemetry | d57 | An open standard with free tools. It makes traces, metrics and logs in the same form for all languages. |
| Collector | d57 | A program that takes the spans of all services, changes or drops some, and sends them on. |
| Sampling | d57 | Keep only a part of the traces, for example all slow ones and 10 percent of the others. |
| Service: a small program with one job (not the Service of d41) | d57 | built up in step 2 |
| Millisecond, microsecond | d57 | built up in step 3 |
| The wait before the door | d57 | built up in step 4 |
| Span, parent | d57 | built up in step 8 |
| Jaeger, waterfall | d57 | built up in step 14, 15 |
| Connections that all orders share | d57 | built up in step 18 |
| Worker of a job | d57 | built up in step 18 |
| Average | d57 | built up in step 17 |
| Proxy | d58 | A program between a caller and a service. It takes the request and makes the real call. |
| Listener | d58 | The address and the port where Envoy takes requests. |
| Cluster (in Envoy) | d58 | A list of copies of one service. It is not a cluster of Kubernetes. |
| Outlier detection | d58 | Envoy counts the failures of each copy, and takes a bad copy out of the list for a fixed time. |
| Service mesh | d58 | Many proxies beside the services, and one control plane that sends them their settings. |
| Envoy, listener, port | d58 | built up in step 9 |
| Cluster of Envoy (not the cluster of d38) | d58 | built up in step 11 |
| Price of a retry | d58 | built up in step 15 |
| Admin page | d58 | built up in step 17 |
| Service mesh, control plane | d58 | built up in step 21 |
| istiod | d59 | The main program of Istio. It adds the proxies, signs the certificates and sends the rules. |
| Service account | d59 | The identity of a program in Kubernetes. For Istio, it is the name of the program. |
| Mutual TLS | d59 | TLS in which the two sides show a certificate: the caller and the service. |
| Permissive and strict | d59 | Permissive takes calls with and without a certificate. Strict takes only calls with a certificate. |
| Authorization policy | d59 | The list that says which names may call a service, and with which methods and paths. |
| Token of a Pod | d59 | A small signed text in each Pod with the name of its service account. Kubernetes can check it. |
| Principal | d59 | The word for the name of a caller in a policy, for example `cluster.local/ns/shop/sa/checkout`. |
| Canary | d59 | A new version that gets only a small share of the calls. |
| Open text on the way, packet | d59 | built up in step 4 |
| Why an address or a label is no name | d59 | built up in step 5 |
| Istio, istiod | d59 | built up in step 8 |
| Profile of an installation | d59 | built up in step 9 |
| Label of the namespace, the question before a Pod is made (admission webhook) | d59 | built up in step 10 (with no name) |
| Certificate of a program, one day | d59 | built up in step 13 |
| SPIFFE name, trust domain | d59 | built up in step page only |
| Permissive mode | d59 | built up in step 15 |
| Custom resource (a new kind) | d59 | built up in step 16 |
| Peer, peer authentication, strict mode | d59 | built up in step 17 |
| Authentication and authorization | d59 | built up in step 18 |
| Authorization policy, allow list, no for all others | d59 | built up in step 19 |
| 403, and no status at all | d59 | built up in step 20 |
| Principal, RBAC in the answer | d59 | built up in step page only |
| Open connection keeps the old rule | d59 | built up in step 22 |
| VirtualService, DestinationRule, subset | d59 | built up in step page only |
| Network plugin | d59 | built up in step 27 (with no name) |
| Linkerd | d60 | A service mesh with a small proxy of its own in each Pod. It encrypts the calls from the start. |
| Trust anchor | d60 | The certificate that each proxy believes with no proof. Its other name is root certificate. |
| Issuer | d60 | A certificate with its key in the cluster. The anchor signed it, and it signs the names of the proxies. |
| Trust bundle | d60 | The list of the anchors that a proxy believes. It can have two during a change. |
| Hop | d60 | One stop of a call at a program on the way, for example at a proxy. |
| Median and p99 | d60 | The median is the time in the middle of all calls in order. 99 of 100 calls are not slower than the p99. |
| GAMMA route | d60 | An HTTP route of the Gateway API with a service as its parent. It is good for calls inside the cluster. |
| Cilium | d60 | A network plugin that works with small programs in the kernel. It can also do parts of the work of a mesh. |
| OneAgent | d61 | One program on each server. It finds the running programs and sends their numbers, logs and requests. |
| ActiveGate | d61 | The door between your network and Dynatrace. It also asks things that have no agent, for example a database. |
| Grail | d61 | The store of Dynatrace for all signals. You ask it with DQL. |
| Smartscape | d61 | The map of all things and their links: who calls whom, and what runs where. |
| PurePath | d61 | The name of Dynatrace for a trace: the way of one request, with its times. |
| Dynatrace Intelligence | d61 | The engine that joins events and finds the probable cause. Its older name is Davis. |
| Problem | d61 | One card for one incident, with its events, the affected parts and the probable cause. |
| Connection, and why there is a limit | d61 | built up in step 3 |
| Go down to the last sick part | d61 | built up in step 6 |
| Event, usual band | d61 | built up in step 14 |
| Dynatrace Intelligence, Davis | d61 | built up in step 15 |
| Playground | d61 | built up in step 18 |
| DQL (first look) | d61 | built up in step 20 |
| DQL | d62 | The Dynatrace Query Language: commands with a pipe between them. It reads data and never changes them. |
| Time range | d62 | The piece of time that a query looks at, from a start to an end. |
| Operator | d62 | A program in the cluster that installs a different tool and looks after it. |
| DynaKube | d62 | The file that tells the Dynatrace Operator what to collect from the cluster. |
| summarize | d62 | The command that makes one row from many records, for example a count. |
| null | d62 | No value. A field that a record does not have is null. |
| Release check | d62 | A question with a limit that runs before a release and can stop it. |
| Live system | d76 | A system that real customers use now. You cannot stop it for a repair. |
| Success rate | d76 | Of 100 customers who try, how many get to the end. |
| Canary release | d76 | A few real customers get the new version first, and you compare them with the others. |
| Cookie | d76 | A small text that a server gives to a browser. The browser brings it back with each request. |
| Hash | d76 | A calculation that makes a number from a text. The same text always gives the same number. |
| Blue-green | d76 | Two complete copies of an app and one switch. All customers change at one moment. |
| Feature flag | d76 | An `if` in the code that reads a setting while the app runs. It switches one part on or off. |
| A page with a small program in it (JavaScript) | d76 | built up in step 3 |
| One payment is two requests | d76 | built up in step 3 |
| A command that an old browser does not know | d76 | built up in step 4 |
| Success rate, "of 100", percent | d76 | built up in step 6 (percent: 15) |
| Canary release, new group, old group | d76 | built up in step 9 |
| Weight, as a wheel with 20 fields | d76 | built up in step 11 |
| A choice for each request against a choice for each customer | d76 | built up in step 12 |
| Rule from a number to a group, then its name: hash | d76 | built up in step 14 |
| split_clients, the star | d76 | built up in step 15 |
| Variable of nginx (`$visitor`), `map` | d76 | built up in step only on the page |
| Chance, as a coin and as ten groups of the same page | d76 | built up in step 18 |
| Group size against chance | d76 | built up in step 19 |
| Limit, written down before | d76 | built up in step 20 |
| User-Agent | d76 | built up in step 22 |
| An average hides a few | d76 | built up in step 22 |
| Session persistence | d76 | built up in step only on the page |
| Feature flag, feature | d76 | built up in step 26, 27 |
| Bring the code and switch it on are two things | d76 | built up in step 27 |
| Two flags make four ways | d76 | built up in step 29 |
| Table, row, column | d75 | A table is a list in a database. Each row is one thing, and each column has a name and one kind of value. |
| Migration | d75 | A planned change of a table, written as a file that runs one time on each database. |
| Transaction | d75 | A group of commands that a database saves together, or not at all. |
| Lock | d75 | A mark on a table or a row that makes other commands wait until the transaction ends. |
| Batch | d75 | A small group of rows that a program changes and saves together. |
| lock_timeout | d75 | The longest time that a command waits for a lock. After it, the command stops with an error. |
| Primary key: each number comes one time | d75 | built up in step 2 |
| SQL, `SELECT ... FROM ... WHERE`, psql, the prompt `wheelaway=#` | d75 | built up in step 3: one question in three parts |
| The error "column does not exist" | d75 | built up in step 3 |
| One name in the table and in the app | d75 | built up in step 4 |
| `ALTER TABLE`, rename | d75 | built up in step 6 |
| Pause | d75 | built up in step 7: stop all copies |
| The four steps: add, copy, change, remove | d75 | built up in step 10, then 18, 22, 23, 25 |
| `UPDATE` | d75 | built up in step 11 |
| Transaction, `BEGIN`, `COMMIT`, `ROLLBACK` | d75 | built up in step 11: two bookings exchange their cars |
| Weak lock, strong lock, `ACCESS EXCLUSIVE` | d75 | built up in step 13: three pairs |
| `\timing`, the list of the columns | d75 | built up in step 14 |
| `NULL`, an empty place | d75 | built up in step 14 |
| The line for a lock | d75 | built up in step 16: report, `ALTER TABLE`, Frank |
| `lock_timeout` | d75 | built up in step 17 |
| Write to both | d75 | built up in step 19 |
| Two columns can be different | d75 | built up in step 9 (idea), 20 (booking 4) |
| Row lock | d75 | built up in step 21 |
| `count(*)`, `IS DISTINCT FROM` | d75 | built up in step 22: "where the two columns are different" |
| Rule `NOT NULL` | d75 | built up in step 18 (idea), 24 (name and error) |
| `DROP COLUMN` | d75 | built up in step 15 (test column), 25 |
| Index, trigger, vacuum, `NOT VALID` | d75 | built up in step none |
| Expand and contract, Flyway and others | d75 | built up in step none |
| load | d77 | *planned* |
| virtual user | d77 | *planned* |
| arrival rate | d77 | *planned* |
| 95 percent line (p95) | d77 | *planned* |
| connection pool | d77 | *planned* |
| bottleneck | d77 | *planned* |
| Dump | d74 | A file with commands and rows. A database can do them again, one after the other. |
| Index of a table | d74 | A sorted list of one column. Each entry points to its row, so a search does not read all rows. |
| Journal (WAL) | d74 | The file where Postgres writes each change first. The long name is write-ahead log. |
| Base copy | d74 | A copy of all files of a database server, made while it works. |
| Archive | d74 | The second place for the full pieces of the journal. |
| Point in time recovery | d74 | The way back to a chosen moment: a base copy, and the journal up to this moment. |
| RPO and RTO | d74 | How much work may be lost, and how long the way back may take. |
| RPO | d74 | built up in step 5 |
| RTO | d74 | built up in step 6 |
| Memory and disk | d74 | built up in step 10 |
| Journal, WAL | d74 | built up in step 11, proof in 12 |
| Checkpoint | d74 | built up in step none ("later, many at one time" in 11) |
| Base copy, pg_basebackup | d74 | built up in step 13 |
| Piece of the journal (16 MB), archive | d74 | built up in step 15 |
| Archive timeout | d74 | built up in step 16 |
| Count of rows, count of different names | d74 | built up in step 17 |
| UPDATE and WHERE | d74 | built up in step 18 |
| Time zone, UTC | d74 | built up in step 21 (the clock of the database) |
| recovery.signal, restore command, target, promote | d74 | built up in step 22, 23 |
| The mark of the test | d74 | built up in step 28 |
| Checksum, timeline | d74 | built up in step none |
| incident | d73 | *planned* |
| lead | d73 | *planned* |
| worker: the one who changes the system | d73 | *planned* |
| speaker | d73 | *planned* |
| writer | d73 | *planned* |
| stop the damage | d73 | *planned* |
| timeline | d73 | *planned* |
| review with no blame | d73 | *planned* |
| statement | d81 | *planned* |
| explicit deny | d81 | *planned* |
| last accessed information | d81 | *planned* |
| managed database | d79 | *planned* |
| instance class | d79 | *planned* |
| standby | d79 | *planned* |
| failover | d79 | *planned* |
| maintenance window | d79 | *planned* |
| restore to a point in time | d79 | *planned* |
| deletion protection | d79 | *planned* |
| queue | d80 | *planned* |
| message | d80 | *planned* |
| visibility timeout | d80 | *planned* |
| function | d80 | *planned* |
| at least once | d80 | *planned* |
| dead-letter queue | d80 | *planned* |
| Pending | d82 | *planned* |
| node autoscaler | d82 | *planned* |
| scale up | d82 | *planned* |
| reserve (placeholder Pod) | d82 | *planned* |
| priority | d82 | *planned* |
| scale down | d82 | *planned* |
| account | d83 | *planned* |
| organization | d83 | *planned* |
| management account | d83 | *planned* |
| organizational unit (OU) | d83 | *planned* |
| service control policy (SCP) | d83 | *planned* |
| log archive | d83 | *planned* |
| Database table | d84 | A list with named columns. Each row is one thing, for example one tool. |
| SQL injection | d84 | A text from outside becomes a command in a question to the database. |
| List of threats | d84 | The bad things that somebody can do to your app, with an answer for each one. |
| Code scan | d84 | A program reads the code, does not start it, and looks for patterns that are often a hole. |
| Finding | d84 | A line that fits a pattern of a scan. A person decides if it is a hole or a false alarm. |
| Parameter | d84 | A value for an empty place in a question. It goes on its own way and is never read as a command. |
| Secret scan | d84 | A program looks in the files for texts with the shape of a key. |
| Voucher code | d84 | built up in step 1 ("an order costs fifty euros less") |
| Row, column, table | d84 | built up in step 3: prices do not belong into the page; a list; its rows; one column; the name |
| Question to a database, SQL (SELECT, FROM, WHERE) | d84 | built up in step 4: normal words first, then each fixed word; three rows, two fit; the name last |
| Quote mark, text against command | d84 | built up in step 5: the two marks, what is between them, what happens without them |
| Glue a question from pieces | d84 | built up in step 6: three pieces, two words, two questions |
| A quote mark in the word | d84 | built up in step 7: a harmless customer first |
| UNION | d84 | built up in step 8: two questions, one list of five rows, and its condition |
| `--` (ignore the rest) | d84 | built up in step 9 |
| Threat | d84 | built up in step 13: one bad thing, then the name |
| List of threats, the four questions | d84 | built up in step 13, then 15, 21 and 31 answer them |
| Door (a place where something comes in) | d84 | built up in step 14 |
| The three questions at a door | d84 | built up in step 15 |
| Bandit, its option -r | d84 | built up in step 17 |
| Finding, its number and its line | d84 | built up in step 17 |
| Severity | d84 | built up in step 17: how large the damage can be |
| Follow a value | d84 | built up in step 18 |
| Fixed list (a dictionary with two entries) | d84 | built up in step 19 |
| False alarm of a scan | d84 | built up in step 19 |
| Confidence | d84 | built up in step 20 |
| Mark nosec, with a reason | d84 | built up in step 24 |
| Shape of a key, AKIA | d84 | built up in step 25 |
| Secret scanner, betterleaks, `--redact` | d84 | built up in step 25, 26 |
| End a key before the line goes | d84 | built up in step 26 |
| Missing lock | d84 | built up in step 27 |
| `%27` and other signs in an address | d84 | built up in step  |
| `sqlite_schema`, `OR 1=1`, ORDER BY | d84 | built up in step  |
| Semgrep, CodeQL | d84 | built up in step  |
| SAST, DAST, STRIDE | d84 | built up in step  |
| Software supply chain | d63 | All parts and tools that your app goes through on its way to the customer. |
| SBOM | d63 | Software bill of materials: a file with the name and the version of each part. |
| Admission check | d63 | A check at the entrance of a cluster. It says yes or no before a new object is stored. |
| History of Git | d64 | All old versions of all files. Each copy of the repository has it. |
| Rotate | d64 | End the old password and start a new one. |
| Secret store | d64 | One safe place for all passwords, with a list of who read which one. |
| RBAC | d64 | Role-based access control: a role lists what is permitted, and a role binding gives it to somebody. |
| Admission control | d64 | The last look at an object, before the cluster stores it. |
| Policy as code | d64 | A rule as a file in Git, which a tool applies to each new object. |
| Pod Security | d64 | A check of Kubernetes with three ready levels. The level `baseline` stops known ways from a Pod to its server. |
| Database, sign-in | d64 | built up in step 2: a list for three programs, one question, one order |
| Search in the history (`-S`, `-p`, minus and plus) | d64 | built up in step 5 |
| Random password | d64 | built up in step 9: a program tries all words |
| Session | d64 | built up in step 10: a person who is already inside |
| Role in Kubernetes | d64 | built up in step 15: a sheet with one line, list Pods |
| Role binding, RBAC | d64 | built up in step 16: a role with no name on it gives nothing |
| Audit, Deny, report | d64 | built up in step 24, 25 |
| CEL | d64 | built up in step not in the film |
| Scanner for secrets | d64 | built up in step 27 |
| Push protection | d64 | built up in step not in the film |
| Coding assistant | d65 | A program with an AI model that reads your files, writes code and can start commands. |
| AI model | d65 | A program that learned from many texts. It writes the text that is likely to come next, piece by piece. Likely is not the same as true. |
| Terraform plan | d65 | The list of changes that Terraform will make, before it makes them. |
| Check of the form | d65 | A check that reads the names and the types in a file, for example `terraform validate`. |
| Team rule | d65 | One fact of your team as code. It stops a change that breaks this fact. |
| AI model: writes what is likely, not what is true | d65 | built up in step 4 |
| Learned from examples | d65 | built up in step 4, 5 |
| Check of the form (validate) | d65 | built up in step 8 |
| Team rule as code | d65 | built up in step 13 |
| Context, AGENTS.md | d65 | built up in step 15 |
| Agent | d66 | A model in a loop: it asks for a tool, a program runs the tool, and the result goes back to the model. |
| Tool | d66 | One action with a name and a value, for example read an issue. The program runs it, not the model. |
| Host | d66 | The program around the model. It holds the list of tools and the sign-ins. |
| Prompt injection | d66 | An order that hides in the text that a model reads. |
| Approval | d66 | A stop before an action, until a person says yes. |
| MCP | d66 | The Model Context Protocol: one common way for agents to find and call the tools of a server. |
| Read-only identity | d66 | An account of its own for a program, with rights to look and no right to change. |
| Model | d72 | A large file of numbers. A computer calculates with them which piece of text can come next. |
| Token (of a model) | d72 | A small piece of text: a word, a part of a word, or one sign. It is not the secret token of an API. |
| Hallucination | d72 | An invented fact that a model writes in a sure sentence. |
| Instruction of the app | d72 | The text that tells the model how to answer. The app sends it with each question. It is often called the system prompt. |
| Middle value | d72 | The value in the centre, when all values stand in order. Its usual name is median. |
| Test case | d72 | A question together with the words of a right answer. |
| Quality in percent | d72 | The right answers divided by all answers of your test. It speaks only about these questions. |
| Gate | d72 | A stop with limits in front of the release. A version that breaks a limit does not go through. |
| chat helper: a program that takes a question and gives an answer | d72 | built up in step 2 |
| Ollama, `ollama pull` | d72 | built up in step 5 |
| next piece with a chance in percent | d72 | built up in step 6 (need, smallest example, loop) |
| different answers to one question | d72 | built up in step 4 (picture), 6 (reason) |
| token of a model | d72 | built up in step 7, and the difference to the API key |
| tokens in, tokens out | d72 | built up in step 9 (the full text), 15 |
| time to the first word, time to the last word | d72 | built up in step 12 |
| tokens in one second | d72 | built up in step 13 (65 tokens = 1 second) |
| middle value, slowest value | d72 | built up in step 14 (five numbers in order) |
| price for one million tokens, cost of 1,000 answers | d72 | built up in step 15, 16 (calculated line by line) |
| quality in percent, 8 of 10 | d72 | built up in step 18 |
| a program that judges, its two rules | d72 | built up in step 19 |
| a good answer that the program calls wrong, a false one that it calls right | d72 | built up in step 21, 23 |
| run, and luck between two runs | d72 | built up in step 24 |
| temperature, `num_predict`, a model as a judge | d72 | built up in step not in the film |
| Alarm storm | d69 | Hundreds of alarms in some minutes, usually from one or a few faults. |
| Rack | d69 | A tall cupboard for servers in a data centre. One network box connects its servers with all others. |
| Hidden alarm | d69 | An alarm in a group where most alarms have a different cause, so nobody looks at it. |
| Split alarm | d69 | An alarm with the same cause as a group, but outside of it. |
| Likeness | d69 | How equal two texts are, from 0 to 1: the words in both, divided by all words. The usual name is Jaccard index. |
| AIOps | d69 | Artificial intelligence for IT operations: programs look for a pattern in many signals, and a person decides. |
| Network box (switch) | d69 | built up in step 2; its name is in the opening as a small box in front of the servers |
| Missed answer, three misses | d69 | built up in step 3 |
| The repair as a test for the cause | d69 | built up in step 7, 8 |
| Alarm as one line: time and text | d69 | built up in step 9 |
| CSV | d69 | built up in step 9 |
| True causes in a second file | d69 | built up in step 10 |
| Near in time, limit in seconds | d69 | built up in step 11 |
| Place, list of places | d69 | built up in step 15, 16 |
| Likeness of two texts | d69 | built up in step 19 |
| Limit for the likeness | d69 | built up in step 20, 21 |
| Alarm to read first | d69 | built up in step 22 |
| Test with a night that made no rule | d69 | built up in step 23 |
| AIOps, operations | d69 | built up in step 25 |
| Mute (inhibition) | d69 | built up in step 26 |
| Fixed limit | d71 | One number for all hours. The alarm rings when the value is below it, or above it. |
| Median | d71 | The middle value: put the numbers in order, and take the one in the middle. |
| Spread | d71 | In this lesson: how far a value usually is from the usual number. The usual name is median absolute deviation (MAD). |
| Band | d71 | The values that are normal for one hour, from a lower edge to an upper edge. |
| Anomaly | d71 | A value outside of the band. It is unusual, but it is not always a fault. |
| False alarm | d71 | The alarm rings, and nothing is broken. |
| Missed fault | d71 | Something is broken, and the alarm is silent. |
| Hour of the week | d71 | One of 168 hours, for example Monday at ten. Each one has its own usual number. |
| Stock list | d71 | built up in step 2: how many pieces of each tool |
| One number with two meanings | d71 | built up in step 4 |
| Usual number | d71 | built up in step 5, 6 (baker), then 7 |
| Middle of an even count | d71 | built up in step 10 |
| Distance from the usual number | d71 | built up in step 11 |
| Number of spreads | d71 | built up in step 13 |
| Band, lower and upper edge | d71 | built up in step 14 |
| Smallest spread | d71 | built up in step 16 |
| Hour of the week, 168 | d71 | built up in step 17 |
| False alarm (d84 has it for a scan), missed fault | d71 | built up in step 18, each after its example |
| Chance | d71 | built up in step 22 |
| Two low hours in a row, and its price | d71 | built up in step 23 |
| List of holidays | d71 | built up in step 24 |
| An hour that can never ring | d71 | built up in step 25 |
| No history | d71 | built up in step 26 |
| Slow loss | d71 | built up in step 27, 28 |
| Trend | d71 | built up in step 29, with its meaning in the sentence |
| MAD, false positive, false negative | d71 | built up in step not in the film |
| assistant | d70 | *planned* |
| read-only role | d70 | *planned* |
| evidence | d70 | *planned* |
| coverage: read and not read | d70 | *planned* |
| decision | d70 | *planned* |
| Platform team | d67 | A team that builds tools for the other teams, so they can do common jobs alone and at once. |
| Golden path | d67 | A ready and tested way to do a common job, for example to start a new service. |
| Service template | d67 | A project with all first files. Each new service starts as a copy of it. |
| Service catalog | d67 | One page with all services and their owners. |
| Team label | d67 | A key and a value on a Pod that name its team, for example `team: print`. |
| Audit mode | d67 | A policy lets each object in and writes a report. The other mode, Deny, refuses. |
| Showback | d67 | Each team sees the cost of what it uses. The money stays in one budget. |
| Idle cost | d67 | The price of the part of a server that nobody reserved. |
| kubectl, option -L, namespace | d67 | built up in step 3 |
| Rule against ready way | d67 | built up in step 4, 7, 8 |
| Placeholder (my-team) and its check | d67 | built up in step 10 |
| Catalog | d67 | built up in step 14 |
| Price of a processor, cost of a Pod | d67 | built up in step 20 |
| Showback (page: chargeback, FinOps) | d67 | built up in step 22 |
| Tag in the cloud, switch for the bill | d67 | built up in step 24 |
| Off, wait, delete | d67 | built up in step 25 |
| Unit cost | d67 | built up in step none |
| Final project | d68 | *planned* |
| Stage | d68 | *planned* |
| Acceptance check | d68 | *planned* |
| Game day | d68 | *planned* |
| Runbook | d68 | *planned* |
| Decision record | d68 | *planned* |
