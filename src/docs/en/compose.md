---
slug: compose
nav: Docker Compose
title: StreamCow with Docker Compose: ready-made file, start and backup
description: Generate a filled-in Compose file for StreamCow, start it with Docker, Podman, Portainer or Dockge, and update, back up and restore it.
---
# StreamCow with Docker Compose

If you manage your containers yourself, use a Compose file of your own. For everyone else the [command](doc:install) is easier: it does the same and also creates the first user.

## Generate the file

The [form](home#install) fills it in, choose “As a Compose file” there. Ports, time zone and folders are preset, Telerising and easyEPG are included. Only the address of your server is missing.

| Setting | Meaning |
|---|---|
| Folder for the Compose file | all commands run there later |
| Data | in volumes managed by Docker or Podman, or in a folder of your own |
| Separate folder for recordings | optional, for example on a large disk |
| Keys | in a file of their own, or directly in the Compose file |

Your browser creates the keys at random. They are not transmitted or stored anywhere.

> [!WARNING] Keep the file with the keys safe. `STREAMCOW_SECRET_KEY` encrypts your logins. Without it they are lost.

## Start

Docker with Docker Compose, or Podman with podman-compose, must be installed. The form shows the commands with your folders. With the defaults they look like this:

```bash
sudo mkdir -p /opt/streamcow
sudo nano /opt/streamcow/compose.yaml
sudo nano /opt/streamcow/streamcow.env
sudo chmod 600 /opt/streamcow/compose.yaml /opt/streamcow/streamcow.env
cd /opt/streamcow && sudo docker compose up -d
```

`nano` opens an empty file. Paste the copied text, save with Ctrl+O and Enter, and close with Ctrl+X.

After a minute or two, open `https://<server>:8443` and create the first user. Do it right away, because until then anyone on the network can.

### Portainer and Dockge

1. In the form, set “Keys” to “Directly in the Compose file”.
2. Create a new stack and paste the Compose file.
3. If the data goes into a folder of your own, create it first with the commands from the form. The server writes as user 1000.

### Fedora, RHEL and relatives

With folders of your own, every entry ends in `:z` so that SELinux allows access. If the recordings are on a network drive, remove the `:z` there. Also open the ports in the firewall:

```bash
sudo firewall-cmd --permanent --add-port={443,8443,5000,4000}/tcp
sudo firewall-cmd --reload
```

## Update

```bash
cd /opt/streamcow
sudo docker compose pull
sudo docker compose up -d
```

Pick a time when nobody is watching and nothing is being recorded.

## Back up

The form shows the commands with your folders. Afterwards everything is in the folder `backup` next to the Compose file:

| File | Contents |
|---|---|
| `compose.yaml`, `streamcow.env` | your details and keys |
| `database.sql` | providers, channels, users, settings, timers |
| `data.tar.gz` | certificate, Telerising, easyEPG, logos |
| `caddy.tar.gz` | certificates from Let's Encrypt |

Recordings are not included, they can be very large. Copy the folder to another device.

## Restore

1. On the target machine, put the folder `backup` into the folder of the Compose file.
2. Run the commands from the form. They start the containers, load database and files and start everything again.
3. Sign in with your old password.

If the machine has a new address, enter it under **Settings** > **Access**. The ports are there too, see [Address, ports and certificate](doc:access).
