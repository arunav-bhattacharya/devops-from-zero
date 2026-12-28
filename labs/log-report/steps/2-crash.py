errors = 0
with open("logs/access.log") as log:
    for line in log:
        if line.split()[8].startswith("5"):
            errors += 1
print(f"server errors: {errors}")
