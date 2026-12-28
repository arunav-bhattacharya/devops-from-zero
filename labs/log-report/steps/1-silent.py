errors = 0
try:
    with open("logs/access.log") as log:
        for line in log:
            if line.split()[8].startswith("5"):
                errors += 1
except Exception:
    pass
print(f"server errors: {errors}")
