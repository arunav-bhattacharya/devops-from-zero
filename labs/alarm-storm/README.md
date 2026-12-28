# labs/alarm-storm: group the alarms of one night

Example alarms of an online bookshop, and a short script that puts them into groups. You need only Python 3. The scripts install no package and send nothing over the network.

| Path | What it is |
|---|---|
| `ten.csv` | Ten alarms of the first night. Group them by hand first |
| `alarms.csv` | The first night: 300 alarms in four minutes |
| `night2.csv` | A second night with a different fault: 96 alarms |
| `places.csv` | Which machine stands in which rack: 60 lines |
| `ten-causes.csv`, `alarms-causes.csv`, `night2-causes.csv` | The true cause of each alarm, in the same order. Only the count of the mistakes reads these files |
| `group.py` | Puts the alarms into groups, and counts its mistakes |
| `alertmanager.yml` | The rule of the place for Alertmanager, and a rule that mutes the alarms behind a dead network box |
| `make_alarms.py` | Makes all files with the end `.csv` again |

## Group the alarms

```bash
python3 group.py ten.csv --by time
python3 group.py --by time                              # the file alarms.csv
python3 group.py --by time,place
python3 group.py --by time,place,words --like 0.5
python3 group.py --by time,place,words --like 0.6
python3 group.py night2.csv --by time,place,words
```

| Option | What it does | Normal value |
|---|---|---|
| `--by` | The rules: `time`, `place`, `words`. Time is always on | `time` |
| `--gap` | An alarm joins a group if the last alarm of this group came less than so many seconds ago | 60 |
| `--like` | How equal two texts must be, from 0 to 1 | 0.6 |
| `--places` | The list with a name and its place in each line | `places.csv` |

The rule `words` looks only at alarms with no place. Without the rule `place`, it looks at all alarms.

The output has one line for each group: how many alarms it has, and the alarm to read first. Then it has the number of groups, and the mistakes:

- **hidden**: the alarm stands in a group where most alarms have a different cause. Nobody looks at it.
- **split**: the alarm stands apart from the main group of its cause.
- **right**: all others.

If no file with the causes is there, the script prints no mistakes. You can use it for your own alarms then: a file with a time such as `01:40:02`, a comma and the text (with no comma in it), and a list of your places.

## These are not real alarms

`make_alarms.py` invents them, so we know each cause. We also decided the faults and the texts, so the rules fit the first night better than they fit a real one. `python3 make_alarms.py --seed 2` makes the same faults with other times. `python3 make_alarms.py` gives the files of the lesson again.

## For the lessons after this one

- `alarms.csv` and `night2.csv` have one alarm for each line, with the time first. Count the lines of each minute, and you have a small series of numbers.
- `alarms-causes.csv` shows the form for a list of true answers: one word for each line, in a file of its own, and only the check reads it.
- Do not change these files. Add a new folder or a new file beside them.
