# A practice server: Ubuntu 24.04 with systemd, an SSH server and Python 3.
# It looks like a small rented server, and the payment service is on it.
FROM ubuntu:24.04
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      systemd systemd-sysv openssh-server sudo python3 python3-apt python3-urllib3 ca-certificates \
 && rm -rf /var/lib/apt/lists/* /etc/ssh/ssh_host_*

# Each server makes its own SSH host keys at its first start.
RUN mkdir -p /etc/systemd/system/ssh.service.d \
 && printf '[Service]\nExecStartPre=\nExecStartPre=/usr/bin/ssh-keygen -A\nExecStartPre=/usr/sbin/sshd -t\n' \
      > /etc/systemd/system/ssh.service.d/hostkeys.conf \
 && printf 'PasswordAuthentication no\nPermitRootLogin no\n' > /etc/ssh/sshd_config.d/practice.conf \
 && systemctl enable ssh.service && systemctl mask console-getty.service

# The user ubuntu can use sudo with no password, as on many cloud servers.
RUN echo 'ubuntu ALL=(ALL) NOPASSWD:ALL' > /etc/sudoers.d/90-ubuntu && chmod 440 /etc/sudoers.d/90-ubuntu

COPY payments.py /opt/payments/payments.py
COPY payments.service /etc/systemd/system/payments.service
RUN mkdir /etc/parcelpost
STOPSIGNAL SIGRTMIN+3
CMD ["/sbin/init"]
