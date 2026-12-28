# DevOps, from zero: the redesign

Status: draft of 2026-12-23. The owner chose the look of the objects (A). The rest waits for the owner. Nothing is built.

## What the owner asked for

- The site looks and works like AI Engineer from zero, JVM Workbench and Systems from zero.
- A new section with concept videos, like `/concepts/` on AI Engineer from zero.
- A check of the list of concepts and the structure.
- The Manim videos stay as a backup, and a control in the Style menu switches to them.
- The objects in the videos are rounded, with even thickness and padding.
- Styling of the full site first. Then one sample: a page that is redone completely, with its video, voice and score.

Not asked, so not in this work: a new subject for the course, a new host, a sign-in.

## What exists now

| Fact | Value |
|---|---|
| Lessons | 68, in 20 parts and 7 sections |
| Videos | 69 Manim videos, 2560 by 1440, about 5 minutes each, 6 hours in total, 976 MB |
| Page | One file of 8.4 MB that loads on each visit |
| Style control | Light or dark only |
| Lesson diagram with steps, Listen track, concept videos | None |
| Lessons that use a kitchen or a restaurant as the picture (5 or more words) | 22 |
| Titles longer than 40 characters | 31 |
| Deploy | A push to `main` goes live by GitHub Actions |

## The order of the work

| Step | Result | Skills | Owner |
|---|---|---|---|
| 1. Style of the full site | Each page in the Origin look, with the present text | `learning-site`, `origin-design-system` | looks at a preview address, then says live or not |
| 2. The story of the sample | A storyboard for d38 | `concept-video`, `asd-ste100` | says yes to the story |
| 3. The sample page | d38 written again: text, figures, lab, lesson diagram, voice | `lesson-writer`, `origin-design-system`, `iso-objects`, `venkat-voice`, `asd-ste100`, `my-clone-voices` | - |
| 4. The sample video | Voice, score, captions, poster, on the page and on `/concepts/` | `concept-video`, `my-clone-voices` | looks at the page and the video |
| 5. The list of stories | One story for each concept video, and the cast | `concept-video`, a fresh reader | says yes to the list |
| 6. The rest | Lessons and videos in batches, one deploy after each finished video | `superpowers:writing-plans`, then parallel subagents | looks at each batch |

`superpowers:brainstorming` leads to this document. `superpowers:verification-before-completion` and the ledger of
`learning-site` close each step: a piece is open until there is a proof.

## Step 1 in detail

- Branch `redo/format-2`. `main` stays live until the owner says yes.
- Use the shared site engine of `learning-site` (the one of JVM Workbench). An adapter reads `content/p0.json` to
  `p19.json` and makes the records that the engine reads. The text does not change in this step.
- Each lesson keeps its id (`#d38`), and the saved progress (`dfz-progress-v1`) moves to the new site on the first visit.
- Pages: home with a key diagram, roadmap, lessons, `Concept videos`, `Lesson videos`, cheat sheets (one for each part,
  from the 918 commands), glossary, library, lab files, about.
- Style menu: theme, accent, paper, fonts, sizes, weights, code theme. Audio and video: `Video style` (Concept or Manim),
  `Background score`, `Score level`.
- Video rule: a lesson with a concept video shows it. With `Manim`, it shows the old one. A lesson with no concept video
  always shows its Manim video. No Manim file is changed or deleted.
- The Review page and its 349 cards go away, because the owner decided "no review cards" for these sites. The lesson
  check, the part quiz and the 201 interview questions stay.
- "Day 38" becomes "Lesson 38", because the owner wants no calendar words.

## The rounded objects

Three sessions made a rounded library on the same day. `rounded-looks.png` shows the same ten objects in each one.

| | A: AI Engineer | B: JVM Workbench | C: Systems |
|---|---|---|---|
| Rooms | rounded floor, but the free wall ends are sharp | all corners rounded, thick even rim | all corners rounded, even rim, no dark line |
| Buildings and vehicles | the most detail | rounded and simple | flat roofs that are not finished |
| People | real hands and arms, collars | old arms | old arms |
| State | a draft, five people still have old arms | complete, packed as plugin 1.7.0 | only in its own project |

**Decision of the owner (2026-12-23): A, the style of the AI Engineer session,** for the rooms, buildings, vehicles and people.
Do not draw a fourth library.

- A is still a draft in a temporary folder of that session. Step 2 starts from its released version, or from a copy of the
  draft in this repository if the release is not there yet.
- Two things in A are not finished: the free wall ends of the rooms are sharp, and five people have old arms. Fix them for
  each object that the sample uses: one corner radius, one wall thickness, one rim.
- Give each fix back to the plugin `concept-video` and the store `iso-objects`, so that the four sites have one library.

## Approaches

| Approach | For | Against |
|---|---|---|
| 1. The shared engine with an adapter (chosen) | The same pages, menu, player and checks as the other three sites. A fix in one goes to all | The adapter is new code |
| 2. New colours on the present page | Fast | No lesson diagram, playlist, roadmap or Style menu. Each must be made by hand. The page stays at 8.4 MB |
| 3. A copy of AI Engineer from zero | The nearest to the model | Its pipeline is made for its own record and its own 10 GB of media. More to change than in 1 |

## The structure of the course

The order is good: from the command line to a cluster and then to its operation. Four changes make it better.

1. **Split three lessons that hold two subjects**, and add three subjects that are almost absent. 68 lessons become 74.
2. **Move Dynatrace** (d61, d62) from "Operate at scale" to "Observability", after OpenTelemetry. It is about the same signals.
3. **Shorter titles.** 31 titles are longer than 40 characters. The title names one idea.
4. **Fewer kitchens.** The restaurant is the picture in 22 lessons, so it no longer helps the memory. Each family of
   lessons gets its own place and person.

| New id | Title | Place | Why | The mechanism |
|---|---|---|---|---|
| rel-01 | Release without downtime | After Deployments and rollouts | Split from d23 and d40. Blue/green, canary and feature flags get 5, 5 and 3 mentions in d23 today | Send a small share of users to the new version, watch, then decide. |
| sto-01 | Keep data in Kubernetes | After the lesson on the front door | Split from d44, which holds two subjects | A claim asks for storage, and the disk outlives the Pod that uses it. |
| sca-01 | Requests, limits and autoscaling | After Health checks | Split from d43, which holds two subjects | The scheduler plans with what you reserve, not with what you use. |
| dbm-01 | Change a database without downtime | After Release without downtime | Almost absent: 6 mentions in 68 lessons | Add the new shape, run both, then remove the old one. |
| bak-01 | Backups and disaster recovery | In Operate at scale | Recovery targets (RTO, RPO) show 2 times in 68 lessons | A backup counts only after a restore that worked. |
| inc-01 | Handle an incident | After Alerting | Today one part of d49, with no practice | Stop the harm first, then look for the cause. |

## The concept videos: 48

A lesson gets a concept video when its main idea is a mechanism, the idea has a place or a path, and a story explains it
better than output alone. 42 of the 68 lessons pass, and the 6 new ones pass. With four videos at most for one person, the
cast has 12 people.

| Lesson | Title now | The mechanism |
|---|---|---|
| d01 | The DevOps map | Small changes find their mistakes early, so each step on the road checks one thing. |
| d03 | The shell and the file system | The shell rewrites your line first, and only then starts the program. |
| d05 | Pipes, redirection and text tools | Each program reads one stream and writes another, so small programs join into one. |
| d06 | Users, permissions, processes and services | Linux compares who you are with the marks on a file, then says yes or no. |
| d07 | Environment, packages, SSH and shell scripts | The secret key never travels. Only a proof made with it does. |
| d08 | How Git works: snapshots, commits and undo | A commit is a full snapshot, and a branch is only a name that points at one. |
| d09 | Branches, merging, rebasing and remotes | A merge joins two histories. A rebase writes your commits again, with new ids. |
| d10 | How computers find each other: IP, ports and DNS | A name becomes an address, and a port picks the program at that address. |
| d11 | HTTP, TLS, proxies and load balancers | A certificate proves who answers before the two sides agree on a key. |
| d12 | The cloud: regions, core services, IAM and cost | A subnet is public only because its route table has a way out. |
| d13 | Hands-on AWS 1: your account, IAM and the AWS CLI | Each AWS call is checked against rules, and no rule means no. |
| d17 | Containers: your first docker run | A container is a normal process with a limited view, not a small computer. |
| d18 | Images, layers and registries | An image is a stack of read-only layers, and a container adds one thin layer on top. |
| d19 | Dockerfiles: package your own app | A changed step makes each later step run again, so order decides the speed. |
| d20 | Volumes and networks | Data lives as long as the place that holds it, so keep it outside the container. |
| d23 | Pull requests, code review and CI/CD ideas | Two changes that pass alone can fail together, so test the merged result. |
| d24 | GitHub Actions: your first workflow | An event starts a fresh machine that knows nothing except your file. |
| d28 | What a build tool does, and how Gradle thinks | The tool works back from the goal and skips each task whose inputs did not change. |
| d29 | Dependencies and multi-project builds | You ask for one library and get its whole family, and one version of each must win. |
| d31 | Infrastructure as Code and your first Terraform | You write the end state, and the tool works out the difference. |
| d33 | State: Terraform's memory | The state file is the only link between your code and the real things. |
| d35 | Terraform on a real cloud, and in CI | The pipeline shows a short-lived pass, so no key is stored. |
| d36 | Ansible from zero: inventory, modules and your first playbook | A task names a result, so a second run changes nothing. |
| d38 | Why Kubernetes, and how a cluster works | A loop compares what you asked for with what runs, and fixes the difference. |
| d39 | Pods, kubectl and YAML | Containers in one Pod share an address and live and die together. |
| d40 | Deployments and rollouts | New copies must be ready before old copies go. |
| d41 | Services and cluster networking | A Service keeps one address while the Pods behind it change. |
| d43 | Health checks, resources and scaling | Running is not the same as able to work, so ask the app. |
| d44 | Traffic and storage: Gateway API, Ingress and volumes | One entrance reads the address of each request and picks the service. |
| d47 | GitOps with Argo CD | The cluster pulls its state from Git, so Git is the only place to change it. |
| d48 | GitOps in practice: environments, promotion and image updates | Build one time, then move the same tested image from place to place. |
| d49 | Observability foundations: signals, SLOs and alerts | An objective gives you a budget of failure, and the speed of spending is the alarm. |
| d50 | Prometheus: architecture and the data model | Prometheus visits each target, and each new label value makes a new series. |
| d52 | Alerting and Prometheus on Kubernetes | A rule must stay true for a time before it wakes a person. |
| d55 | Centralized logging and the Elastic stack | Search reads an index of words, not your lines. |
| d57 | Distributed tracing with OpenTelemetry | One id travels with the request, so each part of the trip can be joined. |
| d58 | Why a service mesh: proxies, sidecars and Envoy | A proxy beside each app handles the network, so the app does not. |
| d59 | Istio: traffic management, mTLS and ambient mode | Both sides show an identity before one byte of the request passes. |
| d63 | The software supply chain | A tag can move and a digest cannot, so check what you run. |
| d64 | Secrets, access and policy as code | A guard at the API reads each request before the cluster stores it. |
| d66 | AI agents that run tools: MCP, CI and guardrails | The model asks and your code acts, so the keys set the limit. |
| d67 | Platform engineering and FinOps | A paved path makes the safe way the easy way. |

No concept video (26). These keep their Manim video.

| Lesson | Title now | Why not |
|---|---|---|
| d02 | Set up your laptop | set-up |
| d04 | Reading and searching text: cat, less, grep and find | use of a tool |
| d14 | Hands-on AWS 2: a server of your own with EC2, VPC and CloudWatch | build |
| d15 | Python for ops scripts: files, JSON, arguments and exit codes | use of a tool |
| d16 | Python and APIs: HTTP, AWS with boto3, and testing your scripts | use of a tool |
| d21 | Docker Compose | use of a tool |
| d22 | Production-ready images | practice of d18 and d19 |
| d25 | A real CI pipeline: test, lint, cache, matrix | build |
| d26 | Workflow logic: expressions, outputs and reusable workflows | use of a tool |
| d27 | Ship it: build and push images safely | build; its idea is in d35 and d63 |
| d30 | Fast builds, CI and containers for JVM apps | same mechanism as d19 |
| d32 | The Terraform language: variables, types and loops | language |
| d34 | Modules and environments | use of a tool |
| d37 | Ansible in practice: variables, templates, roles and Vault | use of a tool |
| d42 | ConfigMaps and Secrets | one rule; fits in the text |
| d45 | Packaging with Helm and Kustomize | compares two tools |
| d46 | Troubleshooting Kubernetes | practice |
| d51 | PromQL from zero | query language |
| d53 | Grafana dashboards | use of a tool |
| d54 | Grafana beyond dashboards: alerting, Loki and the LGTM stack | use of a tool |
| d56 | Running EFK on Kubernetes | build |
| d60 | Linkerd, Cilium and choosing a mesh (or none) | a choice, best as a table |
| d61 | Dynatrace: one platform for every signal | one vendor |
| d62 | Dynatrace in practice: Kubernetes, Grail and DQL | one vendor |
| d65 | AI assistants for DevOps work: write, review, verify | practice |
| d68 | Your capstone, and what to learn next | capstone |

## The sample: d38, Why Kubernetes

Why this one: its idea is the centre of the Kubernetes part, it needs rooms and people (so it tests the new objects), and the
real thing runs on a laptop.

The story, as built: Grace answers the calls in a control room for ambulances. Three ambulances must be ready at each hour of
the night. She calls the stations one time in the evening, and one ambulance breaks down at three. The next evening she writes
the result on a board, and a planner compares the plan and the count all night. (The first idea was a hospital ward with nurses.
It changed because an ambulance can be replaced by a new one, and a nurse cannot.)

| Kubernetes | Ambulance service |
|---|---|
| Desired state, actual state | The plan and the count on the board |
| API server with etcd | The board: all of them read it and write on it |
| Controller | The planner, who compares the two numbers |
| Scheduler | The dispatcher, who picks a station with a free place |
| Node, kubelet, image | A station, its officer, and the kit list |
| Pod | An ambulance |

Where it stops: a garage repairs a broken ambulance. Kubernetes throws a broken copy away and starts a new one.

Needs: `kind` (`brew install kind`) for the real output, and the Python module `markdown` for the site builder.

## What would make this a failure

- A fourth look for the objects, or two looks in one video.
- A lost link, lost progress of a reader, or a lost Manim video.
- A video that is nice to look at, after which a person can not say the idea back.
- A number or an output that nobody ran.

## Calls of the builder, open for correction

d38 as the sample; the adapter; the Review page and its cards go away; Dynatrace moves; the 6 new lessons come after the sample.
