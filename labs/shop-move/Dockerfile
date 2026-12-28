# One image for all computers of the lab: name server, resolver, web server and laptop.
FROM ubuntu:24.04
RUN apt-get update -qq \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends \
      nsd unbound nginx python3 openssl ca-certificates curl bind9-dnsutils netcat-openbsd iptables iproute2 >/dev/null \
 && rm -rf /var/lib/apt/lists/* /etc/nginx/sites-enabled/default /etc/unbound/unbound.conf.d/* /etc/nsd/nsd.conf.d/*
# A practice certificate. It is made here, and only this image trusts it.
RUN openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=www.bookshop.example" \
      -addext "subjectAltName=DNS:www.bookshop.example" \
      -keyout /etc/ssl/private/shop.key -out /usr/local/share/ca-certificates/shop.crt 2>/dev/null \
 && cp /usr/local/share/ca-certificates/shop.crt /etc/ssl/shop.crt && update-ca-certificates >/dev/null 2>&1
WORKDIR /shop
