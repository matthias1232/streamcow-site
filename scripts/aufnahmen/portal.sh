#!/bin/bash
# portal.sh <de|en> [Bild…]: Portal für Zuschauer (Geräte-Port) im Browser fotografieren, w-<Sprache>-*; vorher aufsetzen.sh
# Nur bestimmte Bilder: portal.sh de d-player m-rail
# Braucht PLAYWRIGHT_MODULE und CHROME_H264 (Chrome mit H.264; Playwrights eigenes Chromium kann das nicht).
. "$(dirname "$0")/umgebung.sh"; L=$1; case $L in de|en) ;; *) echo "Das Portal gibt es auf Deutsch und Englisch" >&2; exit 1 ;; esac; export DEMO_LANG=$L
[ -x "${CHROME_H264:-}" ] || { echo "CHROME_H264 fehlt: Pfad zu einem Chrome mit H.264" >&2; exit 1; }
python3 "$SKRIPTE/portal_seed.py" "$L" && exec node "$SKRIPTE/portal.mjs" "$@"
