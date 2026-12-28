---
slug: first-steps
nav: First steps
title: First steps with StreamCow after installation
description: Sign in for the first time, add a source, watch a channel and pair your first device. Includes a short tour through the StreamCow web interface.
---
# First steps

The server is running. Now you sign in, add the first source and watch the first channel.

## Sign in

Open the administration address, for example `https://192.168.1.10:8443`. With a self-signed certificate the browser warns the first time. That is expected and you can accept the warning.

![Sign-in page with fields for username and password](d-login "Sign in as admin with the password from the installation")

Forgotten the password? The install command sets a new one:

```installer
--reset-password
```

## The first source

1. Open **Providers** and click **Add provider**.
2. Choose your provider. The line below its name tells you whether you need an account.
3. Sign in with the login of your subscription.
4. StreamCow loads the channel list and sorts it in. **View channel list** takes you straight there.

![Provider selection in a side panel](add "Add provider: TV providers first, then Telerising and own sources")

Want to try it without an account first? ORF ON and Yallo need no sign-in, Zattoo and Teleboy also work anonymously. The providers do check which country you are in, though.

## The first channel

Open **Now**. Every tile is a channel with its current show, and the play symbol starts it right in the browser. That tells you the source and the server work before you set up the TV.

Then set up [Kodi](doc:kodi) or pair another device.

## A tour of the interface

| Area | Pages |
|---|---|
| Home | **Now** shows running channels, viewers and the health of your sources |
| TV | **Programme**, **Channels**, **Recordings**, **24/7 channels** |
| Sources | **Providers**, **Proxies**, **DNS**, **EPG sources**, **Teletext** |
| Audience | **My devices**, **Stream access**, **Channel lists**, **Statistics**, **Live**, **Users**, **Packages**, **Set up Kodi** |
| System | **Status**, **Settings**, **About StreamCow** |

- Ctrl+K opens the search at the top. It finds channels, shows, recordings and settings.
- Language (English, German) and light or dark design are at the top right.
- In **Settings** each card saves on its own. **Search settings** finds a field without knowing its tab.

## Worth doing right away

- Raise your own **Stream limit** under **Users** if you want to watch on several devices at once. It starts at 1.
- Check the [recording folder and retention](doc:recordings). By default recordings are deleted after 30 days.
- Set up a [backup](doc:maintenance).
- Create separate [users](doc:users) for other people instead of sharing the `admin` password.
