---
slug: kodi
nav: Kodi
title: Set up StreamCow in Kodi: add-on, pairing, controls
description: Install the StreamCow add-on in Kodi 21 or 22, pair the TV with a code and use the rewind bar, quality settings, subtitles and teletext on your TV.
---
# Set up and use Kodi

Your server delivers the Kodi add-on itself. You need Kodi 21 or 22 on Android TV, Fire TV, Windows, Linux, macOS or a Raspberry Pi. It does not work on Xbox, iPhone, iPad and Apple TV.

## 1. Install the add-on

The exact address for your server is under **Set up Kodi**.

![Set up Kodi page with the address and four steps](d-kodi "Address and steps on your own server")

1. In Kodi, allow *Unknown sources* under *Settings → System → Add-ons*.
2. Go to *Settings → File manager → Add source* and enter the address: `https://<server>/repo/`. “StreamCow” is a good name.
3. Open *Add-ons → Install from zip file*, choose the source “StreamCow” and there `repository.streamcow-….zip`.
4. Open *Install from repository → StreamCow Repository → PVR clients → StreamCow* and install the add-on.

> [!NOTE] With a self-signed certificate the address is `https://<server>/repo/|verifypeer=false`, otherwise Kodi cannot open the source.

On CoreELEC, LibreELEC on a Raspberry Pi 2 and other 32-bit ARM systems, install the **Repository for 32-bit ARM** instead. The link is on the same page.

## 2. Pair

1. Open the add-on settings: *Add-ons → My add-ons → PVR clients → StreamCow → Configure*.
2. Enter the address under **Server address**, for example `https://tv.example.org`. Without a port, 443 is used.
3. With a self-signed certificate only: switch on **Trust any certificate**.
4. Choose **Pair device**. The TV shows a code and a QR code.
5. Scan the QR code with your phone, or open **My devices** → **Pair a device** in the browser and enter the code. Confirm.

![Pairing code with QR code in Kodi](pair "On the TV")

![Pair a device dialog in the browser](d-pair "In the browser")

Channels and guide appear after a few seconds. Each device is then listed under **My devices**, where you can rename it or shut it off with **Block**.

## Watching TV

![Channel list in Kodi](channels "Channel list with the current show")

Two dots in the guide show what is still possible with a programme: green means watch, blue means [record](doc:recordings) after the fact. To see something you missed, go back in the guide, open the show and choose *Play programme*.

![Guide in Kodi with green and blue dots](guide "Guide with dots")

## The rewind bar

Press left during playback and the show appears as a timeline.

![Rewind bar with playback position, target and advert breaks](r-open "White is playback, yellow the target, red is live, purple is adverts")

| Button | Effect |
|---|---|
| Left, right | move the target by 10 seconds, hold to go faster |
| Up | start of the show, press again for the previous one |
| Down | next show |
| OK | jump |
| Stop | back to live |
| Back | cancel |

At the top right you see how far this channel can be rewound and which source is delivering the picture.

### Ad breaks

Purple blocks show when the channel ran adverts. If the target is inside one, the text above it says when it ends. Hold right there and the target stops at the end of the adverts.

![Rewind bar with the target inside an advert break](r-ads "Target inside the adverts, with the time they end")

The times come from the channels’ own cue marks. They only appear if one of your providers passes them on for the channel, currently Joyn or xploreTV. The [home page](home#providers) lists what each provider can do. StreamCow never skips adverts by itself and does not cut them from recordings.

## If it stutters

The player bar has a button for quality and connection. Its test measures the connection to your server and suggests values for quality and buffer, which you accept with one click.

![Quality and connection window with measurements](r-result "Measurement with recommendation")

## Subtitles, audio, teletext

- Choose subtitles and audio tracks in the player as usual.
- **Preferred audio track** in the settings decides whether a channel starts in Dolby or stereo.
- Teletext has to be [switched on on the server](doc:epg). After that the player has its own button for it.

## Encrypted channels

Android brings the required Widevine module. On Linux and Windows it has to be set up in Kodi. A device without Widevine hides the channels it cannot play.

## Add-on settings

![Add-on settings in Kodi](settings "Settings in Kodi")

| Setting | For |
|---|---|
| **Stream format** | DASH is the default. Only use HLS if DASH causes trouble. |
| **Load subtitle tracks** | switch off if you never use subtitles |
| **Preferred audio track** | automatic, Dolby or stereo |
| **Unpair device** | disconnects Kodi from the server |

## Updates

Kodi fetches new versions from your server, at start and every 24 hours. For this, *Settings → System → Add-ons → Updates* has to be set to *Install updates automatically*. New versions reach the server with [StreamCow updates](doc:maintenance).
