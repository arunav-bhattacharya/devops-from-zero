# Boxes that cannot hurt the reader's own computer (28 December)

The question for each box: what happens when Docker is off, in a wrong folder, in the wrong terminal, and with own files, an own repository, an own cluster or an own AWS account?

**Read:** 607 boxes of 84 lessons, 83 commands of the tasks, and the answers of the drills.

## How it was tested

- **Wrong place.** The text of the copy button of each box (606 boxes, and the commands of the tasks) was pasted four times: in an own project and in the home folder, with false tools that work and with false tools that fail. The own project had `.env`, `terraform.tfstate`, `logs/`, a Git repository with work that is not committed, and a remote. The home folder was a temporary one with `~/keys`, `~/.ssh/backup_key`, `~/bookshop`, `~/stranger` and more. A sandbox closed the network and all other folders.
- **Before:** 214 boxes changed something there. 21 deleted own files, 26 wrote into own files, 52 changed an own Git repository.
- **After:** no box deletes or changes a file of the reader, and no box touches an own repository. What is left: 4 boxes of tasks and part 1 of d33 make a new file or folder (`silent.csv`, `cheap.csv`, `~/grace/practice`, `~/tom`, `~/zoe`).
- **Right place:** see the last table.

## What could really happen, the worst first

| Lesson | Box | What could happen | Now |
|---|---|---|---|
| d08 | 1, 6 | An own `~/bookshop` with Git: the script stops, but `git reset --hard HEAD~3` runs there. Three commits and all open work are gone | The practice folders are `~/grace/bookshop` and `~/grace/bookshop-start` (also in `labs/git-photos`) |
| d13 | 1 | In a wrong folder there is no `practice/env`, so `aws ec2 run-instances` starts two of the largest servers in the reader's own account, about 17 dollars for each hour | Runs only in the folder of the lab |
| d35 | 1 | An own `~/invoices`: the practice AWS does not start, and the box makes a bucket for everybody in the real account | The folder is `~/teashop-invoices` |
| d13, d14, d35, d80, d81, d83 | all later boxes and the tasks | In a new terminal, the commands go to the real account | Each box begins with `source practice/env &&`, and the step in part 1 says why |
| d79 | 7 | `rm -rf .terraform terraform.tfstate*` deletes the state of an own project | Only in `cloud`, and only after the practice AWS stopped (`&&`) |
| d15, d19, d20, d22, d28, d64, d67 | clean-up | `rm` of `logs`, `.env`, `.dockerignore`, `orders.txt`, `pip.conf`, `out`, `shop-code` in an own project | Only in the folder of the lab |
| d08, d09, d23 to d27, d47, d48, d68 | most | `git reset --hard`, `git commit -am`, `git push`, `git push --force` in an own repository | Only in the practice repository |
| d63 | 5, 7 | `~/keys/cosign.key` is the usual name of a signing key: the clean-up deletes it. A pattern also deleted own images `labels:...` and `stock:...` | The folder is `~/leaf-keys`, and each image has its name in the box |
| d68, d48 | 8, 2 | `rm -rf ~/stranger`, `rm -r ~/names` | `~/bookshop-stranger`, `~/bookshop-names` |
| d47 | 1, task | An own `~/booking`: the lesson commits it and pushes it to its own remote. The task ends with `rm -rf ~/booking` | `~/clinic/booking`; the box stops when `~/clinic` is there |
| d06, d07 | 2 to 6, 2 to 8 | On the reader's own computer: `sudo cp` into `/etc`, `sudo rm`, `crontab -`, a new key in `~/.ssh` | `"on": "bookshop"`. d07 part 1 ends with the line that opens the shell, and the reader types the next three commands there. The tasks begin with the way to the server |
| d37 | all | `ansible-playbook site.yml`: `site.yml` is the usual name in an own Ansible project, so its real servers change | Only in `emails`, and the task begins with `cd` |
| d21, d49 to d58, d70, d74 to d77 | all | `docker compose down -v` deletes the volumes of an own project | Only in the folder of the lab |
| d31 to d34 | later boxes | `terraform destroy` in an own project (it asks first) | Only in the folder of the lab. `mkdir && cp` in d31, so an own `~/teashop/main.tf` stays |
| d39 | 3 | An own namespace `test` in the cluster at work is deleted with all in it | `--context kind-bookshop` |
| d60 | 3, 6 | `linkerd uninstall` and `kubectl rollout restart deployment` hit the cluster at work | `--context kind-rowboat` |
| d43, d47, d48, d56, d59, d64, d67 | the box that installs | The metrics server, Argo CD, Fluent Bit, Istio or Kyverno at work is changed | `--context` or `--kube-context`, and one sentence in the step |
| d24 to d27 | 1 | An own `~/release` or `~/pipeline`: the copy stops, and Git starts in the folder of the course | `cd` is a line of its own, so a failure stops the rest |
| d17, d18, d20, d22, d27, d63, d64 | clean-up | An own container `redis`, `registry`, `web`, `shop`, `db` or `packages` is deleted | One step before the first use: give it a different name with `docker rename` |
| d63, d67 | 7, 8 | `git restore .` takes back all own changes in this folder | The names of the changed files |
| all others with `"in"` | 416 boxes in 81 lessons | New or changed files in a wrong folder | `"in": "<folder>"` |

Nothing to change: d03 (done before), and the boxes that only read.

## d38 (approved sample, not changed)

- Part 1 deletes the containers `once` and `again`, and part 3 deletes `shop`. An own container with one of these names is lost.
- Parts 4 to 7 have no guard for the cluster. Part 5 deletes a Deployment `hello`, and part 7 a Service `web-lb`, in the cluster that `kubectl` uses at this moment.
- Part 2 needs `web.yaml` and `kind-config.yaml` in the folder. In a wrong folder, `kind create cluster` stops the rest. That is good.

## Tested in the right place

The text of the copy button, one box after the other, in a new zsh with a temporary home folder and a copy of `labs/`, on Docker Desktop. Every changed lesson has at least one box in this list. For the AWS lessons, each box also began in a "new terminal" (all AWS variables were taken away first).

| Lessons | Boxes |
|---|---|
| All boxes that changed | d01, d05, d08, d09, d12 to d15, d17 to d21, d23, d24, d28, d29, d31 to d35, d61, d64, d65, d69, d71, d80, d81, d83 |
| Most of the changed boxes | d02 (6), d04 (1), d06 (1 to 6), d07 (1 to 4), d10, d11, d16, d22, d25, d26, d27, d30, d36, d37, d39, d47, d48, d59, d60, d62, d63, d66, d67, d73, d79 |
| One to three boxes | d40 to d46, d49 to d58, d68, d70, d72, d74 to d78, d82, d84 |

Not run in the right place: d07 parts 5 to 8 (an editor and a password), the long boxes of the Kubernetes and database lessons that got only `"in"`, and the tasks except d21, d24 and d80.

**Found by the way:** the registry of d63 part 5 stopped directly after its start (its debug address took the same port 5001, 5 of 5 times). The box has `REGISTRY_HTTP_DEBUG_ADDR=:5002` now (5 of 5 good).

## Still open: shared files

1. **A guard for the cluster, and for the practice AWS.** `"in"` does not help when `kubectl` talks to the cluster at work. A change of 71 lines in `app.js` and `build.py` lets the copy button test `kubectl config current-context` before each later box, and stop when `practice/env` is not there. It needs no change in a lesson. It was built and tested outside of the project; the main session has the file.
2. The command of a task cannot have `"on"` or `"in"`. So the dangerous ones begin with `cd`.
3. `redo/tools/copybox.cjs` never finds the box of a task (`.lab .codebox`): it writes "no copy button" for all lessons.
4. The film of d64 shows `~/keys/shop-db.env`. The page still uses it: an own file with exactly this name would be lost.
5. d63 part 6: the step says "count to 20" after the policy, but the box has no `sleep 20`. With the copy button, the image with no signature can start.
6. `~/cities`, `~/mailer`, `~/tom` and `~/zoe` (d32 to d34) are names that a reader can have. The box then copies into this folder, and it changes no file there. So the names stay.
