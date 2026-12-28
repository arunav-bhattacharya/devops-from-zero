import sys

errors = 0
try:
    with open("logs/access.log") as log:
        for line in log:
            if line.split()[8].startswith("5"):
                errors += 1
except FileNotFoundError as err:
    print(f"logsum: no such file: {err.filename}", file=sys.stderr)
    sys.exit(2)
print(f"server errors: {errors}")
