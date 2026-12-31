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

If you use Podman, replace `docker compose` with `podman-compose` and `docker` with `podman`.

## Update

Run the install command again. It recognises the existing installation and only updates it. Data, accounts and settings stay.

```installer
```

Telerising, easyEPG and the Kodi add-on are updated along with it. Pick a time when nobody is watching and nothing is being recorded, because the containers restart.

If you chose a folder of your own, pass it with `--dir` again. The [ready-made VM and the Proxmox container](doc:install) update themselves at night.

## Backup

Three things belong in a backup:

| What | Why |
|---|---|
| `.env` | holds the key without which the stored logins cannot be read |
| database | providers, channels, users, settings, timers |
| volumes | certificates, Telerising, easyEPG, logos and recordings |

```bash
mkdir -p /root/streamcow-backup
cp -p .env docker-compose*.yml /root/streamcow-backup/
docker compose exec -T db pg_dump -U streamcow -h 127.0.0.1 -p 5433 streamcow > /root/streamcow-backup/streamcow.sql
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v:ro -v /root/streamcow-backup:/b alpine tar czf /b/$v.tgz -C /v .
done
```

The volume `streamcow_data` also contains the recordings and can be very large. Back it up the same way if you need it.

> [!WARNING] The backup contains keys and logins. Store it safely, preferably on another device.

## Restore or move

1. Install StreamCow on the new server as usual.
2. Copy the line `STREAMCOW_SECRET_KEY` from the old `.env` into the new one. Leave `STREAMCOW_DB_PASSWORD` as it is.
3. Restore the database:

```bash
docker compose stop app front addons
docker compose exec -T db dropdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db createdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db psql -q -U streamcow -h 127.0.0.1 -p 5433 streamcow < /root/streamcow-backup/streamcow.sql
```

4. Restore the volumes and start everything:

```bash
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v -v /root/streamcow-backup:/b alpine tar xzf /b/$v.tgz -C /v
done
docker compose up -d
```

If the server keeps its address, all devices stay paired. The `front` volume also brings host name, ports and certificate from the old server. Your old passwords apply again afterwards.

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
