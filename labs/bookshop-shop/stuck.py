"""Make this copy stuck: its process runs, but it answers nobody."""
import os, signal

os.kill(1, signal.SIGUSR1)
