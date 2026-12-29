"""Lesson d02, "Set up your laptop", one part for each chapter of the film. Run: python3 redo/brief/gen/d02.py

Each output comes from a run on the test Mac (macOS 27, Homebrew 7.0.21) in clean shells with a short PATH. The scripts and the logs:
redo/brief/runs/d02/ (film, extra, boxes). What did not run here (the first installation, gh with an account): docs/stories/notes/d02.md.
The film: videos/story/d02. The files of the reader: labs/laptop and labs/hello-devops.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d02_fig import F2
APP = ROOT.parent / "labs/hello-devops"
code = lambda name: (APP / name).read_text().rstrip()
# Two lines of app.py are longer than the page. The page breaks them, and the file in the lab stays as it is.
LONG = [("from prometheus_client import CONTENT_TYPE_LATEST, Counter, generate_latest", "from prometheus_client import (\n    CONTENT_TYPE_LATEST, Counter, generate_latest)"),
        ("# Settings come from environment variables, so the same image runs anywhere.", "# Settings come from environment variables,\n# so the same image runs anywhere.")]
PAGE_APP = code("app.py")
for old, new in LONG:
    assert old in PAGE_APP
    PAGE_APP = PAGE_APP.replace(old, new)
BREW = "https://docs.brew.sh/"
VENV = "https://docs.python.org/3/library/venv.html"
CREATE = "https://cli.github.com/manual/gh_repo_create"
LOGIN = "https://cli.github.com/manual/gh_auth_login"
MACD = "https://docs.docker.com/desktop/setup/install/mac-install/"
WSL = "https://learn.microsoft.com/en-us/windows/wsl/install"
SPACE = "https://docs.github.com/en/codespaces/overview"
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
HOME, LAPTOP, HELLO = {"dir": "~", "branch": ""}, {"dir": "laptop", "branch": ""}, {"dir": "hello-devops", "branch": ""}

S0 = """Do not install a lost tool again. First ask three questions: is the file there, does it start, and does the shell find it?

On an Apple Silicon Mac, Homebrew puts its tools into `/opt/homebrew/bin`. So look there. The example is `gh`, the tool that talks to GitHub. GitHub is a website that keeps the code of a team in one place.

```text
$ gh --version
zsh: command not found: gh
$ ls /opt/homebrew/bin/gh
/opt/homebrew/bin/gh
$ /opt/homebrew/bin/gh --version
gh version 2.105.0 (2026-11-17)
https://github.com/cli/cli/releases/tag/v2.105.0
```

The file is there, and it starts with its full path. So only the list of folders is wrong.

The message of the shell tells you where to look:

| The message | What it means | What you do |
|---|---|---|
| `command not found` | No folder of the list has this name | Look for the file, then repair the list |
| `no such file or directory` | You wrote a path, and there is no file | Install the tool, or correct the path |
| `permission denied` | The file is there, but it is not a program for you | Look at its rights |
| A version, but a strange one | A different tool with the same name answers | Run `which -a` with the name |

A script can hide this fault. It runs in a shell of its own, finds its tools there, and writes `done`. This says nothing about your window. So the last line of a good setup script says: open a new window, and run the check."""

S1 = """Print your list with one folder on each line. The shell reads it from the top to the bottom.

```bash
$ echo $PATH | tr ':' '\\n'
```

The list of a new Mac has more than five folders. Apple adds some of its own, with long names such as `/System/Cryptexes/App/usr/bin`. You can ignore them.

Three places write this list when a new window opens:

| Order | The place | What it does |
|---|---|---|
| 1 | `/etc/paths` and the files in `/etc/paths.d` | The normal list of the Mac. Each file adds folders at the end |
| 2 | `~/.zprofile` | Your own lines. The line of Homebrew puts its folder at the start |
| 3 | `source .venv/bin/activate` | Only for this window: the folder of one project goes to the start |

The installer of Homebrew uses the first two. On Apple Silicon, it writes the file `/etc/paths.d/homebrew` when it has administrator rights. So a new window finds `brew`, even when you forget the rest. The window that was open does not.

Then the installer prints "Next steps": two lines for `~/.zprofile`, and one line for the open window. Run them too. Without them, Homebrew stands at the end of the list, and the tools of Apple win:

```text
$ which -a git
/usr/bin/git
/opt/homebrew/bin/git
```

After the "Next steps", the order is the other way, and `git --version` says 2.56.0 and not 2.54.0. The folder of Homebrew can then stand on the list two times, at the start and at the end. This is no fault, because the first place wins.

The line for the open window has two parts. Read it from the inside to the outside:

1. The shell runs the command between `$(` and `)` first. `brew shellenv zsh` only prints some lines of text, and this text takes the place of the brackets.
2. `eval` runs this text in your shell, as if you typed it. So the list of this window changes.

```text
$ eval "$(/opt/homebrew/bin/brew shellenv zsh)"
```"""

S2 = """On a new Mac, do these steps in this order. We estimate 45 minutes, because Docker Desktop is a large download.

1. Install Homebrew with the command from [brew.sh](https://brew.sh/). It asks for the password of your Mac, and it can install the Command Line Tools of Apple.

```bash
/bin/bash -c "$(curl -fsSL \\
  https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

2. Run the lines that it prints under "Next steps". On Apple Silicon with the Z shell, they are:

```bash
echo >> ~/.zprofile
echo 'eval "$(/opt/homebrew/bin/brew shellenv zsh)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv zsh)"
```

3. Install six tools and two apps. The table below says what each one does:

```bash
brew install git gh kind python@3.14 jq uv
brew install --cask docker-desktop visual-studio-code
```

4. Open Docker Desktop one time, and accept its terms.
5. Open a new terminal window. Run the check of the box below there.

| Tool | What it does |
|---|---|
| `git` | It keeps the history of your code |
| `gh` | It talks to GitHub |
| `python3.14` | It runs programs in the language Python |
| `docker` | It runs containers. The next part explains them |
| `kind` | It lets your laptop act like a group of servers |
| `jq`, `uv` | They are helpers for later lessons |

A server is a computer that is always on, and that answers other computers. When you open the page of a shop, your phone asks a server, and the server sends the page. The lesson [The shell and the file system](#d03) shows one.

Homebrew keeps each tool in a folder of its own. In `/opt/homebrew/bin` there are only links. A link is a small file that points to another file: you start the link, and the real tool starts. The last part of this page shows such a link.

The name `python@3.14` has a version, because the project uses Python 3.14. This package gives you the command `python3.14`. The command `python3` can be a different Python: on the test Mac, `/usr/bin/python3` from Apple says 3.9.6.

These tools come later. Install each one when its lesson needs it:

| Tool | Command | First lesson |
|---|---|---|
| Multipass | `brew install --cask multipass` | [Users, permissions and services](#d06) |
| AWS CLI | `brew install awscli` | [An AWS account with no stored key](#d13) |
| JDK 21 | `brew install openjdk@21` | [What Gradle does](#d28) |
| Terraform | `brew install hashicorp/tap/terraform` | [Your first Terraform](#d31) |
| kubectl | `brew install kubectl` | [Why Kubernetes](#d38) |
| Helm | `brew install helm` | [Helm and Kustomize](#d45) |

Do you have Linux or Windows? Only the start is different:

| Step | Linux (Ubuntu) | Windows with WSL |
|---|---|---|
| Start | Install the base packages, see below | Install WSL first, then the same packages in Ubuntu |
| Homebrew | The same installer. Its line goes into `~/.bashrc` | The same, in Ubuntu |
| Docker | Docker Engine, from its [page for Ubuntu](https://docs.docker.com/engine/install/ubuntu/) | Docker Desktop for Windows, with "WSL Integration" on |
| Projects | In your home folder | In the home folder of Ubuntu, not on drive C |

On Windows, run `wsl --install` in PowerShell as administrator, and start the computer again. Then open Ubuntu, and do all other steps there. The switch for Docker is in Settings, Resources, WSL Integration.

The base packages, for Ubuntu on Linux and on Windows:

```bash
sudo apt-get install build-essential procps curl file git
```

On Linux, the folder of Homebrew is `/home/linuxbrew/.linuxbrew/bin`. Each `brew install` line of this page is the same, but the two apps with `--cask` are for the Mac.

We did not test these steps for Linux and Windows. They come from the documentation of Homebrew, Docker and Microsoft."""

S3 = """A container is a program with all that it needs, and it runs apart from the other programs. Docker makes, starts and removes containers.

This is the difference for a database. A database is a program that keeps data, such as orders, and finds each one again at once:

| Question | Installed on the Mac | In a container |
|---|---|---|
| Where are its files? | In many folders, between other files | In its own box |
| Can two versions run? | They can disturb each other | Yes, each one in its own box |
| What stays after you remove it? | Often settings and data | Nothing of the box. Docker keeps the packed file for the next start |

**Why there is an engine.** A program does not open a file alone. It asks the system of the computer. On your Mac this system is macOS, and on most servers it is Linux. A container is mostly made for Linux. So on a Mac, Docker starts a small Linux computer in the background. The engine runs there, and it starts the containers.

`docker --version` asks only the command. `docker version` with no dashes also asks the engine, and `docker run` gives the engine some work.

With the engine off, the three behave in different ways:

| Command | Engine off | Engine on |
|---|---|---|
| `docker --version` | `Docker version 29.5.3, build d1c06ef` | The same line |
| `docker version` | The part "Client", then an error | The parts "Client" and "Server" |
| `docker run ...` | An error, exit code 1 | The container runs |

The error is long, but its first words are enough: `failed to connect to the docker API at unix://...`. On a Mac, the cure is to open Docker Desktop and to wait until it says that the engine runs.

This is the check of the film, with its real output:

```text
$ docker run --rm redis:8.10.3 redis-server --version
Starting Redis Server
Redis server v=8.10.3 sha=00000000:1 malloc=jemalloc-5.3.0 bits=64 build=...
```

- `--rm` removes the container when it ends.
- `redis:8.10.3` is the image. An image is the packed file from which a container starts. The first time, Docker gets it from the internet.
- `redis-server --version` is the program in the container, with its option.

Docker also has a small image for this check: `docker run --rm hello-world`.

Two commands show that a container on a Mac runs on Linux:

```text
$ uname -s
Darwin
$ docker run --rm redis:8.10.3 uname -s
Linux
```

Darwin is the core of macOS. Your container does not see it, because Docker Desktop runs a small Linux computer for it.

At work, ask before you install Docker Desktop. A company with more than 250 employees, or with more than 10 million dollars a year, must pay for it. For your own study, it is free."""

S4 = """Five files are a complete project. The course uses this small app again and again, so read it one time. We broke two long lines for this page.

```python app.py:34
""" + PAGE_APP + """
```

The line `@app.get("/")` says: when somebody opens the address `/`, run the function below it. The three other addresses are for machines: `/healthz` and `/readyz` say that the app is well, and `/metrics` has numbers for a monitoring system.

When the app starts, it prints `http://127.0.0.1:8000`. This address has two parts:

| Part | What it means |
|---|---|
| `127.0.0.1` | This same computer. `localhost` is the name for the same thing |
| `8000` | The port: the number of the door at which this program waits |

A computer needs these numbers because many programs wait on it at the same time. If a second program wants the same door, it gets an error. The lesson [Names, addresses and ports](#d10) builds this up.

The app counts its visits in memory, so the count starts again after each start. Later, Redis keeps it.

These are the tests:

```python test_app.py:7
""" + code("test_app.py") + """
```

Two files name the packages. `==3.1.*` means: each version that begins with 3.1.

```text requirements.txt
""" + code("requirements.txt") + """
```

```text requirements-dev.txt
""" + code("requirements-dev.txt") + """
```

The first line of the second file reads the first file. So the tests and the tool `ruff` are only on your laptop, and not on the server.

A virtual environment is a folder on the PATH, and nothing more. This is the proof:

```text
$ pytest -q
zsh: command not found: pytest
$ source .venv/bin/activate
$ pytest -q
...                                                                [100%]
3 passed in 0.09s
$ deactivate
$ pytest -q
zsh: command not found: pytest
```

If you move or rename the project, make the folder `.venv` again. The programs in it have the old path in their first line."""

S5 = """Git keeps the history on your disk, and it needs no account. A remote is only a name for the address of a second copy.

Tell Git one time who you are. It writes this name and this email into each commit, and on a public repository all people can read them:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Then sign in one time. `gh auth login` asks some short questions and opens the browser. It keeps its key in the safe store of your system, so you do not write a password into a file.

The line of the film has four parts:

| Part | What it does |
|---|---|
| `gh repo create hello-devops` | Makes a new, empty repository in your account |
| `--public` | All people can read it. With `--private`, only you can |
| `--source=.` | The dot means this folder. It takes the repository there, and saves the new address as the remote `origin` |
| `--push` | Sends your commits |

The command needs a commit. If you did not make one, it has nothing to push, and it stops.

You see three lines with a tick: the repository, the remote, and the push. We took them from the source code of `gh`, not from a run.

Without a sign-in, `gh` stops with the exit code 4, and its first line says what to do:

```text
$ gh repo create hello-devops --public --source=. --push
To get started with GitHub CLI, please run:  gh auth login
```

Before each push to a public repository, read the list of `git status`. A password that was public for one minute is not a secret any more. The lesson [How Git keeps your work](#d08) explains the commits, and [Branches and a safe push](#d09) explains the push."""

S6 = """Choose the smallest setup that does the job. For one exercise, a machine in the browser is enough.

| Your case | Use | The limit |
|---|---|---|
| One exercise, on a computer that is not yours | GitHub Codespaces | It needs the internet, and the free time in each month ends |
| The same tools each day | Your own laptop, with Homebrew | You must update it |
| One team, the same tools for all | A `Brewfile` in the repository | Only for Homebrew |
| One team, the same versions for all | A dev container: a container with all tools of the project | Each person needs Docker |

A `Brewfile` is a list of tools. Each person runs `brew bundle install` in the folder, and Homebrew installs what is missing:

```ruby Brewfile
brew "git"
brew "gh"
brew "kind"
brew "python@3.14"
cask "docker-desktop"
```

`brew bundle check` compares the list with the laptop, and it installs nothing. But it only knows what Homebrew installed. It does not know if your shell finds the tool, so you need the version check too.

Update your tools on a quiet day, and not one hour before a release:

```bash
brew update
brew upgrade
```

After an update, run the check again. A new version can change a command that your scripts use."""


def step(title, minutes, steps, expect, src, at=HOME):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "terminal": {**at, "shell": "zsh"}, "src": src}}


T0 = step("Make the fault on your own laptop", 5,
    ["Run the first four lines of the box. They get the files of the course into the folder `code` of your home folder.",
     "If your Mac asks for the Command Line Tools, agree. When they are there, run the last two of these four lines again: `git clone` and the `cd` after it.",
     "Run `bash setup.sh`. This small script does what the setup script of Mia did, but it installs nothing.",
     "Run the last three lines: ask for the tool, look for its file, and start it with its path."],
    "The script writes `hello-tool version 1.0` and `done`. Then your window says `command not found: hello-tool`. The file is there, and with its path it answers.",
    "mkdir -p ~/code\ncd ~/code\ngit clone https://github.com/arunav-bhattacharya/devops-from-zero.git\ncd devops-from-zero/labs/laptop\nbash setup.sh\nhello-tool\nls drawer\ndrawer/hello-tool")
T1 = step("Put a folder on the list", 4,
    ["Stay in the folder `labs/laptop`. Run the first line of the box, and count your folders.",
     "Run the next three lines. They put the folder `drawer` at the start of the list, and ask for the tool again.",
     "Open a second terminal window, and type `hello-tool` there. Then close it.",
     "Run the last line in the first window. It shows each `git` on your list."],
    "In the first window, the tool answers `hello-tool version 1.0`. The second window says `command not found`, because it has its own list. Your change is gone when you close the first window.",
    "echo $PATH | tr ':' '\\n'\nPATH=\"$PWD/drawer:$PATH\"\nhello-tool\nwhich hello-tool\nwhich -a git", LAPTOP)
T2 = step("Ask all tools at one time", 3,
    ["Open a new terminal window, and go to the folder with the first line of the box.",
     "Run `cat check.sh`, and read which commands it runs. It changes nothing on your laptop.",
     "Run the check.",
     "For each line with `MISSING`, use the three questions of the first part."],
    "One line for each tool, with `ok` and its version, and the exit code 0. A line with `MISSING` shows the command that failed, and the exit code is 1. Your versions can be newer.",
    "cd ~/code/devops-from-zero/labs/laptop\ncat check.sh\nbash check.sh; echo $?")
T3 = step("Give Docker one real job", 4,
    ["Run the first line of the box. It asks the engine for its version.",
     "Run the second line. The first time, Docker gets the image, so it needs more time.",
     "Run the last three lines. Compare the two names, and look for a container that stayed."],
    "The engine gives a version, for example `29.5.3`. Redis gives `v=8.10.3`. Your Mac says `Darwin`, and the container says `Linux`. The last line shows no container with Redis, because of `--rm`.",
    "docker version --format '{{.Server.Version}}'\ndocker run --rm redis:8.10.3 redis-server --version\nuname -s\ndocker run --rm redis:8.10.3 uname -s\ndocker ps -a --filter ancestor=redis:8.10.3")
T4 = step("Start the project", 8,
    ["Run the first five lines of the box. They make the folder of the project and copy the five files.",
     "Run the next three lines. They make the virtual environment, switch it on, and fill it.",
     "Run `pytest -q`, and read the last line.",
     "Run the last line. Open `http://localhost:8000` in your browser, and load the page two times.",
     "Stop the app with Ctrl+C."],
    "`3 passed`. The browser shows one line of JSON with `Hello, DevOps!`, the name of your computer, and `visits`. This number is 1, then 2.",
    "mkdir -p ~/code/hello-devops\ncd ~/code/hello-devops\nLAB=../devops-from-zero/labs/hello-devops\ncp $LAB/app.py $LAB/test_app.py $LAB/.gitignore .\ncp $LAB/requirements.txt $LAB/requirements-dev.txt .\npython3.14 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements-dev.txt\npytest -q\npython app.py")
T5 = step("Push to a remote on your own disk", 5,
    ["In `~/code/hello-devops`, run the first three lines of the box. They make the repository and the first commit.",
     "Run the next two lines. They make an empty repository in the folder `shelf.git`, and save it as a remote with the name `shelf`.",
     "Run the push. It sends your commit to this folder, as it does with GitHub.",
     "Run the last two lines. They show the remote and its commit."],
    "The commit says `5 files changed`, and the folder `.venv` is not in it. The push ends with `[new branch]      main -> main`. The last line shows one long number and `refs/heads/main`.",
    "git init -b main\ngit add .\ngit commit -m \"First version\"\ngit init --bare -b main ../shelf.git\ngit remote add shelf ../shelf.git\ngit push shelf main\ngit remote -v\ngit ls-remote shelf main", HELLO)
T6 = step("Write your own list of checks", 4,
    ["Write down the five tools that you use most. Write the version command beside each name.",
     "Type each command. Write the answer beside it.",
     "For the tools of this course, run the box. It also asks for the tools of later lessons."],
    "Some lines of the box say `MISSING`. This is correct now: you install these tools when their lesson needs them. The exit code is 1 as long as one tool is missing.",
    "cd ~/code/devops-from-zero/labs/laptop\nbash check.sh all; echo $?")

SECTIONS = [
    {"h": "Done, but not found", "steps": [1, 2], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM, "terminal": HOME,
     "q": "The script said done. Why does the terminal not find the tool?",
     "next": "Where does the shell look for a tool?",
     "refs": [{"title": "Homebrew: installation", "url": BREW + "Installation", "kind": "docs"}]},
    {"h": "How the shell finds a tool", "steps": [3, 10], "still": "7.96", "body": S1, "try": T1, "figure": F2, "terminal": HOME,
     "q": "Where does the shell look for a tool?",
     "next": "How do all the tools get onto the laptop, and how do you know that each one works?",
     "refs": [{"title": "zsh: the files that it reads at its start", "url": "https://zsh.sourceforge.io/Intro/intro_3.html", "kind": "docs"},
              {"title": "The install script of Homebrew", "url": "https://github.com/Homebrew/install/blob/HEAD/install.sh", "kind": "docs"}]},
    {"h": "Install and check", "steps": [11, 12], "still": "12.96", "body": S2, "try": T2, "no_figure": "The tools have the same properties, so a table says it.", "terminal": HOME,
     "q": "How do all the tools get onto the laptop, and how do you know that each one works?",
     "next": "Why is the version not enough for Docker?",
     "refs": [{"title": "Homebrew on Linux", "url": BREW + "Homebrew-on-Linux", "kind": "docs"},
              {"title": "Install WSL", "url": WSL, "kind": "docs"},
              {"title": "Docker Desktop and WSL 2", "url": "https://docs.docker.com/desktop/features/wsl/", "kind": "docs"},
              {"title": "Install Terraform", "url": "https://developer.hashicorp.com/terraform/install", "kind": "docs"}]},
    {"h": "Docker works too", "steps": [13, 16], "still": "15.96", "body": S3, "try": T3, "no_figure": FILM, "terminal": HOME,
     "q": "Why is the version not enough for Docker?",
     "next": "All tools work. What do you make with them first?",
     "refs": [{"title": "Install Docker Desktop on a Mac", "url": MACD, "kind": "docs"}]},
    {"h": "Your first project", "steps": [17, 20], "still": "20.96", "body": S4, "try": T4, "no_figure": FILM, "terminal": HELLO,
     "q": "All tools work. What do you make with them first?",
     "next": "The project is only on one laptop. How does it get to GitHub?",
     "refs": [{"title": "Python: virtual environments", "url": VENV, "kind": "docs"}]},
    {"h": "On GitHub", "steps": [21, 22], "still": "22.96", "body": S5, "try": T5, "no_figure": FILM, "terminal": {"dir": "hello-devops", "branch": "main"},
     "q": "The project is only on one laptop. How does it get to GitHub?",
     "next": "Does each person need a setup like this?",
     "refs": [{"title": "gh repo create", "url": CREATE, "kind": "docs"},
              {"title": "gh auth login", "url": LOGIN, "kind": "docs"}]},
    {"h": "Dos and don\u2019ts", "steps": [23, 25], "still": "24.96", "body": S6, "try": T6, "no_figure": "Four cases with one answer each are a table.", "terminal": HOME,
     "q": "Does each person need a setup like this?",
     "next": "Your shell now finds each tool. What does it do with the rest of the line, for example with a star? The lesson [The shell and the file system](#d03) shows it.",
     "refs": [{"title": "GitHub Codespaces", "url": SPACE, "kind": "docs"},
              {"title": "Homebrew: Brewfile", "url": BREW + "Brew-Bundle-and-Brewfile", "kind": "docs"}]},
]

L = {
    "id": "d02", "format": 2, "title": "Set up your laptop", "minutes": 90, "film": "d02-concept", "terminal": HELLO,
    "lead": "The setup script of Mia says done, but the terminal does not find two of the new tools. She installs all of it again, and nothing changes. The tools are there, and the open window has an old list.",
    "goal": "By the end, you can install the tools of this course and prove that each one works. You can find a tool that the shell does not find. You can also put a tested project on GitHub.",
    "before": [
        {"id": "d01", "idea": "A team makes software in small steps, and tools do the fixed work between the code and the customer. This lesson installs the first of these tools."}],
    "warmup": {
        "q": "A setup script installs the tool gh and says done. You type `gh --version` in the same window, and the shell says `command not found`. What is the usual cause?",
        "options": ["The download of the tool was not complete", "The window has a list of folders from before the setup", "The tool needs a restart of the full laptop", "The script installed the tool for a different user"],
        "answer": 1,
        "why": "On the test Mac, a script found gh and wrote `done`, and the window that started it said `command not found`. Each shell gets its list of folders when it starts. The part \"How the shell finds a tool\" has the repair."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the laptop with a new flat. A tool is a key, the disk is the flat with its drawers, and the PATH is your key ring: you look only there. The version command is the test of a key in its door. This picture stops at one place. A key opens one door, but two tools can have the same name, and then the shell takes the first one on its list.",
    "in_your_world": "You meet the PATH in the log of a pipeline. `command not found` with exit code 127 means that the machine of the pipeline did not find a tool on its list. You also meet it in a Dockerfile, the build file of a container, in a line such as `ENV PATH=\"/venv/bin:$PATH\"`. And you meet it when a colleague says \"it works on my laptop\": first compare the versions, then compare `which` for this tool.",
    "mistake": "The usual mistake is `sudo pip install`, or a second installation, when a command is not found. A second installation puts the same file in the same place, and the list does not change. With `sudo`, a package can also change a Python that other tools need. First run `which` with the name of the tool. Then switch on the virtual environment, or repair the PATH.",
    "compare": {
        "title": "The open window does not find gh. What helps?",
        "head": ["What you do", "The open window", "The next window"],
        "rows": [["Install all of it again", "Not found", "No change"],
                 ["Open a new window", "Not found", "Found"],
                 ["Run the `eval` line one time", "Found", "No change"],
                 ["Put the `eval` line into `~/.zprofile`", "Not found", "Found, and first on the list"]],
        "note": "The \"Next steps\" of Homebrew do the last two together. This is the best repair."},
    "worked": {
        "title": "Be the shell for one minute",
        "steps": [
            {"say": "Your list has three folders, in this order. The first one is the virtual environment of the project.",
             "code": "~/code/hello-devops/.venv/bin\n/opt/homebrew/bin\n/usr/bin", "lang": "text"},
            {"say": "You get the line `pytest -q`. The first word is `pytest`. You look into folder 1, and it is there. You start it, and you give it `-q`."},
            {"say": "You get the line `git status`. Folder 1 has no `git`. Folder 2 has one, so you start it. You do not look into folder 3, where Apple has a `git` too."},
            {"say": "You get the line `kubectl get pods`. No folder has this name. You write one line, and the exit code is 127.",
             "code": "zsh: command not found: kubectl", "lang": "text"},
            {"say": "Now a person runs `deactivate`. Folder 1 goes away from your list. The next line is `pytest -q`, and you do not find it any more."}]},
    "lab": {
        "title": "Put hello-devops on GitHub", "minutes": 15,
        "files": ["labs/hello-devops/app.py", "labs/hello-devops/test_app.py"],
        "run": "gh auth status",
        "steps": ["Make an account on GitHub if you have none. Run `gh auth login`, and choose GitHub.com, HTTPS, and the browser.",
                  "Go to `~/code/hello-devops`. Run `git status`, and make sure that `.venv` is not on the list.",
                  "Run `gh repo create hello-devops --public --source=. --push`. Then run `gh repo view --web`, and count the files.",
                  "Change the text `Hello, DevOps!` in `app.py` to your own greeting. Run `pytest -q`: one test fails. Correct the test.",
                  "Run `git add .`, then `git commit -m \"My own greeting\"`, then `git push`. Load the page on GitHub again."],
        "hints": ["If `gh` says that you are not signed in, run `gh auth status`. It names the account and the place of the key.",
                  "The greeting stands in two files: in `app.py`, and in the first test of `test_app.py`.",
                  "If you want no public repository, use `--private`. All other steps are the same."],
        "done_when": "GitHub shows five files and two commits, and `pytest -q` says `3 passed`."},
    "drill": {
        "title": "Find a lost tool from memory", "minutes": 4,
        "prompt": "Close this page. The shell says `command not found: kind`, and you installed it with Homebrew on an Apple Silicon Mac. Write four commands: show the list, look for the file, repair the open window, and check the tool. Then compare.",
        "answer": {"lang": "bash", "src": "echo $PATH | tr ':' '\\n'\nls /opt/homebrew/bin/kind\neval \"$(/opt/homebrew/bin/brew shellenv zsh)\"\nkind --version"}},
    "recap": ["`command not found` comes from the shell. It does not say that the tool is not on the disk.",
              "The PATH is a list of folders. The shell goes through it in order and takes the first tool with the name.",
              "Homebrew installs the tools, and one version check for each tool proves that it works.",
              "`docker --version` does not ask the engine, so let Docker start one container.",
              "A virtual environment is a folder of one project at the start of the PATH.",
              "A remote is the address of a second copy, and `gh repo create` makes the copy on GitHub."],
    "quiz": [
        {"q": "Your new window finds `brew`, but `git --version` shows the old version from Apple. You installed a newer one with Homebrew. What is the cause?",
         "options": ["Homebrew did not finish the installation", "The folder of Homebrew stands after `/usr/bin` on the list", "Git needs a restart after each update", "The new version has a different name"],
         "answer": 1, "why": "The file `/etc/paths.d/homebrew` adds the folder at the end. The line in `~/.zprofile` puts it at the start. Run `which -a git` to see the order."},
        {"q": "`docker --version` shows 29.5.3, but `docker run` says `failed to connect to the docker API`. What do you do first?",
         "options": ["Install Docker Desktop again", "Put the folder of Docker on the PATH", "Update the command to a newer version", "Start Docker Desktop, because the engine is off"],
         "answer": 3, "why": "The command is there, and the shell finds it. Only the engine does not answer. The version check with the two dashes never asks the engine."},
        {"q": "`pytest` worked yesterday. Today you open a new window in the same project, and the shell does not find it. What is different?",
         "options": ["The virtual environment is not switched on in this window", "The folder `.venv` was deleted in the night", "The packages are too old for today", "The tests are not in the repository"],
         "answer": 0, "why": "`source .venv/bin/activate` changes the PATH of one window only. Run it again in each new window, or start `.venv/bin/pytest` with its path."},
        {"q": "You run `git status` before the first commit, and `.venv/` is on the list. What do you do?",
         "options": ["Commit it, because the app needs these packages", "Delete the folder before each commit", "Look at `.gitignore`: its name or its line is wrong", "Push it to a private repository"],
         "answer": 2, "why": "Each person can make this folder again from the requirements files, so it does not belong in the history. The line `.venv/` in the file `.gitignore` keeps it out."},
        {"q": "Your fix is ready on your laptop at noon. The customer sees it only after it runs on the servers of the shop. How is this place called?", "from": "d01",
         "options": ["The repository", "Production", "The remote", "The pipeline"],
         "answer": 1, "why": "Production is the live system that the customers use. A push to GitHub makes a second copy of the code, and it does not change production."}],
    "terms": [
        {"term": "Terminal", "plain": "The window in which you type. It shows text."},
        {"term": "Shell", "plain": "The program in the terminal. It reads your line, finds the tool and starts it."},
        {"term": "PATH", "plain": "The list of folders in which the shell looks for a tool, in this order."},
        {"term": "Package manager", "plain": "A tool that installs, updates and removes other tools. On a Mac, Homebrew is the usual one."},
        {"term": "Container", "plain": "A program, packed with all that it needs, that runs apart from the other programs."},
        {"term": "Virtual environment", "plain": "A folder with the Python packages of one project."},
        {"term": "Repository", "plain": "A folder with a history. Git keeps this history."},
        {"term": "Remote", "plain": "The saved address of a second copy of a repository, for example on GitHub. Its usual name is `origin`."}],
    "commands": [
        {"cmd": "echo $PATH | tr ':' '\\n'", "what": "Show the list of folders, one on each line."},
        {"cmd": "which -a git", "what": "Show each `git` on the list. The first one starts."},
        {"cmd": "eval \"$(/opt/homebrew/bin/brew shellenv zsh)\"", "what": "Put the folder of Homebrew at the start of the list, in this window."},
        {"cmd": "brew install git gh kind python@3.14", "what": "Install four tools with Homebrew."},
        {"cmd": "docker run --rm redis:8.10.3 redis-server --version", "what": "Start one container, and let the program in it give its version."},
        {"cmd": "python3.14 -m venv .venv", "what": "Make the virtual environment of a project."},
        {"cmd": "source .venv/bin/activate", "what": "Switch it on in this window. `deactivate` switches it off."},
        {"cmd": "gh repo create hello-devops --public --source=. --push", "what": "Make the repository on GitHub, save it as the remote, and push."}],
    "explain_back": {
        "prompt": "A colleague says: \"I installed kind two times, and my Mac still says command not found. The installer is broken.\" Explain what you think, and what you ask the colleague to type.",
        "answer": "The message comes from the shell, and it only says that no folder of the PATH has a file with this name. The tool can be on the disk. I ask for `ls /opt/homebrew/bin/kind` first. If the file is there, a new window or the line with `brew shellenv` repairs it. Then `kind --version` must answer."},
    "interview": [
        {"q": "What happens when you type a command and press Enter?",
         "a": "The shell reads the line, and the first word is the name of the command. Some commands are a part of the shell itself. For all others, the shell goes through the folders of the PATH in order. It starts the first program with this name and gives it the other words. If no folder has it, the exit code is 127."},
        {"q": "How do you make sure that a team uses the same tool versions?",
         "a": "I put the versions into files in the repository. Python has a requirements file, and Gradle has its wrapper. A dev container or a Brewfile has the tools of the command line. The pipeline uses the same files. A small check script asks each tool for its version, so a difference is found on the first day."},
        {"q": "Why does Docker on a Mac need a virtual machine?",
         "a": "Containers use functions of the Linux kernel, and macOS has a different kernel. So Docker Desktop runs a small Linux computer in the background, and the engine starts the containers there. The command on the Mac only sends requests to this engine."},
        {"q": "Why do you use a virtual environment for each Python project?",
         "a": "Two projects can need different versions of one package. With one folder for each project, they do not disturb each other. I do not commit this folder. The requirements files are in the repository, and each person or pipeline makes the folder again from them."}],
    "deeper": {"minutes": 6, "body": """What does Homebrew do on the disk? It keeps the files of each tool in a folder with the version, and it puts only a link into `/opt/homebrew/bin`:

```text
$ ls -l /opt/homebrew/bin/gh
/opt/homebrew/bin/gh -> ../Cellar/gh/2.105.0/bin/gh
```

(We cut the first columns of this line.) The folder of the links is on your PATH, and the folder `Cellar` is not. So an update only changes the link.

Some tools get no link. Homebrew calls them keg-only, and `openjdk@21` is one of them. Then the installation prints one more command. Read the last lines of an installation, because such a line stands there.

You can also use a virtual environment with no `activate`. On the test Mac, this worked with the environment switched off:

```text
$ .venv/bin/pytest -q
...                                                                [100%]
3 passed in 0.09s
```

A path in the command goes past the list. Scripts and timed jobs use this form, because nobody runs `activate` for them.

One small surprise of the test: `python3.14 -m venv` writes its own `.gitignore` into the folder `.venv`. So Git ignores the folder even when your own file has no line for it. Older versions of Python, before 3.13, do not do this. Keep the line in your file."""},
    "sources": [
        {"title": "Homebrew: installation", "url": BREW + "Installation"},
        {"title": "The install script of Homebrew", "url": "https://github.com/Homebrew/install/blob/HEAD/install.sh"},
        {"title": "Docker Desktop on a Mac", "url": MACD},
        {"title": "gh repo create", "url": CREATE},
        {"title": "Install WSL", "url": WSL}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d02.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d02.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {2: "laptop", 6: "hello-devops"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
