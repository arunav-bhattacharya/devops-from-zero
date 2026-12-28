# labs/night-assistant: an AI assistant that only reads

A small assistant for the person on call of the example shop Bookshop. A model on your computer asks for tools, and `assistant.py` runs them. Each tool only reads. The program writes down what was not read, and it looks up each line that the model quotes. It needs no key and no account, and it costs nothing.

| File | What it is |
|---|---|
| `evening/` | The saved evening: three logs and the count of the connections |
| `first.txt`, `checked.txt` | Two orders for the model. The first line names its tools |
| `assistant.py` | The loop, the tools, the list of what was not read, the check of the quotes |
| `measure.py` | Counts how often the answer is right |
| `cases.json`, `make_cases.py` | Twenty old evenings with a known cause. They are examples: we wrote their logs |
| `recorded/` | Our recorded answers |
| `compose.yaml`, `Dockerfile` | The same shop in containers: PostgreSQL 18 with 20 places, the shop, the report script |
| `shop.py`, `report.py` | One order each five seconds. A report that opens connections and closes none |
| `start.sql` | The tables and the users. The last two lines make the small sign-in of the assistant |
| `count.sql`, `count.sh` | Counts the connections of each program |

You need Python 3.10 or newer, with no package.

**With no model.** Our recorded answers are enough for the lesson:

```bash
python3 assistant.py first.txt "The shop saves no orders. Why?" --check --recorded 10
python3 assistant.py checked.txt "The shop saves no orders. Why?" --check --all --recorded 6
python3 measure.py cases 3 --recorded
```

**With a model.** Install Ollama (https://ollama.com). The model has 4.0 GB on the disk. While it works, `ollama ps` showed between 4.5 and 9.7 GB of memory:

```bash
ollama pull qwen3.5:4b
python3 assistant.py checked.txt "The shop saves no orders. Why?" --check --all
```

Is this too large? Use the smaller model of the lesson "Run an AI app" (1.9 GB): put `MODEL=qwen3.5:2b-q4_K_M` in front of the command.

**The shop in containers.** Docker needs the images `postgres:18` and `python:3.13-slim`. No port is open on your computer:

```bash
docker compose up -d --build
./count.sh
python3 assistant.py checked.txt "The shop saves no orders. Why?" --check --all --live
docker compose stop report
docker compose down -v
```

After about two and a half minutes, all free places are gone, and the shop saves no more orders. `PLACES=40 docker compose up -d database` starts the database again with 40 places. All passwords are `practice-only`. They work only inside this practice network.

We saved the evening and the answers on 28 December 2026, with `qwen3.5:4b` and Ollama on a MacBook with an Apple M2 Max. We moved the clock of the logs, so that the evening begins at eight, and we left out the first setup of the database. Other programs ran at the same time, so the times are not exact. Your model writes other answers.
