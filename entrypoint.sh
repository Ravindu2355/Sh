#!/bin/sh

set -e

SSH_USER="${SSH_USER:-rvx}"
SSH_PASS="${SSH_PASS:-ChangeThisPassword}"

if ! id "$SSH_USER" >/dev/null 2>&1; then
    adduser -D "$SSH_USER"
fi

echo "$SSH_USER:$SSH_PASS" | chpasswd

ssh-keygen -A

mkdir -p /run/sshd

/usr/sbin/sshd -f /app/sshd_config

exec node /app/server.js
