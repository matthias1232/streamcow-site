#!/bin/bash
# aufsetzen.sh <de|en|es>: Datenbank, Sender, Programm, Kopplung und Kodi frisch in dieser Sprache
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; export DEMO_LANG=$L STREAMCOW_DVR_IN_WEB=0; cd "$W"; F=0
schritt() { echo "== $*"; "$@" || { echo "FEHLER in: $*" >&2; exit 1; }; }
beende kodi.bin; dienst_aus server; sleep 1; rm -rf "$W"/data/logos/* "$W/data/dvr"; mkdir -p "$W/data/dvr"
DB=postgres sql -q -c 'drop database if exists sc_demo with (force)' -c 'create database sc_demo' || exit 1
schritt "$VPY" "$SKRIPTE/programm.py" "$L"
(cd srv/backend && "$VPY" -m alembic upgrade head 2>&1 | tail -1; "$VPY" -m streamcow.cli create-admin --username demo --password "$DEMO_PASSWORD") || exit 1
schritt "$SKRIPTE/server.sh"; schritt python3 "$SKRIPTE/seed1.py" "$L"; sql -q -c "update channel set enabled=true where kind='service'"
schritt "$VPY" "$SKRIPTE/seed2.py" "$L"; schritt python3 "$SKRIPTE/seed3.py" "$L"
K=$KODI_HOME/userdata; A=$K/addon_data/pvr.streamcow; rm -rf "$A" "$K"/Database/{TV,Epg}*.db "$K/Database/Textures13.db" "$K/Thumbnails"; mkdir -p "$A"; cp "$SKRIPTE/instance-settings.xml" "$A/instance-settings-1.xml"
schritt "$SKRIPTE/kodi.sh"; sleep 15
python3 "$SKRIPTE/kodi.py" 'b:RunScript(special://home/addons/pvr.streamcow/resources/lib/teletext/pair_entry.py,pair)' s:8 "p:k-$L-pair"
C=$(sql -Atc "select user_code from pair_request order by id desc limit 1"); [ -n "$C" ] || { echo "kein Kopplungscode" >&2; exit 1; }
schritt python3 "$SKRIPTE/koppeln.py" "$C" "$L"
for i in $(seq 30); do grep -q '^token' "$A/pairing.conf" 2>/dev/null && break; sleep 2; done; sleep 5
schritt python3 "$SKRIPTE/seed4.py" "$L"; schritt python3 "$SKRIPTE/seed5.py" "$L"
schritt "$SKRIPTE/kodi.sh"; schritt python3 "$SKRIPTE/kodi.py" programm; sleep 12; echo "fertig: $L"
