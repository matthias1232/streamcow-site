---
slug: environment-variables
nav: Environment variables
title: StreamCow: every .env variable with its default
description: Every StreamCow environment variable with its default and possible values, from ports and anonymous identities to teletext and 24/7 channels.
---
# All environment variables

Almost everything is set in the interface. For the rest there are variables in the file `/opt/streamcow/.env`. This page lists all of them with default and possible values. You only need the ones you want to change.

## Setting variables

The variables under [Basic settings](#basic-settings) work straight from the `.env`. All others only reach the server once you pass the file through. You do that one time. If `docker-compose.override.yml` already exists, just add the line `env_file: .env` under `app`. Otherwise create it as root:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    env_file: .env
EOF
```

The file survives updates.

After that, one line per variable at the end of the `.env` is enough, for example:

```text
STREAMCOW_ANON_IDENTITIES=3
STREAMCOW_TELETEXT=1
```

```bash
docker compose up -d
```

The last command applies the change and restarts the server. Running playback is interrupted briefly. `docker compose restart` is not enough.

> [!TIP] To return to the default, delete the line. An empty value is not always the same as the default. Write decimals with a point. If the server no longer starts after a change, `docker compose logs app` shows the reason.

## Provider codes

Some variables expect a list of providers. They use these codes:

| Provider | Code |
|---|---|
| xploreTV | `xploretv` |
| Joyn Germany, Austria | `joyn`, `joynat` |
| ORF ON | `orfon` |
| PŸUR | `pyurde` |
| simpliTV | `simplitv` |
| Teleboy | `teleboych` |
| waipu.tv | `waipu` |
| Yallo | `yalloch` |
| Zattoo Germany, Austria, Switzerland | `zattoode`, `zattooat`, `zattooch` |
| Your own playlists | `custom` |

## Basic settings

The installer writes these values. Address, ports and certificate only apply on the first start. After that the setting in StreamCow counts, see [Address, ports and certificate](doc:access).

```env setup
```

## Installer only

Neither belongs in the `.env`. Put them in front of `sh` when you run the installer, for example `sudo STREAMCOW_ENGINE=podman sh`.

```env installer
```

## Providers and identities

[Providers](doc:providers#simultaneous-streams-and-identities) explains what an identity is.

```env accounts
```

## Playback and source switching

```env sessions
```

## Streams and rewind

```env streams
```

## Checking sources

```env scan
```

## Guide

```env epg
```

## Teletext

```env teletext
```

## Plex

```env plex
```

## 24/7 channels from Plex

The defaults keep traffic low. For most servers only the first five matter.

```env p247
```

## Kodi add-on

```env kodi
```

## Sign-in and security

```env security
```

## Performance and memory

Only change something here if you want to solve a specific problem.

```env performance
```

## Logs and troubleshooting

```env debug
```

## Internal values

The image or the Compose file sets these correctly, or they are meant for developers. Leave them as they are.

```env internal
```
