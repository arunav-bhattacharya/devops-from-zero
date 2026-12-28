# labs/laptop: is each tool ready?

Two small exercises for the lesson "Set up your laptop". Nothing here installs a tool or changes your settings.

| Path | What it is |
|---|---|
| `setup.sh` | It finds a tool, says "done", and your window still does not find the tool |
| `drawer/hello-tool` | A very small tool that only says its version |
| `check.sh` | It asks each tool of the course for its version |

Make the fault, and repair it for one window:

```bash
bash setup.sh
hello-tool
PATH="$PWD/drawer:$PATH"
hello-tool
```

Check your laptop:

```bash
bash check.sh          # the tools that you need now
bash check.sh all      # also the tools for later lessons
```

The exit code is 0 when each tool answers, and 1 when one does not. The check needs a running Docker for the line `engine`.
