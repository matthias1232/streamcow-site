---
slug: plex
nav: 24/7 channels from Plex
title: Build 24/7 TV channels from Plex playlists | StreamCow
description: StreamCow turns every Plex playlist into a TV channel with guide and catch-up. How to connect Plex, create playlists and choose the channel numbers.
---
# 24/7 channels from Plex

StreamCow turns every video playlist in Plex into a channel that runs around the clock, with guide and catch-up. When nobody is watching, there is no traffic either.

![24/7 channels in the Kodi guide](247 "Three channels from Plex in the Kodi guide")

## Connect Plex

1. **Providers** → **Add provider** → **Plex**.
2. Click **Sign in with Plex** and confirm on the Plex page. The window notices by itself when you are done.
3. Alternatively use **Sign in with username and password**, including a code from your authenticator app.
4. StreamCow fetches the playlists and creates a channel for each one.

This also covers other users of your Plex server, listed on the card under **Plex users**.

## A playlist becomes a channel

- The channel is called `24x7` plus the name of the playlist.
- Titles play in playlist order, then it starts over.
- The guide reaches 14 days ahead and, by default, 14 days back.
- If you change the playlist, the current show finishes first, then the new schedule applies.
- If you delete it in Plex, the channel disappears too.

Create playlists in Plex or in StreamCow under **24/7 channels** → **Playlists**. To let you search for titles, StreamCow reads the catalogue once a day. **Scan catalogue** on the Plex card does it right away.

![Playlist with five movies and their running times](plexlist "A playlist in StreamCow")

## Plex through a VPN proxy

Without a proxy of its own, StreamCow connects to Plex directly. As soon as there is an entry under **Proxies** with **VPN (allowed for Plex)** switched on, Plex only uses such proxies. If all of them are switched off, Plex stays disconnected instead of going out directly. Plex never uses ordinary proxies. How to add one is explained in [Proxies and DNS](doc:network).

## Numbers and catch-up

Under **Settings** → **Automation**:

| Field | Meaning |
|---|---|
| **Automatic sync** | keeps checking Plex for new, changed and deleted playlists |
| **First channel number** | 24/7 channels follow alphabetically from here, occupied numbers are skipped |
| **Lookback (days)** | 1 to 30 days |
| **Rebuild** | rewrites schedule and guide of all channels |

## If something is off

- **No channel appeared:** Only video playlists count, not music. **Sync now** on the card starts the sync immediately.
- **Playlist changed in both Plex and StreamCow:** The card asks which version should apply.
- **It stutters:** Suitable formats are only copied, others have to be converted by the server. That takes processing power.
