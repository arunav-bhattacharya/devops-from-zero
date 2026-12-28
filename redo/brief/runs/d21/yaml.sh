#!/bin/bash
# The small YAML of step 7, read by a program, and what one wrong space does to a Compose file.
R=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d); cd "$W" || exit 1; mkdir demo; cd demo
{
printf 'tool: hammer\nprice: 12\n' > one.yaml; printf 'hammer:\n  price: 12\nsaw:\n  price: 20\n' > two.yaml; printf 'colours:\n  - red\n  - blue\n' > list.yaml
for f in one two list; do echo "--- $f.yaml"; cat $f.yaml; echo "read:"; uv run -q --with pyyaml python -c 'import sys,json,yaml; print(json.dumps(yaml.safe_load(open(sys.argv[1]))))' $f.yaml; done
printf 'hammer:\n  price: 12\n colour: red\n' > wrong.yaml; echo "--- wrong.yaml, one space too few before colour"; cat wrong.yaml; echo "read:"; uv run -q --with pyyaml python -c 'import sys,yaml
try: yaml.safe_load(open(sys.argv[1]))
except yaml.YAMLError as e: print(e)' wrong.yaml
printf 'services:\n  redis:\n    image: redis:8.10.3\n' > compose.yaml; echo "--- good"; docker compose config; 
printf 'services:\n  redis:\n  image: redis:8.10.3\n' > compose.yaml; echo "--- image two spaces to the left"; cat compose.yaml; docker compose config; echo "exit $?"
printf 'services:\n  redis:\n    image: redis:8.10.3\n   restart: always\n' > compose.yaml; echo "--- restart one space to the left"; cat compose.yaml; docker compose config; echo "exit $?"
printf 'services:\n  redis:\n    image:redis:8.10.3\n' > compose.yaml; echo "--- no space after the colon"; docker compose config; echo "exit $?"
} > "$R/yaml.log" 2>&1
sed -i.bak "s#$W##g; s#/private##g" "$R/yaml.log"; rm -f "$R/yaml.log.bak"; rm -rf "$W"; cat "$R/yaml.log"
