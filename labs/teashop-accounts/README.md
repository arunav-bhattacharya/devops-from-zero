# Many accounts, one set of rules

A test script makes the table of the live shop small, because test and production stand in one account. With these files you see it. Then you build four accounts, run the same script again, and hang a rule above production. You need no AWS account: a free program, moto, answers like AWS on your computer.
You need uv, curl, Python 3 and version 2 of the AWS command line.

1. Start the practice AWS: `./practice.sh`
2. Connect this terminal to it: `source practice/env`
3. Follow the lesson "Many accounts, one set of rules".
4. Stop it: `./practice.sh stop`. This also deletes the folder `practice/`. Then close the terminal window.

| File | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `shop-test.sh`, `sign-in-tests.sh` | The test script with the fault. **It changes a table that it did not make** |
| `shop-test-safe.sh` | The same test, but it asks for the account number first |
| `size.sh`, `back-to-500.sh` | Show the size of the live table, and repair it |
| `top.sh` | Makes the top account and the organization, and puts the old account into it |
| `roles.sh` | Makes the roles and the profiles, and deletes the old user with all rights |
| `prompt.zsh` | Shows the profile in your prompt, only for this window: `source prompt.zsh` |
| `admin.json`, `reader.json`, `pipeline.json`, `trust.json` | The policies of the roles, and who may take them |
| `guard.json`, `guard-but-pipeline.json`, `live-rule.json` | The rule: a no for all, then with an exception, then with a guard for the exception |
| `answer.py` | Calculates the answer from the rule above and the policy inside |
| `start-moto.py`, `lib.sh` | Parts of the practice AWS |

Where moto is not AWS:

- It stores a rule above an account, but it does not obey it. So `answer.py` calculates the answer. It is our sum, and not an answer of AWS.
- It does not count the reads of a table, so nobody is refused at size 1.
- It has no invitation for an old account, and `top.sh` puts it in directly.
- It cannot make an organization trail with a bucket in a different account, and it writes no log.
- The account numbers are examples from the documentation. AWS chooses the number itself.

Do not run `shop-test.sh` against a real account. Its third line stops it in a window that is not connected to moto.
