"""measure.py ADDRESS CALLS: the time of one call after the other, in milliseconds.
It runs in a Pod:  kubectl exec -i deploy/app -c web -- python - http://boats/free 2000 < measure.py"""
import sys
from time import perf_counter
from urllib.request import urlopen

address, calls = sys.argv[1], int(sys.argv[2])
for _ in range(100): urlopen(address, timeout=5).read()      # warm up
times = []
for _ in range(calls):
    start = perf_counter()
    urlopen(address, timeout=5).read()
    times.append((perf_counter() - start) * 1000)
times.sort()
print(f"{calls} calls: median {times[calls // 2]:.2f} ms, slowest 1 percent from {times[calls * 99 // 100]:.2f} ms")
