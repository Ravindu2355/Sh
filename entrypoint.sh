#!/bin/bash

set -e

SSH_USER="${SSH_USER:-rvx}"
SSH_PASS="${SSH_PASS:-ChangeThisPassword}"

adduser -D "$SSH_USER"

echo "$SSH_USER:$SSH_PASS" | chpasswd

ssh-keygen -A

mkdir -p /run/sshd

/usr/sbin/sshd -f /app/sshd_config

node /app/server.js
