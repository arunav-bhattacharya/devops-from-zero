# Concepts: which lesson builds up what

In the order of the course. This file is made by `redo/tools/concepts.py`; `concepts.py <id>` shows what a reader knows before a lesson. A lesson that is not written yet shows the words of its plan.

| Concept | Lesson | In one sentence |
|---|---|---|
| DevOps | d01 | A way of work in which one team builds the software and also runs it. |
| Production | d01 | The live system that the customers use. |
| Release | d01 | A set of changes that goes to the customers together. |
| Pipeline | d01 | Fixed steps that a machine does in the same order for each change. |
| Continuous integration (CI) | d01 | Each person adds small changes to the shared code each day, and a machine builds and tests each one. |
| Continuous delivery (CD) | d01 | Each change that passes is ready for the customers at any time. |
| Deployment | d01 | The step that puts a new version into production. |
| Change lead time | d01 | The time from the saved change until it is live. It is one of the five DORA numbers. |
| Terminal | d02 | The window in which you type. It shows text. |
| Shell | d02 | The program in the terminal. It reads your line, finds the tool and starts it. |
| PATH | d02 | The list of folders in which the shell looks for a tool, in this order. |
| Package manager | d02 | A tool that installs, updates and removes other tools. On a Mac, Homebrew is the usual one. |
| Container | d02 | A program, packed with all that it needs, that runs apart from the other programs. |
| Virtual environment | d02 | A folder with the Python packages of one project. |
| Repository | d02 | A folder with a history. Git keeps this history. |
| Remote | d02 | The saved address of a second copy of a repository, for example on GitHub. Its usual name is `origin`. |
| Argument | d03 | A piece of the line after the command. The program gets it as text. |
| Option | d03 | An argument that begins with a dash and changes how the program works. |
| Working directory | d03 | The folder where you stand. Short paths begin here. |
| Hidden file | d03 | A file whose name begins with a dot. `ls` and the star leave it out. |
| Wildcard | d03 | A sign such as `*` or `?`. The shell writes the names that fit in its place. |
| Log | d04 | A text file where a program writes one line for each event. |
| Log level | d04 | A word in the line that says how serious the event is for the program, for example INFO or WARN. |
| grep | d04 | A tool that prints each line with your text. |
| Pattern | d04 | The text or the shape that you search for. |
| Regular expression | d04 | A pattern that describes a shape, for example one or more digits. |
| Context | d04 | The lines before and after a result. |
| find | d04 | A tool that looks through folders and shows the files that fit, by name, age or size. |
| Log rotation | d04 | The log gets a new name when it is old or large, and an empty file starts. |
| Output | d05 | The result that a program writes. It goes to the screen, if you give it no other place. |
| Pipe | d05 | The sign `/`. It gives the output of one tool to the next one. |
| Filter | d05 | A tool that reads lines and writes lines, for example `sort`. |
| Field | d05 | One part of a line. For awk, spaces stand between the fields. |
| Redirection | d05 | The signs `>`, `>>` and `2>`. They send an output into a file. |
| Error output | d05 | The second way out of a program, for messages. It has the number 2, and it does not go through a pipe. |
| JSON | d05 | A form of text for data, where each value has a name. |
| jq | d05 | A tool that takes values out of JSON by their names. |
| User | d06 | An account with a name and a number. A person or a program can have one. |
| root | d06 | The user with the number 0. Linux checks almost no permission for it. |
| sudo | d06 | A command that runs one other command as root, or as a different user. |
| Owner and group | d06 | The user to whom a file belongs, and one set of users with rights of their own. |
| Permission | d06 | The right to read, to write or to run a file. |
| Process | d06 | A program that runs. It has a number and a user. |
| Service | d06 | A program that the server starts. A file says what runs, and with which user. |
| systemd | d06 | The first process on most Linux servers. It starts the services and keeps their log. |
| Environment variable | d07 | A setting with a name and a value. A program gets a copy from the program that starts it. |
| Script | d07 | A text file with commands. Its first line names the program that reads it. |
| cron | d07 | A program that starts jobs at fixed times. The timetable of a user is the crontab. |
| Exit code | d07 | The number that a program gives back at its end. 0 is good, and each other number is an error. |
| Strict mode | d07 | The line `set -euo pipefail`. A Bash script then stops at an error. |
| SSH key | d07 | Two files that belong together: the private part signs, and the public part checks. |
| Restore | d07 | To read a backup and make a database from it again. |
| Working folder | d08 | The files that you open and change. The documentation says "working tree". |
| Staging area | d08 | The place where you prepare the next commit with `git add`. Its other name is "index". |
| Commit | d08 | The full state of all its files at one moment, with an id, a parent, a name, a time and a message. |
| Branch | d08 | A name that points at one commit. It moves with each new commit. |
| HEAD | d08 | The sign for where you are now. Usually it points at a branch. |
| Reflog | d08 | The list of all places where HEAD was, only on this laptop. |
| Reset and revert | d08 | A reset moves the branch to another commit. A revert makes a new commit that does the opposite of an old one. |
| Fetch | d09 | Get the new commits from the remote. Your own branches and files do not change. |
| Merge | d09 | Join two branches. Git compares each side with their last common commit, the merge base. |
| Conflict | d09 | Both sides changed the same place in different ways, so Git stops and a person decides. |
| Fast-forward | d09 | A merge that only moves the name of the branch forward, and makes no commit. |
| Rebase | d09 | Write your commits again on top of a different commit. They get new numbers. |
| Lease | d09 | The condition of a push with force: only if the branch at origin is as your last fetch saw it. |
| Server | d10 | A computer that waits for questions and answers them. The program that does this has the same name. |
| IP address | d10 | The number of a machine on a network, for example 203.0.113.80. |
| DNS | d10 | The address book of the internet. It gives you an address for a name. |
| Record | d10 | One line at the name server: a name, a time to live, a type and the answer. |
| Resolver | d10 | A helper in your network. It asks the name servers for you, and keeps the answers. |
| Cache | d10 | A store of answers, so that nobody must ask again. |
| Time to live | d10 | The number of seconds that a resolver can keep an answer. Its short name is TTL. |
| Port | d10 | A number from 0 to 65535 that leads to one program on a machine. |
| HTTP | d11 | The rules for the messages between a browser and a web server. The messages are text. |
| Status code | d11 | The number at the start of each answer, such as 200 or 502. |
| TLS | d11 | The rules for an encrypted connection that also proves the name of the server. HTTP with TLS is HTTPS. |
| Certificate | d11 | A small signed file with a name, two dates and a public key. |
| Private key | d11 | The secret partner of the public key. It stays on the server. |
| Certificate authority | d11 | An office that checks who controls a name and then signs the certificate. |
| Reverse proxy | d11 | A server in front of your apps. It takes each request and gives it to one of them. |
| Load balancer | d11 | A server that shares the requests between copies of an app. |
| Region | d12 | A part of the world where a provider has data centres, for example Frankfurt. |
| Zone | d12 | One or more data centres in a region, with their own power and their own cables. The full name in AWS is Availability Zone. |
| VPC | d12 | Your private network in the cloud, with a block of addresses that you choose. |
| Subnet | d12 | A small block of the addresses of a network. In AWS, it stands in one zone. |
| Route | d12 | A line in a table that says where a message to an address goes. |
| NAT gateway | d12 | A way out for private servers. Nobody outside can start a connection through it. |
| Security group | d12 | A list of those who may send a request to a server. All others stay out. |
| Policy | d12 | A file with rights: which action, on which thing. |
| Access key | d13 | An ID and a secret for programs. It has no end, until somebody deletes it. |
| Root user | d13 | The first user of an account, with its email address. It can do all things, so you keep it for rare work. |
| MFA | d13 | A second proof after the password, for example a passkey on your laptop or a code on your phone. |
| Profile | d13 | A set of settings for the command line with a name: which user or role, and which region. |
| Bucket | d13 | A store for files in AWS, with a name. A new one is closed for the internet. |
| Signed link | d13 | An address with an end time and a signature. It opens one file, for each person who has it. |
| Role | d13 | A name with rights, and with no password and no stored key. Who takes it gets short keys. |
| Trust policy | d13 | The part of a role that says who may take it. |
| Instance | d14 | A rented server in AWS. You pay for each second that it runs. |
| AMI | d14 | Amazon Machine Image: a finished disk with a system on it. A new server starts with a copy. |
| SSM agent | d14 | A small program on the server. It calls AWS from the inside, and keeps the connection open. |
| Session Manager | d14 | The service that checks who you are and connects you with the agent of a server. |
| User data | d14 | A script that a new server runs one time, on its first start, as root. |
| Instance role | d14 | The rights of a server. Programs on it get short keys, and no key is on the disk. |
| Alarm | d14 | A rule about one number. When the number is too high, for example for ten minutes, it sends a message. |
| Exception | d15 | An error in Python, with a name. It stops the script when no line catches it. |
| Traceback | d15 | The text that Python writes for an exception: the lines that led to it, and its name. |
| Standard output | d15 | The way out for the result of a program. A pipe and the sign `>` take this one. |
| Standard error | d15 | The way out for messages to people. It does not go through a pipe. |
| API | d16 | The door of a service for programs. A program sends a request to an address and gets data. |
| Page | d16 | One piece of a long list. Each page needs a request of its own. |
| Header | d16 | A line with a name and a value on a request or on an answer. It stands beside the data. |
| Token | d16 | A secret text that says who the program is. It works like a key. |
| Time limit | d16 | The longest time that a program waits for an answer. In code, its name is `timeout`. |
| Retry | d16 | A new try after a failure that can go away, with a wait before it. |
| Mock | d16 | A stand-in for a real service in a test. It gives answers that you wrote before. |
| Image | d17 | A packed copy of all files that a program needs. It does not change. |
| Tag | d17 | The part of the image name after the colon, for example 3.14-slim. |
| Registry | d17 | A store for images. If the image name shows no registry, Docker asks Docker Hub. |
| Docker Engine | d17 | The program in the background that gets images and starts containers. |
| Kernel | d17 | The core of an operating system. It starts processes and gives them memory. |
| Exit code of a container | d17 | The number that its first program gives back at its end. 0 means good. |
| Layer | d18 | The files that one step of the build added, changed or deleted. It does not change after the build. |
| Base image | d18 | The finished image in the line FROM. Your own layers lie on top of it. |
| latest | d18 | The tag that Docker uses when you give no tag. It does not mean the newest image. |
| Manifest | d18 | The list of the layers and settings of one image. |
| Digest | d18 | A number that is calculated from the content. The digest of an image is the SHA-256 of its manifest. |
| Dockerfile | d19 | A text file with the steps that make an image. |
| Build context | d19 | The folder that you give to `docker build`. `COPY` can take files only from it. |
| Build cache | d19 | The stored results of earlier steps. Docker uses them when nothing is new. |
| Library | d19 | Finished code of other people that your app uses. |
| .dockerignore | d19 | A file with the names that stay out of the build context. |
| Writable layer | d20 | The thin layer on top of the image, for the files that one container writes. It goes away with the container. |
| Volume | d20 | Storage that Docker keeps outside of all containers. It stays when a container goes. |
| Mount | d20 | The connection between a storage outside and a folder in a container. |
| Bind mount | d20 | A mount of a folder of your own computer. |
| Anonymous volume | d20 | A volume with no name of yours. Docker gives it a random name of 64 characters. |
| Container network | d20 | A private network that Docker makes. Containers on it can talk to each other. |
| Name of a container | d20 | The name from `--name`. In a network that you make, it is also the address. |
| Compose file | d21 | The file `compose.yaml`. It says which containers and volumes an app needs. |
| Project | d21 | All things that Compose makes from one file. They have the same name in front. |
| depends_on | d21 | The start order: which service must be there before this one starts. |
| Health check | d21 | A small command that Docker repeats in a container, to know if the program in it is ready. |
| Restart policy | d21 | The rule that tells Docker when to start a container again after its program ended. |
| Whiteout | d22 | A mark in a layer that hides a file of a lower layer. |
| Secret mount | d22 | A file that Docker lends to one step of the build. No layer keeps it. |
| Build stage | d22 | A part of a Dockerfile that starts with its own `FROM`. Only the last one becomes the image. |
| CVE | d22 | The public number of one known fault, for example CVE-2025-27516. |
| Scan | d22 | A comparison of the parts of an image with a list of known faults. |
| Platform | d22 | The system and the processor that an image fits, for example linux/amd64. |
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
| Condition | d26 | A question in front of a step or a job. If the answer is no, GitHub skips it. |
| Status function | d26 | A question about what happened before: success, failure, cancelled or always. |
| Input | d26 | A value that a person or another workflow gives for one run. |
| Expression | d26 | A small formula between ${{ and }}. GitHub puts its result into the text. |
| Step output | d26 | A value that a step writes into the file GITHUB_OUTPUT for others. |
| Job output | d26 | A value that a job gives to the jobs that need it. |
| Composite action | d26 | Some steps in one file, used as one step. |
| Reusable workflow | d26 | A full workflow that a job of another workflow calls. |
| Version tag | d27 | A name that the owner puts on a commit. The owner can move it. |
| Commit id | d27 | Forty signs that Git makes from the content of a commit. It is also called SHA. |
| Lockfile | d27 | A file with the commit id of each action that your workflows use. |
| Secret | d27 | A value in the safe of GitHub, which a workflow gets by its name. |
| GITHUB_TOKEN | d27 | A key that GitHub makes for one job. It ends with the job. |
| Least privilege | d27 | A key gets only the rights that its work needs. |
| Environment | d27 | A gate in front of a job, with its own rules and secrets. |
| Compile | d28 | To translate the code that people write into a form that Java can run. |
| Build tool | d28 | A program that gets the libraries, compiles, tests and packs an app with one command. |
| Wrapper | d28 | Four files in a project that name one Gradle version, get it and start it. |
| Build script | d28 | The file `build.gradle` or `build.gradle.kts`. It describes one project for Gradle. |
| Plugin | d28 | A package that brings new tasks and settings into a build. |
| Task | d28 | One piece of work with a name, with input files and output files. |
| Task graph | d28 | The plan of all tasks for your command, in the order in which they need each other. |
| Up to date | d28 | The inputs and the outputs of a task are the same as in the last build, so Gradle skips it. |
| Dependency | d29 | A library that your code needs. |
| Coordinates | d29 | The three names of a library: group, name and version. |
| Transitive dependency | d29 | A library that comes because a different library needs it. |
| Version conflict | d29 | Two requests for the same library, with different versions. |
| Classpath | d29 | The list of jar files that the compiler or the app can use. |
| Version catalog | d29 | The file `gradle/libs.versions.toml`, with the names and versions of all libraries of a build. |
| Heap | d30 | The memory where Java keeps the data of the app. |
| Garbage collection | d30 | The work of Java that removes data that nobody needs any more. |
| Memory limit | d30 | The most memory that a container can use. |
| Exit code 137 | d30 | 128 and 9: the signal 9 stopped the program from outside. |
| OOMKilled | d30 | Out of memory, killed: Linux stopped the container at its limit. |
| MaxRAMPercentage | d30 | The option that gives the heap a part of the memory limit. |
| JRE | d30 | The part of Java that runs programs. The JDK also has the compiler. |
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
| Module | d34 | A folder with Terraform files that another folder can use. |
| Root module | d34 | The folder where you type `terraform`. It has the state. |
| Module call | d34 | A `module` block: the way to the module, and the values for its inputs. |
| Source | d34 | The place of a module: a folder, a Git address, or a name in the registry. |
| Workspace | d34 | A second state for the same folder, with a name of its own. |
| terraform test | d34 | Runs a module with chosen inputs, and checks what must be true. |
| Mock provider | d34 | A stand-in for a provider in a test. It builds nothing, and it invents values such as ids. |
| Block public access | d35 | Four switches in front of a bucket. With all four on, no rule can open it for everybody. |
| Credentials | d35 | The proof of who you are, for example short keys after a sign-in. |
| Remote state | d35 | The state in one place that all computers of the team use. |
| OIDC | d35 | A way to sign in with a signed pass from another system, and with no stored key. |
| Security scan | d35 | A program that reads your files and searches for known dangers. |
| Control node | d36 | The computer that runs Ansible, for example your laptop. |
| Inventory | d36 | The file with the names of your servers and their groups. |
| Ad-hoc command | d36 | One command to many servers that you do not save in a file. |
| Idempotent | d36 | Two runs have the same result as one run. The second run changes nothing. |
| Playbook | d36 | A YAML file with tasks for a group of servers. Each task is one state. |
| Handler | d36 | A task that runs at the end, and only when another task changed something. |
| Check mode | d36 | A run that shows what Ansible wants to change, and changes nothing. |
| group_vars and host_vars | d37 | Two folders with values: one file for each group, and one file for each server. |
| Precedence | d37 | The order of strength. It says which value wins when one name has two values. |
| Template | d37 | A file with empty fields that Ansible fills for each server. |
| Fact | d37 | A value that comes from the server itself, for example its name or its system. |
| Ansible Vault | d37 | The part of Ansible that encrypts a value or a file with a password. |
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
| EndpointSlice | d41 | The list of the addresses of all Pods that fit, each one with the mark ready or not ready. |
| ClusterIP | d41 | The fixed address of a Service. It works only in the cluster, and no program listens there. It is also the name of the normal type. |
| kube-proxy | d41 | A helper on each node. It writes the rules that send a call from the ClusterIP to a Pod. |
| Cluster DNS | d41 | The DNS server in the cluster, normally CoreDNS. It makes the ClusterIP from the name of a Service. |
| targetPort | d41 | The port on which the app in the Pod listens. The port of the Service itself is `port`. |
| NetworkPolicy | d41 | A list of the allowed callers for a group of Pods. |
| ConfigMap | d42 | An object with a list of names and texts, for settings that are not secret. |
| envFrom | d42 | A field of a container. It makes one variable from each entry of a list. |
| Mounted file | d42 | A file in the container that comes from outside, here from a ConfigMap. The kubelet changes it when the list changes. |
| Rollout restart | d42 | A command that makes new copies of an app, one after the other, with the same version. |
| Base64 | d42 | A way to write each content with simple signs. It has no key, and each person can turn it back. |
| Encryption at rest | d42 | Kubernetes locks a Secret before it writes it to the disk of the cluster. |
| Request | d43 | The part of a server that is kept free for one copy. The scheduler and the autoscaler read it. |
| Liveness check | d43 | A question of the kubelet: are you stuck? After some failures, the container starts again. |
| Startup check | d43 | A check for a slow start. The other two checks wait for its first yes. |
| Autoscaler (HPA) | d43 | An object that changes the number of copies, from their measured use and their request. |
| Disruption budget | d43 | A rule for planned work on servers: so many copies must stay ready. |
| Gateway API | d44 | *planned* |
| Gateway | d44 | *planned* |
| HTTPRoute | d44 | *planned* |
| TLS at the Gateway | d44 | *planned* |
| weight | d44 | *planned* |
| PersistentVolumeClaim | d44 | *planned* |
| StorageClass | d44 | *planned* |
| chart | d45 | *planned* |
| values | d45 | *planned* |
| helm template | d45 | *planned* |
| rollback | d45 | *planned* |
| base | d45 | *planned* |
| overlay | d45 | *planned* |
| patch | d45 | *planned* |
| state of a Pod | d46 | *planned* |
| events | d46 | *planned* |
| last state and exit code | d46 | *planned* |
| the log before the last start | d46 | *planned* |
| ImagePullBackOff | d46 | *planned* |
| CreateContainerConfigError | d46 | *planned* |
| empty list of a Service | d46 | *planned* |
| debug container | d46 | *planned* |
| Forbidden (RBAC) | d46 | *planned* |
| cordon | d78 | *planned* |
| drain | d78 | *planned* |
| eviction | d78 | *planned* |
| spread rule | d78 | *planned* |
| API version | d78 | *planned* |
| version skew | d78 | *planned* |
| the files (manifests) | d47 | *planned* |
| GitOps | d47 | *planned* |
| Argo CD | d47 | *planned* |
| Application | d47 | *planned* |
| Synced and Healthy | d47 | *planned* |
| sync | d47 | *planned* |
| self-heal | d47 | *planned* |
| prune | d47 | *planned* |
| git revert | d47 | *planned* |
| image tag | d48 | *planned* |
| ApplicationSet | d48 | *planned* |
| promotion | d48 | *planned* |
| pull request for production | d48 | *planned* |
| smoke test | d48 | *planned* |
| On call | d49 | One person gets the alarms for some days, also at night, and acts on them. |
| Symptom | d49 | What the customers feel: an error, a slow page or no answer. The thing behind it is a cause. |
| SLI | d49 | Service level indicator: the measured share of good requests. |
| SLO | d49 | Service level objective: the target for an SLI in a time, for example 99.9 percent in 30 days. |
| Error budget | d49 | The part that can fail: 100 percent minus the SLO. |
| Burn rate | d49 | How fast the budget goes: the failed share divided by the budget. With 1, it lasts exactly to the end of the time. |
| Ticket | d49 | A line in the list of work for the day. |
| Metric | d50 | A number with a name, for example `shop_orders_total`. |
| Target | d50 | One page with numbers that Prometheus visits. |
| Scrape | d50 | One visit of Prometheus to a target. |
| Exporter | d50 | A small helper that shows numbers for a program with no such page, for example for Linux. |
| Time series | d50 | One name with one set of labels, and all its values with their times. |
| Histogram | d50 | A metric that counts times or sizes in boxes with fixed limits. |
| Cardinality | d50 | The number of time series that a metric has. The values of all labels multiply. |
| Query | d51 | A question to Prometheus. It only reads. |
| PromQL | d51 | The language of these questions. |
| Window | d51 | All values of a time, for example `[5m]`: the last five minutes. |
| rate() | d51 | The growth of a counter for each second, also over a restart. |
| sum by | d51 | Adds rows, and keeps only the labels that you name. |
| Error share | d51 | Failed requests divided by all requests. |
| p95 | d51 | The time that 95 of 100 requests do not exceed. |
| Recording rule | d51 | A query that Prometheus runs again and again. It keeps the answer under a new name. |
| Alert rule | d52 | A query with a limit and a name. Each row of its answer is one alarm. |
| Pending and firing | d52 | Pending: the limit is broken, but the time of `for` is not over. Firing: the time is over, and the alarm goes out. |
| Rule test | d52 | A file with invented numbers, and the alarm that must come. The tool is `promtool test rules`. |
| Alertmanager | d52 | The program that decides who gets a message, when, and how often. |
| Route and receiver | d52 | The receiver is the place for messages. The route reads the labels, and chooses the receiver. |
| Grouping | d52 | Alarms with an equal label go out as one message. |
| Silence | d52 | A planned pause for an alarm, with an end, a name and a reason. |
| PrometheusRule | d52 | An object in Kubernetes that contains rules. The Prometheus Operator gives them to Prometheus. |
| Grafana | d53 | *planned* |
| data source | d53 | *planned* |
| panel | d53 | *planned* |
| unit | d53 | *planned* |
| threshold | d53 | *planned* |
| provisioning | d53 | *planned* |
| log line | d54 | *planned* |
| Loki | d54 | *planned* |
| label and stream | d54 | *planned* |
| Alloy | d54 | *planned* |
| LogQL | d54 | *planned* |
| Explore | d54 | *planned* |
| alert rule in Grafana | d54 | *planned* |
| contact point | d54 | *planned* |
| Container log | d55 | The lines that the program in a container writes. Docker keeps them until the container is deleted. |
| Structured log | d55 | A log where each line has names and values, usually as JSON. |
| Fluent Bit | d55 | A small collector. It takes log lines, makes fields and sends them to a store. |
| Elasticsearch | d55 | A store that makes a list of all words, so it finds lines quickly. |
| Document and index | d55 | A document is one line with its fields. An index is a named group of documents, here one for each day. |
| Keyword | d55 | A type for values that stay in one piece, such as an order number. You can group and count them. |
| Kibana and KQL | d55 | Kibana is the web page for Elasticsearch. KQL is its short search language: a field, a colon, a value. |
| DaemonSet | d56 | A rule of Kubernetes: one Pod on each node, also on a node that comes later. |
| Toleration | d56 | A permit in a Pod. With it, the Pod can run on a node that refuses normal Pods. |
| Kubernetes filter | d56 | The part of Fluent Bit that adds the Pod, the namespace and the node to a line. |
| Multiline | d56 | A rule that puts many lines together into one event, for example a Python error. |
| Watermark | d56 | A mark for the disk of Elasticsearch: 85, 90 and 95 percent. At the last one, the store takes no new line. |
| Lifecycle | d56 | A rule with an age and an action, for example: delete an index after seven days. |
| Index template | d56 | Settings and types that each new index with a certain name gets. |
| Retention | d56 | The number of days that you keep a log. |
| Trace | d57 | The way of one request through all programs, with the time of each step. |
| Span | d57 | One step in a trace: a name, a start, a length and a parent. |
| Trace ID | d57 | The random number that all spans of one request have. |
| traceparent | d57 | The header that takes the trace ID to the next service. |
| OpenTelemetry | d57 | An open standard with free tools. It makes traces, metrics and logs in the same form for all languages. |
| Collector | d57 | A program that takes the spans of all services, changes or drops some, and sends them on. |
| Sampling | d57 | Keep only a part of the traces, for example all slow ones and 10 percent of the others. |
| Proxy | d58 | A program between a caller and a service. It takes the request and makes the real call. |
| Listener | d58 | The address and the port where Envoy takes requests. |
| Cluster (in Envoy) | d58 | A list of copies of one service. It is not a cluster of Kubernetes. |
| Outlier detection | d58 | Envoy counts the failures of each copy, and takes a bad copy out of the list for a fixed time. |
| Service mesh | d58 | Many proxies beside the services, and one control plane that sends them their settings. |
| istiod | d59 | The main program of Istio. It adds the proxies, signs the certificates and sends the rules. |
| Service account | d59 | The identity of a program in Kubernetes. For Istio, it is the name of the program. |
| Workload certificate | d59 | A small file with the name of a program and the signature of istiod. It is good for 24 hours. |
| Mutual TLS | d59 | TLS in which the two sides show a certificate: the caller and the service. |
| Permissive and strict | d59 | Permissive takes calls with and without a certificate. Strict takes only calls with a certificate. |
| Authorization policy | d59 | The list that says which names may call a service, and with which methods and paths. |
| Principal | d59 | The word for the name of a caller in a policy, for example `cluster.local/ns/shop/sa/checkout`. |
| Canary | d59 | A new version that gets only a small share of the calls. |
| Linkerd | d60 | *planned* |
| Trust anchor | d60 | *planned* |
| Issuer certificate | d60 | *planned* |
| Cilium | d60 | *planned* |
| GAMMA route | d60 | *planned* |
| Latency of one hop | d60 | *planned* |
| Idle memory of a proxy | d60 | *planned* |
| OneAgent | d61 | One program on each server. It finds the running programs and sends their numbers, logs and requests. |
| ActiveGate | d61 | The door between your network and Dynatrace. It also asks things that have no agent, for example a database. |
| Grail | d61 | The store of Dynatrace for all signals. You ask it with DQL. |
| Smartscape | d61 | The map of all things and their links: who calls whom, and what runs where. |
| PurePath | d61 | The name of Dynatrace for a trace: the way of one request, with its times. |
| Dynatrace Intelligence | d61 | The engine that joins events and finds the probable cause. Its older name is Davis. |
| Problem | d61 | One card for one incident, with its events, the affected parts and the probable cause. |
| DQL | d62 | The Dynatrace Query Language: commands with a pipe between them. It reads data and never changes them. |
| Time range | d62 | The piece of time that a query looks at, from a start to an end. |
| Operator | d62 | A program in the cluster that installs a different tool and looks after it. |
| DynaKube | d62 | The file that tells the Dynatrace Operator what to collect from the cluster. |
| summarize | d62 | The command that makes one row from many records, for example a count. |
| null | d62 | No value. A field that a record does not have is null. |
| Release check | d62 | A question with a limit that runs before a release and can stop it. |
| group | d76 | *planned* |
| success rate | d76 | *planned* |
| blue-green | d76 | *planned* |
| feature flag | d76 | *planned* |
| migration | d75 | *planned* |
| column | d75 | *planned* |
| lock | d75 | *planned* |
| add, copy, change, remove | d75 | *planned* |
| write to both | d75 | *planned* |
| batch | d75 | *planned* |
| lock_timeout | d75 | *planned* |
| load | d77 | *planned* |
| virtual user | d77 | *planned* |
| arrival rate | d77 | *planned* |
| 95 percent line (p95) | d77 | *planned* |
| connection pool | d77 | *planned* |
| bottleneck | d77 | *planned* |
| backup | d74 | *planned* |
| restore: the way back | d74 | *planned* |
| how much may be lost (RPO) | d74 | *planned* |
| how long it may take (RTO) | d74 | *planned* |
| base copy | d74 | *planned* |
| the journal of the database (WAL) | d74 | *planned* |
| point in time | d74 | *planned* |
| restore test | d74 | *planned* |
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
| threat | d84 | *planned* |
| list of threats | d84 | *planned* |
| SQL injection | d84 | *planned* |
| code scan | d84 | *planned* |
| finding | d84 | *planned* |
| false alarm of a scan | d84 | *planned* |
| parameter: the value goes on its own way | d84 | *planned* |
| secret scan | d84 | *planned* |
| Software supply chain | d63 | All parts and tools that your app goes through on its way to the customer. |
| Hash | d63 | A fingerprint of a file. A different content gives a different hash. |
| SBOM | d63 | Software bill of materials: a file with the name and the version of each part. |
| Signature | d63 | A proof, made with a private key, that the owner of the key signed this content. |
| Admission check | d63 | A check at the entrance of a cluster. It says yes or no before a new object is stored. |
| History of Git | d64 | All old versions of all files. Each copy of the repository has it. |
| Rotate | d64 | End the old password and start a new one. |
| Secret store | d64 | One safe place for all passwords, with a list of who read which one. |
| RBAC | d64 | Role-based access control: a role lists what is permitted, and a role binding gives it to somebody. |
| Admission control | d64 | The last look at an object, before the cluster stores it. |
| Policy as code | d64 | A rule as a file in Git, which a tool applies to each new object. |
| Pod Security | d64 | A check of Kubernetes with three ready levels. The level `baseline` stops known ways from a Pod to its server. |
| Coding assistant | d65 | A program with an AI model that reads your files, writes code and can start commands. |
| Terraform plan | d65 | The list of changes that Terraform will make, before it makes them. |
| Check of the form | d65 | A check that reads the names and the types in a file, for example `terraform validate`. |
| Team rule | d65 | One fact of your team as code. It stops a change that breaks this fact. |
| Agent | d66 | A model in a loop: it asks for a tool, a program runs the tool, and the result goes back to the model. |
| Tool | d66 | One action with a name and a value, for example read an issue. The program runs it, not the model. |
| Host | d66 | The program around the model. It holds the list of tools and the sign-ins. |
| Prompt injection | d66 | An order that hides in the text that a model reads. |
| Approval | d66 | A stop before an action, until a person says yes. |
| MCP | d66 | The Model Context Protocol: one common way for agents to find and call the tools of a server. |
| Read-only identity | d66 | An account of its own for a program, with rights to look and no right to change. |
| model | d72 | *planned* |
| instruction of the app | d72 | *planned* |
| time to the first word | d72 | *planned* |
| cost of one answer | d72 | *planned* |
| test case | d72 | *planned* |
| quality in percent | d72 | *planned* |
| gate | d72 | *planned* |
| alarm storm | d69 | *planned* |
| group by time | d69 | *planned* |
| group by place | d69 | *planned* |
| group by likeness | d69 | *planned* |
| hidden alarm: in the wrong group | d69 | *planned* |
| split alarm: alone, but it belongs to a group | d69 | *planned* |
| anomaly | d71 | *planned* |
| fixed limit | d71 | *planned* |
| hour of the week | d71 | *planned* |
| median: the middle value | d71 | *planned* |
| spread | d71 | *planned* |
| band | d71 | *planned* |
| false alarm | d71 | *planned* |
| assistant | d70 | *planned* |
| read-only role | d70 | *planned* |
| evidence | d70 | *planned* |
| coverage: read and not read | d70 | *planned* |
| decision | d70 | *planned* |
| Platform team | d67 | *planned* |
| Golden path | d67 | *planned* |
| Catalog | d67 | *planned* |
| Team label | d67 | *planned* |
| Request of a Pod | d67 | *planned* |
| Showback | d67 | *planned* |
| Idle cost | d67 | *planned* |
| Final project | d68 | *planned* |
| Stage | d68 | *planned* |
| Acceptance check | d68 | *planned* |
| Game day | d68 | *planned* |
| Runbook | d68 | *planned* |
| Decision record | d68 | *planned* |
