"""to_csv.py T0 FILE: writes the lines of customers.py with the clock of the story. T0 is the real second that is 18:00."""
import sys
import time

t0 = int(sys.argv[1])
print("time,version,result")
for line in open(sys.argv[2]):
    at, code, text = line.strip().split(",", 2)
    s = int(at) - t0 + 18 * 3600
    if s < 18 * 3600 - 300:
        continue
    version = text.split()[0] if code != "0" else "-"
    print(f"{time.strftime('%H:%M:%S', time.gmtime(s))},{version},{'paid' if code == '200' else 'failed'}")
