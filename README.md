# DevOps, from zero

A hands-on DevOps course for an engineer who is new to cloud and operations work: 84 lessons in 23 parts.
It starts with one shell command. It ends with a cluster that repairs itself, a pipeline that ships it, and dashboards that show its health.

| Section | Part | Lessons | Topic |
|---|---|---|---|
| Foundations | Start here | 2 | The map of the work, and your tools. |
|  | The Linux command line | 5 | The shell, files, text and processes. |
|  | Version control with Git | 2 | Save each change, and work with a team. |
|  | Networking and the cloud | 5 | How a request gets to a server. |
|  | Python scripts for automation | 2 | Small scripts that do the dull work. |
| Build and ship | Docker | 6 | Pack an app so that it runs the same on each machine. |
|  | CI/CD with GitHub Actions | 5 | Test and publish on each push. |
|  | Builds with Gradle | 3 | Fast builds for Java and Kotlin. |
| Infrastructure as code | Terraform | 5 | Servers and networks from files. |
|  | Ansible | 2 | The same setup on each server. |
| Run on Kubernetes | Kubernetes | 10 | Run many copies on many machines. |
|  | GitOps with Argo CD | 2 | Git is the plan of the cluster. |
| Observability | Monitoring with Prometheus | 4 | Numbers that show the health of a system. |
|  | Dashboards with Grafana | 2 | Pictures of those numbers. |
|  | Logs and traces | 3 | What the system said, and where the time went. |
| Operate at scale | Service mesh | 3 | Safe calls between services. |
|  | Dynatrace | 2 | One product for each signal. |
|  | Run a live system | 5 | New versions, a big day, a backup and an incident. |
|  | The cloud in daily work | 5 | Rights, databases, queues, machines and accounts. |
| Security, AI and the capstone | DevSecOps | 3 | Protect the code, the image and the keys. |
|  | AI in DevOps | 3 | Use AI and keep control. |
|  | AIOps | 3 | Let programs find the pattern, and let a person decide. |
|  | Platform engineering | 2 | A platform for the team, and the last project. |

Each lesson takes about 60 to 95 minutes and has:

- a story from daily work, with one problem and its cure
- a lesson diagram that moves step by step, with a voice
- a film with chapters and captions, and the same lesson as audio
- parts with commands, real output, figures and a "try it" box
- a lab that runs on your own computer, with hints and a clear end
- questions to check yourself, a recap, key terms, commands and sources

Your progress stays in your browser. The site has a search, a review of terms, a list of all commands and two video playlists.

## What is in this repository

| Folder | What it holds |
|---|---|
| `redo/content/` | The lessons, the diagrams, the questions and the order of the course (`course.json`) |
| `redo/site/` | The site: the builder (`build.py`), the page, the player, the diagrams, the small Worker (`worker.js`) |
| `redo/web/` | The built site, as Cloudflare serves it. `redo/site/build.py` writes it, so do not edit it by hand |
| `redo/brief/gen/` | The generators: one lesson, its diagram and its figures each have a Python file |
| `redo/tools/` | The tools: checks, the lanes for voice and films, the film storage, the tests of the site |
| `labs/` | The practice projects of the lessons, for example `bookshop-shop` and `nailbox-compose` |
| `videos/story/` | The source of the 84 films: story, scenes, signs and the record of the check. The films are not in git |
| `docs/stories/` | How the lessons and the films are made, and the notes of each lesson |
| `content/`, `site/`, `public/`, `dist/`, `design/`, `brief/` | The first edition of the course |

## Build and test

```bash
cd redo && uv run --with markdown --with pygments python site/build.py
```

```bash
python3 redo/tools/sitecheck.py ADDRESS_OF_THE_SITE
```

The first command writes `redo/web`. The second one asks the live site for each file and compares it with yours. It also needs the films, which are only on the computer of the author.

## Deploy

A push to `main` puts `redo/web` on Cloudflare. The films are in a Worker of their own. The steps are in [DEPLOY.md](DEPLOY.md).
