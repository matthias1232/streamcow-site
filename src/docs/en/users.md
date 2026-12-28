---
slug: users
nav: Users and packages
title: Manage users, packages and limits in StreamCow
description: Give family and friends their own access, set rights and limits with packages, control registration and Google sign-in, and stop running playbacks.
---
# Users, packages and limits

Give other people an account of their own. You can then set rights and limits per person and withdraw access at any time without changing your own password.

> [!WARNING] Many subscriptions are valid for one household only. Check your providers' terms before you share access.

## Roles

| Role | May |
|---|---|
| **Admin** | do everything |
| **Operator** | manage, but without **Live**, **Users** and **Packages** |
| **End user** | only use the [viewers' site](doc:browser), as far as the package allows |

Admins and operators have no package. Instead, the **Stream limit** on their card under **Users** applies. It starts at 1. Raise it there if you want to watch on several devices at once.

## First a package

A package defines what an end user may do. New accounts automatically get the default package, which initially allows signing in and nothing else.

1. **Packages** → **Create package**.
2. Under **Rights**, switch on what should be allowed: **Live TV**, **Guide (EPG)**, **Catch-up**, **Recordings**, **24/7 channels** and so on.
3. Under **Limits**, set devices, stream accesses and simultaneous streams. 0 streams blocks all playback.
4. Switch off **All channels** if only certain providers or groups should be allowed.
5. Choose a **Duration** and **Save**.

![Dialog for creating a package](d-package-edit "Rights, limits, channels and duration")

If settings contradict each other, such as live TV without streams, StreamCow points it out.

## Then the user

1. **Users** → **Create user**.
2. Enter username and password, choose the role **End user** and the package.
3. **Create**. The person can now sign in at `https://<server>`.

![Dialog for creating a user](d-user-add "The package applies immediately")

![User list with package and usage](d-users "Each card shows package, devices, accesses and streams")

- **Assign package** changes or extends the package. You can also set different limits for one person there.
- **End now** ends the package.
- **Set password** helps when someone has forgotten theirs.
- When a package expires, the default package applies again.

## Registration and Google

Under **Settings** → **Sign-in & accounts**:

![Settings, Sign-in and accounts tab](d-set-accounts "Portal, pending accounts and Google sign-in")

| Switch | Effect |
|---|---|
| **Portal enabled** | without it no end user can sign in |
| **Allow registration** | visitors create an account themselves |
| **Approve new accounts automatically** | when off, they wait for you under **Pending accounts** |

> [!TIP] If your server is reachable from the internet and you don't need registration, switch it off.

**Sign in with Google** needs an OAuth client from the Google Cloud Console. Enter the **Redirect address** shown here there, and **Client ID** and **Client secret** here.

## Who is watching?

**Live** shows all running playbacks, **End** disconnects one immediately. **Statistics** shows duration and data volume by provider, proxy, user, device and channel, also as CSV.

![Statistics with data volume per day](d-stats "Statistics of the last 30 days")
