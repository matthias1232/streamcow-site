---
slug: troubleshooting
nav: Troubleshooting
title: StreamCow troubleshooting: black screen, login, stutter
description: Solutions for common StreamCow problems: administration not reachable, no channels in Kodi, black picture, stuttering, missing guide and stream limits.
---
# Troubleshooting

First narrow it down. If the channel plays in the browser on the **Now** page, server and source are fine and the problem is the device. If it doesn't play there either, look at **Providers**.

## Installation

### “These ports are already in use”

Another program uses one of the ports, often a web server on 443. The installer shows which one. Stop it or choose other ports, for example `--port 4443 --admin-port 9443`.

### No certificate from Let's Encrypt

The domain has to point to your connection and port 443 from the internet has to reach the server. StreamCow keeps trying. Until then you can open the administration through the IP address.

## Sign-in and access

### The administration does not answer from outside

That is intended: port 8443 only answers your home network and the [allowlist](doc:access).

### Locked out

It almost always still works from your home network. Otherwise `access-reset` helps, see [Maintenance](doc:maintenance).

### Viewers see “No active package”

The default package initially allows signing in only. Assign a [package](doc:users) under **Users**.

## Kodi

### Kodi cannot open the source

With a self-signed certificate the address needs `|verifypeer=false` at the end: `https://<server>/repo/|verifypeer=false`.

### No channels after installation

The device is not paired yet, or the **Server address** is wrong. It starts with `https://` and does not contain the administration port 8443. With a self-signed certificate, **Trust any certificate** has to be on.

### Some channels are missing

The device reports no Widevine, so StreamCow hides encrypted channels. **My devices** shows what was reported. Also check **Channels** → **Visibility**.

### A code does not work

Pairing codes are only valid for a short time. Start pairing on the TV again.

## Playback

### The picture stays black, with or without sound

The most common cause with the RTL channels is [HDCP](doc:channels). The Widevine and HDCP test in the add-on settings shows what your device can do. A second source for the channel helps.

### It stutters or keeps buffering

1. In Kodi, run the connection test from the player bar and accept the recommendation.
2. Connect the device by cable instead of Wi-Fi.
3. Does **Video** run through a slow proxy? Try setting it to direct.

### “Limit reached”

All permitted streams are in use. Kodi shows which device is watching. Stop playback there or under **Live**, or raise the limit of the [user or package](doc:users) or the [provider](doc:providers).

### Some channels don't play in VLC

VLC cannot handle Widevine. Use Kodi or the browser.

## Providers

### “sign-in needed” or “error”

Click **Check**, then **Sign in again**. Can you sign in on the provider's website with the same details? If not, the account is the problem.

### Wrong country

The provider reports a geo-block or shows no channels. You need a [proxy or SmartDNS](doc:network) in the right country. Start with **Same for all**.

### Plex does not connect

If you created a proxy with **VPN (allowed for Plex)**, Plex only uses that one. Check under **Proxies** whether it is switched on and answers to **Test**. Otherwise use **Sign in again** on the Plex card.

### Telerising is unreachable

Check its state under **Settings** → **Services** and click **Restart**. If the container is missing altogether, `docker compose up -d` starts it.

## Guide

### Channels without a guide

Switch on the filter **Only without source or EPG** in the channel list and assign an [EPG source](doc:epg).

### Times are shifted

Check `TZ` in the `.env`, see [Maintenance](doc:maintenance).

## Reading the log

**Status** → **Log** lets you follow along live. For a tricky case:

1. Under **Debug level** choose the level and a duration, mark the matching area and click **Enable**.
2. Trigger the problem again.
3. Use **Search** to filter by channel name.

![Log with debug level, areas and filters](d-log "The debug log switches itself off when the time is up")

> [!WARNING] Remove passwords, tokens and addresses before you pass on excerpts or post them in a forum.
