# A server with no open port

These files start a small server in AWS that lets nobody in and installs its app itself. You can do all of it with no AWS account: a free program, moto, answers like AWS on your computer, and a container takes the place of the server.
You need Docker, uv, curl and version 2 of the AWS command line.

1. Watch what happens to an open port: `./open-door.sh`
2. Start the practice AWS: `./practice.sh`
3. Connect this terminal to it: `source practice/env`
4. Make the server: `./server-up.sh`
5. Run the script of its first start in a container: `./rehearse.sh`
6. Follow the lesson "A server with no open door".
7. Delete all of it: `./cleanup.sh`, `./rehearse.sh stop`, `./open-door.sh stop` and `./practice.sh stop`

| File | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `server-up.sh` | Makes the bucket, the role, the security group and the server. With the word `test`, it makes no server |
| `first-start.sh` | The script that the server runs on its first start (user data) |
| `first-start-wrong.sh` | The same script with one wrong word |
| `server-trust.json`, `server-policy.json` | Who may take the role, and what it may do |
| `app/` | The app, and its file for systemd |
| `alarm.sh` | An email when the processor works a lot for ten minutes |
| `cleanup.sh` | Deletes all that the scripts made, and counts what is left |
| `open-rules.sh` | Lists each rule that lets the full internet in |
| `rehearse.sh`, `practice-server.Dockerfile` | A container with systemd that runs the first start |
| `open-door.sh`, `open-door.Dockerfile` | An old server with port 22 and a stranger, in a closed network of two containers |

Use `open-door.sh` only with its own two containers. To try passwords on the server of somebody else is a crime.

## With a real account

Close the terminal of the practice first. Sign in with `aws login --profile learn`, and then `export AWS_PROFILE=learn`.
For a session you also need the Session Manager plugin. The server costs about one cent for each hour, and its address and disk cost a little too. Run `./cleanup.sh` on the same day.
