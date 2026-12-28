# Orders: the notes for each lesson that is not written yet

Each helper reads `docs/stories/MAKE.md`, then only the part of its own lesson here. "After" names lessons that must be ready first, because this one takes over their lab, names or pictures.

**Downloads that the owner allowed on 27 December 2026** (free, no account): the programs helm, argocd, istioctl, linkerd, trivy, syft, cosign, yq, actionlint, kubeconform are installed. Images from Docker Hub, quay.io, ghcr.io, cr.l5d.io and registry.k8s.io, charts from the official pages of the tools, providers and modules from registry.terraform.io, packages from PyPI, Maven Central and Galaxy, `apt-get install` inside a container. Only what your lesson needs. Before a pull, look at the free space (`docker run --rm nginx:1.28 df -h /`): stop at less than 3 GB. After your last run, remove each image that you pulled and that no lesson "after" yours needs. Still not allowed: an account, a token, a sign-in, a paid call, a push to the internet.
**Terraform** runs as a container: `docker run --rm -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 <command>`; in the text and the film it is `terraform <command>`. Ansible: `uv tool run --from ansible-core ansible-playbook ...`.
**Kubernetes:** kind with `kindest/node:v1.37.0`, one node if the story permits it, at most 15 minutes under `turn.py kube 2`. Load images with `kind load`. Delete the cluster at the end of the script, also after a fault (`trap`).

| Lesson | After | Notes |
|---|---|---|
| d06 | d03, d05 | New lab `labs/sales-report/`. Users, owner, sudo and the wrong owner run in a container (ubuntu:24.04). systemd: try a container of ubuntu:24.04 with systemd installed (`--privileged`, `/sbin/init`); if it runs, show the real `systemctl` and `journalctl`. The film has the owner and the service; signals, disk and ports go to the page. `shell`: bash |
| d07 | d06 | New lab `labs/shop-backup/`. cron and SSH run in containers of ubuntu:24.04 (apt-get install cron openssh-server), so the short PATH of cron, the mail or the lost error, and the copy to a second server are real. A key pair is made in the container and never saved in the repository |
| d10 | | New lab `labs/shop-move/`: a real name server and a real resolver with a cache (for example nsd or bind9, and unbound, by apt-get in a container), an old and a new web server. Time to live 86400 first, 60 later. dig and nc from the Mac or from a container |
| d13 | d12 | No AWS account. The key of the story is the example key of the AWS documentation. moto (PyPI) can answer some calls; say it in the text. Everything about `aws login`, refused calls and bills comes from the documentation and goes to "To run". New lab only if it helps: `labs/practice-desk-access/` |
| d14 | d13 | As d13. The script of the first start (user data) can run in a container of ubuntu:24.04 and is measured. The open port with a simple password can be shown with two local containers; never scan or attack anything outside |
| d17 | d20 | Shop: Nailbox, lab `labs/nailbox/` stays as it is; new lab `labs/nailbox-first/` with the line `from datetime import UTC` (Python 3.11 or newer). The server is ubuntu:22.04 with its own Python 3.10 (apt-get). The laptop has 3.14: python:3.14-slim is allowed. The words server, process, container, image, port get one step each |
| d18 | d17 | Shop: Nailbox. New lab `labs/nailbox-price/`, registry:3.1.5 on a port of yours. The comparison is the sign on the office door (a tag); layers are shown on the real image. d19 follows and explains the build |
| d22 | d19, d21 | Shop: Nailbox. New lab `labs/nailbox-release/`: a private package index in a container and a test token, a secret mount, several stages, a normal user, trivy, syft, two architectures if the disk permits it. The token is an invented text that no scanner takes for a real one |
| d25 | d24 | Bookshop, lab of d24 goes on (new folder `labs/ci-pipeline/`). Run the same commands locally, check the files with actionlint, and count the time of each check. The run pages of GitHub: documentation, "To run" |
| d26 | d25 | New folder `labs/when-a-step-runs/`. actionlint; the rules of `if` from the documentation. A small Python model of the rule (success, failure, always) may show the order, and it says that it is a model. Comparison: three lamps in a stairwell |
| d27 | d26 | New folder `labs/publish-safely/`. A moved tag is shown with local git repositories. The case of March 2025 from official reports only, with links. Comparison: the wine of the house |
| d29 | d28 | Lab `labs/cloudbird/` of d28: new folder beside it. The real PDFBox 2 and 3 from Maven Central if their versions fit the story; the exact error text comes from the run |
| d30 | d28 | Java in a container: eclipse-temurin images are allowed. `--memory-swap` equal to `--memory`, or Docker gives swap. Comparison: the truck and the low bridge. Fast builds: layers and cache, short |
| d31 | | Shop: Teashop. New lab `labs/teashop/` (d31 to d35 use it): Terraform with the Docker provider, one container. Test the rebuild after `docker rm -f` |
| d32 | d31 | Three containers for three cities: `count`, then `for_each`, and `moved`. A setting that cannot change while the server runs makes the replacement true. Read the last line of the plan aloud |
| d33 | d32 | The state: two folders as two laptops, `random_pet` names, then one shared state in postgres:18 with a lock. The opening must stay possible: show how the new address gets into the shop |
| d34 | d33 | A module for two environments, `terraform test`, and the wrong line. Prove that the module makes the fault impossible |
| d35 | d34 | S3 needs an account: moto (PyPI, server) or the documentation; say which. OIDC from the documentation. The night guard: `terraform plan` finds a change by hand (this can be measured with moto) |
| d36 | | Parcelpost. New lab `labs/parcelpost/`: three containers of ubuntu:24.04 with SSH and Python, nginx in front with the normal order, one certificate missing on web3 |
| d37 | d36 | Roles, `group_vars`, `defaults` and `vars`, the wrong value wins; `debug` shows the new one. Vault in two steps. Comparison: director and team leader |
| d39 | d38 | Bookshop, first Pod. New lab `labs/bookshop-reader/` (a small app that stops when `LIBRARY_HOST` is missing). d39 to d46 use one look of the cluster: the big picture of d38 (`videos/story/d38/parts-world.js`) |
| d40 | d39 | Deployment, readiness check, the bad version that Kubernetes accepts, `rollout undo`. The small app of d39 may get a version 2 |
| d41 | d40 | Service, label, EndpointSlice, name in the cluster DNS. The old address that nobody has |
| d42 | d41 | ConfigMap and Secret: environment against file, the age of a Pod, `rollout restart` |
| d43 | d42 | Memory limit, OOMKilled, readiness against liveness, autoscaler (metrics-server is allowed). Prove the chain of failures with a load before the film says it; if it does not come, change the story in the notes and tell the coordinator |
| d44 | d43 | Envoy Gateway with helm, one Gateway, two routes, weights, a certificate of a practice authority; the storage in three steps |
| d45 | d44 | Helm: `--set` with no values file, `helm get values`, rollback; Kustomize in short. Measure one copy against six under load or call the minute an example |
| d46 | d45 | The fault search: lab `labs/hello-devops/k8s-broken` (read only) or a new copy with the names of the Bookshop. Four of five faults in the film, one for the viewer |
| d47 | d45 | Argo CD in kind (its images are allowed) and a Git server in the cluster or on the Mac, because there is no account. Clinic Booking. The repair by hand is lost with the next apply; self-heal |
| d48 | d47 | Overlays for test and production, registry:3.1.5, one tag with two contents, the digest. The pull request from the documentation |
| d50 | d49 | Lab `labs/bookshop-watch/` of d49 (its README says what is there). prom/prometheus:v3.16.0. The number of series that stops a small Prometheus must come from the run (`mem_limit`) |
| d51 | d50 | The same lab: raw counter, restart, `rate()`, share of errors, histogram |
| d52 | d51 | The same lab, alertmanager and node-exporter images are there. The old metric name, a rule that never fires, a rule test with promtool (in the Prometheus image), grouping and routing. Kubernetes only in one step |
| d53 | d52 | Campus. Grafana (the image grafana/otel-lgtm is there, or grafana/grafana), a dashboard as a file |
| d54 | d53 | Loki and Alloy beside Prometheus; two names, two clocks. grafana/otel-lgtm has Loki |
| d55 | | Train Tickets. New lab `labs/train-tickets/`: a payment script that logs JSON, a removed container, Fluent Bit, Elasticsearch, Kibana (about 1.2 GB: `turn.py heavy 1`, a small heap) |
| d56 | d55 | The same store at 95 percent of its disk (a small volume makes this possible), error 429, Fluent Bit as a DaemonSet in kind, retention |
| d57 | d55 | Four small services with OpenTelemetry and Jaeger (the image is there): the wait before the store. New folder in `labs/train-tickets/` |
| d58 | | Wheelhouse. Envoy v1.38 with two copies, `docker compose pause`, time limit, retry, outlier detection. See if the flag really shows |
| d59 | d58, d41 | Istio in kind, minimal: newsletter calls payments, strict mutual TLS does not stop it, the policy does (403) |
| d60 | d59 | Linkerd in kind with a trust anchor that ends in minutes (step-cli or openssl; `linkerd check`): what stops, what goes on. The cost of one hop, measured |
| d61 | | Ticketline. Dynatrace: no account. The Playground and all screens from the official documentation; "To run" names the sign-up. The film must not show an invented screen as real |
| d62 | d61 | As d61, DQL from the documentation; each query is checked against the official examples |
| d63 | d22 | Greenleaf. trivy, syft, cosign with a local key, registry:3.1.5, Kyverno in kind. The package `textfix` is invented: a local package index has it |
| d64 | d63 | Greenleaf. The password in the Git history, rotate, RBAC, the helper who starts a Pod that prints the Secret, a policy. kind |
| d66 | d65 | Bookshop. No paid model and no key: a small agent loop with a stand-in for the model that follows the text of the issue (say it), so the reader sees the way of the attack; then the cures: few rights, no secrets for the job, a person says yes. Never write a text that works as an attack on a real product |
| d67 | d43 | Cargobird. A template with a team label, a policy that reports, the reserved processor for each team (kubectl and jq); prices are examples |
| d68 | all | The final project of Felix: all parts together, in the order of the course; his own check list. It repeats nothing, it links |

## The 16 new lessons (d69 to d84)

The owner said yes to these stories on 28 December 2026, with one rule above all: first principles, nothing assumed, each new concept built up from the ground (the first part of `MAKE.md`). The plans are in `g7.json` (d69 to d75, d84) and `g8.json` (d76 to d83); read their keys `measure`, `risk`, `lab` and `changed`. There is no old lesson for them. New lab folders only. The second Mac has no `aws` program, so the labs with moto (d79, d80, d81, d83) run here, with no Docker.

| Lesson | After | Notes |
|---|---|---|
| d84 | d24, d25 | New lab `labs/nailbox-search/`: a small Python shop with SQLite or Postgres. Build up from the ground: a table, a question to a database (SQL), why text and command are two things, and what happens when they mix. The attack text is a school example, only on the own laptop. Bandit and Betterleaks, no account. The voucher codes are inventions that no scanner takes for real ones |
| d72 | d50, d65 | New lab `labs/shoehouse/`, Ollama on the laptop with a small model that most laptops can hold (measure its memory). Build up: what a model does with text, what a token is, why the time and the price grow with tokens, what a test case is, what "80 percent right" means with ten cases. A second model or a stand-in for a reader with no Ollama. The numbers name the model and the computer |
| d69 | d49, d52, d15 | New lab `labs/alarm-storm/`: Python with no library, a file with 300 example alarms that a script makes, and a second night. Build up: an alarm as one line, two alarms near in time, a map of who stands behind whom, likeness of two texts by counting equal words. Count hidden and split alarms by hand with ten lines first |
| d71 | d51, d69 | New lab `labs/normal-or-not/`: Python with no library, twelve weeks of example orders. Build up: average against middle value with five numbers, how far values usually lie from the middle, a band, a false alarm and a missed one |
| d70 | d66, d69, d72 | New lab `labs/night-assistant/`: a local model or a stand-in that says it is one; tools that only read. Build up: what the program does and what the model does, what a tool call is, evidence as a line of a log, the list of what was not read |
| d73 | d46, d49, d40 | A page `incident.md` that fills line by line, two times; the numbers of the graph come from a small run (an average over five minutes hides one good minute: measure it). Build up: who does what and why one person must not do two things, a time line, a cause against a person |
| d74 | d07, d20, d21 | New lab `labs/practice-desk-backup/`, postgres:18. Build up: what a database does when it writes (memory, disk, journal), a copy of the files, why copy plus journal gives each moment, then RPO and RTO as two lengths on one line of time |
| d75 | d40, d21 | New lab `labs/wheelaway/`, postgres:18 and two versions of a small app. Build up: a table with two columns, a question that asks for a column by its name, two programs that use one table at the same time, a lock with two terminals |
| d76 | d40, d58 | New lab `labs/wheelhouse-canary/`, nginx or Envoy. Build up: a request goes to one of two copies, a coin that sends one of twenty, why the same customer must stay in one group, two shares with small numbers and what chance does with them |
| d77 | d21, d43, d50 | New lab `labs/ticketline-load/`: k6 in a container, postgres. Build up: one request takes time, two at the same time, a line that waits, a fixed number of connections, why the time jumps when a part is full (calculate it with four places and 0.2 seconds) |
| d78 | d40, d43, d46 | kind with two node versions. Build up: a machine must stop for an update, what happens to its Pods, how to empty it, a rule that says how many must stay, what a version of an API is |
| d81 | d06, d13, d35 | moto with its check of rights switched on. Build up: who, may, do what, with which thing; one sentence of a policy becomes JSON; no sentence means no; a "no" wins |
| d79 | d12, d20, d74, d81 | Terraform with moto, and two Postgres containers as the stand-in for the failover. Build up: what work a database makes for people, a second copy that follows, how a change of the main copy is seen by the app |
| d80 | d15, d58, d81 | moto for the queue, a small program as the function. Build up: a call that waits against a slip on a rail, why a message can come two times, how a number makes the second one harmless |
| d82 | d43, d78 | kind; a script adds and removes nodes and the text says so. Build up: a request reserves a place, a machine is full when the places are gone, more Pods against more machines, a placeholder that gives its place |
| d83 | d13, d34, d81 | moto with two accounts and two regions. Build up: an account as a wall, a terminal that points to one account, a rule that stands above an administrator, why the logs lie in another house |
