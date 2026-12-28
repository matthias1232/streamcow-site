---
slug: own-sources
nav: Own sources
title: M3U, Xtream and single streams in StreamCow
description: Add your own M3U playlists, Xtream logins and single streams to StreamCow, reload them automatically and merge them with the channels you already have.
---
# Own sources: M3U, Xtream, single streams

Besides TV subscriptions you can add your own lists. They end up in the same channel list and can also step in when another source fails.

## M3U list or stream link

1. **Providers** → **Add provider** → **Own M3U / stream link**.
2. Paste the link or upload a file.
3. Click **Detect**. StreamCow checks the content and tells you whether it is a list or a single channel.
4. Give it a name and click **Save**.

![Dialog for adding your own M3U list](d-src-m3u "A link is enough, the rest is detected")

Single channels can be HLS, DASH, MPEG-TS, RTSP, RTMP and UDP.

### Settings of the list

**Settings** on the source's card opens these fields:

![Settings of an own playlist](d-src-edit "Groups, user agent, EPG link and automatic reload")

| Field | For |
|---|---|
| **Only take these groups** | one group per line, empty means all |
| **User agent (optional)** | only change it if the provider asks for a specific one |
| **EPG link (optional)** | guide in XMLTV format. StreamCow turns it into an EPG source. |
| **Reload automatically** | new channels are added, vanished ones are dropped |
| **How often** | from hourly to weekly |

If a list is suddenly empty or much smaller than usual when reloading, StreamCow removes nothing, to be safe.

## Xtream Codes

1. **Add provider** → **Xtream Codes**.
2. Enter **Server (IP or host name)**, **Port**, **User** and **Password**.
3. **Sign in and load channels**.

Live channels are taken over, movies and series are not.

If you have several logins (lines) with the same provider, don't add several sources. Click **+ Identity** on the card and enter user and password of the extra line. StreamCow then spreads playback over all lines. **Streams per line** starts at 1.

## Manual provider

**Manual provider** is a list you maintain by hand: every entry is a channel with its own address. Handy for a few cameras or fixed streams.

## Matching channels

New channels in your list should often add to a channel you already have from a subscription. There are two ways:

- **Assign automatically** on the source's card: equal names find each other, HD, SD and country prefixes don't matter.
- Unclear cases are collected on the **Assignment** page. Check the suggestion and click **Confirm** or **Reject**.

![Assignment page with suggestions and confidence in percent](d-assign "Review suggestions. Nothing changes without your confirmation.")

An AI can help with difficult names if you like. Enter an OpenAI-compatible service under **AI endpoint** for that. Without one StreamCow only compares names.
