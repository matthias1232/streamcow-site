---
slug: channels
nav: Channel list
title: Sort channels and set backup sources in StreamCow
description: Sort, number and merge channels in StreamCow, prioritise several sources per channel and decide which one takes over automatically when another fails.
---
# Channel list and priorities

**Channels** decides what appears in Kodi, in the browser and in apps. This one list applies to all devices.

![Channel list with one channel expanded to show three sources](pool "One channel with three sources, the top one is first choice")

## How the list is organised

| Section | Contents |
|---|---|
| **Favourites** | channels with a number of their own, in your order |
| **24/7** | channels from Plex, alphabetical |
| **More channels** | everything else, alphabetical, including automatically created channels |
| **Switched off** | not visible on devices |

- **Sort:** Drag a favourite to another place.
- **Make it a favourite:** Drag a channel to the top or choose **Add to favourites** in its details.
- **Hide:** Switch the channel off. It is kept and can be switched on again any time.
- **New:** **New channel** creates an empty channel you drag sources into.

## Several sources for one channel

Expand a channel to see its sources. Rank 1 is tried first. If it does not answer or its streams are taken, StreamCow uses the next one, even in the middle of a show.

- **Add a source:** Drag an entry from **Free services** in the side panel onto the channel.
- **Change the order:** Drag a source. The channel then has its own order, **Back to default** removes it.
- **Combine two channels:** In the details, pick the other channel under **Merge** and choose **Take over here**.
- **Remove a wrong source:** **Detach** turns it back into a channel of its own.

**Assign automatically …** combines all channels with the same name in one go.

## Order of the providers

The **Priorities** tab decides which provider generally comes first. It applies to all channels without an order of their own.

![Priorities tab with the order of the providers](prio "Top is first choice")

A good order puts providers with the best quality and plenty of streams at the top, scarce or slow ones at the bottom.

## The other tabs

- **Visibility:** hide channels for a user or a device, for example for a weak player.
- **Unavailable:** channels no source currently offers.
- **Quality:** measured resolution, frame rate and sound per provider.
- **Usage:** how many streams are in use per provider right now.

![Quality tab with resolution and frame rate per service](d-quality "The values are measured, not taken from the channel's name")

## RTL stays black?

Some providers require at least HDCP 2.0 on the HDMI cable for the RTL channels. If your TV or AV receiver cannot do that, the picture stays black. If another of your providers has the channel without this requirement, StreamCow switches this device over to it. So a second provider as a backup source often solves the problem.
