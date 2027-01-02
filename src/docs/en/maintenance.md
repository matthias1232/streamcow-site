---
slug: maintenance
nav: Updates and backup
title: Update, back up and move StreamCow
description: Update StreamCow, back up database and keys, move to a new server, and the most important commands for logs, restarts and resetting the password.
---
# Updates, backup and commands

All commands on this page run as root on the server, in the installation folder:

```bash
sudo -i
cd /opt/streamcow
```

If you use Podman, replace `docker compose` with `podman-compose` and `docker` with `podman`. If you started the containers with a [Compose file](doc:compose) of your own, the commands there apply.

## Update

Run the install command again. It recognises the existing installation and only updates it. Data, accounts and settings stay.

```installer
```

Telerising, easyEPG and the Kodi add-on are updated along with it. Pick a time when nobody is watching and nothing is being recorded, because the containers restart.

If you chose a folder of your own, pass it with `--dir` again. The [ready-made VM and the Proxmox container](doc:install) update themselves at night.

## Backup

One command writes everything important into one file:

```installer
--backup /root/streamcow.tar.gz
```

It holds the database, settings, keys, certificates, Telerising and easyEPG. StreamCow keeps running meanwhile. Recordings can be very large and are therefore left out; add `--with-recordings` to include them. If you name an existing folder instead of a file, the file gets the date as its name.

> [!WARNING] The file contains keys and logins. Store it safely, preferably on another device.

### In the ready-made VM and the Proxmox container

On Proxmox the easiest way is to back up the whole [VM or container](doc:proxmox#back-up-and-restore). Otherwise the script is already there:

```bash
sudo sh /var/lib/streamcow-install.sh --backup /root/streamcow.tar.gz
```

### Every night by itself

```bash
mkdir -p /root/backup
echo '15 4 * * * root sh /root/streamcow-install.sh --backup /root/backup && find /root/backup -name "streamcow-*.tar.gz" -mtime +14 -delete' > /etc/cron.d/streamcow
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/install/install.sh -o /root/streamcow-install.sh
```

This backs up at 4:15 and deletes backups after 14 days. Copy the folder to another device regularly. Minimal systems have no cron, install the package `cron` or `cronie` there.

## Restore or move

Copy the file to the machine. On a new one without StreamCow, this command installs everything and loads the backup:

```installer
--restore /root/streamcow.tar.gz
```

If StreamCow is already running there, the backup replaces its data only with `--overwrite`:

```installer
--restore /root/streamcow.tar.gz --overwrite
```

Afterwards the users, passwords and ports from the backup apply again, and paired devices stay paired. If the old server used an IP address, StreamCow takes the one of the new machine. You then enter it on your devices as well. A name such as `tv.example.org` stays, use `--host` to set a different one.

You can also move from Docker to Podman, or from the ready-made VM to an ordinary Linux.

## Useful commands

| Task | Command |
|---|---|
| Are all containers running? | `docker compose ps` |
| Follow the log | `docker compose logs -f app` |
| Restart the server | `docker compose restart app` |
| Stop and start everything | `docker compose down`, then `docker compose up -d` |
| Locked out: clear the allowlist | `docker compose exec app python -m streamcow.cli access-reset` |
| Is a recording running or about to start? | `docker compose exec app python -m streamcow.cli busy` |

The install command sets a new password for `admin`:

```installer
--reset-password
```

## Settings in the .env

Address, ports and certificate in the `.env` are initial values only. After installation, whatever is set in StreamCow applies. You can change the time zone there, for example `TZ=Europe/Vienna`, followed by `docker compose up -d`.

All other variables with defaults and possible values are listed under [Environment variables](doc:env).

Your own additions belong in `docker-compose.override.yml`. Every update replaces the `docker-compose.yml`.

## Uninstall

> [!WARNING] `down -v` deletes everything: database, recordings and settings. This cannot be undone.

```bash
docker compose down -v
rm -r /opt/streamcow
```
