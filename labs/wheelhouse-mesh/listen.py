"""listen.py [SECONDS]: shows the text of each call to port 8000 that crosses this node. listen.sh starts it."""
import re, socket, sys, time

ALL = 0x0003                                           # each packet, in and out
seconds = float(sys.argv[1]) if len(sys.argv) > 1 else 20
wire = socket.socket(socket.AF_PACKET, socket.SOCK_DGRAM, socket.ntohs(ALL))
end, seen = time.monotonic() + seconds, set()
print("listening ...", flush=True)
while (left := end - time.monotonic()) > 0:
    wire.settimeout(left)
    try:
        packet = wire.recv(65535)
    except TimeoutError:
        break
    if packet[0] >> 4 != 4 or packet[9] != 6:
        continue                                       # not IPv4, or not TCP
    ip = (packet[0] & 15) * 4                          # length of the IP header
    if int.from_bytes(packet[ip + 2:ip + 4], "big") != 8000:
        continue                                       # not for the payments
    data = packet[ip + (packet[ip + 12] >> 4) * 4:]
    number = packet[12:20] + packet[ip:ip + 8]         # one packet can cross two interfaces
    if not data or number in seen or data.startswith(b"GET /ready"):
        continue
    seen.add(number)
    text = re.sub(r"[^ -~]", ".", data.decode("latin-1"))
    print(text[:21] + " ... " + text[-24:], flush=True)
