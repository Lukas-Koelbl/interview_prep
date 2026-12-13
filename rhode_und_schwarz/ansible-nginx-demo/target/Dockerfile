FROM debian:bookworm-slim

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    openssh-server \
    python3 \
    sudo && \
    rm -rf /var/lib/apt/lists/*

RUN useradd -m -s /bin/bash ansible && \
    echo 'ansible:ansible' | chpasswd && \
    echo 'ansible ALL=(ALL) NOPASSWD:ALL' \
    > /etc/sudoers.d/ansible && \
    chmod 0440 /etc/sudoers.d/ansible

RUN mkdir -p /run/sshd && \
    printf 'PasswordAuthentication yes\nPermitRootLogin no\n' \
    > /etc/ssh/sshd_config.d/ansible.conf

EXPOSE 22

CMD ["/usr/sbin/sshd", "-D", "-e"]

