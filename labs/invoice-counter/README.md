# The rights of a small script

A script counts invoices in the cloud. One wrong letter in it deletes all of them, because its role has all rights. With these files you see it, and you cut the rights. You need no AWS account: a free program, moto, answers like AWS on your computer.
You need uv, curl and version 2 of the AWS command line.

1. Start the practice AWS: `./practice.sh`
2. Connect this terminal to it: `source practice/env`
3. Follow the lesson "Rights in the cloud".
4. Stop it: `./practice.sh stop`. This also deletes the folder `practice/`.

| File | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `fill.sh` | Puts twelve small invoices into the bucket `bookshop-invoices` |
| `count-invoices.sh` | The script with the wrong letter. **It deletes the full bucket when its role permits it** |
| `count-last-week.sh` | The same script with the right letter |
| `count-repaired.sh` | The script with the right letter and strict mode |
| `requests.sh` | Shows which requests came to the practice AWS |
| `bring-back.sh` | Removes the delete marks from the invoices, when the bucket has versions |
| `new-role.sh` | Makes a role with no rights, for the task |
| `trust.json` | Who may take the role: the user victor |
| `all.json`, `list-only.json`, `one-sentence.json`, `counter.json`, `guard.json` | Policies: all rights, one right, one sentence, the short policy, and a written no |

moto is not AWS. It gives a shorter text for a refused file, and it does not test a `Condition`.
Do not run `count-invoices.sh` against a real bucket.
