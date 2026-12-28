---
slug: guide-teletext
nav: Guide and teletext
title: TV guide (EPG) and teletext in StreamCow
description: Where StreamCow gets its TV guide, how to add XMLTV sources, fix wrong or missing assignments and switch on teletext for Kodi and the web player.
---
# Guide (EPG) and teletext

Most providers deliver their guide along with the channels. You only need another source for channels without one.

![Guide grid in the browser](webguide "The “Programme” page shows all channels on a timeline")

## Where the guide comes from

- the provider itself
- the EPG link of an [own source](doc:sources)
- [easyEPG](doc:telerising), already built in
- any XMLTV address you add yourself

## Add an XMLTV source

1. **EPG sources** → **Create source**.
2. Enter name and address.
3. **Interval (minutes)** sets how often it is reloaded. Twice a day (720) is almost always enough.
4. **Priority:** the lower number is asked first.
5. **Create**, then **Refresh now**.

![Dialog for creating an EPG source](d-epg-add "Large files take a few minutes the first time")

**Determine mappings automatically** connects the channels of the source with yours.

## Wrong or missing guide

1. Open **Channels** and switch on the filter **Only without source or EPG**. It shows all gaps.
2. Expand the channel. **EPG sources** lists every source that knows it.
3. Drag the right one to the top, or pick the matching entry with **Change match**.
4. **Reset** returns to the automatic match.

If times are off by an hour or two everywhere, the server's time zone is wrong. It is set as `TZ` in the `.env` file, see [Maintenance](doc:maintenance).

## Switch on teletext

Teletext is off by default. You switch it on once on the server. As root, create a second file next to the Compose file, `/opt/streamcow/docker-compose.override.yml`:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    environment:
      STREAMCOW_TELETEXT: "1"
EOF
docker compose up -d
```

If the file already exists, only add the missing lines. It survives updates. More teletext switches are listed under [Environment variables](doc:env#teletext). Afterwards **Teletext** shows the sources and how many channels they cover.

![Teletext page 100 over the running picture in Kodi](teletext "This is what teletext looks like in Kodi")

Which source feeds a channel is set in the channel list under **Teletext sources**.
