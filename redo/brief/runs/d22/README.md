# Runs of the lesson "An image that is ready for the world"

`film.sh OUT.log [FILE.cmds]` runs a list of commands in a copy of `labs/nailbox-release`, and removes all that it made. The logs show the names and ports of the lesson. While a command runs, the names have the prefix `dfz-d22-`, and the ports are 20220 to 20222.

| File | What |
|---|---|
| `film.cmds`, `film4.log` | Each command of the film on the second Mac, with a new installation of Docker (containerd image store). The film and the page show the sizes and the price of this run |
| `film1.log` to `film3.log` | Three earlier runs with the older store `overlay2`. The two times of `pip install` (2 s and 18 s) are from `film1.log`. The price was still 79 euros there |
| `check.sh`, `platform.log` | The script of these runs, and an image for amd64 on a Mac with arm64: the warning and the error |
| `more.cmds`, `more.log` | The exceptions of the page: no secret given, `.dockerignore`, a new secret, a secret in the first stage, `ENV`, a folder for data, the check of Docker, the task |
| `secret.cmds`, `secret.log` | What trivy says about the token, with its standard rules and with a rule of our own |
| `boxes.log` | Each box of the page, from the record itself |
| `Dockerfile.stages` | The Dockerfile of the film before the line `USER` comes |
