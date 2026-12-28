# A shop that does not wait for the email

A small shop takes orders, and a second program sends the emails. With these files you stop the second program, and see what the customer gets: first with a direct call, then with a queue. You also stop a worker at a bad moment, and make the second try harmless.
You need uv, curl and version 2 of the AWS command line. You need no AWS account and no Docker: a free program, moto, answers like AWS on your computer. Money and emails are only lines in a list.

1. Start the shop: `./practice.sh`
2. Connect this terminal to it: `source practice/env`
3. Follow the lesson "Functions and queues".
4. Stop it: `./practice.sh stop`. This also deletes the folder `practice/`.

| File | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice shop. It uses the ports 5070 and 5071. For different ports: `PORT=5080 MAIL_PORT=5081 ./practice.sh` |
| `mailer.sh`, `mailer.py` | The mail program: `./mailer.sh start` and `./mailer.sh stop` |
| `order_direct.py` | The order page that calls the mail program and waits |
| `order.py` | The order page that puts a message into the queue |
| `order_key.py` | The order page that gets its number before the first try |
| `worker.py` | Takes a message, sends the email, deletes the message. `--die` stops it before the delete |
| `worker_once.py` | The same, with a list of the sent numbers |
| `function.py` | Only the work for one message, in the form of a Lambda function |
| `cloud.py` | A small stand-in for Lambda. It starts `function.py` when a message is there |
| `take.sh` | Asks the queue one time, and does not delete the message |
| `look.py`, `empty.py` | Show the shop, and empty it |
| `failed.json` | The rule for messages that failed three times |
| `repair.py` | Sends a failed message again, with a good address |
| `role.json` | The rights of the function: take and delete, on one queue |
| `points.py` | The program for the task |
| `teashop.py` | The parts that all programs share |

moto is not AWS. It keeps one copy of each message in its memory. So it never gives a message two times by itself, and it forgets all messages when it stops.
