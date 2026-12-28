# A practice server: Ubuntu with systemd, as on a new server in AWS.
# Only for this lab: a normal container runs one program, with no systemd.
FROM ubuntu:24.04
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      systemd systemd-sysv dbus sudo ca-certificates curl \
 && rm -rf /var/lib/apt/lists/* \
 && useradd -m -s /bin/bash ssm-user \
 && echo 'ssm-user ALL=(ALL) NOPASSWD: ALL' > /etc/sudoers.d/ssm-user
CMD ["/sbin/init"]
