# What the viewer knows: the concepts in the order of the scripts

Made from the film scripts of 62 lessons on 28 December 2026 (state of 08:09). `CONCEPTS.md` comes from the pages and the plans; this list has only what the **films** build up. 556 rows.

**How to use it:** find your lesson in `redo/content/course.json`. All rows of the lessons before it are known. Give such a concept one sentence of reminder at its first use. A concept that is not here before your lesson needs a step of its own.

“First look” means: the film gives one sentence, and a later lesson builds the concept up. Do not let your lesson stand on a first look.

Lessons with no script yet: d44, d45, d46, d78, d48, d54, d60, d76, d75, d77, d74, d73, d81, d79, d80, d82, d83, d72, d69, d71, d70, d68. When one of them is written, its concepts come into this list. The course order counts, not the day of writing: d56, d62 and d67 use Helm, and d45 must build it up.

## Words that the films use, but do not build up

Build these up yourself if your lesson stands on them, until `FIRST.md` is repaired.

| Word | First use | Where the ground is now |
|---|---|---|
| Database, table | d02 13.4, d07 1.1 | d84 step 3, d64 step 2 |
| SQL | d07 21 (on the screen) | d84 step 4 |
| Network, router | d10 6.2 | nowhere |
| Connection | d10 14.2 | nowhere as a step; d57 step 18 and d59 step 22 show the use |
| Request | d05 2.4 | d10 step 5 |
| IP address | d05 1.1 | d10 step 6 |
| Web server | d05 21.1 | d11 step 5, d17 step 14 |
| Private and public address, `/16`, `/24`, `0.0.0.0/0` | d12 8.6 | d65 step 3 (only the four zeros), d65 step 15 (`/32`) |
| Encrypt | d35 7.5 | nowhere; d11 step 6 has only the picture of the envelope |
| Signature | d07 19.3, d11 7.5 | d59 step 12 |
| Memory | d11 11.2 | d43 step 5 |
| Processor | d14 1.5 | d43 step 9 |
| Byte, megabyte, gigabyte | d07 2.6 | nowhere |
| Linux | d02 13.5 | nowhere as a sentence; d17 step 7 has the kernel |
| Signal (15 and 9) | d30 10.2 | d30 step 10 has only number nine |
| Operator in a cluster | d52 19.1 | d62 step 7 |
| Key of a payment (against a second payment) | d55 19.4 | nowhere |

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

### Start here

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Production | d01, 5 | the live system customers use |
| Release | d01, 6 | changes that go out together |
| DevOps | d01, 7 | one team builds and runs |
| Pipeline | d01, 8 | fixed steps, done by machine |
| Continuous integration, shared code | d01, 9 | small changes daily, each tested |
| Pull request | d01, 9 | page that offers a change |
| Test | d01, 10 | small program checks the answer |
| Package and version number | d01, 11 | full shop in one file |
| Continuous delivery, continuous deployment | d01, 11 | always ready; with, without click |
| Deployment, rollback | d01, 12 | new version in, old back |
| Observability, dashboard page | d01, 13 | graphs show it from outside |
| Feedback loop | d01, 14 | what you see starts next |
| Deployment frequency | d01, 15 | how often the team deploys |
| Lead time, median | d01, 16 | sent until live; middle value |
| Change fail rate, recovery time | d01, 17 | share that hurts; repair time |
| DORA numbers, rework rate | d01, 18 | five numbers, speed and safety |
| Platform (first look) | d01, 21 | shared tools for many teams |
| Terminal and shell | d02, 5 | window shows, shell starts tools |
| PATH | d02, 6 | short list of tool folders |
| Each shell has its copy | d02, 8 | old window keeps old list |
| Package manager, Homebrew | d02, 11 | installs and updates other tools |
| Container (first look), Docker engine | d02, 13 | packed program, runs apart, Linux |
| Python package, project folder | d02, 15 | finished code from other people |
| Virtual environment | d02, 16 | own package shelf per project |
| Localhost, port (first look) | d02, 18 | same computer; door with number |
| Repository, commit (first look) | d02, 19 | folder with history, saved points |
| Remote, push, GitHub | d02, 20 | second copy at an address |

### The Linux command line

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Server | d03, 2 | computer that is always on |
| Terminal to a server, prompt | d03, 5 | lines run there, not here |
| Shell: bash and zsh | d03, 6 | reads line, finds, starts program |
| Command | d03, 7 | first word, mostly a file |
| Argument | d03, 8 | pieces between the spaces |
| Option | d03, 9 | dash argument, changes the program |
| Folder tree, path | d03, 10 | way from top to folder |
| Working directory (pwd, cd, ls) | d03, 11 | the folder where you stand |
| Full and short path | d03, 12 | from top, or from here |
| Wildcard, the star | d03, 13 | shell writes the fitting names |
| Hidden file | d03, 15 | name with dot, not shown |
| echo | d03, 16 | prints its arguments, does nothing |
| rm has no trash | d03, 17 | only a backup brings back |
| mkdir, mv | d03, 20 | make a folder, move things |
| Log | d04, 5 | one line for each event |
| Log level (INFO, WARN, ERROR) | d04, 6 | how serious, chosen by developer |
| find | d04, 7 | files by name and age |
| wc, cat | d04, 8 | count lines, print full file |
| less | d04, 9 | one screen at a time |
| grep, pattern | d04, 10 | prints lines with your text |
| Regular expression | d04, 14 | describes the shape of text |
| Context of a line | d04, 18 | lines before and after it |
| tail -f | d04, 19 | shows new lines as they come |
| Status number, head | d05, 2 | 400 or more means error |
| Output | d05, 5 | the result a tool writes |
| Pipe | d05, 6 | output into the next tool |
| Filter | d05, 7 | reads lines and writes lines |
| awk, field | d05, 8 | parts of a line, numbered |
| uniq | d05, 10 | counts equal lines standing together |
| sort | d05, 12 | equal lines together, by order |
| Redirection | d05, 15 | output goes into a file |
| Error output, number two | d05, 16 | second way out for messages |
| JSON | d05, 18 | each value has a name |
| jq | d05, 19 | takes a value by name |
| User | d06, 5 | name and number, not always person |
| root | d06, 6 | number zero, almost no limits |
| sudo | d06, 7 | one command as other user |
| Owner of a file | d06, 8 | the user it belongs to |
| Group | d06, 9 | one name for some users |
| Permissions rwx | d06, 10 | read, write, run; three blocks |
| chown, chmod | d06, 13 | change the owner, the letters |
| Process | d06, 15 | running program, number and user |
| Service | d06, 16 | program that the server starts |
| systemd | d06, 17 | first process, starts the services |
| Timer, cron (first look) | d06, 18 | says when a service runs |
| Journal, journalctl | d06, 20 | the log of systemd |
| Script | d07, 3 | text file with commands |
| cron, crontab | d07, 6 | starts jobs at fixed times |
| Environment variable | d07, 7 | named setting, copied at start |
| Exit code | d07, 11 | zero good, others an error |
| Strict mode | d07, 13 | script stops at an error |
| New file first, then replace | d07, 16 | old backup stays until proof |
| SSH, SSH key | d07, 18 | shell on other server; two files |
| Private and public part, signing (first look) | d07, 19 | one signs, the other checks |
| Restore | d07, 21 | reads the backup, proves it |

### Version control with Git

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Working folder, repository (.git) | d08, 5 | today's files; memory of project |
| Staging area | d08, 6 | place to prepare a commit |
| Commit, id, parent | d08, 7 | full state, points back |
| Branch as a name | d08, 9 | name points at one commit |
| HEAD, HEAD~1 | d08, 10 | you are here; count back |
| Reset: soft, normal, hard | d08, 11 | moves name, maybe your files |
| Reflog | d08, 13 | list of moves, this laptop |
| Revert | d08, 19 | new commit does the opposite |
| .gitignore | d08, 20 | list that Git leaves out |
| Branch as a line of work | d09, 5 | two people, nobody waits |
| origin, push, fetch | d09, 6 | shared copy; send and get |
| origin/name, two dots | d09, 8 | note of the last fetch |
| Merge, commit with two parents | d09, 9 | joins two lines of work |
| Conflict | d09, 10 | same line, two different texts |
| Rebase | d09, 14 | commits written again on top |
| Fixup (interactive rebase) | d09, 15 | some commits become one |
| Force push | d09, 17 | origin gets your exact state |
| Lease | d09, 18 | force only if still unchanged |
| Cherry-pick | d09, 19 | copies one commit over here |
| Fast-forward | d09, 21 | name moves, no new commit |

### Networking and the cloud

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Server and request | d10, 5 | waits for questions, answers them |
| IP address | d10, 6 | number of each machine |
| DNS | d10, 7 | address book: name to number |
| Record, name server, dig | d10, 8 | one line: name, time, address |
| Resolver, cache | d10, 9 | helper that keeps old answers |
| Time to live | d10, 10 | seconds that an answer lives |
| Port | d10, 13 | number finds program on machine |
| Refused, timeout, firewall | d10, 15 | fast no; silence; the guard |
| nginx passes a request on | d10, 18 | old server sends to new |
| curl | d11, 2 | request like a browser, text |
| HTTP, status code | d11, 5 | rules for question and answer |
| TLS, HTTPS | d11, 6 | nobody on the way reads |
| Certificate, public and private key | d11, 7 | identity card with end date |
| Certificate authority | d11, 8 | office whose signature browsers trust |
| Reload, worker | d11, 12 | reads files again, no cut |
| Renewal, certbot | d11, 13 | new certificate before the end |
| Reverse proxy | d11, 15 | server in front of apps |
| 502 bad gateway | d11, 16 | front works, app behind silent |
| Load balancer, upstream | d11, 17 | shares requests between the copies |
| Cloud, provider, AWS | d12, 5 | rent computers, pay while running |
| Region | d12, 6 | part of the world |
| Zone | d12, 7 | data centre with own power |
| Private network (VPC), address block | d12, 8 | own network, strangers stay outside |
| Subnet | d12, 9 | small block in one zone |
| Route, internet gateway | d12, 12 | line says which way out |
| NAT gateway | d12, 13 | out yes, in only answers |
| Standby database | d12, 15 | second copy takes over alone |
| Security group | d12, 16 | list of who may enter |
| IAM, policy, bucket (first look) | d12, 17 | file with rights; file store |
| Budget | d12, 19 | email near amount, stops nothing |
| Access key | d13, 2 | ID and secret, no end |
| Root user of an account | d13, 6 | can do all, stays safe |
| Second proof, MFA | d13, 7 | a thing only you have |
| aws login, profile, short keys | d13, 10 | sign in, keys that end |
| Bucket, S3 | d13, 13 | named store for files, closed |
| Versions of a file | d13, 14 | new file keeps old one |
| Signed link | d13, 15 | opens one file, short time |
| Policy: allow, action, thing | d13, 16 | what is missing is refused |
| Role, trust policy | d13, 17 | rights to take, no password |
| Instance | d14, 6 | rented server with a size |
| Machine image (AMI) | d14, 7 | finished disk to start from |
| Agent, Session Manager | d14, 9 | server calls out, you join |
| Instance role | d14, 10 | server takes short keys itself |
| User data | d14, 11 | script of the first start |
| Dry run | d14, 12 | asks, but does nothing |
| Port forwarding | d14, 17 | far port on your laptop |
| Alarm with rule and time | d14, 18 | over limit, twice, then email |
| Stop and terminate | d14, 21 | off still costs; deleted not |

### Python scripts for automation

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| try and except | d15, 4 | catch an error in code |
| Exception | d15, 8 | name and place of error |
| Exit codes 0, 1, 2 with sense | d15, 9 | good, look shop, look script |
| Standard output, standard error | d15, 11 | result one way, messages other |
| Argument and option of a script | d15, 12 | words after the name; argparse |
| pipefail in a pipeline | d15, 18 | one failure fails the line |
| Library | d16, 2 | ready code from other people |
| API | d16, 5 | door for programs, gives JSON |
| Status codes 200, 404, 502 | d16, 6 | good, nothing there, server problem |
| Page of a list | d16, 7 | long list comes in pieces |
| Header and body | d16, 9 | short lines above the data |
| Token | d16, 10 | long secret, key of script |
| Time limit | d16, 15 | longest time that you wait |
| Retry | d16, 16 | second call after growing wait |
| Mock (stand-in) | d16, 18 | code with answers written before |

### Docker

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Kernel | d17, 7 | core of system, starts processes |
| Container | d17, 8 | process with walls, own files |
| Image, tag, registry (first look) | d17, 9 | packed files; name; store |
| Virtual machine | d17, 13 | computer made of software |
| docker run -d, docker ps | d17, 14 | start behind, list the running |
| Published port | d17, 15 | way through the container wall |
| docker logs | d17, 16 | what the container printed |
| docker exec | d17, 17 | second program in the container |
| Stop, exit code of container | d17, 18 | asks first, force after ten |
| Layer | d18, 5 | files that one step adds |
| Tag, latest | d18, 9 | label that can move |
| Registry, push | d18, 10 | store for images, layers travel |
| Digest | d18, 13 | number made from the content |
| Dockerfile | d19, 5 | list of steps for image |
| FROM, WORKDIR, COPY, RUN, CMD | d19, 6 | base, folder, files, command, start |
| Build context | d19, 10 | folder that Docker can take |
| Build cache | d19, 12 | stored result of each step |
| What changes often comes last | d19, 14 | order decides the build time |
| .dockerignore | d19, 18 | names that stay out |
| Writable layer | d20, 7 | thin layer, dies with container |
| Volume | d20, 8 | folder outside of all containers |
| Mount | d20, 9 | volume gets place in container |
| Redis as a database | d20, 10 | small fast store for orders |
| Localhost in a container | d20, 11 | means only this container |
| Container network | d20, 12 | private line between the containers |
| Name in the network | d20, 13 | name stays, address can change |
| Backup of a volume, restore test | d20, 18 | one file, other computer, tried |
| Compose file | d21, 7 | one file says what exists |
| Service in Compose | d21, 8 | one entry for each container |
| Project, name as address | d21, 9 | own network, names find containers |
| depends_on, start order | d21, 11 | first starts, not yet ready |
| Started and ready | d21, 13 | two moments, gap grows |
| Health check, healthy | d21, 14 | small command asks again, again |
| Restart policy | d21, 18 | Docker starts it again alone |
| down and down -v | d21, 20 | volume stays; volume goes too |
| Open the layers of an image | d22, 5 | each layer keeps its files |
| A delete only hides | d22, 6 | lower layer never changes |
| Secret mount | d22, 10 | file lent to one step |
| Build stage | d22, 12 | own FROM, only last stays |
| Normal user in a container | d22, 15 | app cannot change its code |
| Scan, known faults | d22, 16 | parts compared with public list |
| Platform (arm64, amd64) | d22, 18 | system and kind of processor |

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
| Lint | d25, 7 | reads code, does not start |
| needs, skipped | d25, 8 | waits for others to pass |
| Matrix | d25, 10 | one text, more than one job |
| Cache in a pipeline, cache key | d25, 12 | files kept for next run |
| Artifact | d25, 14 | result file outlives the machine |
| Ruleset, required check | d25, 17 | no green, no merge |
| Condition of a step (if) | d26, 6 | question before the step runs |
| success, failure, cancelled, always | d26, 8 | questions about the steps before |
| Input of a workflow | d26, 9 | value for one run |
| Step output, job output | d26, 12 | value left for the next |
| Expression ${{ }} | d26, 14 | GitHub fills in, then shell |
| Text from strangers | d26, 15 | env keeps it a text |
| Composite action | d26, 17 | group of steps as one |
| Reusable workflow | d26, 18 | full workflow called by another |
| Tag of an action can move | d27, 7 | owner puts name on commit |
| Commit id from the content | d27, 8 | name can move, id cannot |
| Lockfile | d27, 9 | names stay, ids run |
| Secret in GitHub | d27, 10 | value in safe, asked by name |
| GITHUB_TOKEN | d27, 11 | key for one job only |
| Least privilege, permissions | d27, 12 | only rights the work needs |
| Environment as a gate | d27, 14 | person says yes before job |
| OIDC | d27, 18 | signed paper for short key |
| Dependabot | d27, 19 | new version as pull request |

### Builds with Gradle

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Compiler | d28, 6 | code for people to machines |
| Build tool, jar | d28, 7 | all build jobs, one command |
| Wrapper (gradlew) | d28, 8 | project names its Gradle version |
| Build script, plugin | d28, 11 | describes project; brings the work |
| Task, inputs, outputs | d28, 13 | one piece of work, named |
| Task graph | d28, 14 | who needs whom, in order |
| Fingerprint, up to date | d28, 16 | same content, task is skipped |
| Three phases of a build | d28, 18 | settings, scripts, then the work |
| Dependency with three names | d29, 6 | group, name, version of library |
| Transitive dependency | d29, 7 | comes because another needs it |
| Highest version wins | d29, 8 | one place, one version only |
| Two lists: compile and run | d29, 11 | compiler sees other list |
| Version catalog | d29, 16 | one place for all versions |
| Platform of libraries (BOM) | d29, 17 | list of versions that fit |
| Heap | d30, 6 | place for data of Java |
| Memory limit of a container | d30, 7 | most it can use, counted |
| Garbage collection | d30, 8 | Java removes what nobody needs |
| Exit code 137, OOM killed | d30, 10 | over the limit, stopped outside |
| Heap as a part of the limit | d30, 12 | percentage follows the limit |
| Build cache of Gradle | d30, 14 | finished work under its code |

### Terraform

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Infrastructure | d31, 2 | servers, networks, storage around app |
| Infrastructure as Code | d31, 6 | setup is a text file |
| Desired state | d31, 7 | what must exist, not steps |
| Provider, lock file of Terraform | d31, 8 | translates for one platform |
| Resource | d31, 9 | one thing, block, two names |
| Plan (+, ~, -) | d31, 11 | list of work before start |
| Apply | d31, 12 | builds after the word yes |
| State | d31, 13 | joins file name and id |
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
| Random end of a name | d33, 9 | kept only in the state |
| Refresh | d33, 12 | asks each id before plan |
| Import | d33, 16 | real thing enters the state |
| Drift | d33, 17 | change by hand, file differs |
| Backend | d33, 18 | shared place of the state |
| State lock | d33, 19 | only one run at once |
| Environment: test and production | d34, 7 | full copy for one purpose |
| Module, inputs, outputs | d34, 8 | folder that others can use |
| terraform test, assert | d34, 17 | says what must be true |
| Mock provider | d34, 18 | stand-in, needs no real platform |
| Block on public access | d35, 6 | four switches before the bucket |
| Credentials | d35, 8 | proof of who you are |
| Remote state | d35, 10 | notebook in one shared bucket |
| OIDC pass | d35, 12 | signed by GitHub for job |
| Role with trust policy | d35, 13 | what may, and which job |
| Security scan of code | d35, 16 | reads files for known dangers |
| Plan each night | d35, 20 | finds what hands have opened |

### Ansible

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Ansible, control node | d36, 5 | one laptop sets up servers |
| Inventory, group | d36, 6 | list of servers with names |
| Ad-hoc command | d36, 8 | one question to many servers |
| Module of Ansible: ok, changed | d36, 9 | compares, then repairs the difference |
| Step and state | d36, 10 | add again, or be true |
| Playbook | d36, 11 | file with states for group |
| Task | d36, 12 | name, module, values |
| Handler | d36, 13 | runs only after a change |
| Check mode, diff | d36, 14 | shows the plan, changes nothing |
| Idempotent | d36, 16 | second run changes nothing more |
| Template with fields | d37, 6 | one file, different values inside |
| Fact | d37, 7 | value from the server itself |
| group_vars, host_vars | d37, 8 | values for group, for one |
| Precedence | d37, 9 | the strongest place wins silently |
| Role of Ansible | d37, 12 | folder for one job |
| Defaults and vars of a role | d37, 13 | weak values, strong values |
| Vault of Ansible | d37, 17 | locked value may enter Git |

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
| Address of a Pod | d41, 4 | dies together with the Pod |
| Service | d41, 7 | fixed name before the Pods |
| Selector | d41, 8 | question: who has this label |
| EndpointSlice | d41, 9 | list of Pods that fit |
| ClusterIP | d41, 10 | address that no machine has |
| kube-proxy | d41, 11 | writes the rules on servers |
| Cluster DNS, CoreDNS | d41, 12 | name to address, inside cluster |
| port and targetPort | d41, 13 | door of Service, of app |
| NetworkPolicy | d41, 19 | list of the allowed callers |
| NodePort, LoadBalancer (type) | d41, 21 | ways in from the outside |
| ConfigMap | d42, 7 | list of names and values |
| envFrom | d42, 9 | full list becomes the variables |
| Deployment watches only its template | d42, 12 | new value makes no copies |
| rollout restart | d42, 14 | all copies start again safely |
| Mounted file from a ConfigMap | d42, 15 | file changes, app must reopen |
| Secret | d42, 19 | second list, for the passwords |
| base64 | d42, 20 | other letters, no lock, reversible |
| Encryption at rest | d42, 21 | locked before it reaches disk |
| Memory as work space | d43, 5 | more open pages need more |
| Memory limit in Kubernetes, OOMKilled | d43, 6 | over the border means killed |
| Processor time in thousand parts | d43, 9 | programs take turns, 250m |
| CPU limit | d43, 10 | turn waits, copy gets slow |
| Request, Pending | d43, 11 | reserved place, scheduler reads it |
| Liveness check | d43, 13 | stuck copy starts again |
| Startup check | d43, 15 | slow start gets its time |
| Load test | d43, 17 | crowd that you make yourself |
| Metrics server, kubectl top | d43, 18 | what each copy uses now |
| Autoscaler (HPA) | d43, 21 | copies follow the measured use |
| Drain, disruption budget | d43, 24 | some copies must always stay |

### GitOps with Argo CD

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| apply writes all values | d47, 4 | also the ones you repaired |
| GitOps | d47, 9 | change goes only into Git |
| Push and pull of a deploy | d47, 10 | key outside, or program inside |
| Argo CD: three parts | d47, 11 | gets, compares, shows the state |
| Application | d47, 14 | from where, to where, how |
| Sync | d47, 15 | makes cluster equal to Git |
| Synced and OutOfSync | d47, 16 | equal to Git, or not |
| Healthy, Progressing, Degraded | d47, 17 | do the copies run now |
| Self-heal | d47, 21 | takes changes by hand away |
| Webhook | d47, 24 | message from system to system |
| Prune | d47, 25 | deletes what left the Git |

### Monitoring with Prometheus

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| On call | d49, 2 | your phone rings this week |
| Symptom and cause | d49, 6 | what customers feel, what is behind |
| SLI, metric | d49, 8 | good share of all requests |
| SLO | d49, 10 | target and time for SLI |
| Error budget | d49, 12 | small rest that may fail |
| Burn rate | d49, 14 | speed at which budget goes |
| Page | d49, 16 | alarm that wakes a person |
| Ticket | d49, 17 | line for the next day |
| Note for an alarm | d49, 19 | meaning, first look, who helps |
| Metric page /metrics | d50, 5 | name and number, only now |
| Label of a metric | d50, 6 | which part number belongs to |
| Prometheus | d50, 7 | gets and keeps the numbers |
| Scrape, target, job | d50, 8 | visit each fifteen seconds |
| Exporter | d50, 9 | helper shows numbers of others |
| up | d50, 11 | one answered, zero silent |
| Time series | d50, 12 | name, labels, values with times |
| Counter and gauge | d50, 13 | only up; up and down |
| Histogram | d50, 14 | boxes with limits count times |
| Cardinality | d50, 15 | how many time series exist |
| Sample limit | d50, 20 | bad page is thrown away |
| Query, PromQL | d51, 6 | question to Prometheus, only reads |
| Label filter and pattern | d51, 7 | braces keep only fitting rows |
| Window [5m] | d51, 8 | all values of last minutes |
| rate | d51, 9 | growth divided by the time |
| sum by | d51, 12 | adds rows, one label stays |
| Error share | d51, 14 | errors divided by all answers |
| No rows is not zero | d51, 15 | empty answer hides a fault |
| p95 | d51, 16 | time of number ninety-five |
| Recording rule | d51, 19 | Prometheus asks itself, keeps answer |
| Alert rule | d52, 7 | query with a limit rings |
| for: inactive, pending, firing | d52, 9 | short peak rings no bell |
| Rule test (promtool) | d52, 11 | invented numbers, expected alarm |
| Alertmanager | d52, 13 | decides who, when, how often |
| Receiver, route | d52, 14 | place, and way by label |
| Grouping | d52, 16 | many alarms, only one message |
| Silence | d52, 17 | planned pause with an end |
| absent | d52, 18 | rings when no number comes |
| PrometheusRule on Kubernetes | d52, 19 | rule as object, needs label |

### Dashboards with Grafana

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Dashboard | d53, 2 | pictures of numbers, one page |
| Grafana | d53, 7 | asks and draws, keeps none |
| Data source | d53, 9 | program that Grafana can ask |
| Panel, Stat | d53, 13 | one question with one picture |
| Unit | d53, 14 | word that explains the number |
| Threshold | d53, 15 | limit with a colour |
| Rate interval | d53, 21 | window grows with the gap |
| Variable of a dashboard | d53, 24 | list fills the empty place |
| Provisioning | d53, 28 | Grafana reads pages from files |

### Logs and traces

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Log of a container | d55, 2 | Docker keeps it, goes along |
| Log line as JSON | d55, 7 | named values, one event, one line |
| Fluent Bit: input, filter, output | d55, 9 | collects lines and sends them |
| Elasticsearch, list of words | d55, 10 | finds a word at once |
| Document, index for a day | d55, 11 | one line; drawer of lines |
| Token | d55, 14 | word as the store cuts it |
| Text and keyword | d55, 15 | in parts, or one piece |
| Kibana, data view, KQL | d55, 18 | web page asks the store |
| Log file on a node | d56, 7 | one file for each container |
| Log rotation on a node | d56, 9 | oldest file goes, read or not |
| DaemonSet | d56, 10 | one Pod on each node |
| Helm, chart (first look) | d56, 11 | installs a parcel of files |
| Taint, toleration | d56, 13 | sign refuses Pods; permit helps |
| Field of a line | d56, 14 | value that has a name |
| Kubernetes filter | d56, 15 | adds Pod, namespace, node names |
| Multiline | d56, 17 | many lines, one single event |
| One index for each day | d56, 18 | old day goes in one piece |
| Watermark, flood stage | d56, 20 | store closes before disk ends |
| Lines that wait too long | d56, 23 | node deletes them, they are lost |
| Lifecycle | d56, 25 | old index goes by age |
| Index template | d56, 26 | new index gets its rules |
| Service in an app of many | d57, 2 | small program with one job |
| Wait before the door | d57, 4 | time that no service measures |
| Trace | d57, 7 | story of one single request |
| Span, parent | d57, 8 | one step with start, end |
| Trace ID | d57, 9 | random number of one request |
| OpenTelemetry | d57, 11 | standard that measures the libraries |
| Collector | d57, 13 | takes all spans, cleans, sends |
| Waterfall in Jaeger | d57, 15 | bars as stairs, one trace |
| Sampling | d57, 21 | keep only a part, chosen |

### Service mesh

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Worker that waits | d58, 3 | slow copy stops all pages |
| Proxy beside an app (Envoy) | d58, 8 | makes calls for the app |
| Listener, route, cluster of Envoy | d58, 9 | door, rule, list of copies |
| Limit for request and try | d58, 13 | one try is much shorter |
| Price of a retry | d58, 15 | more work; payments pay twice |
| Outlier detection | d58, 16 | sick copy gets a pause |
| Sidecar proxy | d58, 20 | second container takes each call |
| Service mesh, its control plane | d58, 21 | all proxies, one rule place |
| Address and label prove nothing | d59, 5 | one changes, other is copied |
| Istio, istiod | d59, 9 | one program leads the proxies |
| Service account | d59, 11 | name for a program, stays |
| Signature (built up), signed token | d59, 12 | calculated from text and key |
| Certificate of a program | d59, 13 | badge for one single day |
| Mutual TLS | d59, 14 | both sides show their certificate |
| New kinds in Kubernetes | d59, 16 | an installation teaches new words |
| Permissive and strict | d59, 17 | without certificate: yes, or no |
| Authentication and authorization | d59, 18 | who are you; may you |
| Authorization policy | d59, 19 | list of the allowed names |
| Canary, weight | d59, 25 | small share of calls first |

### Dynatrace

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Go down to last sick part | d61, 6 | map shows the probable cause |
| OneAgent | d61, 8 | one program on each server |
| ActiveGate | d61, 10 | one door, asks the database |
| Grail | d61, 11 | one store for all signals |
| Smartscape | d61, 12 | map that draws itself anew |
| PurePath | d61, 13 | trace, with name in Dynatrace |
| Usual band, event | d61, 14 | value leaves its normal range |
| Problem | d61, 16 | one card for many alarms |
| Time range of a query | d62, 5 | no range: last two hours |
| Operator | d62, 7 | program installs and tends another |
| DynaKube | d62, 8 | order: what to collect here |
| DQL, record, field | d62, 10 | chain of commands, only reads |
| null | d62, 13 | value that is not there |
| summarize, by | d62, 14 | one number from many records |
| Release check with a limit | d62, 19 | too many errors stop release |

### DevSecOps

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Table, row, column, database (built up) | d84, 3 | tools stand outside the program |
| SQL | d84, 4 | fixed words ask a database |
| A question glued from pieces | d84, 6 | outside text becomes a part |
| SQL injection | d84, 10 | text from outside becomes command |
| Threat, list of threats | d84, 13 | four questions, before the code |
| Door of an app | d84, 14 | place where something comes in |
| Code scan | d84, 16 | reads lines, looks for patterns |
| Finding, severity | d84, 17 | a question, not a verdict |
| False alarm | d84, 19 | pattern fits, but no hole |
| Parameter | d84, 22 | value goes on own way |
| Secret scanner | d84, 25 | knows the shape of keys |
| Software supply chain | d63, 3 | all parts and all tools |
| Fixed version, full list | d63, 6 | exact number for each package |
| Hash of a package | d63, 7 | fingerprint; other content stops build |
| SBOM | d63, 10 | list of parts with versions |
| Scanner and its limit | d63, 12 | knows only what was reported |
| Signature of an image | d63, 16 | private signs, public key checks |
| Signature says who, not what | d63, 18 | bad image can be signed |
| Admission check, Kyverno | d63, 19 | entrance says yes or no |
| Database (built up) | d64, 2 | keeps lists, answers their questions |
| History keeps the password | d64, 4 | deleted line is still there |
| Rotate a password | d64, 9 | old ends, new one starts |
| Session | d64, 10 | from sign-in until the end |
| Secret store | d64, 14 | one safe, writes who read |
| Role in Kubernetes | d64, 15 | list of the permitted actions |
| Role binding, RBAC | d64, 16 | ties role to a name |
| Way around a role | d64, 19 | who starts Pods reads Secrets |
| Admission control | d64, 21 | third gate reads the content |
| Policy as code | d64, 22 | rule in file, in Git |
| Audit, then Deny | d64, 24 | first report, then really refuse |

### AI in DevOps

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| AI model | d65, 4 | writes the likely next text |
| Check of the form | d65, 7 | names exist, types are right |
| Security scan and its list | d65, 10 | finds only faults it knows |
| Team rule as code | d65, 12 | own sentence, tested with faults |
| Context, AGENTS.md | d65, 14 | all that the model reads |
| Review of an AI change | d65, 16 | what did nobody ask for |
| AI agent, host | d66, 3 | model in loop, program around |
| Tool of an agent | d66, 4 | action with name and value |
| Prompt injection | d66, 5 | order hides in read text |
| Three dangerous rights | d66, 8 | strangers, secret, public, all together |
| Split the job | d66, 11 | no job has all three |
| Approval | d66, 14 | person says yes before public |
| MCP, tool server | d66, 16 | common plug for the tools |
| Identity of its own | d66, 17 | small rights, ends after hour |

### Platform engineering

| Concept | Lesson, step | The viewer knows then |
|---|---|---|
| Cost of a rented computer | d67, 2 | costs money, busy or asleep |
| Platform team | d67, 7 | makes ready tools for teams |
| Golden path | d67, 8 | easy way is good way |
| Template repository | d67, 9 | new service copies its files |
| Catalog, Backstage | d67, 14 | page: each service, its owner |
| Team label | d67, 15 | each Pod says its team |
| Cost of a request | d67, 20 | reserved part costs, also asleep |
| Showback | d67, 22 | each team sees its cost |
| Idle cost | d67, 23 | part that nobody has reserved |
| Tag in a cloud | d67, 24 | note on a rented thing |
| Off first, then delete | d67, 25 | way back for forgotten machines |
