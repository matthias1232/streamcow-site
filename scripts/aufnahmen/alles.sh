#!/bin/bash
# alles.sh <de|en|es> <public-Ordner>: von der leeren Datenbank bis zu den fertigen Dateien
. "$(dirname "$0")/umgebung.sh"; set -e; L=$1; Z=$2; sprache_ok "$L"; [ -d "$Z" ] || { echo "Zielordner fehlt: $Z" >&2; exit 1; }
trap '"$SKRIPTE/stop.sh"' EXIT; rm -f "$W"/shots/[krw]-"$L"-*.png "$W"/roh/*-"$L".mp4; uhr() { echo "### $(date +%T) $*"; }
uhr Fotos; "$SKRIPTE/start.sh" 1920x1080; "$SKRIPTE/aufsetzen.sh" "$L"; "$SKRIPTE/fotos.sh" "$L"
if [ "$L" != es ] && [ -n "$PLAYWRIGHT_MODULE" ]; then uhr Web-Oberfläche; node "$SKRIPTE/gui.mjs" "$L"; fi
uhr Limit; python3 "$SKRIPTE/limit.py" "$L" || echo "FEHLER: limit.py (der Rest läuft weiter)"
if [ "$L" != es ] && [ -n "${CHROME_H264:-}" ] && [ -n "${PLAYWRIGHT_MODULE:-}" ]; then uhr Portal; "$SKRIPTE/portal.sh" "$L" || echo "FEHLER: portal.sh (der Rest läuft weiter)"; fi
uhr Videos; "$SKRIPTE/start.sh" 1280x720; "$SKRIPTE/aufsetzen.sh" "$L"; "$SKRIPTE/video.sh" "$L"
uhr Umwandeln; "$SKRIPTE/umwandeln.sh" "$L" "$Z"; python3 "$SKRIPTE/zuschnitt.py" "$L" "$Z"; uhr fertig
