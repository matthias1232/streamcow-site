---
slug: recordings
nav: Recordings
title: Record TV with StreamCow: timers and series rules
description: Record single shows, whole series and even shows that have already aired with StreamCow. With storage location, retention, padding and the limits.
---
# Recordings

StreamCow records on the server. Neither Kodi nor the browser has to be running.

## What can be recorded

| | Unencrypted source | Widevine only |
|---|---|---|
| Upcoming show | yes | no |
| Show on air | yes, the missed beginning comes from catch-up | no |
| Already aired | yes, up to 3 days back, as far as the source reaches | no |

If a channel has several sources, one unencrypted source is enough. Whether you may record a show depends on the law and your provider's terms.

## Record a show

**In Kodi:** Select the show in the guide and press *Record*. A blue dot means it still works after the show has aired.

**In the browser:** Open the show under **Programme** and record it, or set a fixed time under **Recordings**, tab **Timers**, with **Create timer**.

![List of finished recordings in Kodi](recordings "Recordings in Kodi")

## Series rules

1. **Recordings** → **Series rules** → **Create series rule**.
2. Enter title and weekdays. **Full-text search** also looks in subtitles and descriptions.
3. **Max. recordings** limits the number, 0 means unlimited.
4. **Apply** creates the timers for the guide data already known.

![Series rules in the browser](autorec "A rule for a crime series")

A rule applies to all channels. The more precise the title, the fewer unwanted matches.

## Storage and retention

Under **Settings** → **Recordings**:

![Settings, Recordings tab](d-set-rec "Settings, “Recordings” tab")

| Field | Default | Meaning |
|---|---|---|
| **Recording directory** | `/data/dvr` | path inside the container, not on the server |
| **Retention (days)** | 30 | older recordings are deleted, 0 keeps everything |
| **Start padding (minutes)** | 10 | starts earlier |
| **End padding (minutes)** | 10 | ends later |

> [!WARNING] If you want to keep recordings for good, set the retention to 0.

### Record to another disk

Leave the recording directory at `/data/dvr` and mount your folder there, here `/mnt/tv`. As root:

```bash
mkdir -p /mnt/tv
chown 1000:1000 /mnt/tv
cd /opt/streamcow
nano docker-compose.override.yml
```

Contents of the file. If it already exists, only add the last two lines under `app`:

```text
services:
  app:
    volumes:
      - /mnt/tv:/data/dvr
```

Then run `docker compose up -d`. It is best to copy existing recordings to the new folder beforehand.

## Play and download

Recordings appear in Kodi under *TV* → *Recordings* and in the browser under **Recordings**. Viewers only see their own recordings on their site and can download them there too.
