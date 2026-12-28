"""Close this copy for some seconds: it is not ready, but it lives.   python close.py 30"""
import os, sys, time

open("/tmp/closed", "w").close()
time.sleep(int(sys.argv[1]) if len(sys.argv) > 1 else 30)
os.remove("/tmp/closed")
