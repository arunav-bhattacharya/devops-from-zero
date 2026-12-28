# labs/shoehouse: time, cost and quality of a chat helper

A small chat helper for the shoe shop Shoehouse, and a program that measures it with twenty test questions. It uses a small model on your own computer. It needs no key and no account, and it costs nothing.

| File | What it is |
|---|---|
| `rules.txt` | The eleven rules of the shop |
| `old.txt`, `new.txt`, `warm-short.txt` | Three versions of the instruction for the model |
| `helper.py` | The chat helper: rules, instruction and question go to the model |
| `next.py` | Shows the next pieces that the model can write, each with its chance |
| `health.py` | A health check that looks only at the status code |
| `cases.json` | Twenty questions with the words of a right answer. Two mistakes are in it, for you to find |
| `cases-repaired.json` | The same questions with the repaired words |
| `measure.py` | Asks all questions, and prints time, cost and quality |
| `prices.json` | Example prices for one million tokens. They are not the prices of a real company |
| `limits.json` | The limits of the gate |
| `recorded/` | Our recorded answers: three times twenty for each instruction |

You need Python 3.10 or newer, with no package, and Ollama (https://ollama.com). Get the model one time. The file has 1.9 GB, and the model needs about 2 GB of memory while it works:

```bash
ollama pull qwen3.5:2b-q4_K_M
python3 helper.py old.txt "How long can I send back a bag?"
python3 measure.py old.txt
```

**No Ollama?** Use our recorded answers. Then no model runs, and you get our numbers:

```bash
python3 measure.py old.txt --recorded
```

We recorded them on 28 December 2026 with `qwen3.5:2b-q4_K_M` and Ollama 0.40.22, on a MacBook with an Apple M2 Max. Other programs ran at the same time, so the times are not exact. Your model writes other answers, and your computer has other times.

`measure.py` writes the answers into `answers-<name>.txt`, so that you can read them.

Remove the model when you do not need it: `ollama rm qwen3.5:2b-q4_K_M`
