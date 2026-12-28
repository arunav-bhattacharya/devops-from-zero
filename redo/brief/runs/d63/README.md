# Runs of the lesson "The software supply chain"

`run.py` runs lists of commands in one terminal, in a copy of `labs/greenleaf`, and removes all that it made. Its head says how it changes names and ports while a command runs. The keys are made in a temporary folder, and they go away with it. Each cosign call has a proxy that does not exist, so it reaches only the registry on the computer.

| File | What |
|---|---|
| `film.cmds` | Each command of the film |
| `more.cmds` | The exceptions of the page: limits of the policy, wrong key, moved name, attestation, loose file, build cache, hashes, waiting days |
| `film1.log` | Both lists. The film and the page show this run |
| `film2.log`, `film3.log` | `film.cmds` two more times |
| `worked.cmds`, `worked.log` | A signature for a name, a moved name, and the worked example |
| `boxes.log` | Each box of the page from the record itself, then the task (`task.cmds`) and the clean-up |
| `store-off.cmds`, `store-off.log` | The small store is off: uv and pip stop, and do not ask the public store |
| `two-names.cmds`, `two-names.log` | A Docker with the new store for images prints two digests for one image |
