#!/bin/bash
# start.sh [1920x1080|1280x720]: Datenbank, Bildschirm, Ton, erfundene Quelle. Fotos 1920x1080, Videos 1280x720.
. "$(dirname "$0")/umgebung.sh"; mkdir -p "$W/data" "$W/shots" "$W/roh"
"$DEMO_PG_BIN/pg_ctl" -D "$W/pg" status >/dev/null 2>&1 || "$DEMO_PG_BIN/pg_ctl" -w -D "$W/pg" -l "$W/pg.log" -o "-p $DEMO_DB_PORT -k $W -c listen_addresses=127.0.0.1" start >/dev/null
beende kodi.bin; beende Xvfb; beende pulseaudio
grep -q "@/tmp/.X11-unix/X${DEMO_DISPLAY#:}$" /proc/net/unix && { echo "Display $DEMO_DISPLAY benutzt schon jemand, sonst landen fremde Fenster in den Bildern. Anderes wählen: DEMO_DISPLAY=:88" >&2; exit 1; }
dienst xvfb "$SKRIPTE/chroot.sh" Xvfb "$DEMO_DISPLAY" -screen 0 "${1:-1920x1080}x24" +extension GLX -nolisten tcp; sleep 2
dienst pulse "$SKRIPTE/chroot.sh" pulseaudio -n --exit-idle-time=-1 --daemonize=no -L "module-null-sink sink_name=demo" -L module-native-protocol-unix
for p in 3128 3129; do dienst_aus "proxy$p"; dienst "proxy$p" python3 "$SKRIPTE/proxy.py" "$p"; done
dienst_aus quelle; dienst quelle python3 "$SKRIPTE/quelle.py"; sleep 1
[ -n "$(eigene Xvfb)" ] || { echo "Xvfb läuft nicht, siehe $W/xvfb.log" >&2; exit 1; }
echo "${1:-1920x1080}" >"$W/data/bildschirm"; echo "bereit: Display $DEMO_DISPLAY, ${1:-1920x1080}"
