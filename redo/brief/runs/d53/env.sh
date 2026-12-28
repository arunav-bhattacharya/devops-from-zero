# The names and ports of the test runs. Use: . redo/brief/runs/d53/env.sh   (from the project folder). COPY is a copy of the lab.
export TOP=$PWD RUNS=$PWD/redo/brief/runs/d53 
export COMPOSE_PROJECT_NAME=dfz-d53-campus COURSES_PORT=20530 PROM_PORT=20531 GRAFANA_PORT=20532 PROM=http://localhost:20531 GRAFANA=http://localhost:20532
# a folder of the test, never the home folder itself
if [ -d "$HOME/dfz-mirror/tmp" ]; then W="$HOME/dfz-mirror/tmp"; else W="${TMPDIR:-/tmp}"; W="${W%/}"; fi
export COPY=${COPY:-$W/w-d53/campus}
