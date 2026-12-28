"""listen.py: wait for one connection on port 20112 and print its first bytes, as a computer on the way can read them."""
import socket

with socket.create_server(("127.0.0.1", 20112)) as door:
    door.settimeout(60)
    print("port 20112 is open for one minute", flush=True)
    line, _ = door.accept()
    with line:
        print(line.recv(300))
