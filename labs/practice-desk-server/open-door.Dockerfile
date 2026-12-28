# The old server of the story, and the stranger: the same small image.
FROM ubuntu:24.04
RUN apt-get update \
 && apt-get install -y --no-install-recommends openssh-server sshpass \
 && rm -rf /var/lib/apt/lists/* && mkdir -p /run/sshd
