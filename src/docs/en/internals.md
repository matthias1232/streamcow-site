---
slug: how-it-works
nav: How it works
title: How StreamCow works: architecture, Widevine, API
description: How StreamCow is built, how a stream travels from provider to device, how Widevine and logins are handled, plus API, import and environment variables.
---
# How it works

For everyone who wants to know what happens behind the scenes. You don't need this chapter to set things up.

## Structure

```text
Kodi, browser, VLC
      │  HTTPS
      ▼
Caddy        443 devices · 8443 admin · 5000 Telerising · 4000 easyEPG
      │  internal only
      ▼
StreamCow    Python with FastAPI  ──  PostgreSQL
      │
      ▼
Provider     direct, through a proxy or with SmartDNS
```

Only Caddy is reachable from outside. Database, server, Telerising and easyEPG listen on `127.0.0.1` only.

## The path of a stream

1. The device requests a channel and identifies itself with its token.
2. StreamCow checks package and limits and picks the first free source.
3. It fetches the manifest from the provider, normalises the timeline and replaces the addresses with its own.
4. Video segments travel through the server to the device. If several people watch the same channel, a segment is fetched only once where possible.
5. If the source fails, StreamCow continues from the next one.

So all traffic passes through the server. An HD channel needs roughly 5 to 8 Mbit/s per viewer, and on the go your connection's upload is what counts.

## Encrypted channels

StreamCow decrypts nothing and never sees a key.

- Encrypted segments are passed through unchanged.
- Your device's licence request goes to the provider unchanged, and the answer comes back unchanged.
- Decryption happens in your device's Widevine module.

That is why such channels cannot be recorded, and why devices without Widevine cannot show them.

## Logins and devices

- Passwords of your providers are stored encrypted in the database, with the key in the `.env`.
- Each device gets a token of its own when pairing. You can block it individually.
- Without pairing there are no channels, no guide and no streams.

## API

All endpoints are described on your server at `https://<server>:8443/docs`. Requests from there use your login and change real data.

## Importing data

Bring accounts, channels, users and playlists over from another system with a JSON file:

```bash
docker compose exec -T app python -m streamcow.cli import --dry-run - < import.json
docker compose exec -T app python -m streamcow.cli import - < import.json
```

The first command only counts, the second one writes.

## Useful environment variables

They go under `app` → `environment` in the `docker-compose.override.yml`, as shown for [teletext](doc:epg).

| Variable | Default | Effect |
|---|---|---|
| `STREAMCOW_TELETEXT` | 0 | 1 switches teletext on |
| `STREAMCOW_EPG_CACHE_MB` | 32 | memory for the guide |
| `STREAMCOW_IDLE_TRIM_S` | 300 | frees memory after this many idle seconds |

## Licences

The server is under the MIT licence, the Kodi add-on under GPL-2.0-or-later. StreamCow is an independent project with no connection to TV providers, Kodi, Plex or Tvheadend.
