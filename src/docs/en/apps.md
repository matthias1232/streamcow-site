---
slug: apps
nav: VLC and other apps
title: Use StreamCow with VLC, IPTV apps and Xtream
description: StreamCow channels in VLC, IPTV apps, Kodi IPTV Simple or Xtream players: your own channel lists as M3U, single stream accesses and what won't work there.
---
# VLC, IPTV apps and Xtream

StreamCow also hands out your channels as an M3U list or Xtream login. That covers apps without an add-on of their own.

> [!NOTE] VLC and most IPTV apps cannot handle Widevine. Only unencrypted channels play there. Watch everything else in [Kodi](doc:kodi) or [in the browser](doc:browser).

## Create a channel list

1. **Channel lists** → **New list**.
2. Choose your app under **Player**. StreamCow then sets format and options to match.
3. Narrow it down under **Selection by provider, group and country** if you like. The number of remaining channels is shown below.
4. **Save**, then get the address with **Copy list**. **Copy EPG** gives you the address of the guide.

![Dialog for a new channel list](d-list-add "For VLC, StreamCow picks HLS and unencrypted channels only")

It is best to create a separate list for each device. **New address** invalidates the old one in case it fell into the wrong hands.

### In VLC

*Media → Open Network Stream* and paste the address. *View → Playlist* shows the channels.

### In IPTV apps

Enter the address as an M3U playlist and the EPG address as an XMLTV source. Most lists already include the guide.

## Xtream login

Some apps want server, username and password. Every viewer creates this on [their own site](doc:browser):

1. Open **Access** and enter a name.
2. Set **Type** to **Xtream** and click **Create**.
3. Choose “Xtream Codes” in the app and enter the three details.

![Access page for viewers](d-w-access "Viewers create accesses themselves if their package allows it")

## Single stream access

**Stream access** creates a token for HLS, DASH or MPEG-TS, for example for a script or media player.

> [!WARNING] The token is shown only once. Anyone who knows the address watches on your account. Do not pass it on.

## Limits

Every list and token counts as a device of its own, and every playback counts towards the stream limit. Some apps refuse to connect with a self-signed certificate. Only a [valid certificate](doc:access) helps then.
