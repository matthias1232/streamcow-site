#!/bin/bash
# Alles beenden, was zur Aufnahme gehört, und nur das.
. "$(dirname "$0")/umgebung.sh"
beende kodi.bin; dienst_aus server; for n in quelle proxy3128 proxy3129; do dienst_aus $n; done
beende Xvfb; beende pulseaudio; "$DEMO_PG_BIN/pg_ctl" -D "$W/pg" -m fast stop >/dev/null 2>&1; rm -f "$W/data/hotel"; echo beendet
