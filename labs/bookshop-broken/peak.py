"""The most memory that this container used since its start. Linux writes it into this file."""
with open("/sys/fs/cgroup/memory.peak") as f:
    print(f"highest use: {int(f.read()) / 1024 / 1024:.0f} MiB")
