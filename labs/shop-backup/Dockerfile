# Two practice servers from one image: "bookshop" runs systemd and cron,
# "archive" runs only the SSH server. See compose.yaml.
FROM ubuntu:24.04
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      systemd systemd-sysv dbus cron openssh-server openssh-client \
      sqlite3 shellcheck procps less nano \
 && rm -rf /var/lib/apt/lists/* /etc/ssh/ssh_host_*
COPY --chmod=755 shop-export /opt/bookshop/bin/
COPY --chmod=755 backup.sh /home/zoe/
COPY server.sh /root/
RUN bash /root/server.sh
CMD ["/sbin/init"]
