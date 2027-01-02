---
nav: Overview
title: StreamCow documentation: setup and daily use
description: The complete StreamCow manual: install the server, add providers and playlists, pair Kodi, record, create users, update and back up. With screenshots.
---
# Set up and use StreamCow

StreamCow runs on your own server and turns streaming subscriptions, playlists and Plex into one channel list for Kodi, the browser and other apps. This manual shows how to set it up and what every page of the interface does.

![Start page of the interface with tiles of the running channels](now "The “Now” page: what is on, who is watching and whether the sources are healthy")

## The quickest way to a picture

1. [Install the server](doc:install): one command on a Linux machine, a ready-made VM, a [Proxmox container](doc:proxmox) or a [Compose file](doc:compose).
2. [Sign in and add your first source](doc:start), for example a TV subscription or an M3U list.
3. [Connect Kodi](doc:kodi) or simply [watch in the browser](doc:browser).

Allow a good half hour for these three steps. Everything else can be set up later, bit by bit.

## What do you want to do?

| Goal | Chapter |
|---|---|
| Add a TV subscription such as Zattoo, Joyn or waipu.tv | [Providers](doc:providers) |
| Use o2 TV, blue TV, Salt TV and others through Telerising | [Telerising and easyEPG](doc:telerising) |
| Add your own M3U or Xtream source | [Own sources](doc:sources) |
| Build a channel from a Plex playlist | [24/7 channels from Plex](doc:plex) |
| Send a provider through a proxy or SmartDNS | [Proxies and DNS](doc:network) |
| Sort channels and choose backup sources | [Channel list](doc:channels) |
| Record shows | [Recordings](doc:recordings) |
| Connect VLC or an IPTV app | [Other apps](doc:apps) |
| Give family or friends access | [Users and packages](doc:users) |
| Watch while travelling | [Address, ports and certificate](doc:access) |
| Let an AI set up channels, guide and Plex | [AI assistant](doc:assistant) |
| Update and back up | [Maintenance](doc:maintenance) |
| Track down a problem | [Troubleshooting](doc:trouble) |
| Look up fine-tuning in the `.env` | [Environment variables](doc:env) |

## How it fits together

- **Providers** are your sources: TV subscriptions, Telerising, your own lists and Plex.
- Every channel of a source starts out as a service of its own. StreamCow combines identical services into one channel with several sources.
- Your devices only ever talk to StreamCow, never to the provider directly.
- Encrypted channels stay encrypted all the way. Decryption happens on your device only, see [How it works](doc:internals).

## What StreamCow is not

- It does not come with any channels. You need your own account with each provider and have to follow its terms.
- It does not support antenna, cable or satellite cards. Tvheadend is the right choice for those.
- Encrypted channels can be watched but not recorded.

> [!NOTE] Words in bold appear exactly like that in the interface. The pictures come from a test server, and almost all channels on it are invented.
