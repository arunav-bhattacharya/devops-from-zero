# A practice server with systemd. Only for this lab: a normal container
# runs one program and needs no systemd.
FROM ubuntu:24.04
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      systemd systemd-sysv dbus sudo nginx-light procps iproute2 curl less nano \
 && rm -rf /var/lib/apt/lists/*
COPY --chmod=755 sales-report year-report /usr/local/bin/
COPY sales-report.service sales-report.timer /home/victor/
COPY server.sh /root/
RUN bash /root/server.sh && chown -R victor:victor /home/victor
CMD ["/sbin/init"]
