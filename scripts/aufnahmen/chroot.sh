#!/bin/bash
# Befehl im Demo-chroot als aktueller Benutzer ausführen (niedrige Priorität: DEMO_NICE)
W=${AUFNAHME_DIR:-$HOME/.cache/sc-demo}
exec sudo -n chroot --userspec="$(id -u):$(id -g)" "$W/root" /usr/bin/nice -n "${DEMO_NICE:-0}" /usr/bin/env -i HOME=/home/k PATH=/usr/bin:/bin:/usr/sbin LANG=de_DE.UTF-8 TZ=Europe/Vienna DISPLAY="${DEMO_DISPLAY:-:87}" LIBGL_ALWAYS_SOFTWARE=1 XDG_RUNTIME_DIR=/home/k/run "$@" 2> >(grep -v 'unable to resolve host' >&2)
