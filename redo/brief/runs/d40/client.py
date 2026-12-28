import socket, threading, time, urllib.error, urllib.request as u
def one():
    t = time.time()
    try: r = u.urlopen("http://bookshop/pay", timeout=3); a = str(r.status)
    except urllib.error.HTTPError as f: a = str(f.code)
    except Exception as f: a = "none"
    print(f"{t:.2f} {a}", flush=True)
while True: threading.Thread(target=one).start(); time.sleep(.1)
