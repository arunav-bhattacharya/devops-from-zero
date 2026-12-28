# labs/publish-safely: a release with small keys and fixed steps

The Bookshop publishes its image. In the old workflow, a step from another project changes in the night and prints the key of the shop. In the new one, the steps are locked, the key ends with the job, and a person says yes. You can do all of it with no GitHub account: a practice runner does the workflows on your computer.

| Path | What it is |
|---|---|
| `bookshop/` | The shop, which shows its version, and its Dockerfile |
| `nightly.yml` | The old workflow, with a stored key and version names that can move |
| `links.yml` | The check of the links, in a workflow with no key |
| `release.yml` | The new release: it starts with a tag, waits for a review, and pushes the image |
| `by-hand/release.yml` | The same release with commit ids in the file, for a project with no lockfile |
| `dependabot.yml` | The rule for new versions of the actions. On GitHub, its place is `.github/` |
| `link-check/` | A practice action. `make.sh` makes its project, `move.sh` plays the stranger, `back.sh` plays the owner |
| `secrets.txt`, `environments.yml` | A practice key, and the rule of the gate |
| `practice_runner.py` | A stand-in for GitHub Actions and for the tool `gh actions-lock` |
| `task/` | A release with faults, and the solution |

Make a copy first, because the shop gets a Git repository of its own. The registry is a container on port 5001:

```bash
mkdir ~/release
cp -R . ~/release
cd ~/release/bookshop
git init -b main
docker run -d --name registry -p 5001:5000 registry:3.1.5
../link-check/make.sh
```

Then do the steps of the lesson. Start the practice runner in the folder `bookshop`:

```bash
uv run ../practice_runner.py . nightly.yml
uv run ../practice_runner.py . --lock
uv run ../practice_runner.py . release.yml --tag v1.5.0
uv run ../practice_runner.py . release.yml --tag v1.5.0 --review approve
```

You need `git`, `uv` and Docker. The first run needs a network. If another program uses port 5001, start the registry on a different port and type, for example, `export REGISTRY=localhost:5002`.

The practice runner reads the last commit or a tag, so make a commit after each change. It is a model. It does not download the actions of Docker: it does their work with the commands `docker build` and `docker push`. It also does not log in to a registry. It only compares the key with the keys that are still good.

The project `octo-org/link-check` is invented, and so is the key in `secrets.txt`. Do not push `nightly.yml` or `links.yml` to GitHub: the practice action is only on your computer. `release.yml` works on GitHub. Make its lockfile there with `gh actions-lock`, and not with the practice runner.

To remove all at the end:

```bash
docker rm -fv shop registry
docker rmi $(docker images -q localhost:5001/bookshop-example/shop)
```
