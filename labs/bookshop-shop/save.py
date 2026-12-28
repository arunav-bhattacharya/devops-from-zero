"""Write one invoice into the folder, as the shop does after an order: python save.py 1042 40"""
import pathlib, sys

number, euros = int(sys.argv[1]), int(sys.argv[2])
file = pathlib.Path("/invoices") / f"{number}.txt"
file.write_text(f"Invoice {number}: {euros} euros\n")
print("saved", file)
